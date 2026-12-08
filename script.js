(() => {
  'use strict';

  // ===================== CONFIG =====================
  const CONFIG = {
    eventDate: '2026-12-13T21:00:00-03:00',
    musicPath: 'assets/Musica/Musica.mp3',
    paperPath: 'assets/Musica/Papel.mp3',
    confettiDuration: 3200,
    confettiCount: 170
  };

  // ===================== ELEMENTS =====================
  const audioToggle = document.getElementById('audioToggle');
  const paperSound = document.getElementById('paperSound');
  const bgMusic = document.getElementById('bgMusic');
  const openSeal = document.getElementById('openSeal');
  const btnBack = document.getElementById('btnBack');
  const envelope = document.getElementById('envelope');
  const envelopeView = document.getElementById('envelopeView');
  const cardView = document.getElementById('cardView');
  const invitationCard = document.getElementById('invitationCard');
  const tapHint = document.getElementById('tapHint');
  const confettiCanvas = document.getElementById('confetti-canvas');
  const countdownMessage = document.getElementById('countdownMessage');

  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');

  // ===================== STATE =====================
  let isOpen = false;
  let isMuted = false;
  let musicStarted = false;
  let confettiRunning = false;
  let confettiFrame = null;
  let confettiTimer = null;
  let countdownTimer = null;
  let revealTimer = null;

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ===================== AUDIO =====================
  function setAudioSources() {
    if (paperSound) paperSound.src = CONFIG.paperPath;
    if (bgMusic) {
      bgMusic.src = CONFIG.musicPath;
      bgMusic.loop = true;
      bgMusic.volume = 0.55;
      bgMusic.preload = 'auto';
    }
    if (paperSound) {
      paperSound.volume = 0.8;
      paperSound.preload = 'auto';
    }
  }

  function safePlay(audioEl) {
    if (!audioEl) return Promise.resolve(false);
    if (isMuted) return Promise.resolve(false);
    const p = audioEl.play();
    if (p && typeof p.then === 'function') {
      return p.then(() => true).catch(() => false);
    }
    return Promise.resolve(true);
  }

  function playPaper() {
    if (!paperSound || isMuted) return;
    try {
      paperSound.currentTime = 0;
    } catch (e) { /* ignore */ }
    safePlay(paperSound);
  }

  function startMusic() {
    if (!bgMusic || isMuted) return;
    if (musicStarted && !bgMusic.paused) return;
    safePlay(bgMusic).then((ok) => {
      if (ok) musicStarted = true;
    });
  }

  function pauseMusic() {
    if (!bgMusic) return;
    bgMusic.pause();
  }

  function syncMuteUI() {
    if (!audioToggle) return;
    audioToggle.classList.toggle('is-muted', isMuted);
    audioToggle.setAttribute('aria-pressed', String(isMuted));
    audioToggle.setAttribute('aria-label', isMuted ? 'Activar música' : 'Silenciar música');
    audioToggle.setAttribute('title', isMuted ? 'Activar música' : 'Silenciar música');
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (bgMusic) bgMusic.muted = isMuted;
    if (paperSound) paperSound.muted = isMuted;
    syncMuteUI();

    if (isMuted) {
      pauseMusic();
    } else {
      // Si ya se abrió la invitación, reanudar/reproducir la música al activar sonido
      if (isOpen) {
        startMusic();
      }
    }
  }

  // ===================== CONFETTI =====================
  function resizeConfetti() {
    if (!confettiCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = Math.floor(window.innerWidth * dpr);
    confettiCanvas.height = Math.floor(window.innerHeight * dpr);
    const ctx = confettiCanvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function stopConfetti() {
    if (confettiFrame) {
      cancelAnimationFrame(confettiFrame);
      confettiFrame = null;
    }
    confettiRunning = false;
    if (confettiCanvas) {
      const ctx = confettiCanvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  function launchConfetti() {
    if (!confettiCanvas || confettiRunning || prefersReducedMotion()) return;
    const ctx = confettiCanvas.getContext('2d');
    if (!ctx) return;

    resizeConfetti();
    confettiRunning = true;

    const colors = ['#e598b0', '#f4c4d7', '#9e3b5b', '#f7e3a1', '#f2a7c3', '#fff3f7', '#e8c96a', '#d77a9a'];
    const W = window.innerWidth;
    const H = window.innerHeight;
    const pieces = [];
    const count = Math.min(CONFIG.confettiCount, 180);

    for (let i = 0; i < count; i++) {
      pieces.push({
        x: Math.random() * W,
        y: -20 - Math.random() * H * 0.6,
        w: 6 + Math.random() * 8,
        h: 8 + Math.random() * 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.18,
        vx: (Math.random() - 0.5) * 2.2,
        vy: 2.2 + Math.random() * 3.2,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.01 + Math.random() * 0.02,
        swayAmp: 0.6 + Math.random() * 1.4,
        opacity: 0.75 + Math.random() * 0.25,
        shape: Math.random() > 0.25 ? 'rect' : 'circle'
      });
    }

    const start = performance.now();
    const duration = CONFIG.confettiDuration;

    function draw(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, W, H);

      let active = 0;
      for (let i = 0; i < pieces.length; i++) {
        const p = pieces[i];
        p.sway += p.swaySpeed;
        p.x += p.vx + Math.sin(p.sway) * p.swayAmp;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.vy += 0.005; // leve gravedad
        p.vx *= 0.995;

        // fade out suave al final
        let alpha = p.opacity;
        const fadeStart = duration * 0.6;
        if (elapsed > fadeStart) {
          alpha = p.opacity * Math.max(0, 1 - (elapsed - fadeStart) / (duration - fadeStart));
        }

        if (p.y < H + 40 && alpha > 0.02) {
          active++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * 0.55);
          }
          ctx.restore();
        }
      }

      if (elapsed < duration + 800 && active > 0) {
        confettiFrame = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, W, H);
        confettiRunning = false;
        confettiFrame = null;
      }
    }

    confettiFrame = requestAnimationFrame(draw);
  }

  // ===================== OPEN / RESET ENVELOPE =====================
  function openEnvelope() {
    if (isOpen) return;
    isOpen = true;

    if (openSeal) {
      openSeal.setAttribute('aria-expanded', 'true');
      openSeal.classList.add('is-opening');
    }
    if (tapHint) {
      tapHint.classList.add('is-hidden');
    }
    if (envelope) {
      envelope.classList.add('is-open');
    }

    playPaper();
    startMusic();

    if (!prefersReducedMotion()) {
      confettiTimer = window.setTimeout(() => {
        confettiTimer = null;
        launchConfetti();
      }, 450);
    }

    const revealDelay = prefersReducedMotion() ? 100 : 950;
    revealTimer = window.setTimeout(revealCard, revealDelay);
  }

  function revealCard() {
    if (!cardView || !envelopeView) return;

    cardView.classList.add('is-visible');
    cardView.setAttribute('aria-hidden', 'false');
    envelopeView.classList.add('is-leaving');

    const hideDelay = prefersReducedMotion() ? 0 : 700;
    revealTimer = window.setTimeout(() => {
      envelopeView.classList.add('is-hidden');
      envelopeView.setAttribute('aria-hidden', 'true');
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      requestAnimationFrame(() => {
        cardView.classList.add('is-active');
      });
    }, hideDelay);
  }

  function resetToEnvelope() {
    if (!isOpen) return;
    isOpen = false;

    if (revealTimer) {
      window.clearTimeout(revealTimer);
      revealTimer = null;
    }
    if (confettiTimer) {
      window.clearTimeout(confettiTimer);
      confettiTimer = null;
    }
    stopConfetti();

    // Ocultar carta y mostrar sobre
    if (cardView) {
      cardView.classList.remove('is-active', 'is-visible');
      cardView.setAttribute('aria-hidden', 'true');
    }
    if (envelopeView) {
      envelopeView.classList.remove('is-hidden', 'is-leaving');
      envelopeView.setAttribute('aria-hidden', 'false');
    }

    // Resetear estado visual del sobre/sello
    if (envelope) envelope.classList.remove('is-open');
    if (openSeal) {
      openSeal.classList.remove('is-opening');
      openSeal.setAttribute('aria-expanded', 'false');
    }
    if (tapHint) tapHint.classList.remove('is-hidden');

    // Resetear audio de papel para permitir repetir
    if (paperSound) {
      try { paperSound.pause(); paperSound.currentTime = 0; } catch (e) { /* ignore */ }
    }

    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  // ===================== COUNTDOWN =====================
  function pad2(n) {
    return String(Math.max(0, n)).padStart(2, '0');
  }

  function updateCountdown() {
    if (!cdDays || !cdHours || !cdMins || !cdSecs) return;
    const target = new Date(CONFIG.eventDate).getTime();
    const now = Date.now();
    let diff = target - now;

    if (diff <= 0) {
      cdDays.textContent = '00';
      cdHours.textContent = '00';
      cdMins.textContent = '00';
      cdSecs.textContent = '00';
      if (countdownMessage) countdownMessage.textContent = '¡Hoy es el gran día! 🎉';
      if (countdownTimer) {
        window.clearInterval(countdownTimer);
        countdownTimer = null;
      }
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    cdDays.textContent = pad2(days);
    cdHours.textContent = pad2(hours);
    cdMins.textContent = pad2(mins);
    cdSecs.textContent = pad2(secs);
  }

  function startCountdown() {
    updateCountdown();
    countdownTimer = window.setInterval(updateCountdown, 1000);
  }

  // ===================== EVENTS =====================
  function bindEvents() {
    if (openSeal) {
      openSeal.addEventListener('click', openEnvelope);
    }
    if (btnBack) {
      btnBack.addEventListener('click', resetToEnvelope);
    }
    if (audioToggle) {
      audioToggle.addEventListener('click', toggleMute);
    }

    // Recalcular canvas si rota la pantalla mientras corre confeti
    window.addEventListener('resize', () => {
      if (confettiRunning) resizeConfetti();
    });

    // Pausar música si la pestaña se oculta, reanudar si vuelve (y no está muteada)
    document.addEventListener('visibilitychange', () => {
      if (!bgMusic) return;
      if (document.hidden) {
        if (!bgMusic.paused) bgMusic.pause();
      } else if (isOpen && !isMuted && musicStarted) {
        safePlay(bgMusic);
      }
    });
  }

  // ===================== INIT =====================
  function init() {
    setAudioSources();
    syncMuteUI();
    bindEvents();
    startCountdown();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
