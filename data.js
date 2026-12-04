/**
 * Default configuration & 8-song romantic vinyl playlist
 * You can edit this file directly or customize live from the website drawer.
 */

window.LOVE_ZINE_DEFAULTS = {
  letter: {
    numLeft: "09",
    numRight: "02",
    madeBy: "made with love for you",
    salutation: "ถึง คนเก่งของเค้า,",
    body:
      "ขอบคุณที่เข้ามาเป็นเรื่องราวที่ดีที่สุดในทุกๆ วันเลยนะ เวลาเปิดเพลงไหนที่ฟังแล้วรู้สึกอบอุ่น ก็นึกถึงหน้าเธอทุกที\n" +
      "เลยรวมเพลงพวกนี้ไว้ในจดหมายฉบับนี้ พร้อมเลือกท่อนที่อยากให้เธอได้ฟังมากที่สุดไว้ให้แล้ว — ไม่ว่าจะเหนื่อยหรือดีใจแค่ไหน ก็อยากให้รู้ว่ามีเค้าอยู่ข้างๆ เสมอ รักเธอมากๆ เลยนะ",
    sign: "— จากคนที่รักเธอที่สุด ♥",
    tags: ["our memories", "my handsome boy", "always you"],
    photos: [
      "./assets/photo-1.jpg",
      "./assets/photo-2.jpg",
      "./assets/photo-3.jpg"
    ]
  },

  songs: [
    {
      id: "star-by-my-side",
      title: "Stick By My Side",
      artist: "Side A · Track 01",
      colorWord: "Gold",
      bpm: 82,
      keyRoot: 293.66, // D4
      duration: 112,
      audioSrc: "",
      coverArt: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#e9d8c4"/>
              <stop offset="55%" stop-color="#c9a585"/>
              <stop offset="100%" stop-color="#5e3d2c"/>
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="url(#g1)"/>
          <rect x="18" y="24" width="164" height="54" fill="#f7efe6" opacity="0.9"/>
          <text x="100" y="54" text-anchor="middle" font-family="Georgia, serif" font-size="13" letter-spacing="3" fill="#8b1e1e">FREE DELIVERY</text>
          <rect x="24" y="88" width="152" height="90" rx="4" fill="#3a271f" opacity="0.88"/>
          <circle cx="62" cy="126" r="14" fill="#e5c8ad"/>
          <circle cx="96" cy="118" r="15" fill="#d8b596"/>
          <circle cx="132" cy="124" r="14" fill="#c99f7c"/>
          <path d="M40 176 Q62 142 84 176 M76 176 Q96 134 118 176 M112 176 Q132 142 154 176" fill="#1e1411"/>
          <circle cx="164" cy="36" r="3" fill="#8b1e1e"/>
        </svg>`,
      sections: [
        {
          id: "intro",
          label: "Intro",
          thaiTag: "ท่อนขึ้น",
          startTime: 0,
          endTime: 16,
          chords: [[0, 4, 7, 11], [7, 11, 14, 18], [9, 12, 16, 19], [5, 9, 12, 16]],
          melody: [4, 7, 11, 9, 7, 4, 2, 4],
          lyricHtml: `Warm streetlamps flicker in the <em>evening</em> air<br>Wait for me there, I'm on my <strong>way to you</strong>...`,
          thaiNote: "ท่อนอินโทรอุ่นๆ เหมือนตอนเดินกลับบ้านด้วยกันช่วงค่ำ"
        },
        {
          id: "verse",
          label: "Verse 1",
          thaiTag: "ท่อนเวิร์ส",
          startTime: 16,
          endTime: 44,
          chords: [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]],
          melody: [0, 4, 7, 7, 9, 7, 4, 2, 4, 7, 9, 11, 9, 7, 4, 2],
          lyricHtml: `Walking under <strong>quiet</strong> city lights<br>Every word you say makes my world feel <em>alright</em>`,
          thaiNote: "แค่ได้คุยกับเธอไม่กี่คำ วันธรรมดาก็กลายเป็นวันที่ดีขึ้นมาเลย"
        },
        {
          id: "prechorus",
          label: "Pre-Chorus",
          thaiTag: "ก่อนเข้าฮุค",
          startTime: 44,
          endTime: 64,
          chords: [[5, 9, 12, 16], [7, 11, 14, 18], [4, 7, 11, 14], [9, 12, 16, 19]],
          melody: [7, 9, 11, 12, 14, 12, 11, 9],
          lyricHtml: `No matter how heavy the <em>clouds</em> may grow<br>There is one <strong>simple</strong> truth I always know...`,
          thaiNote: "จังหวะที่ค่อยๆ ส่งความรู้สึกเข้าไปถึงท่อนที่ชอบที่สุด"
        },
        {
          id: "chorus",
          label: "Chorus",
          thaiTag: "ท่อนฮุค",
          startTime: 64,
          endTime: 92,
          chords: [[0, 4, 7, 11], [7, 11, 14, 18], [9, 12, 16, 19], [5, 9, 12, 16]],
          melody: [12, 14, 16, 14, 12, 11, 9, 11, 12, 14, 16, 19, 16, 14, 12, 11],
          lyricHtml: `You're <strong>the star</strong> I <em>look</em> for every night<br>When it's dark, you'll <strong>stick</strong> right <strong>by my side</strong> . . .`,
          thaiNote: "ท่อนฮุค: เธอคือดาวดวงเดียวที่เค้ามองหาในทุกคืนเลยนะ"
        },
        {
          id: "bridge",
          label: "Bridge",
          thaiTag: "ท่อนบริดจ์",
          startTime: 92,
          endTime: 112,
          chords: [[2, 5, 9, 12], [7, 11, 14, 17], [0, 4, 7, 11], [0, 4, 7, 11]],
          melody: [9, 11, 12, 9, 7, 4, 2, 0],
          lyricHtml: `Hold my hand until the <strong>morning</strong> breaks<br>I'll stay with you for <em>every</em> step we take`,
          thaiNote: "ท่อนจบละมุนๆ อยากจับมือเธอไปทุกเช้าเลย"
        }
      ]
    },

    {
      id: "color-blue",
      title: "The Color Blue",
      artist: "Side A · Track 02",
      colorWord: "Blue",
      bpm: 76,
      keyRoot: 261.63, // C4
      duration: 120,
      audioSrc: "",
      coverArt: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="sky2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#c4dbf0"/>
              <stop offset="65%" stop-color="#87acd4"/>
              <stop offset="100%" stop-color="#f2dede"/>
            </radialGradient>
          </defs>
          <rect width="200" height="200" fill="#e8d6d7"/>
          <circle cx="100" cy="100" r="68" fill="#ffffff" opacity="0.88"/>
          <circle cx="100" cy="100" r="52" fill="url(#sky2)"/>
          <ellipse cx="86" cy="94" rx="22" ry="10" fill="#ffffff" opacity="0.65"/>
          <ellipse cx="116" cy="112" rx="18" ry="8" fill="#ffffff" opacity="0.5"/>
          <circle cx="100" cy="100" r="68" fill="none" stroke="#ffffff" stroke-width="6" stroke-dasharray="10 8"/>
        </svg>`,
      sections: [
        {
          id: "intro",
          label: "Intro",
          thaiTag: "ท่อนขึ้น",
          startTime: 0,
          endTime: 16,
          chords: [[0, 4, 7, 11], [5, 9, 12, 16], [2, 5, 9, 12], [7, 11, 14, 17]],
          melody: [7, 11, 12, 11, 7, 4, 7, 9],
          lyricHtml: `Soft clouds drifting past a <em>mirror</em> frame<br>Quietly whispering <strong>your</strong> name...`,
          thaiNote: "เสียงเปียโนอุ่นๆ เปิดตัวเหมือนมองท้องฟ้าสีฟ้าใสหลังฝนตก"
        },
        {
          id: "verse",
          label: "Verse 1",
          thaiTag: "ท่อนเวิร์ส",
          startTime: 16,
          endTime: 44,
          chords: [[0, 4, 7, 11], [4, 7, 11, 14], [5, 9, 12, 16], [7, 11, 14, 17]],
          melody: [4, 7, 9, 7, 4, 2, 0, 2, 4, 7, 9, 11, 9, 7, 4, 2],
          lyricHtml: `Every time you look at me that <strong>way</strong><br>All the grey fades into <em>azure</em> day`,
          thaiNote: "ทุกครั้งที่เธอหันมามอง โลกที่เคยหมองก็สว่างขึ้นทันที"
        },
        {
          id: "prechorus",
          label: "Pre-Chorus",
          thaiTag: "ก่อนเข้าฮุค",
          startTime: 44,
          endTime: 64,
          chords: [[2, 5, 9, 12], [4, 7, 11, 14], [5, 9, 12, 16], [7, 11, 14, 19]],
          melody: [9, 11, 12, 14, 12, 11, 9, 7],
          lyricHtml: `Heartbeat slows whenever you are <em>near</em><br>Nothing left to hide or <strong>fear</strong>`,
          thaiNote: "อยู่ใกล้เธอแล้วใจสงบอย่างบอกไม่ถูกเลย"
        },
        {
          id: "chorus",
          label: "Chorus",
          thaiTag: "ท่อนฮุค",
          startTime: 64,
          endTime: 96,
          chords: [[0, 4, 7, 11], [5, 9, 12, 16], [9, 12, 16, 19], [7, 11, 14, 17]],
          melody: [12, 14, 16, 12, 14, 16, 19, 16, 14, 12, 11, 12, 14, 12, 9, 7],
          lyricHtml: `The <strong>Sun</strong> don't shine when <em>i'm alone</em><br>I <em>lose my mind</em> and i lose control<br>I see <strong>your eyes</strong> look through my soul<br>Don't be <strong>surprised</strong>, this is all I know`,
          thaiNote: "ท่อนฮุคยอดฮิต: ดวงอาทิตย์ไม่ส่องแสงเลยเวลาไม่มีเธอ"
        },
        {
          id: "bridge",
          label: "Bridge",
          thaiTag: "ท่อนบริดจ์",
          startTime: 96,
          endTime: 120,
          chords: [[5, 9, 12, 16], [7, 11, 14, 17], [0, 4, 7, 11], [0, 4, 7, 11]],
          melody: [11, 12, 14, 12, 9, 7, 4, 0],
          lyricHtml: `Painted in the <strong>divine</strong> shade of you<br>My forever color <em>Blue</em>`,
          thaiNote: "ท่อนปิดนุ่มๆ ที่อยากฝากไว้ให้เธอฟังก่อนนอน"
        }
      ]
    },

    {
      id: "really-love-me",
      title: "Always Hoped I'd Find",
      artist: "Side A · Track 03",
      colorWord: "Rose",
      bpm: 74,
      keyRoot: 349.23, // F4
      duration: 116,
      audioSrc: "",
      coverArt: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="roseBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#8b967e"/>
              <stop offset="100%" stop-color="#5d6854"/>
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="url(#roseBg)"/>
          <ellipse cx="100" cy="155" rx="68" ry="44" fill="#d9b29c"/>
          <circle cx="88" cy="96" r="24" fill="#e6b0aa"/>
          <circle cx="116" cy="92" r="22" fill="#d8908a"/>
          <circle cx="100" cy="76" r="20" fill="#f0c7c2"/>
          <circle cx="100" cy="88" r="10" fill="#b45b5b"/>
          <text x="155" y="24" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#f7ece4">easy</text>
        </svg>`,
      sections: [
        {
          id: "intro",
          label: "Intro",
          thaiTag: "ท่อนขึ้น",
          startTime: 0,
          endTime: 16,
          chords: [[0, 4, 7, 11], [2, 5, 9, 12], [5, 9, 12, 16], [7, 11, 14, 17]],
          melody: [4, 7, 9, 7, 4, 5, 4, 0],
          lyricHtml: `Petals resting softly in your <em>hair</em><br>Springtime lingers everywhere...`,
          thaiNote: "ท่อนเริ่มฟีลอบอุ่นเหมือนดอกไม้บานตอนเช้า"
        },
        {
          id: "verse",
          label: "Verse 1",
          thaiTag: "ท่อนเวิร์ส",
          startTime: 16,
          endTime: 44,
          chords: [[0, 4, 7, 11], [9, 12, 16, 19], [2, 5, 9, 12], [7, 11, 14, 17]],
          melody: [0, 2, 4, 7, 9, 7, 4, 2, 4, 5, 7, 9, 7, 5, 4, 2],
          lyricHtml: `Never thought someone could understand<br>Every quiet thing without a <strong>plan</strong>`,
          thaiNote: "ไม่เคยคิดเลยว่าจะมีคนที่เข้าใจเราได้มากขนาดนี้มาก่อน"
        },
        {
          id: "prechorus",
          label: "Pre-Chorus",
          thaiTag: "ก่อนเข้าฮุค",
          startTime: 44,
          endTime: 64,
          chords: [[5, 9, 12, 16], [4, 7, 11, 14], [2, 5, 9, 12], [7, 11, 14, 17]],
          melody: [7, 9, 11, 12, 11, 9, 7, 5],
          lyricHtml: `Even on the days I fall <em>apart</em><br>You still keep me safe inside your <strong>heart</strong>`,
          thaiNote: "แม้ในวันที่เค้าไม่น่ารักเลย เธอก็ยังกอดเค้าไว้เสมอ"
        },
        {
          id: "chorus",
          label: "Chorus",
          thaiTag: "ท่อนฮุค",
          startTime: 64,
          endTime: 94,
          chords: [[0, 4, 7, 11], [5, 9, 12, 16], [7, 11, 14, 17], [0, 4, 7, 11]],
          melody: [9, 12, 14, 12, 9, 7, 9, 12, 14, 16, 14, 12, 9, 7, 4, 0],
          lyricHtml: `You <strong>really</strong>, <em>really</em> <strong>love me</strong><br>You <strong>know me</strong> and <strong>you love me</strong><br>And it's the <strong>kind of</strong> thing I <strong>always</strong> hoped I'd find . . .`,
          thaiNote: "ท่อนฮุค: เธอคือความรักแบบที่เค้าเฝ้าอธิษฐานอยากเจอมาตลอด"
        },
        {
          id: "bridge",
          label: "Bridge",
          thaiTag: "ท่อนบริดจ์",
          startTime: 94,
          endTime: 116,
          chords: [[2, 5, 9, 12], [7, 11, 14, 17], [0, 4, 7, 11], [0, 4, 7, 11]],
          melody: [7, 9, 12, 11, 9, 7, 4, 0],
          lyricHtml: `Easy like a Sunday morning <strong>breeze</strong><br>Loving you comes naturally with <em>ease</em>`,
          thaiNote: "รักเธอได้ง่ายและสบายใจที่สุดเลย"
        }
      ]
    },

    {
      id: "velvet-moon",
      title: "Velvet Midnight",
      artist: "Side B · Track 04",
      colorWord: "Crimson",
      bpm: 70,
      keyRoot: 220.0, // A3
      duration: 110,
      audioSrc: "",
      coverArt: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="crim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#5c0a12"/>
              <stop offset="100%" stop-color="#1f0306"/>
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="url(#crim)"/>
          <circle cx="132" cy="64" r="32" fill="#f9e6e4" opacity="0.92"/>
          <circle cx="144" cy="58" r="28" fill="#41060b"/>
          <path d="M20 155 Q70 120 120 150 T200 135 L200 200 L0 200 Z" fill="#130203"/>
          <circle cx="48" cy="48" r="2" fill="#fce8e8"/>
          <circle cx="82" cy="36" r="1.5" fill="#fce8e8"/>
          <circle cx="66" cy="88" r="2" fill="#fce8e8"/>
        </svg>`,
      sections: [
        {
          id: "intro",
          label: "Intro",
          thaiTag: "ท่อนขึ้น",
          startTime: 0,
          endTime: 14,
          chords: [[0, 3, 7, 10], [5, 8, 12, 15], [3, 7, 10, 14], [7, 10, 14, 17]],
          melody: [7, 10, 12, 10, 7, 3, 5, 7],
          lyricHtml: `Midnight falls in <strong>velvet</strong> red<br>Count the wishes left <em>unsaid</em>...`,
          thaiNote: "ฟีลดึกๆ โรแมนติก ฟังตอนคุยโทรศัพท์กันก่อนนอน"
        },
        {
          id: "verse",
          label: "Verse 1",
          thaiTag: "ท่อนเวิร์ส",
          startTime: 14,
          endTime: 40,
          chords: [[0, 3, 7, 10], [5, 8, 12, 15], [7, 10, 14, 17], [0, 3, 7, 10]],
          melody: [3, 5, 7, 10, 7, 5, 3, 0, 3, 5, 7, 10, 12, 10, 7, 5],
          lyricHtml: `Two AM and your voice on the <em>line</em><br>Softly telling me that <strong>everything's fine</strong>`,
          thaiNote: "ตีสองแล้วแต่ได้ยินเสียงเธอปุ๊บก็หายง่วงทันที"
        },
        {
          id: "prechorus",
          label: "Pre-Chorus",
          thaiTag: "ก่อนเข้าฮุค",
          startTime: 40,
          endTime: 60,
          chords: [[8, 12, 15, 19], [10, 14, 17, 21], [7, 10, 14, 17], [7, 11, 14, 17]],
          melody: [10, 12, 14, 15, 14, 12, 10, 7],
          lyricHtml: `Moonlight paints your silhouette in <em>wine</em><br>Wish I could freeze this <strong>moment</strong> in time`,
          thaiNote: "อยากหยุดเวลาตรงนี้ไว้ให้นานที่สุดเลย"
        },
        {
          id: "chorus",
          label: "Chorus",
          thaiTag: "ท่อนฮุค",
          startTime: 60,
          endTime: 90,
          chords: [[0, 3, 7, 10], [8, 12, 15, 19], [3, 7, 10, 14], [10, 14, 17, 21]],
          melody: [12, 15, 14, 12, 10, 12, 14, 15, 17, 15, 14, 12, 10, 7, 5, 3],
          lyricHtml: `Stay <strong>close</strong> beneath this velvet sky<br>No distance keeps our <em>hearts</em> from flying high`,
          thaiNote: "ท่อนฮุค: ไม่ว่าไกลแค่ไหน ใจเราก็อยู่ใกล้กันเสมอ"
        },
        {
          id: "bridge",
          label: "Bridge",
          thaiTag: "ท่อนบริดจ์",
          startTime: 90,
          endTime: 110,
          chords: [[5, 8, 12, 15], [7, 11, 14, 17], [0, 3, 7, 10], [0, 4, 7, 11]],
          melody: [10, 12, 14, 12, 10, 7, 4, 0],
          lyricHtml: `Sleep tight, my love, till <strong>sunrise</strong> wakes<br>My heart is yours for <em>goodness</em> sake`,
          thaiNote: "ฝันดีนะคนดีของเค้า"
        }
      ]
    },

    {
      id: "paris-rain",
      title: "Rain On Our Window",
      artist: "Side B · Track 05",
      colorWord: "Silver",
      bpm: 80,
      keyRoot: 329.63, // E4
      duration: 108,
      audioSrc: "",
      coverArt: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="200" fill="#cfd6dd"/>
          <rect x="28" y="20" width="144" height="160" fill="#eef2f6" stroke="#66717d" stroke-width="4"/>
          <line x1="100" y1="20" x2="100" y2="180" stroke="#66717d" stroke-width="3"/>
          <line x1="28" y1="100" x2="172" y2="100" stroke="#66717d" stroke-width="3"/>
          <line x1="55" y1="45" x2="48" y2="68" stroke="#8aa0b5" stroke-width="2" stroke-linecap="round"/>
          <line x1="130" y1="55" x2="123" y2="78" stroke="#8aa0b5" stroke-width="2" stroke-linecap="round"/>
          <line x1="78" y1="120" x2="71" y2="145" stroke="#8aa0b5" stroke-width="2" stroke-linecap="round"/>
          <line x1="145" y1="115" x2="138" y2="142" stroke="#8aa0b5" stroke-width="2" stroke-linecap="round"/>
        </svg>`,
      sections: [
        {
          id: "intro",
          label: "Intro",
          thaiTag: "ท่อนขึ้น",
          startTime: 0,
          endTime: 15,
          chords: [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]],
          melody: [11, 9, 7, 4, 7, 9, 11, 12],
          lyricHtml: `Raindrops race down the <em>windowpane</em><br>Coffee steam and a quiet <strong>refrain</strong>`,
          thaiNote: "เสียงฝนตกเบาๆ กับกาแฟอุ่นๆ สองแก้ว"
        },
        {
          id: "verse",
          label: "Verse 1",
          thaiTag: "ท่อนเวิร์ส",
          startTime: 15,
          endTime: 42,
          chords: [[0, 4, 7, 11], [4, 7, 11, 14], [5, 9, 12, 16], [7, 11, 14, 17]],
          melody: [4, 7, 11, 9, 7, 4, 2, 4, 5, 9, 11, 9, 7, 5, 4, 2],
          lyricHtml: `We don't need nowhere fancy to <strong>be</strong><br>A shared umbrella is <em>paradise</em> to me`,
          thaiNote: "ไม่ต้องไปไหนไกล แค่ได้หลบฝนอยู่ด้วยกันก็มีความสุขแล้ว"
        },
        {
          id: "prechorus",
          label: "Pre-Chorus",
          thaiTag: "ก่อนเข้าฮุค",
          startTime: 42,
          endTime: 62,
          chords: [[2, 5, 9, 12], [7, 11, 14, 17], [4, 7, 11, 14], [9, 12, 16, 19]],
          melody: [7, 9, 11, 12, 14, 12, 11, 9],
          lyricHtml: `Your sweater smells like <em>home</em> and grace<br>And every storm turns into a <strong>warm</strong> embrace`,
          thaiNote: "กอดเธออุ่นกว่าอากาศข้างนอกตั้งเยอะเลย"
        },
        {
          id: "chorus",
          label: "Chorus",
          thaiTag: "ท่อนฮุค",
          startTime: 62,
          endTime: 90,
          chords: [[0, 4, 7, 11], [5, 9, 12, 16], [9, 12, 16, 19], [7, 11, 14, 17]],
          melody: [12, 16, 14, 12, 11, 12, 14, 16, 19, 16, 14, 12, 11, 9, 7, 4],
          lyricHtml: `Let it pour outside all <strong>day</strong><br>With your laugh, I'm <em>always</em> okay`,
          thaiNote: "ท่อนฮุค: ฝนจะตกทั้งวันก็ไม่เป็นไร ขอแค่มีเสียงหัวเราะของเธอ"
        },
        {
          id: "bridge",
          label: "Bridge",
          thaiTag: "ท่อนบริดจ์",
          startTime: 90,
          endTime: 108,
          chords: [[5, 9, 12, 16], [7, 11, 14, 17], [0, 4, 7, 11], [0, 4, 7, 11]],
          melody: [9, 11, 12, 9, 7, 4, 2, 0],
          lyricHtml: `Silver skies will clear up <em>soon</em><br>Leaving us our own little <strong>tune</strong>`,
          thaiNote: "ท่อนปิดคลอเสียงฝนที่นุ่มนวลที่สุด"
        }
      ]
    },

    {
      id: "golden-hour",
      title: "Five PM Sunlight",
      artist: "Side B · Track 06",
      colorWord: "Amber",
      bpm: 86,
      keyRoot: 392.0, // G4
      duration: 106,
      audioSrc: "",
      coverArt: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="amber" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#f7c873"/>
              <stop offset="55%" stop-color="#df7a50"/>
              <stop offset="100%" stop-color="#692323"/>
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="url(#amber)"/>
          <circle cx="100" cy="112" r="44" fill="#fff0c9" opacity="0.9"/>
          <path d="M0 148 Q100 132 200 148 L200 200 L0 200 Z" fill="#461414" opacity="0.72"/>
          <text x="100" y="38" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#fff8eb">golden hour</text>
        </svg>`,
      sections: [
        {
          id: "intro",
          label: "Intro",
          thaiTag: "ท่อนขึ้น",
          startTime: 0,
          endTime: 14,
          chords: [[0, 4, 7, 11], [5, 9, 12, 16], [0, 4, 7, 11], [7, 11, 14, 17]],
          melody: [0, 4, 7, 11, 9, 7, 4, 7],
          lyricHtml: `Golden light across your <strong>smile</strong><br>Making every second <em>worthwhile</em>`,
          thaiNote: "แสงแดดห้าโมงเย็นที่ตกกระทบหน้าเธอพอดี"
        },
        {
          id: "verse",
          label: "Verse 1",
          thaiTag: "ท่อนเวิร์ส",
          startTime: 14,
          endTime: 38,
          chords: [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]],
          melody: [4, 7, 9, 11, 9, 7, 4, 2, 0, 4, 7, 9, 7, 4, 2, 0],
          lyricHtml: `Caught a candid photo in the <em>glow</em><br>Of the sweetest person that I <strong>know</strong>`,
          thaiNote: "ชอบแอบถ่ายรูปเธอตอนเผลอที่สุดเลย รู้ตัวไหม"
        },
        {
          id: "prechorus",
          label: "Pre-Chorus",
          thaiTag: "ก่อนเข้าฮุค",
          startTime: 38,
          endTime: 58,
          chords: [[5, 9, 12, 16], [7, 11, 14, 17], [4, 7, 11, 14], [9, 12, 16, 19]],
          melody: [9, 11, 12, 14, 12, 11, 9, 7],
          lyricHtml: `Wait a minute, turn around <em>again</em><br>I'm falling for you over and <strong>over</strong> again`,
          thaiNote: "หันมายิ้มอีกทีได้ไหม เค้าแพ้รอยยิ้มเธออีกแล้ว"
        },
        {
          id: "chorus",
          label: "Chorus",
          thaiTag: "ท่อนฮุค",
          startTime: 58,
          endTime: 86,
          chords: [[0, 4, 7, 11], [7, 11, 14, 17], [9, 12, 16, 19], [5, 9, 12, 16]],
          melody: [12, 14, 16, 19, 16, 14, 12, 14, 16, 14, 12, 11, 9, 7, 4, 7],
          lyricHtml: `You shine brighter than the <strong>five PM</strong> sun<br>Out of billions, baby, <em>you're the only one</em>`,
          thaiNote: "ท่อนฮุค: ต่อให้คนทั้งโลกมีเป็นพันล้าน เธอก็ยังสว่างที่สุดสำหรับเค้า"
        },
        {
          id: "bridge",
          label: "Bridge",
          thaiTag: "ท่อนบริดจ์",
          startTime: 86,
          endTime: 106,
          chords: [[2, 5, 9, 12], [7, 11, 14, 17], [0, 4, 7, 11], [0, 4, 7, 11]],
          melody: [7, 9, 11, 12, 9, 7, 4, 0],
          lyricHtml: `Keep this sunset tucked inside a <strong>frame</strong><br>Forever whispering <em>your</em> name`,
          thaiNote: "เก็บช่วงเวลานี้ไว้ในความทรงจำด้วยกันนะ"
        }
      ]
    },

    {
      id: "sweet-devine",
      title: "Too Devine To Be Mine",
      artist: "Bonus Track · 07",
      colorWord: "Wine",
      bpm: 75,
      keyRoot: 277.18, // C#4
      duration: 114,
      audioSrc: "",
      coverArt: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="200" fill="#faf5f2"/>
          <rect x="16" y="16" width="168" height="168" fill="none" stroke="#7b0b0b" stroke-width="2.5"/>
          <text x="100" y="92" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="22" fill="#7b0b0b">devine</text>
          <text x="100" y="122" text-anchor="middle" font-family="Georgia, serif" font-size="14" letter-spacing="4" fill="#2c2424">[ MINE ]</text>
          <path d="M90 144 C90 136, 100 136, 100 144 C100 136, 110 136, 110 144 C110 153, 100 160, 100 160 C100 160, 90 153, 90 144 Z" fill="#7b0b0b"/>
        </svg>`,
      sections: [
        {
          id: "intro",
          label: "Intro",
          thaiTag: "ท่อนขึ้น",
          startTime: 0,
          endTime: 16,
          chords: [[0, 4, 7, 11], [4, 7, 11, 14], [5, 9, 12, 16], [7, 11, 14, 17]],
          melody: [7, 9, 11, 12, 11, 9, 7, 4],
          lyricHtml: `Pages turning like a <em>love</em> letter<br>Every day with you gets <strong>better</strong>...`,
          thaiNote: "เพลงประจำหน้าปกจดหมายฉบับนี้เลย"
        },
        {
          id: "verse",
          label: "Verse 1",
          thaiTag: "ท่อนเวิร์ส",
          startTime: 16,
          endTime: 44,
          chords: [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]],
          melody: [0, 4, 7, 9, 7, 4, 2, 4, 5, 7, 9, 11, 9, 7, 4, 2],
          lyricHtml: `Still can't believe how <strong>lucky</strong> I became<br>Hearing you softly call my <em>name</em>`,
          thaiNote: "ยังรู้สึกโชคดีทุกวันเลยที่ได้เป็นแฟนเธอ"
        },
        {
          id: "prechorus",
          label: "Pre-Chorus",
          thaiTag: "ก่อนเข้าฮุค",
          startTime: 44,
          endTime: 64,
          chords: [[2, 5, 9, 12], [7, 11, 14, 17], [4, 7, 11, 14], [9, 12, 16, 19]],
          melody: [7, 9, 11, 14, 12, 11, 9, 7],
          lyricHtml: `Like a movie I never want to <em>end</em><br>My lover, my muse, my <strong>best</strong> friend`,
          thaiNote: "เป็นทั้งแฟน ทั้งเพื่อนสนิท และความสบายใจของเค้า"
        },
        {
          id: "chorus",
          label: "Chorus",
          thaiTag: "ท่อนฮุค",
          startTime: 64,
          endTime: 94,
          chords: [[0, 4, 7, 11], [5, 9, 12, 16], [9, 12, 16, 19], [7, 11, 14, 17]],
          melody: [12, 14, 16, 14, 12, 11, 9, 12, 14, 16, 19, 16, 14, 12, 11, 9],
          lyricHtml: `You're too <strong>devine</strong> to just be <em>mine</em><br>Yet here you are, <strong>holding</strong> my heart in time`,
          thaiNote: "ท่อนฮุค: เธอน่ารักเกินกว่าจะเป็นแค่ของเค้าคนเดียว แต่ขอบคุณที่เลือกเค้านะ"
        },
        {
          id: "bridge",
          label: "Bridge",
          thaiTag: "ท่อนบริดจ์",
          startTime: 94,
          endTime: 114,
          chords: [[5, 9, 12, 16], [7, 11, 14, 17], [0, 4, 7, 11], [0, 4, 7, 11]],
          melody: [9, 11, 12, 11, 9, 7, 4, 0],
          lyricHtml: `Signed with a kiss in <strong>burgundy</strong> ink<br>I love you more than you <em>think</em>`,
          thaiNote: "รักมากกว่าที่เธอคิดไว้อีกนะรู้ไหม"
        }
      ]
    },

    {
      id: "forever-month",
      title: "Every Month With You",
      artist: "Bonus Track · 08",
      colorWord: "Blush",
      bpm: 72,
      keyRoot: 311.13, // D#4 / Eb4
      duration: 108,
      audioSrc: "",
      coverArt: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="blush" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f7e3e6"/>
              <stop offset="100%" stop-color="#d49ca4"/>
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="url(#blush)"/>
          <circle cx="100" cy="100" r="56" fill="none" stroke="#7b0b0b" stroke-width="1.5" stroke-dasharray="4 4"/>
          <text x="100" y="96" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="18" fill="#7b0b0b">true love</text>
          <text x="100" y="118" text-anchor="middle" font-family="Georgia, serif" font-size="11" letter-spacing="2" fill="#5e2a2f">PAGE 3 · FINALE</text>
        </svg>`,
      sections: [
        {
          id: "intro",
          label: "Intro",
          thaiTag: "ท่อนขึ้น",
          startTime: 0,
          endTime: 15,
          chords: [[0, 4, 7, 11], [5, 9, 12, 16], [2, 5, 9, 12], [7, 11, 14, 17]],
          melody: [4, 7, 11, 9, 7, 4, 5, 4],
          lyricHtml: `From our very first <em>hello</em><br>To watching all the seasons <strong>glow</strong>...`,
          thaiNote: "ตั้งแต่วันแรกที่คุยกัน จนถึงวันนี้ที่ยังมีกันอยู่"
        },
        {
          id: "verse",
          label: "Verse 1",
          thaiTag: "ท่อนเวิร์ส",
          startTime: 15,
          endTime: 42,
          chords: [[0, 4, 7, 11], [4, 7, 11, 14], [5, 9, 12, 16], [7, 11, 14, 17]],
          melody: [0, 2, 4, 7, 9, 7, 4, 2, 4, 7, 9, 11, 9, 7, 4, 2],
          lyricHtml: `Twelve months fly by when I'm with <strong>you</strong><br>Every ordinary day feels <em>brand new</em>`,
          thaiNote: "เวลาผ่านไปเร็วมากเลยเนอะพอได้อยู่กับเธอ"
        },
        {
          id: "prechorus",
          label: "Pre-Chorus",
          thaiTag: "ก่อนเข้าฮุค",
          startTime: 42,
          endTime: 62,
          chords: [[2, 5, 9, 12], [7, 11, 14, 17], [4, 7, 11, 14], [9, 12, 16, 19]],
          melody: [7, 9, 11, 12, 14, 12, 11, 9],
          lyricHtml: `Here's to a thousand dinners and <em>drives</em><br>And sharing every chapter of our <strong>lives</strong>`,
          thaiNote: "อยากไปกินของอร่อยและขับรถเที่ยวกับเธออีกเป็นพันครั้งเลย"
        },
        {
          id: "chorus",
          label: "Chorus",
          thaiTag: "ท่อนฮุค",
          startTime: 62,
          endTime: 90,
          chords: [[0, 4, 7, 11], [5, 9, 12, 16], [9, 12, 16, 19], [7, 11, 14, 17]],
          melody: [12, 14, 16, 14, 12, 11, 9, 11, 12, 14, 16, 19, 16, 14, 12, 9],
          lyricHtml: `Boy, I'm so in <strong>love</strong> with <em>You</em><br>Nothing in this world feels more <strong>true</strong>`,
          thaiNote: "ท่อนฮุค: รักเธอที่สุดเลย ไม่เคยมั่นใจเรื่องไหนเท่าเรื่องนี้มาก่อน"
        },
        {
          id: "bridge",
          label: "Bridge",
          thaiTag: "ท่อนบริดจ์",
          startTime: 90,
          endTime: 108,
          chords: [[5, 9, 12, 16], [7, 11, 14, 17], [0, 4, 7, 11], [0, 4, 7, 11]],
          melody: [9, 11, 12, 9, 7, 4, 2, 0],
          lyricHtml: `Happy anniversary, my <strong>sweetest</strong> muse<br>In every lifetime, it's <em>you</em> I choose`,
          thaiNote: "ไม่ว่ากี่ครั้ง เค้าก็จะเลือกเธอเหมือนเดิมนะ"
        }
      ]
    }
  ]
};

