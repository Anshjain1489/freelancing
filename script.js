/* ==========================================================================
   CONFIG — Edit couple details, event times, music volume, and venue here
   ========================================================================== */
const CONFIG = {
  couple: {
    bride: 'Nikita Jain',
    groom: 'Siddhartha Jain',
    shortNames: 'Siddhartha & Nikita',
    monogram: 'S & N'
  },

  // Countdown target: 13 Dec 2026, 3:00 PM IST (+05:30)
  countdownTargetISO: '2026-12-13T15:00:00+05:30',

  // Background music settings
  musicVolume: 0.6,     // Target volume (0.0 to 1.0)
  musicFadeMs: 2000,    // Fade-in duration in milliseconds

  // Falling petals count (kept lightweight for low-end mobile devices)
  petalCount: 15,

  // Venue details
  venue: {
    name: 'Shree Darshanodaya Digamber Jain Atishay Kshetra, Thubon Ji',
    fullAddress:
      'Shree Darshanodaya Digamber Jain Atishay Kshetra, Thubon Ji, Thobon, Madhya Pradesh 473446',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=24.668964252894128,78.00426017482059'
  },

  // Events used to generate the downloadable .ics calendar file (2 hours each)
  events: [
    {
      id: 'haldi-2026',
      title: 'Siddhartha & Nikita Wedding — Haldi',
      startIST: '2026-12-13T15:00:00+05:30',
      durationHours: 2,
      description: 'Haldi ceremony for Siddhartha & Nikita.'
    },
    {
      id: 'ring-sangeet-2026',
      title: 'Siddhartha & Nikita Wedding — Ring & Sangeet',
      startIST: '2026-12-13T20:00:00+05:30',
      durationHours: 2,
      description: 'Ring ceremony and Sangeet evening.'
    },
    {
      id: 'chandan-2026',
      title: 'Siddhartha & Nikita Wedding — Chandan',
      startIST: '2026-12-14T08:00:00+05:30',
      durationHours: 2,
      description: 'Chandan ceremony.'
    },
    {
      id: 'barat-reception-2026',
      title: 'Siddhartha & Nikita Wedding — Barat & Reception',
      startIST: '2026-12-14T11:00:00+05:30',
      durationHours: 2,
      description: 'Barat welcome and wedding reception.'
    },
    {
      id: 'panigrahan-2026',
      title: 'Siddhartha & Nikita Wedding — Panigrahan Sanskar',
      startIST: '2026-12-14T16:00:00+05:30',
      durationHours: 2,
      description: 'Panigrahan Sanskar (wedding ceremony).'
    }
  ],

  whatsappShareText:
    'You are warmly invited to the wedding of Siddhartha & Nikita, 13 & 14 December 2026'
};

/* ==========================================================================
   TRANSLATIONS (English & Hindi Devanagari)
   ========================================================================== */
