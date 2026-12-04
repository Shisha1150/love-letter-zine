/**
 * Dual-mode Audio Engine for Love Letter Zine
 * 1) Plays real uploaded/linked MP3/WAV/M4A files via HTMLAudioElement when audioSrc is provided
 * 2) Falls back to a warm Web Audio API Lo-Fi Rhodes + Music-Box Synthesizer with vinyl crackle
 */

class LoveAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.warmFilter = null;
    this.delayNode = null;
    this.crackleGain = null;
    this.crackleNode = null;

    this.htmlAudio = new Audio();
    this.htmlAudio.crossOrigin = "anonymous";
    this.htmlAudio.preload = "auto";

    this.song = null;
    this.isPlaying = false;
    this.crackleEnabled = true;
    this.volume = 0.8;
    this.htmlAudio.volume = this.volume;

    this.currentTime = 0;
    this.duration = 120;

    this._lastTickMs = 0;
    this._stepIndex = 0;
    this._nextNoteTimer = null;
    this._progressTimer = null;

    this.onTimeUpdate = null;
    this.onEnded = null;
    this.onPlayStateChange = null;

    this._bindHtmlAudioEvents();
  }

  _bindHtmlAudioEvents() {
    this.htmlAudio.addEventListener("loadedmetadata", () => {
      if (this.song && this.song.audioSrc && Number.isFinite(this.htmlAudio.duration)) {
        this.duration = Math.max(1, Math.floor(this.htmlAudio.duration));
        this._emitTime();
      }
    });

    this.htmlAudio.addEventListener("timeupdate", () => {
      if (this.song && this.song.audioSrc) {
        this.currentTime = this.htmlAudio.currentTime;
        this._emitTime();
      }
    });

    this.htmlAudio.addEventListener("ended", () => {
      if (this.song && this.song.audioSrc) {
        this.isPlaying = false;
        this._emitState();
        if (typeof this.onEnded === "function") {
          this.onEnded();
        }
      }
    });
  }

  _ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master chain: Warm lowpass -> subtle stereo delay -> compressor -> destination
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.ratio.value = 3;

      this.warmFilter = this.ctx.createBiquadFilter();
      this.warmFilter.type = "lowpass";
      this.warmFilter.frequency.value = 2600;
      this.warmFilter.Q.value = 0.6;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.85;

      // Dreamy room echo
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.28;
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.value = 0.26;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = "lowpass";
      delayFilter.frequency.value = 1350;
      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.24;

      this.warmFilter.connect(this.masterGain);
      this.warmFilter.connect(this.delayNode);
      this.delayNode.connect(delayFilter);
      delayFilter.connect(delayFeedback);
      delayFeedback.connect(this.delayNode);
      delayFilter.connect(delayWet);
      delayWet.connect(this.masterGain);

      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);

      this._initVinylCrackle();
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  _initVinylCrackle() {
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Gentle brown noise + sparse tiny vinyl pops
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      let sample = lastOut * 0.22;
      if (Math.random() < 0.00055) {
        sample += (Math.random() * 2 - 1) * 0.35;
      }
      data[i] = sample;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const hp = this.ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 850;

    this.crackleGain = this.ctx.createGain();
    this.crackleGain.gain.value = 0;

    noise.connect(hp);
    hp.connect(this.crackleGain);
    this.crackleGain.connect(this.ctx.destination);
    noise.start();
    this.crackleNode = noise;
  }

  _updateCrackleGain() {
    if (!this.crackleGain || !this.ctx) return;
    const target = this.isPlaying && this.crackleEnabled ? 0.055 * this.volume : 0;
    this.crackleGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.12);
  }

  setVolume(level) {
    const v = Math.max(0, Math.min(1, Number(level)));
    this.volume = Number.isFinite(v) ? v : 0.8;
    this.htmlAudio.volume = this.volume;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.85, this.ctx.currentTime, 0.03);
    }
    this._updateCrackleGain();
  }

  setCrackleEnabled(enabled) {
    this.crackleEnabled = Boolean(enabled);
    this._updateCrackleGain();
  }

  loadSong(song, startAt = 0, autoPlay = false) {
    this.stopTimers();
    this.htmlAudio.pause();

    this.song = song;
    this.currentTime = startAt;
    this.duration = song.duration || 120;
    this._stepIndex = 0;

    if (song.audioSrc) {
      this.htmlAudio.src = song.audioSrc;
      this.htmlAudio.currentTime = startAt;
    } else {
      this.htmlAudio.removeAttribute("src");
    }

    this._emitTime();

    if (autoPlay) {
      return this.play();
    } else {
      this.isPlaying = false;
      this._updateCrackleGain();
      this._emitState();
      return Promise.resolve();
    }
  }

  async play() {
    if (!this.song) return;
    this._ensureContext();

    this.isPlaying = true;
    this._emitState();
    this._updateCrackleGain();

    if (this.song.audioSrc) {
      try {
        if (Math.abs(this.htmlAudio.currentTime - this.currentTime) > 0.6) {
          this.htmlAudio.currentTime = this.currentTime;
        }
        await this.htmlAudio.play();
      } catch (err) {
        console.warn("HTMLAudio play blocked or failed:", err);
      }
      return;
    }

    // Built-in Synth Mode
    this.stopTimers();
    this._lastTickMs = performance.now();
    this._playStep();

    const stepMs = ((60 / (this.song.bpm || 76)) / 2) * 1000; // Eighth-note grid
    this._nextNoteTimer = setInterval(() => {
      this._playStep();
    }, stepMs);

    this._progressTimer = setInterval(() => {
      const now = performance.now();
      const delta = (now - this._lastTickMs) / 1000;
      this._lastTickMs = now;
      this.currentTime += delta;

      if (this.currentTime >= this.duration) {
        this.currentTime = this.duration;
        this._emitTime();
        this.pause();
        if (typeof this.onEnded === "function") {
          this.onEnded();
        }
        return;
      }
      this._emitTime();
    }, 120);
  }

  pause() {
    this.isPlaying = false;
    this.stopTimers();
    if (this.song && this.song.audioSrc) {
      this.htmlAudio.pause();
    }
    this._updateCrackleGain();
    this._emitState();
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  seek(seconds) {
    if (!this.song) return;
    const clamped = Math.max(0, Math.min(seconds, this.duration));
    this.currentTime = clamped;

    if (this.song.audioSrc) {
      this.htmlAudio.currentTime = clamped;
    } else {
      // Align synth step cleanly to section start
      this._stepIndex = 0;
      if (this.isPlaying) {
        this._lastTickMs = performance.now();
        this._playStep();
      }
    }
    this._emitTime();
  }

  stopTimers() {
    if (this._nextNoteTimer) {
      clearInterval(this._nextNoteTimer);
      this._nextNoteTimer = null;
    }
    if (this._progressTimer) {
      clearInterval(this._progressTimer);
      this._progressTimer = null;
    }
  }

  getActiveSection() {
    if (!this.song || !this.song.sections || !this.song.sections.length) return null;
    const t = this.currentTime;
    for (let i = 0; i < this.song.sections.length; i++) {
      const sec = this.song.sections[i];
      if (t >= sec.startTime && t < sec.endTime) {
        return sec;
      }
    }
    return this.song.sections[this.song.sections.length - 1];
  }

  _playStep() {
    if (!this.isPlaying || !this.song || this.song.audioSrc || !this.ctx) return;

    const section = this.getActiveSection() || this.song.sections[0];
    const chords = section.chords || [[0, 4, 7, 11]];
    const melody = section.melody || [0, 4, 7, 9];
    const rootHz = this.song.keyRoot || 261.63;
    const isChorus = section.id === "chorus";
    const isIntroOrBridge = section.id === "intro" || section.id === "bridge";

    const step = this._stepIndex;
    const barBeat = step % 8; // 8 eighth-notes per chord bar
    const chordIdx = Math.floor(step / 8) % chords.length;
    const chord = chords[chordIdx];

    // Play warm Rhodes chord & bass on beat 0 (and gentle arpeggio on beat 4 in chorus)
    if (barBeat === 0) {
      const bassHz = this._midiOffsetToHz(rootHz, chord[0] - 12);
      this._triggerBass(bassHz, 2.2);

      chord.forEach((semi, idx) => {
        const noteHz = this._midiOffsetToHz(rootHz, semi);
        this._triggerRhodes(noteHz, 2.1, 0.085, idx * 0.025);
      });

      if (isChorus) {
        // Extra warm pad octave in chorus for emotional lift
        const shimmerHz = this._midiOffsetToHz(rootHz, chord[2] + 12);
        this._triggerPad(shimmerHz, 2.3, 0.035);
      }
    } else if (barBeat === 4 && !isIntroOrBridge) {
      // Soft mid-bar chord touch
      const noteHz = this._midiOffsetToHz(rootHz, chord[1]);
      const noteHz2 = this._midiOffsetToHz(rootHz, chord[3] || chord[2]);
      this._triggerRhodes(noteHz, 1.1, 0.045, 0);
      this._triggerRhodes(noteHz2, 1.1, 0.04, 0.03);
    }

    // Play expressive felt-piano / music-box melody on melodic rhythm pattern
    const playMelodyThisBeat = isIntroOrBridge
      ? barBeat === 0 || barBeat === 3 || barBeat === 6
      : barBeat === 0 || barBeat === 2 || barBeat === 3 || barBeat === 5 || barBeat === 6;

    if (playMelodyThisBeat) {
      const melIdx = step % melody.length;
      const melSemi = melody[melIdx] + (isChorus ? 12 : 0);
      const melHz = this._midiOffsetToHz(rootHz, melSemi);
      this._triggerMelody(melHz, isChorus ? 0.95 : 0.75, isChorus ? 0.085 : 0.065);
    }

    this._stepIndex++;
  }

  _midiOffsetToHz(baseHz, semitones) {
    return baseHz * Math.pow(2, semitones / 12);
  }

  _triggerRhodes(freq, dur, vol, delayOffset = 0) {
    const now = this.ctx.currentTime + delayOffset;
    const osc = this.ctx.createOscillator();
    const harm = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    harm.type = "triangle";
    harm.frequency.setValueAtTime(freq * 2, now);

    const harmGain = this.ctx.createGain();
    harmGain.gain.setValueAtTime(0.18, now);
    harmGain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(vol * 0.45, now + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    harm.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(this.warmFilter);

    osc.start(now);
    harm.start(now);
    osc.stop(now + dur + 0.05);
    harm.stop(now + dur + 0.05);
  }

  _triggerBass(freq, dur) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(this.warmFilter);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  }

  _triggerPad(freq, dur, vol) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(this.warmFilter);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  }

  _triggerMelody(freq, dur, vol) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(this.warmFilter);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  }

  _emitTime() {
    if (typeof this.onTimeUpdate === "function") {
      this.onTimeUpdate(this.currentTime, this.duration, this.getActiveSection());
    }
  }

  _emitState() {
    if (typeof this.onPlayStateChange === "function") {
      this.onPlayStateChange(this.isPlaying);
    }
  }
}

window.LoveAudioEngine = LoveAudioEngine;
