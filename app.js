(function () {
  "use strict";

  const STORAGE_KEY = "loveZineState_v2";
  const LEGACY_STORAGE_KEY = "loveZineState_v1";
  const DB_NAME = "loveZineMediaDB";
  const AUDIO_STORE = "audioBlobs";

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? "0" : ""}${r}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function defaultCoverSvg(title) {
    const safe = escapeHtml(title || "Our Song").slice(0, 18);
    return `
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="newCov" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f5e3e5"/>
            <stop offset="100%" stop-color="#c98f98"/>
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#newCov)"/>
        <rect x="16" y="16" width="168" height="168" fill="none" stroke="#7b0b0b" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="100" y="96" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="17" fill="#7b0b0b">${safe}</text>
        <text x="100" y="122" text-anchor="middle" font-family="Georgia, serif" font-size="11" letter-spacing="2" fill="#5e2a2f">FOR YOU ♥</text>
      </svg>`;
  }

  // =========================================================================
  // IndexedDB Helper (persists uploaded MP3 blobs across browser reloads)
  // =========================================================================
  const AudioStore = {
    _open() {
      return new Promise((resolve, reject) => {
        if (!window.indexedDB) return resolve(null);
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(AUDIO_STORE)) {
            db.createObjectStore(AUDIO_STORE);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    },
    async put(key, blob) {
      try {
        const db = await this._open();
        if (!db) return;
        await new Promise((resolve, reject) => {
          const tx = db.transaction(AUDIO_STORE, "readwrite");
          tx.objectStore(AUDIO_STORE).put(blob, key);
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
        });
      } catch (e) {
        console.warn("IndexedDB put failed:", e);
      }
    },
    async get(key) {
      try {
        const db = await this._open();
        if (!db) return null;
        return await new Promise((resolve, reject) => {
          const tx = db.transaction(AUDIO_STORE, "readonly");
          const req = tx.objectStore(AUDIO_STORE).get(key);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => reject(req.error);
        });
      } catch {
        return null;
      }
    },
    async remove(key) {
      try {
        const db = await this._open();
        if (!db) return;
        await new Promise((resolve, reject) => {
          const tx = db.transaction(AUDIO_STORE, "readwrite");
          tx.objectStore(AUDIO_STORE).delete(key);
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
        });
      } catch {
        // ignore
      }
    },
    async clear() {
      try {
        const db = await this._open();
        if (!db) return;
        await new Promise((resolve, reject) => {
          const tx = db.transaction(AUDIO_STORE, "readwrite");
          tx.objectStore(AUDIO_STORE).clear();
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
        });
      } catch {
        // ignore
      }
    }
  };

  // Compress uploaded image cleanly so localStorage stays lightweight even with many songs
  function compressImageToDataUrl(file, maxSize = 480) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(reader.result);
        img.onload = () => {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          try {
            resolve(canvas.toDataURL("image/jpeg", 0.84));
          } catch {
            resolve(reader.result);
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // Normalize song objects to ensure caption, startTime, sections exist
  function normalizeSong(song) {
    const chorus = (song.sections || []).find((s) => s.id === "chorus") || (song.sections || [])[0];
    return {
      ...song,
      captionHtml: song.captionHtml || (chorus ? chorus.lyricHtml : ""),
      captionPlain: song.captionPlain || "",
      coverImg: song.coverImg || "",
      coverArt: song.coverArt || defaultCoverSvg(song.title),
      startTime: Number(song.startTime) || 0,
      hasStoredAudio: Boolean(song.hasStoredAudio),
      audioName: song.audioName || "",
      sections:
        song.sections && song.sections.length
          ? song.sections
          : [
              {
                id: "intro",
                label: "Main",
                thaiTag: "เพลงของเรา",
                startTime: 0,
                endTime: song.duration || 120,
                chords: [
                  [0, 4, 7, 11],
                  [5, 9, 12, 16],
                  [9, 12, 16, 19],
                  [7, 11, 14, 17]
                ],
                melody: [7, 9, 11, 12, 11, 9, 7, 4]
              }
            ]
    };
  }

  function loadState() {
    const defaults = clone(window.LOVE_ZINE_DEFAULTS);
    defaults.songs = defaults.songs.map(normalizeSong);

    try {
      const rawV2 = localStorage.getItem(STORAGE_KEY);
      const rawV1 = localStorage.getItem(LEGACY_STORAGE_KEY);

      if (rawV2) {
        const saved = JSON.parse(rawV2);
        if (saved.letter) {
          defaults.letter = { ...defaults.letter, ...saved.letter };
        }
        if (Array.isArray(saved.songs) && saved.songs.length) {
          defaults.songs = saved.songs.map(normalizeSong);
        }
        return defaults;
      }

      if (rawV1) {
        const legacy = JSON.parse(rawV1);
        if (legacy.letter) {
          defaults.letter = { ...defaults.letter, ...legacy.letter };
        }
        saveStateToStorage(defaults);
        return defaults;
      }

      return defaults;
    } catch {
      return defaults;
    }
  }

  function saveStateToStorage(state) {
    try {
      const songsToSave = state.songs.map((s) => {
        const copy = { ...s };
        // Do not store temporary blob: URLs in localStorage (rehydrated from IndexedDB)
        if (copy.audioSrc && copy.audioSrc.startsWith("blob:")) {
          copy.audioSrc = "";
        }
        return copy;
      });
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          letter: state.letter,
          songs: songsToSave
        })
      );
    } catch (e) {
      console.warn("Could not persist customization to localStorage:", e);
    }
  }

  // =========================================================================
  // Application State & Audio Engine
  // =========================================================================
  let appState = loadState();
  let activeSongIndex = Math.min(1, appState.songs.length - 1);
  let drawerEditingIndex = activeSongIndex;
  const objectUrls = [];

  const audio = new window.LoveAudioEngine();

  // DOM References
  const els = {
    envelopeOverlay: document.getElementById("envelopeOverlay"),
    openLetterBtn: document.getElementById("openLetterBtn"),
    envelopeDateBadge: document.getElementById("envelopeDateBadge"),

    numLeft: document.getElementById("numLeft"),
    numRight: document.getElementById("numRight"),
    madeByText: document.getElementById("madeByText"),
    galleryImgs: [
      document.getElementById("galleryImg1"),
      document.getElementById("galleryImg2"),
      document.getElementById("galleryImg3")
    ],
    tags: [
      document.getElementById("tag1"),
      document.getElementById("tag2"),
      document.getElementById("tag3")
    ],

    toggleLoveNoteBtn: document.getElementById("toggleLoveNoteBtn"),
    loveNotePaper: document.getElementById("loveNotePaper"),
    noteSalutation: document.getElementById("noteSalutation"),
    noteBody: document.getElementById("noteBody"),
    noteSign: document.getElementById("noteSign"),

    activeColorWord: document.getElementById("activeColorWord"),
    songCountLabel: document.getElementById("songCountLabel"),
    quickAddSongBtn: document.getElementById("quickAddSongBtn"),
    vinylShelf: document.getElementById("vinylShelf"),
    shelfPrevBtn: document.getElementById("shelfPrevBtn"),
    shelfNextBtn: document.getElementById("shelfNextBtn"),
    shelfDots: document.getElementById("shelfDots"),

    utilityPlayingDot: document.getElementById("utilityPlayingDot"),
    utilityTrackText: document.getElementById("utilityTrackText"),
    scrollToMusicBtn: document.getElementById("scrollToMusicBtn"),

    miniDisc: document.getElementById("miniDisc"),
    miniTitle: document.getElementById("miniTitle"),
    miniPart: document.getElementById("miniPart"),
    miniPrevBtn: document.getElementById("miniPrevBtn"),
    miniPlayBtn: document.getElementById("miniPlayBtn"),
    miniNextBtn: document.getElementById("miniNextBtn"),
    miniMuteBtn: document.getElementById("miniMuteBtn"),
    miniVolumeSlider: document.getElementById("miniVolumeSlider"),

    // Customize Drawer
    openCustomizeBtn: document.getElementById("openCustomizeBtn"),
    customizeDrawer: document.getElementById("customizeDrawer"),
    closeCustomizeBtn: document.getElementById("closeCustomizeBtn"),
    exportDataBtn: document.getElementById("exportDataBtn"),
    saveCustomizeBtn: document.getElementById("saveCustomizeBtn"),
    resetDefaultsBtn: document.getElementById("resetDefaultsBtn"),
    inputNumLeft: document.getElementById("inputNumLeft"),
    inputNumRight: document.getElementById("inputNumRight"),
    inputSalutation: document.getElementById("inputSalutation"),
    inputNoteBody: document.getElementById("inputNoteBody"),
    inputNoteSign: document.getElementById("inputNoteSign"),
    inputMadeBy: document.getElementById("inputMadeBy"),
    inputTags: [
      document.getElementById("inputTag1"),
      document.getElementById("inputTag2"),
      document.getElementById("inputTag3")
    ],

    // Song Manager inside Drawer
    drawerSongManager: document.getElementById("drawerSongManager"),
    drawerSongSelect: document.getElementById("drawerSongSelect"),
    addSongBtn: document.getElementById("addSongBtn"),
    deleteSongBtn: document.getElementById("deleteSongBtn"),
    drawerCoverPreview: document.getElementById("drawerCoverPreview"),
    customCoverFileInput: document.getElementById("customCoverFileInput"),
    inputSongTitle: document.getElementById("inputSongTitle"),
    inputSongArtist: document.getElementById("inputSongArtist"),
    inputSongCaption: document.getElementById("inputSongCaption"),
    inputSongColor: document.getElementById("inputSongColor"),
    inputSongStartTime: document.getElementById("inputSongStartTime"),
    drawerAudioStatus: document.getElementById("drawerAudioStatus"),
    customAudioFileInput: document.getElementById("customAudioFileInput")
  };

  // =========================================================================
  // Rendering Functions
  // =========================================================================
  function renderLetter() {
    const { letter } = appState;
    els.numLeft.textContent = letter.numLeft;
    els.numRight.textContent = letter.numRight;
    els.envelopeDateBadge.textContent = `${letter.numLeft} · ${letter.numRight}`;
    els.madeByText.textContent = letter.madeBy;
    els.noteSalutation.textContent = letter.salutation;
    els.noteBody.textContent = letter.body;
    els.noteSign.textContent = letter.sign;

    els.galleryImgs.forEach((img, idx) => {
      const fallback = window.LOVE_ZINE_FALLBACK_PHOTOS[idx];
      img.onerror = () => {
        if (img.src !== fallback) {
          img.src = fallback;
        }
      };
      img.src = letter.photos[idx] || fallback;
    });

    els.tags.forEach((el, idx) => {
      el.textContent = letter.tags[idx] || "";
    });
  }

  function getSongCoverHtml(song) {
    if (song.coverImg) {
      return `<img src="${song.coverImg}" alt="${escapeHtml(song.title)}" />`;
    }
    return song.coverArt || defaultCoverSvg(song.title);
  }

  function getSongCaptionHtml(song) {
    if (song.captionPlain) {
      return escapeHtml(song.captionPlain).replace(/\n/g, "<br>");
    }
    return song.captionHtml || "";
  }

  function renderVinylShelf() {
    const songs = appState.songs;
    els.songCountLabel.textContent = songs.length;
    els.vinylShelf.innerHTML = "";
    els.shelfDots.innerHTML = "";

    songs.forEach((song, index) => {
      const isActive = index === activeSongIndex;
      const isPlaying = isActive && audio.isPlaying;

      const card = document.createElement("article");
      card.className = `vinyl-card${isActive ? " is-active" : ""}${isPlaying ? " is-playing" : ""}`;
      card.dataset.index = String(index);
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `เล่นเพลง ${song.title}`);

      card.innerHTML = `
        <div class="vinyl-visual">
          <div class="album-sleeve">
            ${getSongCoverHtml(song)}
            <span class="sleeve-play-badge">${isPlaying ? "❚❚" : "▶"}</span>
          </div>
          <div class="vinyl-disc" aria-hidden="true"></div>
        </div>
        <div class="vinyl-card-meta">
          <h4 class="vinyl-card-title">${escapeHtml(song.title)}</h4>
          <p class="vinyl-card-artist">${escapeHtml(song.artist)}${song.audioSrc ? " · 🎵" : ""}</p>
          <p class="vinyl-card-quote">${getSongCaptionHtml(song)}</p>
          <div class="vinyl-card-progress" aria-hidden="true">
            <div class="vinyl-card-progress-fill"></div>
          </div>
        </div>
      `;

      els.vinylShelf.appendChild(card);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `shelf-dot${isActive ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `ไปยังเพลงที่ ${index + 1}`);
      dot.addEventListener("click", () => {
        scrollToCard(index);
      });
      els.shelfDots.appendChild(dot);
    });
  }

  function updateHeaderAndMiniPlayer() {
    const song = appState.songs[activeSongIndex];
    if (!song) return;
    els.activeColorWord.textContent = song.colorWord || "Blue";
    els.miniTitle.textContent = song.title;
    updatePlayStateUI(audio.isPlaying);
  }

  function updatePlayStateUI(isPlaying) {
    const song = appState.songs[activeSongIndex];
    els.miniPlayBtn.textContent = isPlaying ? "❚❚" : "▶";
    els.miniDisc.classList.toggle("is-spinning", isPlaying);
    els.utilityPlayingDot.classList.toggle("is-playing", isPlaying);

    if (song) {
      els.utilityTrackText.textContent = isPlaying
        ? `♪ Playing: ${song.title}`
        : `♪ ${song.title} (Paused)`;
    }

    const cards = els.vinylShelf.querySelectorAll(".vinyl-card");
    cards.forEach((card, idx) => {
      const active = idx === activeSongIndex;
      card.classList.toggle("is-active", active);
      card.classList.toggle("is-playing", active && isPlaying);
      const badge = card.querySelector(".sleeve-play-badge");
      if (badge) {
        badge.textContent = active && isPlaying ? "❚❚" : "▶";
      }
    });
  }

  function updateProgressUI(currentTime, duration) {
    const dur = Math.max(1, duration || 120);
    const pct = Math.min(100, Math.max(0, (currentTime / dur) * 100));
    els.miniPart.textContent = `${formatTime(currentTime)} / ${formatTime(dur)}`;

    const activeCard = els.vinylShelf.querySelector(`.vinyl-card[data-index="${activeSongIndex}"]`);
    if (activeCard) {
      const fill = activeCard.querySelector(".vinyl-card-progress-fill");
      if (fill) {
        fill.style.width = `${pct}%`;
      }
    }
  }

  // =========================================================================
  // Playback Actions
  // =========================================================================
  function selectSong(index, autoPlay = true) {
    const total = appState.songs.length;
    if (!total) return;
    activeSongIndex = ((index % total) + total) % total;
    const song = appState.songs[activeSongIndex];
    const startAt = Math.max(0, Number(song.startTime) || 0);

    renderVinylShelf();
    audio.loadSong(song, startAt, autoPlay);
    updateHeaderAndMiniPlayer();
    updateProgressUI(startAt, song.duration || 120);
    scrollToCard(activeSongIndex);
  }

  function scrollToCard(index) {
    const card = els.vinylShelf.querySelector(`.vinyl-card[data-index="${index}"]`);
    if (!card) return;
    const shelfRect = els.vinylShelf.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const offset = cardRect.left - shelfRect.left - (shelfRect.width - cardRect.width) / 2;
    els.vinylShelf.scrollBy({ left: offset, behavior: "smooth" });
  }

  // =========================================================================
  // Audio Engine Callbacks
  // =========================================================================
  audio.onTimeUpdate = (time, dur) => {
    updateProgressUI(time, dur);
  };

  audio.onPlayStateChange = (isPlaying) => {
    updatePlayStateUI(isPlaying);
  };

  audio.onEnded = () => {
    selectSong(activeSongIndex + 1, true);
  };

  // =========================================================================
  // Shelf Drag-Scroll & Click Handling
  // =========================================================================
  function setupShelfInteractions() {
    let isDown = false;
    let startX = 0;
    let scrollLeftStart = 0;
    let hasDragged = false;

    els.vinylShelf.addEventListener("mousedown", (e) => {
      isDown = true;
      hasDragged = false;
      startX = e.pageX - els.vinylShelf.offsetLeft;
      scrollLeftStart = els.vinylShelf.scrollLeft;
    });

    window.addEventListener("mouseup", () => {
      isDown = false;
    });

    els.vinylShelf.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      const x = e.pageX - els.vinylShelf.offsetLeft;
      const walk = x - startX;
      if (Math.abs(walk) > 6) {
        hasDragged = true;
      }
      if (hasDragged) {
        e.preventDefault();
        els.vinylShelf.scrollLeft = scrollLeftStart - walk * 1.25;
      }
    });

    els.vinylShelf.addEventListener("click", (e) => {
      if (hasDragged) {
        hasDragged = false;
        return;
      }
      const card = e.target.closest(".vinyl-card");
      if (!card) return;
      const idx = Number(card.dataset.index);
      if (idx === activeSongIndex) {
        audio.togglePlay();
      } else {
        selectSong(idx, true);
      }
    });

    els.vinylShelf.addEventListener("scroll", () => {
      const cards = Array.from(els.vinylShelf.querySelectorAll(".vinyl-card"));
      if (!cards.length) return;
      const center = els.vinylShelf.scrollLeft + els.vinylShelf.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;
      cards.forEach((c, idx) => {
        const cardCenter = c.offsetLeft + c.offsetWidth / 2;
        const dist = Math.abs(center - cardCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      const dots = els.shelfDots.querySelectorAll(".shelf-dot");
      dots.forEach((d, idx) => d.classList.toggle("is-active", idx === closestIdx));
    });

    els.shelfPrevBtn.addEventListener("click", () => {
      els.vinylShelf.scrollBy({ left: -270, behavior: "smooth" });
    });

    els.shelfNextBtn.addEventListener("click", () => {
      els.vinylShelf.scrollBy({ left: 270, behavior: "smooth" });
    });
  }

  // =========================================================================
  // Envelope Open, Page Navigation, & Mini Player
  // =========================================================================
  els.openLetterBtn.addEventListener("click", () => {
    els.envelopeOverlay.classList.add("is-opening");
    audio.play();
    setTimeout(() => {
      els.envelopeOverlay.classList.add("is-opened");
    }, 340);
  });

  els.toggleLoveNoteBtn.addEventListener("click", () => {
    const collapsed = els.loveNotePaper.classList.toggle("is-collapsed");
    els.toggleLoveNoteBtn.setAttribute("aria-expanded", String(!collapsed));
  });

  document.querySelectorAll("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.querySelector(btn.getAttribute("data-scroll"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  els.scrollToMusicBtn.addEventListener("click", () => {
    document.getElementById("page3").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  els.miniPlayBtn.addEventListener("click", () => audio.togglePlay());
  els.miniPrevBtn.addEventListener("click", () => selectSong(activeSongIndex - 1, true));
  els.miniNextBtn.addEventListener("click", () => selectSong(activeSongIndex + 1, true));

  // Volume Control & Mute Toggle
  const VOLUME_STORAGE_KEY = "loveZineVolume_v1";
  let lastNonZeroVolume = 80;

  function applyVolumePercent(pct) {
    const clamped = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
    if (clamped > 0) {
      lastNonZeroVolume = clamped;
    }
    audio.setVolume(clamped / 100);
    if (els.miniVolumeSlider) {
      els.miniVolumeSlider.value = String(clamped);
    }
    if (els.miniMuteBtn) {
      els.miniMuteBtn.textContent = clamped === 0 ? "🔇" : clamped < 45 ? "🔉" : "🔊";
    }
    try {
      localStorage.setItem(VOLUME_STORAGE_KEY, String(clamped));
    } catch {
      // ignore
    }
  }

  if (els.miniVolumeSlider) {
    els.miniVolumeSlider.addEventListener("input", (e) => {
      applyVolumePercent(e.target.value);
    });
  }

  if (els.miniMuteBtn) {
    els.miniMuteBtn.addEventListener("click", () => {
      const current = Number(els.miniVolumeSlider ? els.miniVolumeSlider.value : 80);
      if (current > 0) {
        applyVolumePercent(0);
      } else {
        applyVolumePercent(lastNonZeroVolume || 80);
      }
    });
  }

  // Restore saved volume on startup
  try {
    const savedVol = localStorage.getItem(VOLUME_STORAGE_KEY);
    applyVolumePercent(savedVol !== null ? Number(savedVol) : 80);
  } catch {
    applyVolumePercent(80);
  }

  // =========================================================================
  // Customize Drawer & Unlimited Song Manager
  // =========================================================================
  function stripHtmlToPlain(html) {
    return String(html || "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .trim();
  }

  function populateDrawerSongSelect() {
    els.drawerSongSelect.innerHTML = "";
    appState.songs.forEach((s, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = `${idx + 1}. ${s.title}${s.audioSrc ? " (MP3)" : ""}`;
      els.drawerSongSelect.appendChild(opt);
    });
    drawerEditingIndex = Math.min(drawerEditingIndex, appState.songs.length - 1);
    els.drawerSongSelect.value = String(drawerEditingIndex);
  }

  function loadSongIntoDrawerForm(index) {
    const song = appState.songs[index];
    if (!song) return;
    drawerEditingIndex = index;
    els.drawerSongSelect.value = String(index);

    els.drawerCoverPreview.innerHTML = getSongCoverHtml(song);
    els.inputSongTitle.value = song.title || "";
    els.inputSongArtist.value = song.artist || "";
    els.inputSongCaption.value = song.captionPlain || stripHtmlToPlain(song.captionHtml);
    els.inputSongColor.value = song.colorWord || "Blue";
    els.inputSongStartTime.value = Math.floor(Number(song.startTime) || 0);
    els.drawerAudioStatus.textContent = song.audioSrc
      ? `🎵 ใส่เพลงแล้ว: ${song.audioName || "ไฟล์เพลงของคุณ"} (กดเลือกใหม่เพื่อเปลี่ยน)`
      : "🎵 เลือกไฟล์เพลงจากเครื่อง (.mp3 / .wav / .m4a)";

    els.deleteSongBtn.disabled = appState.songs.length <= 1;
    els.deleteSongBtn.style.opacity = appState.songs.length <= 1 ? "0.4" : "1";
  }

  function applyCurrentSongFormToState() {
    const song = appState.songs[drawerEditingIndex];
    if (!song) return;
    song.title = els.inputSongTitle.value.trim() || "Our Song";
    song.artist = els.inputSongArtist.value.trim() || `Track ${drawerEditingIndex + 1}`;
    song.captionPlain = els.inputSongCaption.value.trim();
    song.colorWord = els.inputSongColor.value.trim() || "Blue";
    song.startTime = Math.max(0, Number(els.inputSongStartTime.value) || 0);
  }

  function openCustomizeDrawer(focusSongManager = false) {
    const { letter } = appState;
    els.inputNumLeft.value = letter.numLeft;
    els.inputNumRight.value = letter.numRight;
    els.inputSalutation.value = letter.salutation;
    els.inputNoteBody.value = letter.body;
    els.inputNoteSign.value = letter.sign;
    els.inputMadeBy.value = letter.madeBy;
    els.inputTags.forEach((inp, idx) => {
      inp.value = letter.tags[idx] || "";
    });

    drawerEditingIndex = activeSongIndex;
    populateDrawerSongSelect();
    loadSongIntoDrawerForm(drawerEditingIndex);

    els.customizeDrawer.hidden = false;
    if (focusSongManager && els.drawerSongManager) {
      els.drawerSongManager.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  els.openCustomizeBtn.addEventListener("click", () => openCustomizeDrawer(false));
  els.quickAddSongBtn.addEventListener("click", () => openCustomizeDrawer(true));

  els.closeCustomizeBtn.addEventListener("click", () => {
    els.customizeDrawer.hidden = true;
  });
  els.customizeDrawer.addEventListener("click", (e) => {
    if (e.target === els.customizeDrawer) {
      els.customizeDrawer.hidden = true;
    }
  });

  els.drawerSongSelect.addEventListener("change", () => {
    applyCurrentSongFormToState();
    const nextIdx = Number(els.drawerSongSelect.value);
    loadSongIntoDrawerForm(nextIdx);
  });

  // Add a brand-new song to the shelf (unlimited!)
  els.addSongBtn.addEventListener("click", () => {
    applyCurrentSongFormToState();
    const num = appState.songs.length + 1;
    const keys = [261.63, 293.66, 329.63, 349.23, 392.0, 220.0];
    const newSong = normalizeSong({
      id: `custom-${Date.now()}`,
      title: `Our Song #${num}`,
      artist: `Track ${num < 10 ? "0" : ""}${num}`,
      colorWord: "Love",
      bpm: 76,
      keyRoot: keys[num % keys.length],
      duration: 115,
      audioSrc: "",
      captionPlain: "เพลงที่เปิดฟังเมื่อไหร่ก็นึกถึงเธอทุกที...",
      startTime: 0
    });

    appState.songs.push(newSong);
    drawerEditingIndex = appState.songs.length - 1;
    activeSongIndex = drawerEditingIndex;

    saveStateToStorage(appState);
    populateDrawerSongSelect();
    loadSongIntoDrawerForm(drawerEditingIndex);
    renderVinylShelf();
    updateHeaderAndMiniPlayer();
    scrollToCard(activeSongIndex);
  });

  // Delete currently edited song
  els.deleteSongBtn.addEventListener("click", async () => {
    if (appState.songs.length <= 1) return;
    const removed = appState.songs.splice(drawerEditingIndex, 1)[0];
    if (removed && removed.id) {
      await AudioStore.remove(removed.id);
    }
    drawerEditingIndex = Math.max(0, drawerEditingIndex - 1);
    activeSongIndex = Math.min(activeSongIndex, appState.songs.length - 1);

    saveStateToStorage(appState);
    populateDrawerSongSelect();
    loadSongIntoDrawerForm(drawerEditingIndex);
    selectSong(activeSongIndex, false);
  });

  // Couple gallery photo uploads (Page 1)
  document.querySelectorAll(".photo-file-input").forEach((input) => {
    input.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const slot = Number(input.dataset.slot);
      const dataUrl = await compressImageToDataUrl(file, 720);
      appState.letter.photos[slot] = dataUrl;
      renderLetter();
      saveStateToStorage(appState);
    });
  });

  // Custom cover photo upload for the currently edited vinyl song
  els.customCoverFileInput.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const song = appState.songs[drawerEditingIndex];
    if (!song) return;

    const dataUrl = await compressImageToDataUrl(file, 480);
    song.coverImg = dataUrl;
    els.drawerCoverPreview.innerHTML = getSongCoverHtml(song);
    saveStateToStorage(appState);
    renderVinylShelf();
    els.customCoverFileInput.value = "";
  });

  // Custom MP3/WAV upload for the currently edited song (saved in IndexedDB!)
  els.customAudioFileInput.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const song = appState.songs[drawerEditingIndex];
    if (!song) return;

    await AudioStore.put(song.id, file);
    const url = URL.createObjectURL(file);
    objectUrls.push(url);
    song.audioSrc = url;
    song.hasStoredAudio = true;
    song.audioName = file.name;

    els.drawerAudioStatus.textContent = `🎵 ใส่เพลงแล้ว: ${file.name}`;
    saveStateToStorage(appState);
    populateDrawerSongSelect();
    selectSong(drawerEditingIndex, true);
    els.customAudioFileInput.value = "";
  });

  els.saveCustomizeBtn.addEventListener("click", () => {
    appState.letter.numLeft = els.inputNumLeft.value.trim() || "09";
    appState.letter.numRight = els.inputNumRight.value.trim() || "02";
    appState.letter.salutation = els.inputSalutation.value;
    appState.letter.body = els.inputNoteBody.value;
    appState.letter.sign = els.inputNoteSign.value;
    appState.letter.madeBy = els.inputMadeBy.value;
    appState.letter.tags = els.inputTags.map((inp) => inp.value.trim() || "memory");

    applyCurrentSongFormToState();
    saveStateToStorage(appState);

    renderLetter();
    renderVinylShelf();
    updateHeaderAndMiniPlayer();

    if (drawerEditingIndex === activeSongIndex) {
      const song = appState.songs[activeSongIndex];
      const startAt = Math.max(0, Number(song.startTime) || 0);
      if (startAt > 0) {
        audio.seek(startAt);
      }
    }

    els.customizeDrawer.hidden = true;
  });

  if (els.exportDataBtn) {
    els.exportDataBtn.addEventListener("click", () => {
      appState.letter.numLeft = els.inputNumLeft.value.trim() || "09";
      appState.letter.numRight = els.inputNumRight.value.trim() || "02";
      appState.letter.salutation = els.inputSalutation.value;
      appState.letter.body = els.inputNoteBody.value;
      appState.letter.sign = els.inputNoteSign.value;
      appState.letter.madeBy = els.inputMadeBy.value;
      appState.letter.tags = els.inputTags.map((inp) => inp.value.trim() || "memory");
      applyCurrentSongFormToState();
      saveStateToStorage(appState);

      const exported = {
        letter: clone(appState.letter),
        songs: appState.songs.map((s) => {
          const copy = clone(s);
          if (copy.audioName) {
            copy.audioSrc = "./" + encodeURIComponent(copy.audioName);
          } else if (copy.audioSrc && copy.audioSrc.startsWith("blob:")) {
            copy.audioSrc = "";
          }
          delete copy.hasStoredAudio;
          return copy;
        })
      };

      const fileContent =
        "/**\n * Exported custom Love Letter Zine data\n */\n\n" +
        "window.LOVE_ZINE_DEFAULTS = " +
        JSON.stringify(exported, null, 2) +
        ";\n\n" +
        "window.LOVE_ZINE_FALLBACK_PHOTOS = " +
        JSON.stringify(window.LOVE_ZINE_FALLBACK_PHOTOS, null, 2) +
        ";\n";

      const blob = new Blob([fileContent], { type: "application/javascript;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "data.js";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    });
  }

  els.resetDefaultsBtn.addEventListener("click", async () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_STORAGE_KEY);
    await AudioStore.clear();
    appState = loadState();
    renderLetter();
    selectSong(Math.min(1, appState.songs.length - 1), false);
    els.customizeDrawer.hidden = true;
  });

  // Rehydrate any custom MP3 blobs saved in IndexedDB
  async function rehydrateStoredAudio() {
    let anyLoaded = false;
    for (const song of appState.songs) {
      if (song.hasStoredAudio) {
        const blob = await AudioStore.get(song.id);
        if (blob) {
          const url = URL.createObjectURL(blob);
          objectUrls.push(url);
          song.audioSrc = url;
          anyLoaded = true;
        }
      }
    }
    if (anyLoaded) {
      renderVinylShelf();
      const active = appState.songs[activeSongIndex];
      if (active && active.audioSrc && !audio.isPlaying) {
        audio.loadSong(active, Number(active.startTime) || 0, false);
      }
    }
  }

  // =========================================================================
  // Initialize App
  // =========================================================================
  setupShelfInteractions();
  renderLetter();

  const initialSong = appState.songs[activeSongIndex];
  audio.loadSong(initialSong, Number(initialSong.startTime) || 0, false);
  renderVinylShelf();
  updateHeaderAndMiniPlayer();
  updateProgressUI(Number(initialSong.startTime) || 0, initialSong.duration || 120);
  rehydrateStoredAudio();

  if (new URLSearchParams(window.location.search).get("preview") === "open") {
    els.envelopeOverlay.classList.add("is-opened");
  }

  window.addEventListener("beforeunload", () => {
    objectUrls.forEach((u) => URL.revokeObjectURL(u));
  });
})();