const TRANSLATIONS = {
  en: {
    pageTitle: 'Siddhartha & Nikita — Wedding Invitation (13 & 14 December 2026)',
    langBtnText: 'हिन्दी',
    langBtnAria: 'Switch language to Hindi',
    musicPlayAria: 'Play background music',
    musicPauseAria: 'Pause background music',

    introPretitle: 'Shubh Vivah Invitation',
    coupleShort: CONFIG.couple.shortNames,
    introCardDate: '13 & 14 Dec 2026',
    monogram: CONFIG.couple.monogram,
    openButton: 'Tap to open invitation',

    heroBlessing:
      'With the divine blessings of Lord Mahavir and our beloved elders, the Singhai Parivar welcomes you',
    brideFirst: 'Nikita',
    andWord: 'and',
    groomFirst: 'Siddhartha',
    heroDatePlace: '13 & 14 December 2026 · Thubon Ji, Madhya Pradesh',
    countdownCaption: 'Counting down to the celebrations',
    unitDays: 'Days',
    unitHours: 'Hours',
    unitMinutes: 'Minutes',
    unitSeconds: 'Seconds',
    countdownStarted: 'The wedding celebrations have begun!',

    storyKicker: 'A Journey of Grace',
    storyTitle: 'Our Story',
    chapter1Num: 'Chapter I',
    chapter1Title: 'How we met',
    chapter1Text:
      'Two paths crossed gently when destiny decided it was time. What began as a simple introduction soon grew into endless conversations, shared smiles, and a quiet comfort that felt like home.',
    chapter2Num: 'Chapter II',
    chapter2Title: 'Falling in love',
    chapter2Text:
      'In the little moments between busy days, we found laughter, patience, and an effortless understanding. Every shared dream brought our hearts a step closer together.',
    chapter3Num: 'Chapter III',
    chapter3Title: 'Our families say yes',
    chapter3Text:
      'With warm hearts and joyful blessings, both families came together to celebrate our bond—turning our promise to one another into a cherished union of traditions and love.',
    chapter4Num: 'Chapter IV',
    chapter4Title: 'Forever begins',
    chapter4Text:
      'Now, surrounded by everyone we hold dear, we step hand in hand into a lifetime of companionship, gratitude, and joy—and we cannot wait to begin this chapter with your blessings.',

    celebrationsKicker: 'Wedding Itinerary',
    celebrationsTitle: 'Celebrations',
    day1Badge: 'Day One',
    day1Title: 'Sunday, 13 December',
    eventHaldi: 'Haldi',
    timeHaldi: '3:00 PM',
    eventSangeet: 'Ring & Sangeet',
    timeSangeet: '8:00 PM',
    day2Badge: 'Day Two',
    day2Title: 'Monday, 14 December',
    eventChandan: 'Chandan',
    timeChandan: '8:00 AM',
    eventBarat: 'Barat & Reception',
    timeBarat: '11:00 AM',
    eventPanigrahan: 'Panigrahan Sanskar',
    timePanigrahan: '4:00 PM',

    venueKicker: 'All Events At',
    venueTitle: 'Venue',
    venueName: 'Shree Darshanodaya Digamber Jain Atishay Kshetra, Thubon Ji',
    venueAddress: 'Thobon, Madhya Pradesh 473446',
    getDirections: 'Get directions',
    addToCalendar: 'Add to calendar',
    calendarDownloaded: 'Calendar file downloaded',

    familyKicker: 'Singhai Parivar',
    familyTitle: 'Invitation & Family',
    familyLead:
      'With immense joy and happiness, we invite you to celebrate the wedding of our beloved Siddhartha & Nikita.',
    familyBlessingsHeading: 'With love and blessings from',
    fam1: 'Mr. Ravindra Kumar Jain',
    fam2: 'Mrs. Aabha Singhai',
    fam3: 'Mr. Rajesh Kumar Jain',
    fam4: 'Mrs. Sudha Jain',
    fam5: 'Mr. Narendra Kumar Jain',
    fam6: 'Mrs. Sadhana Jain',
    fam7: 'Mr. Arvind Kumar Jain',
    fam8: 'Mrs. Chanchal Jain',
    fam9: 'Mr. Nishank Jain',
    fam10: 'Mrs. Shakshi Jain',
    fam11: 'Samay Jain',
    fam12: 'Ansh Jain',
    fam13: 'Dheera Jain',
    fam14: '& the entire Singhai Parivar',
    familyNote:
      "Join us for two days filled with music, masti, laughter, delicious food and beautiful memories! Your presence and blessings will make our celebrations even more special! Can't wait to celebrate together!",

    travelKicker: 'Reaching Thubon Ji',
    travelTitle: 'Travel & Stay',
    travelTrainTitle: 'Train',
    travelTrainDesc: 'Ashoknagar Railway Station (ANGR) is the nearest station.',
    travelAirTitle: 'Air',
    travelAirDesc: 'Bhopal or Gwalior airport, then continue by road.',
    travelBusTitle: 'Bus',
    travelBusDesc: 'Local and regional buses via Ashoknagar and Chanderi.',
    travelStayTitle: 'Stay',
    travelStayDesc:
      'The kshetra has a dharmshala. Nearby Chanderi hotels: The Silk Route Resort, Hotel Modi Palace, Shrikunj, Hotel Mahaveer Palace, MPT.',
    travelParkingTitle: 'Parking',
    travelParkingDesc:
      'On-site parking, with wheelchair-accessible entrance and parking.',
    kshetraLabel: 'Kshetra',
    dharmshalaLabel: 'Dharmshala',

    footerCallHeading: 'For any questions, please call',
    contactSanjay: 'Mr. Sanjay Modi',
    contactSiddhartha: 'Siddhartha Jain',
    shareWhatsApp: 'Share on WhatsApp',
    footerSignoff: 'Siddhartha & Nikita · 13 & 14 December 2026'
  },

  hi: {
    pageTitle: 'सिद्धार्थ एवं निकिता — शुभ विवाह निमंत्रण (13 एवं 14 दिसम्बर 2026)',
    langBtnText: 'English',
    langBtnAria: 'भाषा अंग्रेजी में बदलें',
    musicPlayAria: 'पार्श्व संगीत चलाएं',
    musicPauseAria: 'पार्श्व संगीत रोकें',

    introPretitle: 'शुभ विवाह निमंत्रण',
    coupleShort: 'सिद्धार्थ एवं निकिता',
    introCardDate: '13 एवं 14 दिसम्बर 2026',
    monogram: 'सि & नि',
    openButton: 'निमंत्रण खोलें',

    heroBlessing:
      'भगवान महावीर एवं हमारे पूज्य बड़ों के दिव्य आशीर्वाद के साथ, सिंघई परिवार आपका हार्दिक स्वागत करता है',
    brideFirst: 'निकिता',
    andWord: 'एवं',
    groomFirst: 'सिद्धार्थ',
    heroDatePlace: '13 एवं 14 दिसम्बर 2026 · थूबोन जी, मध्य प्रदेश',
    countdownCaption: 'शुभ उत्सव की उलटी गिनती',
    unitDays: 'दिन',
    unitHours: 'घंटे',
    unitMinutes: 'मिनट',
    unitSeconds: 'सेकंड',
    countdownStarted: 'विवाह समारोह का शुभारंभ हो चुका है!',

    storyKicker: 'प्रेम और स्नेह का सफ़र',
    storyTitle: 'हमारी कहानी',
    chapter1Num: 'अध्याय १',
    chapter1Title: 'हमारी पहली मुलाक़ात',
    chapter1Text:
      'जब नियति ने समय तय किया, तब दो राहें सहजता से आ मिलीं। एक सरल परिचय से शुरू हुई बात धीरे-धीरे अनगिनत संवादों, मुस्कानों और अपनेपन के एक शांत एहसास में बदल गई।',
    chapter2Num: 'अध्याय २',
    chapter2Title: 'प्यार का सफ़र',
    chapter2Text:
      'व्यस्त दिनों के बीच के छोटे-छोटे पलों में हमने हँसी, धैर्य और एक सहज समझ को पाया। हर साझा सपना हमारे दिलों को एक कदम और करीब ले आया।',
    chapter3Num: 'अध्याय ३',
    chapter3Title: 'परिवारों की सहमति',
    chapter3Text:
      'स्नेह भरे हृदयों और मंगलमय आशीर्वाद के साथ दोनों परिवार इस बंधन का उत्सव मनाने एकत्र हुए—और हमारे आपसी वादे को परंपराओं व प्रेम के पावन संगम का रूप दिया।',
    chapter4Num: 'अध्याय ४',
    chapter4Title: 'नए जीवन की शुरुआत',
    chapter4Text:
      'अब अपने सभी प्रियजनों के बीच, हम हाथ थामे जीवन भर के साथ, कृतज्ञता और आनंद की राह पर कदम रख रहे हैं—और आपके आशीर्वाद से इस नए अध्याय की शुरुआत करने को उत्सुक हैं।',

    celebrationsKicker: 'मांगलिक कार्यक्रम',
    celebrationsTitle: 'उत्सव एवं रस्में',
    day1Badge: 'पहला दिन',
    day1Title: 'रविवार, 13 दिसम्बर',
    eventHaldi: 'हल्दी',
    timeHaldi: 'दोपहर 3:00 बजे',
    eventSangeet: 'सगाई एवं संगीत',
    timeSangeet: 'रात्रि 8:00 बजे',
    day2Badge: 'दूसरा दिन',
    day2Title: 'सोमवार, 14 दिसम्बर',
    eventChandan: 'चंदन',
    timeChandan: 'प्रातः 8:00 बजे',
    eventBarat: 'बारात एवं स्वागत समारोह',
    timeBarat: 'प्रातः 11:00 बजे',
    eventPanigrahan: 'पाणिग्रहण संस्कार',
    timePanigrahan: 'सायं 4:00 बजे',

    venueKicker: 'सभी कार्यक्रम स्थल',
    venueTitle: 'विवाह स्थल',
    venueName: 'श्री दर्शनोदय दिगम्बर जैन अतिशय क्षेत्र, थूबोन जी',
    venueAddress: 'थोबोन, मध्य प्रदेश 473446',
    getDirections: 'दिशा-निर्देश देखें',
    addToCalendar: 'कैलेंडर में जोड़ें',
    calendarDownloaded: 'कैलेंडर फ़ाइल डाउनलोड हो गई',

    familyKicker: 'सिंघई परिवार',
    familyTitle: 'स्नेहिल आमंत्रण एवं परिवार',
    familyLead:
      'अत्यंत हर्ष एवं उल्लास के साथ, हम आपको हमारे प्रिय सिद्धार्थ एवं निकिता के शुभ विवाह समारोह में सम्मिलित होने के लिए स्नेहिल आमंत्रण देते हैं।',
    familyBlessingsHeading: 'स्नेह एवं आशीर्वाद सहित',
    fam1: 'श्री रवीन्द्र कुमार जैन',
    fam2: 'श्रीमती आभा सिंघई',
    fam3: 'श्री राजेश कुमार जैन',
    fam4: 'श्रीमती सुधा जैन',
    fam5: 'श्री नरेन्द्र कुमार जैन',
    fam6: 'श्रीमती साधना जैन',
    fam7: 'श्री अरविन्द कुमार जैन',
    fam8: 'श्रीमती चंचल जैन',
    fam9: 'श्री निशांक जैन',
    fam10: 'श्रीमती साक्षी जैन',
    fam11: 'समय जैन',
    fam12: 'अंश जैन',
    fam13: 'धीरा जैन',
    fam14: 'एवं समस्त सिंघई परिवार',
    familyNote:
      'संगीत, मस्ती, हँसी-ठिठोली, स्वादिष्ट व्यंजनों और खूबसूरत यादों से भरे इन दो दिनों में हमारे साथ शामिल हों! आपकी उपस्थिति और आशीर्वाद हमारे उत्सव को और भी खास बना देंगे। आप सभी के साथ इस खुशी को मनाने का बेसब्री से इंतज़ार है!',

    travelKicker: 'थूबोन जी कैसे पहुँचें',
    travelTitle: 'यात्रा एवं आवास',
    travelTrainTitle: 'रेल मार्ग',
    travelTrainDesc: 'अशोकनगर रेलवे स्टेशन (ANGR) निकटतम स्टेशन है।',
    travelAirTitle: 'वायु मार्ग',
    travelAirDesc: 'भोपाल या ग्वालियर हवाई अड्डा, उसके बाद सड़क मार्ग से पहुँचें।',
    travelBusTitle: 'बस सेवा',
    travelBusDesc: 'अशोकनगर और चंदेरी के रास्ते स्थानीय एवं क्षेत्रीय बसें उपलब्ध हैं।',
    travelStayTitle: 'आवास व्यवस्था',
    travelStayDesc:
      'क्षेत्र में धर्मशाला की सुविधा है। पास के चंदेरी होटल: द सिल्क रूट रिज़ॉर्ट, होटल मोदी पैलेस, श्रीकुंज, होटल महावीर पैलेस, एमपीटी।',
    travelParkingTitle: 'पार्किंग',
    travelParkingDesc:
      'स्थल पर पार्किंग उपलब्ध है, साथ ही व्हीलचेयर-सुलभ प्रवेश द्वार और पार्किंग की सुविधा भी है।',
    kshetraLabel: 'क्षेत्र कार्यालय',
    dharmshalaLabel: 'धर्मशाला',

    footerCallHeading: 'किसी भी जानकारी के लिए कृपया कॉल करें',
    contactSanjay: 'श्री संजय मोदी',
    contactSiddhartha: 'सिद्धार्थ जैन',
    shareWhatsApp: 'WhatsApp पर साझा करें',
    footerSignoff: 'सिद्धार्थ एवं निकिता · 13 एवं 14 दिसम्बर 2026'
  }
};