/**
 * Fallback artistic monochrome film illustrations (if local assets/photo-X.jpg are not present)
 */
window.LOVE_ZINE_FALLBACK_PHOTOS = [
  // Photo 1: Couple warm embrace monochrome illustration
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 440">
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#dedede"/>
          <stop offset="100%" stop-color="#b5b5b5"/>
        </linearGradient>
      </defs>
      <rect width="400" height="440" fill="url(#bg1)"/>
      <circle cx="155" cy="145" r="46" fill="#2e2e2e"/>
      <circle cx="242" cy="162" r="42" fill="#444444"/>
      <path d="M110 130 Q155 88 202 126" fill="#1a1a1a"/>
      <path d="M202 135 Q255 95 292 140 L315 148 L272 152 Z" fill="#181818"/>
      <path d="M68 440 C72 285, 130 225, 200 225 C270 225, 326 285, 336 440 Z" fill="#222"/>
      <path d="M126 440 C138 300, 198 255, 272 272 C305 280, 328 340, 334 440 Z" fill="#ebebeb"/>
      <path d="M122 285 Q195 330 278 275" stroke="#181818" stroke-width="24" fill="none" stroke-linecap="round"/>
      <circle cx="145" cy="154" r="24" fill="#d9d9d9"/>
      <circle cx="230" cy="170" r="23" fill="#cfcfcf"/>
      <path d="M214 166 Q226 178 238 166" stroke="#333" stroke-width="2.5" fill="none"/>
    </svg>
  `),
  // Photo 2: Candid outdoor portrait monochrome illustration
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#d6d6d6"/>
      <rect x="0" y="250" width="400" height="150" fill="#ababab"/>
      <line x1="0" y1="295" x2="400" y2="295" stroke="#8f8f8f" stroke-width="2"/>
      <line x1="0" y1="340" x2="400" y2="340" stroke="#8f8f8f" stroke-width="2"/>
      <circle cx="200" cy="135" r="44" fill="#232323"/>
      <path d="M158 122 Q200 72 242 122 Z" fill="#ececec"/>
      <circle cx="200" cy="144" r="27" fill="#dcdcdc"/>
      <path d="M190 154 Q200 162 210 154" stroke="#2f2f2f" stroke-width="2.5" fill="none"/>
      <path d="M142 320 C145 220, 175 188, 200 188 C225 188, 255 220, 258 320 Z" fill="#2b2b2b"/>
      <path d="M152 320 L132 380 L190 380 L205 320 Z" fill="#171717"/>
      <path d="M248 320 L268 380 L210 380 L195 320 Z" fill="#1e1e1e"/>
    </svg>
  `),
  // Photo 3: Intimate cheek-to-cheek portrait monochrome illustration
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 440">
      <rect width="400" height="440" fill="#2b2b2b"/>
      <circle cx="145" cy="175" r="95" fill="#d8d8d8"/>
      <circle cx="270" cy="215" r="105" fill="#ececec"/>
      <path d="M60 130 Q140 50 220 120" fill="#191919"/>
      <path d="M210 125 Q310 65 375 185 L390 380 L325 380 Z" fill="#141414"/>
      <path d="M235 202 Q255 194 272 204" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M300 202 Q318 194 335 204" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M268 265 Q286 276 304 265" stroke="#444" stroke-width="3" fill="none"/>
    </svg>
  `)
];
