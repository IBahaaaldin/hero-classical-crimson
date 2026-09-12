/**
 * Hero 3: Classical Crimson Edition
 * Interactive Script for Bahaa Mohammed's Portfolio
 */

(function () {
  'use strict';

  // --- Slide Data (Mode Switching) ---
  const SLIDES = [
    {
      step: 0,
      title: 'ENGINEERING',
      descriptor: 'HIGH VELOCITY · MARKETPLACES · AI SYSTEMS',
      narrativeEn: "Bahaa Mohammed is an architectural product engineer based in Dubai. Combining deep full-stack architecture with production AI engineering, he designs and ships scalable marketplace ecosystems like CarzUAE (12.4k users), Designers Puzzle (1.8M AED/mo), and 26+ resilient client platforms across the Emirates.",
      narrativeAr: "بهاء محمد مهندس منتجات برمجية في دبي. يجمع بين البنية التحتية البرمجية المتكاملة وهندسة الذكاء الاصطناعي، لتصميم وإطلاق منصات ضخمة مثل CarzUAE (أكثر من 12.4 ألف مستخدم)، وديزاينرز بازل (1.8 مليون درهم شهرياً)، وأكثر من 26 منصة عملاء عبر الإمارات.",
      ctaTextEn: "Explore Production Systems",
      ctaTextAr: "استكشف الأنظمة البرمجية",
      ctaNoteEn: "CarzUAE · Designers Puzzle · Cloud Escrow",
      ctaNoteAr: "كارز الإمارات · ديزاينرز بازل · الدفع الآمن",
      targetModal: "platforms"
    },
    {
      step: 1,
      title: 'PLATFORMS',
      descriptor: 'SCALABLE MARKETPLACES · MULTI-VENDOR COMMERCE',
      narrativeEn: "Engineering full-lifecycle digital marketplaces from low-latency search indices to high-stakes escrow transactions. Specialized in handling multi-vendor payouts, verified identity verification, and real-time dealer workflows with sub-second performance.",
      narrativeAr: "هندسة أسواق رقمية متكاملة بدءاً من محركات البحث فائقة السرعة وحتى أنظمة الدفع المشروط والضمان المالي المعقدة، مع معالجة تدفقات التجار والعملاء في أجزاء من الثانية.",
      ctaTextEn: "Inspect Live Marketplaces",
      ctaTextAr: "معاينة الأسواق الحية",
      ctaNoteEn: "12,400+ Active Users · AED 1.8M/mo",
      ctaNoteAr: "أكثر من 12,400 مستخدم · 1.8 مليون درهم شهرياً",
      targetModal: "platforms"
    },
    {
      step: 2,
      title: 'VELOCITY',
      descriptor: 'AI-AUGMENTED PIPELINES · 5X-10X PRODUCT DELIVERY',
      narrativeEn: "Harnessing autonomous coding agent swarms, automated testing harnesses, and multi-model LLM architectures to ship robust production platforms in days. Delivering enterprise-grade reliability and zero-drift TypeScript architecture at unprecedented pace.",
      narrativeAr: "تسخير أسراب وكلاء الذكاء الاصطناعي المستقلين وأنظمة الاختبار المؤتمتة لإطلاق منصات إنتاجية متينة خلال أيام، مع الحفاظ على أعلى معايير الجودة والاستقرار.",
      ctaTextEn: "Discover AI Superpower",
      ctaTextAr: "اكتشف قوة الذكاء الاصطناعي",
      ctaNoteEn: "Autonomous Agents · Automated Verification",
      ctaNoteAr: "وكلاء مستقلون · اختبارات وتحقق مؤتمت",
      targetModal: "ai"
    }
  ];

  let currentSlideIndex = 0;
  let isArabic = false;

  // DOM References
  const titleMainWord = document.getElementById('titleMainWord');
  const titleDescriptor = document.getElementById('titleDescriptor');
  const crimsonNarrative = document.getElementById('crimsonNarrative');
  const ctaPrimaryText = document.getElementById('ctaPrimaryText');
  const btnExploreWorks = document.getElementById('btnExploreWorks');
  const btnStep1 = document.getElementById('btnStep1');
  const btnStep2 = document.getElementById('btnStep2');
  const btnStep3 = document.getElementById('btnStep3');
  const progressFill = document.getElementById('progressFill');
  const rail2Fill = document.querySelector('.rail-2 .progress-bar-fill');
  const btnLangToggle = document.getElementById('btnLangToggle');
  const langTag = document.getElementById('langTag');
  const langName = document.getElementById('langName');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const sideDrawer = document.getElementById('sideDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const sculptureWrapper = document.getElementById('sculptureWrapper');
  const primaryCircle = document.getElementById('primaryCircle');

  // Audio Synthesizer (Web Audio API for rich atmospheric ambient sound)
  const btnAudioToggle = document.getElementById('btnAudioToggle');
  const audioLbl = document.getElementById('audioLbl');
  let audioCtx = null;
  let isAudioPlaying = false;
  let synthNodes = [];

  function initAudio() {
    if (audioCtx) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    } catch (e) {
      console.warn('Web Audio API not supported', e);
    }
  }

  function startAmbientSynth() {
    initAudio();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    // Warm deep pad chords (Crimson Classical noir ambience)
    const freqs = [65.41, 98.00, 130.81, 196.00]; // C2, G2, C3, G3
    const masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.01, audioCtx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 3);
    masterGain.connect(audioCtx.destination);

    synthNodes = freqs.map((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320 + i * 80, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.25, audioCtx.currentTime);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      osc.start();
      return { osc, gain, masterGain };
    });

    isAudioPlaying = true;
    btnAudioToggle.classList.add('playing');
    audioLbl.textContent = isArabic ? 'الصوت التفاعلي: يعمل' : 'Ambient Audio: Active';
  }

  function stopAmbientSynth() {
    if (!synthNodes.length) return;
    synthNodes.forEach(({ osc, masterGain }) => {
      try {
        masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1);
        setTimeout(() => osc.stop(), 1000);
      } catch (e) {}
    });
    synthNodes = [];
    isAudioPlaying = false;
    btnAudioToggle.classList.remove('playing');
    audioLbl.textContent = isArabic ? 'الصوت التفاعلي: مغلق' : 'Ambient Audio: Off';
  }

  if (btnAudioToggle) {
    btnAudioToggle.addEventListener('click', () => {
      if (isAudioPlaying) {
        stopAmbientSynth();
      } else {
        startAmbientSynth();
      }
    });
  }

  // --- Slide Update Routine ---
  function setSlide(index) {
    if (index < 0 || index >= SLIDES.length) return;
    currentSlideIndex = index;
    const slide = SLIDES[index];

    // Animate title and narrative out then in
    titleMainWord.style.opacity = '0';
    titleMainWord.style.transform = 'translateY(12px)';
    crimsonNarrative.style.opacity = '0';

    setTimeout(() => {
      titleMainWord.textContent = slide.title;
      titleDescriptor.textContent = slide.descriptor;
      crimsonNarrative.textContent = isArabic ? slide.narrativeAr : slide.narrativeEn;
      ctaPrimaryText.textContent = isArabic ? slide.ctaTextAr : slide.ctaTextEn;

      // Update button modal target
      btnExploreWorks.setAttribute('data-modal', slide.targetModal);
      ctaPrimaryText.setAttribute('data-modal', slide.targetModal);

      titleMainWord.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
      titleMainWord.style.opacity = '1';
      titleMainWord.style.transform = 'translateY(0)';
      crimsonNarrative.style.transition = 'opacity 0.4s ease';
      crimsonNarrative.style.opacity = '1';
    }, 180);

    // Update Pagination indicators
    [btnStep1, btnStep2, btnStep3].forEach((btn, i) => {
      if (btn) {
        if (i === index) btn.classList.add('active');
        else btn.classList.remove('active');
      }
    });

    if (progressFill && rail2Fill) {
      if (index === 0) {
        progressFill.style.width = '100%';
        rail2Fill.style.width = '0%';
      } else if (index === 1) {
        progressFill.style.width = '100%';
        rail2Fill.style.width = '100%';
      } else {
        progressFill.style.width = '100%';
        rail2Fill.style.width = '100%';
      }
    }

    // Subtle sculptural tilt reaction
    if (sculptureWrapper) {
      const tilts = [0, -3, 2];
      const scales = [1, 1.02, 0.99];
      sculptureWrapper.style.transform = `rotate(${tilts[index]}deg) scale(${scales[index]})`;
    }
  }

  // Step button click listeners
  if (btnStep1) btnStep1.addEventListener('click', () => setSlide(0));
  if (btnStep2) btnStep2.addEventListener('click', () => setSlide(1));
  if (btnStep3) btnStep3.addEventListener('click', () => setSlide(2));

  // --- Language Toggle Routine ---
  function toggleLanguage() {
    isArabic = !isArabic;
    document.body.classList.toggle('lang-ar', isArabic);
    document.body.classList.toggle('lang-en', !isArabic);
    document.documentElement.setAttribute('dir', isArabic ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', isArabic ? 'ar' : 'en');

    if (langTag) langTag.textContent = isArabic ? 'EN' : 'AR';
    if (langName) langName.textContent = isArabic ? 'English' : 'العربية';

    // Translate all elements with data-en and data-ar
    document.querySelectorAll('[data-en][data-ar]').forEach((el) => {
      el.textContent = isArabic ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });

    setSlide(currentSlideIndex);

    if (btnAudioToggle) {
      audioLbl.textContent = isAudioPlaying 
        ? (isArabic ? 'الصوت التفاعلي: يعمل' : 'Ambient Audio: Active')
        : (isArabic ? 'الصوت التفاعلي: مغلق' : 'Ambient Audio: Off');
    }
  }

  if (btnLangToggle) {
    btnLangToggle.addEventListener('click', toggleLanguage);
  }

  // --- Drawer Menu ---
  function openDrawer() {
    sideDrawer.classList.add('open');
    sideDrawer.setAttribute('aria-hidden', 'false');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    sideDrawer.classList.remove('open');
    sideDrawer.setAttribute('aria-hidden', 'true');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  // --- Modals Engine ---
  function openModal(modalId) {
    const modal = document.getElementById(`modal-${modalId}`);
    if (modal) {
      closeDrawer();
      modal.showModal();
    }
  }

  function closeModal(modal) {
    modal.close();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-modal]');
    if (trigger) {
      e.preventDefault();
      const modalId = trigger.getAttribute('data-modal');
      openModal(modalId);
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      const modal = closeBtn.closest('dialog');
      if (modal) closeModal(modal);
    }
  });

  // Close modal when clicking backdrop
  document.querySelectorAll('.portfolio-modal').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      const rect = modal.getBoundingClientRect();
      const isInDialog = (
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width
      );
      // If clicked outside card container
      if (e.target === modal) {
        modal.close();
      }
    });
  });

  // --- Keyboard Shortcuts (Esc to close, 1/2/3 for slides) ---
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      document.querySelectorAll('.portfolio-modal[open]').forEach(m => m.close());
    } else if (e.key === '1') {
      setSlide(0);
    } else if (e.key === '2') {
      setSlide(1);
    } else if (e.key === '3') {
      setSlide(2);
    }
  });

  // --- Subtle Parallax on Mouse Move ---
  const card = document.getElementById('crimsonCard');
  if (card && window.matchMedia('(pointer: fine)').matches) {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      if (sculptureWrapper) {
        sculptureWrapper.style.transform = `translate(${x * -16}px, ${y * -10}px)`;
      }
      if (primaryCircle) {
        primaryCircle.style.transform = `translate(calc(-50% + ${x * 20}px), calc(-50% + ${y * 15}px))`;
      }
    });

    card.addEventListener('mouseleave', () => {
      if (sculptureWrapper) {
        sculptureWrapper.style.transform = 'translate(0px, 0px)';
      }
      if (primaryCircle) {
        primaryCircle.style.transform = 'translate(0, -50%)';
      }
    });
  }

  // Initialize
  setSlide(0);
})();