/* ==========================================================================
   APPLICATION STATE & INITIALIZATION
   ========================================================================== */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentLang = 'en';
  let hasOpened = false;
  let isMusicPlaying = false;
  let fadeRafId = null;

  // DOM References
  const audioEl = document.getElementById('bg-music');
  const introOverlay = document.getElementById('intro-overlay');
  const envelopeTrigger = document.getElementById('envelope-trigger');
  const openInviteBtn = document.getElementById('open-invite-btn');
  const musicToggleBtn = document.getElementById('music-toggle');
  const langToggleBtn = document.getElementById('lang-toggle');
  const heroSection = document.getElementById('hero');
  const petalsLayer = document.getElementById('petals-layer');
  const directionsBtn = document.getElementById('directions-btn');
  const addCalendarBtn = document.getElementById('add-calendar-btn');
  const calendarBtnText = document.getElementById('calendar-btn-text');
  const whatsappShareBtn = document.getElementById('whatsapp-share-btn');

  // Countdown DOM References
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');
  const countdownLiveMsg = document.getElementById('countdown-live-msg');
  const prevCountdown = { days: '', hours: '', minutes: '', seconds: '' };

  /* ------------------------------------------------------------------------
     1. AUDIO & OPENING ENVELOPE SEQUENCE
     ------------------------------------------------------------------------ */
  function fadeAudioVolume(targetVol, durationMs) {
    if (!audioEl) return;
    if (fadeRafId) cancelAnimationFrame(fadeRafId);

    const startVol = audioEl.volume || 0;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      // Smooth ease-out volume ramp
      const eased = 1 - Math.pow(1 - progress, 2);
      try {
        audioEl.volume = Math.min(1, Math.max(0, startVol + (targetVol - startVol) * eased));
      } catch (_) {
        // iOS Safari treats audio.volume as read-only; ignore gracefully
      }
      if (progress < 1 && isMusicPlaying) {
        fadeRafId = requestAnimationFrame(step);
      }
    }

    fadeRafId = requestAnimationFrame(step);
  }

  function updateMusicButton() {
    if (!musicToggleBtn) return;
    const t = TRANSLATIONS[currentLang];
    musicToggleBtn.classList.toggle('is-playing', isMusicPlaying);
    musicToggleBtn.setAttribute('aria-pressed', String(isMusicPlaying));
    musicToggleBtn.setAttribute(
      'aria-label',
      isMusicPlaying ? t.musicPauseAria : t.musicPlayAria
    );
  }

  function startMusicOnUserTap() {
    if (!audioEl) return;
    try {
      audioEl.loop = true;
      audioEl.volume = 0;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            isMusicPlaying = true;
            updateMusicButton();
            fadeAudioVolume(CONFIG.musicVolume, CONFIG.musicFadeMs);
          })
          .catch(() => {
            // Audio failed or blocked — page still opens normally
            isMusicPlaying = false;
            updateMusicButton();
          });
      } else {
        isMusicPlaying = !audioEl.paused;
        updateMusicButton();
        if (isMusicPlaying) fadeAudioVolume(CONFIG.musicVolume, CONFIG.musicFadeMs);
      }
    } catch (_) {
      isMusicPlaying = false;
      updateMusicButton();
    }
  }

  function toggleMusic() {
    if (!audioEl) return;
    if (isMusicPlaying) {
      if (fadeRafId) cancelAnimationFrame(fadeRafId);
      audioEl.pause();
      isMusicPlaying = false;
      updateMusicButton();
    } else {
      try {
        audioEl.loop = true;
        audioEl.volume = CONFIG.musicVolume;
        const p = audioEl.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            isMusicPlaying = true;
            updateMusicButton();
          }).catch(() => {
            isMusicPlaying = false;
            updateMusicButton();
          });
        } else {
          isMusicPlaying = true;
          updateMusicButton();
        }
      } catch (_) {
        isMusicPlaying = false;
        updateMusicButton();
      }
    }
  }

  function openInvitation() {
    if (hasOpened) return;
    hasOpened = true;

    // Start music immediately inside the tap gesture handler
    startMusicOnUserTap();

    if (prefersReducedMotion) {
      finishIntroTransition();
      return;
    }

    // 1. Open envelope flap & slide card upward
    introOverlay.classList.add('is-opening');

    // 2. Fade out intro overlay after card slides up
    setTimeout(() => {
      introOverlay.classList.add('is-fading');
    }, 950);

    // 3. Reveal main invitation, music button & hero animations
    setTimeout(finishIntroTransition, 1520);
  }

  function finishIntroTransition() {
    introOverlay.hidden = true;
    document.body.classList.remove('intro-locked');

    if (musicToggleBtn) {
      musicToggleBtn.hidden = false;
      requestAnimationFrame(() => {
        musicToggleBtn.classList.add('is-visible');
      });
    }

    if (heroSection) {
      heroSection.classList.add('is-revealed');
    }
  }

  if (openInviteBtn) {
    openInviteBtn.addEventListener('click', openInvitation);
  }
  if (envelopeTrigger) {
    envelopeTrigger.addEventListener('click', openInvitation);
    envelopeTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openInvitation();
      }
    });
  }
  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleMusic);
  }

  /* ------------------------------------------------------------------------
     2. LANGUAGE TOGGLE (English <-> Hindi Devanagari)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang;
    const t = TRANSLATIONS[lang];

    document.documentElement.lang = lang;
    document.title = t.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    if (langToggleBtn) {
      const labelEl = langToggleBtn.querySelector('.lang-label');
      if (labelEl) labelEl.textContent = t.langBtnText;
      langToggleBtn.setAttribute('aria-label', t.langBtnAria);
      langToggleBtn.setAttribute('aria-pressed', String(lang === 'hi'));
    }

    updateMusicButton();
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'hi' : 'en');
    });
  }

  /* ------------------------------------------------------------------------
     3. FALLING PETALS LAYER (Inline SVG, pauses when tab is hidden)
     ------------------------------------------------------------------------ */
  function createFallingPetals() {
    if (!petalsLayer || prefersReducedMotion) return;

    const palette = ['#f6dfe1', '#d49aa4', '#f2cfd4'];
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < CONFIG.petalCount; i++) {
      const wrapper = document.createElement('div');
      wrapper.className = 'petal';

      const leftPct = ((i * 7 + (i % 3) * 11) % 94) + 3;
      const duration = 12 + (i % 5) * 1.8;
      const delay = -((i * 1.35) % duration);
      const drift = (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 9);
      const size = 14 + (i % 3) * 4;
      const color = palette[i % palette.length];
      const alpha = (0.42 + (i % 3) * 0.1).toFixed(2);

      wrapper.style.setProperty('--petal-x', `${leftPct}%`);
      wrapper.style.setProperty('--petal-dur', `${duration}s`);
      wrapper.style.setProperty('--petal-delay', `${delay}s`);
      wrapper.style.setProperty('--petal-drift', `${drift}px`);
      wrapper.style.setProperty('--petal-alpha', alpha);

      wrapper.innerHTML =
        `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">` +
        `<path d="M12 2 C17 6, 20 12, 16 18 C14 21, 10 21, 8 18 C4 12, 7 6, 12 2 Z" fill="${color}" />` +
        `</svg>`;

      fragment.appendChild(wrapper);
    }

    petalsLayer.appendChild(fragment);

    document.addEventListener('visibilitychange', () => {
      petalsLayer.classList.toggle('petals-paused', document.hidden);
    });
  }

  /* ------------------------------------------------------------------------
     4. SCROLL REVEAL (IntersectionObserver, runs once per section)
     ------------------------------------------------------------------------ */
  function setupScrollReveal() {
    const sections = document.querySelectorAll('.reveal-section');
    if (!sections.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      sections.forEach((sec) => sec.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     5. LIVE COUNTDOWN TIMER (IST +05:30)
     ------------------------------------------------------------------------ */
  function padTwo(num) {
    return String(num).padStart(2, '0');
  }

  function updateDigit(el, key, valueStr) {
    if (!el || prevCountdown[key] === valueStr) return;
    prevCountdown[key] = valueStr;
    el.textContent = valueStr;

    if (!prefersReducedMotion) {
      el.classList.remove('is-ticking');
      // Force reflow so the flip/fade animation replays cleanly on digit change
      void el.offsetWidth;
      el.classList.add('is-ticking');
    }
  }

  function startCountdown() {
    const targetMs = Date.parse(CONFIG.countdownTargetISO);
    if (Number.isNaN(targetMs)) return;

    function tick() {
      const diffMs = targetMs - Date.now();
      if (diffMs <= 0) {
        updateDigit(cdDays, 'days', '00');
        updateDigit(cdHours, 'hours', '00');
        updateDigit(cdMinutes, 'minutes', '00');
        updateDigit(cdSeconds, 'seconds', '00');
        if (countdownLiveMsg) countdownLiveMsg.hidden = false;
        return;
      }

      const totalSec = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;

      updateDigit(cdDays, 'days', padTwo(days));
      updateDigit(cdHours, 'hours', padTwo(hours));
      updateDigit(cdMinutes, 'minutes', padTwo(minutes));
      updateDigit(cdSeconds, 'seconds', padTwo(seconds));
    }

    tick();
    setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------------
     6. VENUE DIRECTIONS & .ICS CALENDAR FILE DOWNLOAD
     ------------------------------------------------------------------------ */
  function toIcsUtcString(date) {
    return (
      date.getUTCFullYear() +
      padTwo(date.getUTCMonth() + 1) +
      padTwo(date.getUTCDate()) +
      'T' +
      padTwo(date.getUTCHours()) +
      padTwo(date.getUTCMinutes()) +
      padTwo(date.getUTCSeconds()) +
      'Z'
    );
  }

  function escapeIcsText(str) {
    return String(str)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  function buildIcsContent() {
    const dtStamp = toIcsUtcString(new Date());
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Siddhartha & Nikita Wedding//Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];

    CONFIG.events.forEach((ev) => {
      const start = new Date(ev.startIST);
      const end = new Date(start.getTime() + ev.durationHours * 60 * 60 * 1000);
      lines.push(
        'BEGIN:VEVENT',
        `UID:${ev.id}@siddhartha-nikita-2026`,
        `DTSTAMP:${dtStamp}`,
        `DTSTART:${toIcsUtcString(start)}`,
        `DTEND:${toIcsUtcString(end)}`,
        `SUMMARY:${escapeIcsText(ev.title)}`,
        `LOCATION:${escapeIcsText(CONFIG.venue.fullAddress)}`,
        `DESCRIPTION:${escapeIcsText(ev.description)}`,
        'END:VEVENT'
      );
    });

    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }

  function downloadWeddingCalendar() {
    const icsData = buildIcsContent();
    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'siddhartha-nikita-wedding.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    if (calendarBtnText) {
      calendarBtnText.textContent = TRANSLATIONS[currentLang].calendarDownloaded;
      setTimeout(() => {
        calendarBtnText.textContent = TRANSLATIONS[currentLang].addToCalendar;
      }, 2600);
    }
  }

  if (directionsBtn) {
    directionsBtn.href = CONFIG.venue.directionsUrl;
  }
  if (addCalendarBtn) {
    addCalendarBtn.addEventListener('click', downloadWeddingCalendar);
  }

  /* ------------------------------------------------------------------------
     7. WHATSAPP SHARE BUTTON
     ------------------------------------------------------------------------ */
  function setupWhatsAppShare() {
    if (!whatsappShareBtn) return;
    const shareMessage = `${CONFIG.whatsappShareText} ${window.location.href}`;
    whatsappShareBtn.href = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  applyLanguage('en');
  createFallingPetals();
  setupScrollReveal();
  startCountdown();
  setupWhatsAppShare();
})();
