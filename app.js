/* ==========================================================================
   Wedding Invitation Application Logic
   Reads all editable content from window.INVITE_CONFIG (config.js)
   ========================================================================== */

(function () {
  const cfg = window.INVITE_CONFIG || {};
  const couple = cfg.couple || {};
  const nikah = cfg.nikkah || {};
  const reception = cfg.reception || {};
  const texts = cfg.texts || {};
  const media = cfg.media || {};

  const $ = (id) => document.getElementById(id);
  const pad2 = (n) => String(n).padStart(2, '0');

  // --------------------------------------------------------------------------
  // 1. Populate Content from config.js
  // --------------------------------------------------------------------------
  if (cfg.pageTitle) document.title = cfg.pageTitle;

  $('cover-mono-left').textContent = couple.monogramLeft || 'Z';
  $('cover-mono-right').textContent = couple.monogramRight || 'A';
  $('cover-groom').textContent = couple.coverGroom || 'ZEESHAN NEYAZ';
  $('cover-connector').textContent = couple.coverConnector || 'weds';
  $('cover-bride').textContent = couple.coverBride || 'AREEBAH AHMED';
  $('cover-dates').textContent = couple.coverDates || '29.12.2026 & 01.01.2027';

  $('cover-ar-1').textContent = texts.coverArabicLine1 || '';
  $('cover-ar-2').textContent = texts.coverArabicLine2 || '';
  $('cover-translation').textContent = texts.coverTranslation || '';

  if (media.coverBg) $('cover-bg').src = media.coverBg;

  $('main-message').textContent = texts.mainMessage || '';
  $('ayah-ar').textContent = texts.ayahArabic || '';
  $('ayah-en').textContent = texts.ayahTranslation ? `“${texts.ayahTranslation}”` : '';

  $('groom-name').textContent = couple.groomName || 'Zeeshan Neyaz';
  const groomParentsEl = $('groom-parents');
  if (couple.groomParents) {
    groomParentsEl.textContent = couple.groomParents;
  } else {
    groomParentsEl.style.display = 'none';
  }

  const phoneWrap = $('groom-phone-wrap');
  if (couple.phoneDisplay) {
    const a = document.createElement('a');
    a.href = `tel:${couple.phoneTel || couple.phoneDisplay}`;
    a.textContent = `Phone: ${couple.phoneDisplay}`;
    phoneWrap.appendChild(a);
  } else {
    phoneWrap.style.display = 'none';
  }

  $('bride-name').textContent = couple.brideName || 'Areebah Ahmed';
  const brideParentsEl = $('bride-parents');
  if (couple.brideParents) {
    brideParentsEl.textContent = couple.brideParents;
  } else {
    brideParentsEl.style.display = 'none';
  }

  // --------------------------------------------------------------------------
  // 2. Date Formatting & Ceremonies
  // --------------------------------------------------------------------------
  const nikahDate = new Date(nikah.isoDate || '2026-12-29T15:30:00+05:30');
  const recDate = new Date(reception.isoDate || '2027-01-01T20:00:00+05:30');
  const tzOpts = { timeZone: 'Asia/Kolkata' };

  const fmtDayNum = (d) => pad2(Number(d.toLocaleDateString('en-US', { ...tzOpts, day: 'numeric' })));
  const fmtWeekday = (d) => d.toLocaleDateString('en-US', { ...tzOpts, weekday: 'long' });
  const fmtMonthYear = (d) => d.toLocaleDateString('en-US', { ...tzOpts, month: 'long', year: 'numeric' });
  const fmtFullDate = (d) => d.toLocaleDateString('en-US', { ...tzOpts, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const fmtTime = (d) => d.toLocaleTimeString('en-US', { ...tzOpts, hour: 'numeric', minute: '2-digit', hour12: true });

  // Nikah
  $('nikah-title').textContent = nikah.title || 'Nikah';
  $('nikah-day-num').textContent = fmtDayNum(nikahDate);
  $('nikah-weekday').textContent = fmtWeekday(nikahDate);
  $('nikah-month-year').textContent = fmtMonthYear(nikahDate);
  $('nikah-time').textContent = nikah.timeText || 'After Asr Jamat';
  $('nikah-venue').textContent = nikah.venue || '';
  $('nikah-city').textContent = nikah.city || '';

  const nikahMap = nikah.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([nikah.venue, nikah.city].filter(Boolean).join(', '))}`;
  $('nikah-map-link').href = nikahMap;

  // Reception / Walima
  $('reception-title').textContent = reception.title || 'Reception';
  $('reception-subtitle').textContent = reception.subtitle || 'Taam-e-Walima';
  $('reception-day-num').textContent = fmtDayNum(recDate);
  $('reception-weekday').textContent = fmtWeekday(recDate);
  $('reception-month-year').textContent = fmtMonthYear(recDate);
  const recTimeText = `Dinner · ${fmtTime(recDate)} Onwards`;
  $('reception-time').textContent = recTimeText;
  $('reception-venue').textContent = reception.venue || '';
  $('reception-address').textContent = reception.address || '';

  const recMap = reception.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([reception.venue, reception.address].filter(Boolean).join(', '))}`;
  $('reception-map-link').href = recMap;

  // Save the Date Ledger
  $('ledger-nikah-title').textContent = nikah.title || 'Nikah';
  $('ledger-nikah-date').textContent = fmtFullDate(nikahDate);
  $('ledger-nikah-time').textContent = nikah.timeText || 'After Asr Jamat';
  $('ledger-nikah-place').textContent = [nikah.venue, nikah.city].filter(Boolean).join(', ');

  $('ledger-rec-title').textContent = reception.title || 'Reception';
  $('ledger-rec-date').textContent = fmtFullDate(recDate);
  $('ledger-rec-time').textContent = `${fmtTime(recDate)} Onwards`;
  $('ledger-rec-place').textContent = [reception.venue, reception.address].filter(Boolean).join(' · ');

  // Countdown & Closing
  $('countdown-heading').textContent = texts.countdownHeading || 'Counting Down to the Nikah';
  $('countdown-sub').textContent = `${fmtFullDate(nikahDate)} · ${nikah.timeText || 'After Asr Jamat'}`;
  $('rsvp-heading').textContent = texts.rsvpHeading || 'RSVP';
  $('rsvp-message').textContent = texts.rsvpMessage || '';
  $('closing-names').textContent = couple.shortNames || 'Zeeshan & Areebah';

  // --------------------------------------------------------------------------
  // 3. Calendar Links (Google Calendar + .ics)
  // --------------------------------------------------------------------------
  const toUtcStamp = (d) =>
    `${d.getUTCFullYear()}${pad2(d.getUTCMonth() + 1)}${pad2(d.getUTCDate())}T${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}${pad2(d.getUTCSeconds())}Z`;

  const escIcs = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');

  function bindCalendar(gcalId, icsId, ev) {
    const end = new Date(ev.start.getTime() + 3 * 60 * 60 * 1000);
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: ev.title,
      dates: `${toUtcStamp(ev.start)}/${toUtcStamp(end)}`,
      details: ev.details,
      location: ev.location,
    });
    $(gcalId).href = `https://www.google.com/calendar/render?${params.toString()}`;

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//WeddingInvitation//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${ev.uid}`,
      `DTSTAMP:${toUtcStamp(new Date())}`,
      `DTSTART:${toUtcStamp(ev.start)}`,
      `DTEND:${toUtcStamp(end)}`,
      `SUMMARY:${escIcs(ev.title)}`,
      `DESCRIPTION:${escIcs(ev.details)}`,
      `LOCATION:${escIcs(ev.location)}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    $(icsId).href = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
  }

  bindCalendar('nikah-gcal', 'nikah-ics', {
    title: nikah.calendarTitle || 'Nikah — Zeeshan & Areebah',
    start: nikahDate,
    location: [nikah.venue, nikah.city].filter(Boolean).join(', '),
    details: nikah.calendarDetails || '',
    uid: 'zeeshan-areebah-nikah@local',
  });

  bindCalendar('reception-gcal', 'reception-ics', {
    title: reception.calendarTitle || 'Walima — Zeeshan & Areebah',
    start: recDate,
    location: [reception.venue, reception.address].filter(Boolean).join(', '),
    details: reception.calendarDetails || '',
    uid: 'zeeshan-areebah-walima@local',
  });

  // Dropdown toggles
  document.querySelectorAll('.cal-dropdown').forEach((wrap) => {
    const btn = wrap.querySelector('.cal-trigger');
    const menu = wrap.querySelector('.cal-menu');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      document.querySelectorAll('.cal-menu').forEach((m) => (m.hidden = true));
      document.querySelectorAll('.cal-trigger').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      menu.hidden = !willOpen;
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.cal-menu').forEach((m) => (m.hidden = true));
    document.querySelectorAll('.cal-trigger').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  });

  // --------------------------------------------------------------------------
  // 4. Responsive Background Image (Desktop vs Mobile)
  // --------------------------------------------------------------------------
  const bgImg = $('page-bg-img');
  const mqMobile = window.matchMedia('(max-width: 767px)');
  function updateBg() {
    const desk = media.pageBgDesktop || media.pageBg || '/images/bg-desktop.jpg';
    const mob = media.pageBgMobile || media.pageBg || '/images/bg-mobile.jpg';
    bgImg.src = mqMobile.matches ? mob : desk;
  }
  updateBg();
  mqMobile.addEventListener('change', updateBg);

  // --------------------------------------------------------------------------
  // 5. Audio Control
  // --------------------------------------------------------------------------
  const audio = $('bg-audio');
  const audioBtn = $('audio-toggle');
  const audioLabel = $('audio-label');
  if (media.audio) audio.src = media.audio;

  function setAudioUI(playing) {
    audioBtn.classList.toggle('is-playing', playing);
    audioBtn.setAttribute('aria-pressed', String(playing));
    audioLabel.textContent = playing ? 'Playing' : 'Muted';
  }

  audioBtn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().then(() => setAudioUI(true)).catch(() => setAudioUI(false));
    } else {
      audio.pause();
      setAudioUI(false);
    }
  });

  // --------------------------------------------------------------------------
  // 6. Falling Photorealistic Rose Petals (Original Smooth 2D Fall)
  // --------------------------------------------------------------------------
  function spawnPetals() {
    const layer = $('petals-layer');
    if (!layer || layer.children.length > 0) return;
    const petalAssets = [
      '/images/petal-1.webp',
      '/images/petal-2.webp',
      '/images/petal-3.webp',
      '/images/petal-4.webp',
    ];
    for (let i = 0; i < 12; i++) {
      const size = 18 + (i % 4) * 4;
      const el = document.createElement('div');
      el.className = 'petal';
      el.style.width = `${size}px`;
      el.style.left = `${(i * 67 + 9) % 94 + 3}%`;
      el.style.setProperty('--dx', `${((i * 17 + 9) % 48) * (i % 2 === 0 ? 1 : -1)}px`);
      el.style.setProperty('--dr', `${(i % 2 === 0 ? 190 : -190) + ((i * 23) % 120)}deg`);
      el.style.setProperty('--dur', `${8 + (i % 5) * 1.2}s`);
      el.style.setProperty('--del', `${(i * 0.85) % 8}s`);

      const img = document.createElement('img');
      img.src = petalAssets[i % petalAssets.length];
      img.alt = '';
      img.decoding = 'async';
      el.appendChild(img);
      layer.appendChild(el);
    }
  }

  // --------------------------------------------------------------------------
  // 7. Live Nikah Countdown
  // --------------------------------------------------------------------------
  function updateCountdown() {
    const diff = Math.max(0, nikahDate.getTime() - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    $('cd-days').textContent = pad2(days);
    $('cd-hours').textContent = pad2(hours);
    $('cd-mins').textContent = pad2(mins);
    $('cd-secs').textContent = pad2(secs);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // --------------------------------------------------------------------------
  // 8. Style All Inline Numerals with Bodoni Moda Bold
  // --------------------------------------------------------------------------
  function formatInlineNumerals() {
    const selectors = [
      '.cover-dates',
      '.date-month',
      '.date-time',
      '.venue-address',
      '.broadsheet-sub',
      '.ledger-date',
      '.ledger-time',
      '.ledger-place',
    ];
    selectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        const text = el.textContent;
        if (!/\d/.test(text)) return;
        const frag = document.createDocumentFragment();
        let last = 0;
        text.replace(/\d+(?:[.:]\d+)*/g, (match, offset) => {
          if (offset > last) frag.appendChild(document.createTextNode(text.slice(last, offset)));
          const span = document.createElement('span');
          span.className = 'num-bodoni';
          span.textContent = match;
          frag.appendChild(span);
          last = offset + match.length;
        });
        if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
        el.textContent = '';
        el.appendChild(frag);
      });
    });
  }
  formatInlineNumerals();

  // --------------------------------------------------------------------------
  // 9. Cover Gate Reveal & Scroll Observer
  // --------------------------------------------------------------------------
  const coverGate = $('cover-gate');
  const mainEl = $('invitation-main');
  const openBtn = $('open-invite-btn');

  requestAnimationFrame(() => {
    setTimeout(() => coverGate.classList.add('is-ready'), 80);
  });

  function initScrollReveals() {
    const targets = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => entry.target.classList.add('is-visible'), delay);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => io.observe(el));
  }

  openBtn.addEventListener('click', () => {
    coverGate.classList.add('is-leaving');
    mainEl.classList.remove('is-hidden');
    spawnPetals();
    initScrollReveals();

    if (media.audio) {
      audio.play().then(() => setAudioUI(true)).catch(() => setAudioUI(false));
    }

    setTimeout(() => {
      coverGate.style.display = 'none';
    }, 850);
  });
})();
