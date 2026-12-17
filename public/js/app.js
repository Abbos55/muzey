/**
 * Muzeycha Main App & UI Controller
 * Manages 10 Themes, 5 Mascots (Boy, Girl, Robot, Penguin, Bear),
 * 3-Room Minimap Radar, Camera Flip, POV Toggle, Snapshot, and Photo Reactions.
 */

window.addEventListener('error', (e) => {
  console.error("Muzeycha runtime error:", e);
  const loading = document.getElementById('loading-screen');
  if (loading) {
    loading.classList.add('fade-out');
    setTimeout(() => { if (loading.parentNode) loading.parentNode.removeChild(loading); }, 400);
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('canvas-container');
  const joystickZone = document.getElementById('joystick-zone');
  const btnSound = document.getElementById('btn-sound');
  const photosCountBadge = document.getElementById('photos-count-badge');
  const btnEditMuseum = document.getElementById('btn-edit-museum');
  const btnShare = document.getElementById('btn-share');
  const loadingScreen = document.getElementById('loading-screen');
  const toastMsg = document.getElementById('toast-msg');

  // Quick Action HUD Buttons
  const btnPovToggle = document.getElementById('btn-pov-toggle');
  const btnCameraFlip = document.getElementById('btn-camera-flip');
  const btnAutoTour = document.getElementById('btn-auto-tour');
  const btnSnapshot = document.getElementById('btn-snapshot');
  const btnSettings = document.getElementById('btn-settings');
  const settingsDrawer = document.getElementById('settings-drawer');

  // Minimap
  const minimapCanvas = document.getElementById('minimap-canvas');
  const minimapCtx = minimapCanvas ? minimapCanvas.getContext('2d') : null;

  // Modals
  const editorModal = document.getElementById('editor-modal');
  const closeEditorBtn = document.getElementById('close-editor-btn');
  const shareModal = document.getElementById('share-modal');
  const closeShareBtn = document.getElementById('close-share-btn');
  const photoLightbox = document.getElementById('photo-lightbox');
  const closeLightboxBtn = document.getElementById('close-lightbox-btn');
  const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
  const lightboxNextBtn = document.getElementById('lightbox-next-btn');
  const btnLightboxLike = document.getElementById('btn-lightbox-like');
  const lightboxLikesCount = document.getElementById('lightbox-likes-count');

  const resolveMediaPath = (url) => {
    if (!url || typeof url !== 'string') return url;
    return url.replace(/^\/(assets|uploads)\//, '$1/');
  };

  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  };

  const STORAGE_KEY = 'muzeycha_saved_config_v1';
  const isLocalBackend = ['localhost', '127.0.0.1'].includes(window.location.hostname);

  // Fetch initial config (backend on localhost, or static config.json / localStorage on GitHub Pages)
  let config = null;
  if (isLocalBackend) {
    try {
      const res = await fetch('/api/config');
      if (res.ok) {
        config = await res.json();
      }
    } catch (e) {}
  }

  if (!config || !config.photos) {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.photos)) {
          config = parsed;
        }
      }
    } catch (e) {}
  }

  if (!config || !config.photos) {
    try {
      const res = await fetch('config.json');
      if (res.ok) {
        config = await res.json();
      }
    } catch (e) {
      console.log('Using default config');
    }
  }

  if (!config || !config.photos) {
    config = {
      title: "Muzeycha — Sevgilim uchun",
      theme: "marry-me",
      mascot: "boy",
      music: "assets/muzeycha.mp3",
      marry_me_text: "MARRY ME",
      photos: Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        src: `assets/photos/photo_${i + 1}.jpg`,
        title: `Esdalik #${i + 1}`,
        description: "Eng go'zal xotiralarimizdan biri",
        date: "2026",
        likes: 12 + i * 3
      }))
    };
  }

  config.music = resolveMediaPath(config.music || 'assets/muzeycha.mp3');
  config.photos.forEach((p) => {
    if (p && p.src) p.src = resolveMediaPath(p.src);
  });
  if (config.title) {
    document.title = config.title;
  }

  let currentPhotoIndex = 0;

  const btnBack = document.getElementById('btn-back');
  if (btnBack) {
    btnBack.addEventListener('click', () => {
      showToast("Muzeycha");
    });
  }

  const onboardingGuide = document.getElementById('onboarding-guide');
  if (onboardingGuide) {
    onboardingGuide.classList.remove('fade-out');
    onboardingGuide.style.opacity = '1';
    // Sahifa ochilganda 10 sekund tursin, keyin asta yo'qolib ko'rinmasin
    setTimeout(() => {
      onboardingGuide.classList.add('fade-out');
      setTimeout(() => {
        onboardingGuide.style.display = 'none';
      }, 1200);
    }, 10000);
  }

  const showToast = (text) => {
    toastMsg.textContent = text;
    toastMsg.classList.add('show');
    setTimeout(() => toastMsg.classList.remove('show'), 2600);
  };

  const audio = new MuseumAudio(config.music || 'assets/muzeycha.mp3');

  const world = new MuseumWorld(
    container,
    config,
    (index) => openLightbox(index),
    (visited, total) => updateProgress(visited, total),
    audio,
    (type, details) => handleInteractiveOpen(type, details),
    (type, label, icon) => handleProximityChange(type, label, icon)
  );

  const joystick = new VirtualJoystick(joystickZone, {
    onMove: (vec) => world.setJoystickVector(vec),
    onEnd: () => world.setJoystickVector({ x: 0, y: 0 })
  });

  // Sound Toggle
  btnSound.addEventListener('click', () => {
    const isPlaying = audio.toggle();
    if (isPlaying) {
      btnSound.classList.add('playing');
      btnSound.innerHTML = `
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
        </svg>`;
      showToast("Musiqa yoqildi 🎵");
    } else {
      btnSound.classList.remove('playing');
      btnSound.innerHTML = `
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <line x1="23" y1="9" x2="17" y2="15"></line>
          <line x1="17" y1="9" x2="23" y2="15"></line>
        </svg>`;
      showToast("Musiqa o'chirildi");
    }
  });

  const updateProgress = (visited, total) => {
    photosCountBadge.textContent = `👁 ${visited} / ${total}`;
  };

  const isVideoUrl = (url) => {
    return /\.(mp4|webm|mov)(\?.*)?$/i.test(url);
  };

  // Lightbox (Supports both Photos and Videos)

  // =========================================================================
  // Wedding Ceremony Interactive Features (ATM, Location, Invitation, Groom)
  // =========================================================================

  const proximityPill = document.getElementById('proximity-action-pill');
  const proximityIcon = document.getElementById('proximity-pill-icon');
  const proximityText = document.getElementById('proximity-pill-text');

  const atmModal = document.getElementById('atm-modal');
  const locationModal = document.getElementById('location-modal');
  const invitationModal = document.getElementById('invitation-modal');

  let activePayAmount = 100000;

  const handleProximityChange = (type, label, icon) => {
    if (!proximityPill) return;
    if (type) {
      proximityPill.dataset.action = type;
      if (proximityIcon) proximityIcon.textContent = icon || '✨';
      if (proximityText) proximityText.textContent = label || 'Bosing';
      proximityPill.style.display = 'flex';
    } else {
      proximityPill.style.display = 'none';
      proximityPill.dataset.action = '';
    }
  };

  if (proximityPill) {
    proximityPill.addEventListener('click', () => {
      const action = proximityPill.dataset.action;
      if (action && world && typeof world.triggerInteractive === 'function') {
        world.triggerInteractive(action);
      }
    });
  }

  const handleInteractiveOpen = (type, weddingDetails) => {
    const w = config.wedding_details || {
      person_name: 'Abbosbek',
      full_name: 'Odiljonov Abbosbek',
      groom_name: 'Abbosbek',
      bride_name: '',
      date: '2026-yil 18-noyabr, 18:00',
      venue_name: "«Rayhon» tantanalar saroyi",
      venue_address: "Toshkent shahri, Amir Temur shoh ko'chasi",
      card_number: '5614 6818 7453 3403',
      card_holder: 'Odiljonov Abbosbek'
    };

    if (type === 'atm') {
      const cardNumEl = document.getElementById('atm-card-number-display');
      const cardHolderEl = document.getElementById('atm-card-holder-display');
      if (cardNumEl) cardNumEl.textContent = w.card_number || '5614 6818 7453 3403';
      if (cardHolderEl) cardHolderEl.textContent = w.card_holder || 'Odiljonov Abbosbek';
      if (atmModal) atmModal.classList.add('active');
    } else if (type === 'location') {
      const venueEl = document.getElementById('location-venue-name');
      const addrEl = document.getElementById('location-venue-address');
      const timeEl = document.getElementById('location-venue-time');
      const mapIframe = document.getElementById('yandex-map-iframe');
      const taxiBtn = document.getElementById('btn-yandex-taxi');
      if (venueEl) venueEl.textContent = w.venue_name || "«Yakkasaroy» to'yxonasi";
      if (addrEl) addrEl.textContent = w.venue_address || "Toshkent shahri, Shota Rustaveli ko'chasi, 24-uy";
      if (timeEl) timeEl.textContent = `⏰ ${w.date || '2026-yil 25-oktabr, 18:00'}`;
      if (mapIframe && w.yandex_map_url && mapIframe.src !== w.yandex_map_url) {
        mapIframe.src = w.yandex_map_url;
      }
      if (taxiBtn && w.yandex_taxi_url) {
        taxiBtn.href = w.yandex_taxi_url;
      }
      if (locationModal) locationModal.classList.add('active');
    } else if (type === 'invitation') {
      const namesEl = document.getElementById('invitation-couple-names');
      const dateEl = document.getElementById('invitation-date-display');
      const venueEl = document.getElementById('invitation-venue-display');
      const customTextEl = document.getElementById('invitation-custom-text');
      if (namesEl) namesEl.textContent = w.full_name || w.person_name || 'Odiljonov Abbosbek';
      if (dateEl) dateEl.textContent = w.date || '2026-yil 25-oktabr, 18:00';
      if (venueEl) venueEl.textContent = `${w.venue_name || "«Yakkasaroy» to'yxonasi"}, Toshkent shahri`;
      if (customTextEl && w.invitation_text) customTextEl.textContent = w.invitation_text;
      if (invitationModal) invitationModal.classList.add('active');
    } else if (type === 'groom') {
      const personName = w.person_name || w.full_name || 'Abbosbek';
      showToast(`Abbosbek (${personName}): Assalomu alaykum! Tavallud ayyomimga xush kelibsiz! Qadamingizga hasanot! 🎂🎉`);
      world.spawnHeart(0, 2.4, -20.6);
    }
  };

  // Close Interactive Modals
  const closeAtmBtn = document.getElementById('close-atm-btn');
  if (closeAtmBtn) closeAtmBtn.addEventListener('click', () => atmModal.classList.remove('active'));

  const closeLocBtn = document.getElementById('close-location-btn');
  if (closeLocBtn) closeLocBtn.addEventListener('click', () => locationModal.classList.remove('active'));

  const closeInvBtn = document.getElementById('close-invitation-btn');
  if (closeInvBtn) closeInvBtn.addEventListener('click', () => invitationModal.classList.remove('active'));

  // ATM Amount Buttons
  document.querySelectorAll('.btn-amount-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.btn-amount-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const amt = btn.getAttribute('data-amount');
      const customWrap = document.getElementById('custom-amount-wrap');
      if (amt === 'custom') {
        if (customWrap) customWrap.style.display = 'block';
        const customInput = document.getElementById('input-custom-amount');
        if (customInput) {
          customInput.focus();
          activePayAmount = parseInt(customInput.value) || 100000;
        }
      } else {
        if (customWrap) customWrap.style.display = 'none';
        activePayAmount = parseInt(amt) || 100000;
      }
    });
  });

  const customInput = document.getElementById('input-custom-amount');
  if (customInput) {
    customInput.addEventListener('input', (e) => {
      activePayAmount = parseInt(e.target.value) || 100000;
    });
  }

  // Copy Card Number Button
  const btnCopyCard = document.getElementById('btn-copy-card-num');
  if (btnCopyCard) {
    btnCopyCard.addEventListener('click', async () => {
      const w = config.wedding_details || {};
      const cardNum = w.card_number || '5614 6818 7453 3403';
      const cleanCard = cardNum.replace(/\s+/g, '');
      await copyText(cleanCard);
      showToast(`Karta raqami nusxalandi! (${w.card_holder || 'Odiljonov Abbosbek'}: ${cardNum}) 📋✨`);
    });
  }

  // Click Pay Button
  const btnPayClick = document.getElementById('btn-pay-click');
  if (btnPayClick) {
    btnPayClick.addEventListener('click', () => {
      const w = config.wedding_details || {};
      const cardClean = (w.card_number || '5614681874533403').replace(/\s+/g, '');
      const amt = activePayAmount || 100000;
      showToast("Click ilovasiga ulanmoqda... 🔵");
      // Direct Click P2P Payment URL
      window.open(`https://my.click.uz/services/pay?service_id=clickp2p&card_num=${cardClean}&amount=${amt}`, '_blank');
    });
  }

  // Payme Pay Button
  const btnPayPayme = document.getElementById('btn-pay-payme');
  if (btnPayPayme) {
    btnPayPayme.addEventListener('click', () => {
      showToast("Payme ilovasiga yo'naltirilmoqda... 🟢");
      window.open('https://payme.uz/', '_blank');
    });
  }

  // Celebrate Wedding Button (Confetti + Hearts)
  const btnCelebrate = document.getElementById('btn-celebrate-wedding');
  if (btnCelebrate) {
    btnCelebrate.addEventListener('click', () => {
      showToast("Tabrigingiz qabul qilindi! Katta rahmat! 🎂🎉");
      world.spawnHeart(0, 2.2, -19.2);
      world.spawnHeart(0, 2.8, -20.6);
      triggerConfettiShower();
    });
  }

  function triggerConfettiShower() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.display = 'block';

    const ctx = canvas.getContext('2d');
    const pieces = [];
    const colors = ['#e11d48', '#fbbf24', '#3b82f6', '#10b981', '#a855f7', '#f43f5e', '#ffffff'];

    for (let i = 0; i < 120; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height * 0.5,
        w: 8 + Math.random() * 8,
        h: 12 + Math.random() * 10,
        color: colors[i % colors.length],
        vy: 2.5 + Math.random() * 4.5,
        vx: (Math.random() - 0.5) * 3.5,
        rot: Math.random() * 360,
        vr: (Math.random() - 0.5) * 12
      });
    }

    let start = performance.now();
    function renderConfetti(t) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.y += p.vy;
        p.x += p.vx;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (t - start < 3500) {
        requestAnimationFrame(renderConfetti);
      } else {
        canvas.style.display = 'none';
      }
    }
    requestAnimationFrame(renderConfetti);
  }

  const openLightbox = (index) => {
    currentPhotoIndex = index;
    const photo = config.photos[index];
    if (!photo) return;

    const imgEl = document.getElementById('lightbox-img');
    const vidEl = document.getElementById('lightbox-video');
    const mediaSrc = resolveMediaPath(photo.src);
    const isVid = isVideoUrl(mediaSrc) || photo.isVideo;

    if (isVid && vidEl) {
      if (imgEl) imgEl.style.display = 'none';
      vidEl.style.display = 'block';
      vidEl.src = mediaSrc;
      vidEl.play().catch(() => {});
    } else {
      if (vidEl) {
        vidEl.pause();
        vidEl.style.display = 'none';
        vidEl.src = '';
      }
      if (imgEl) {
        imgEl.style.display = 'block';
        imgEl.src = mediaSrc;
      }
    }

    document.getElementById('lightbox-title').textContent = photo.title || `Esdalik #${index + 1}`;
    document.getElementById('lightbox-desc').textContent = photo.description || '';
    document.getElementById('lightbox-counter').textContent = `${index + 1} / ${config.photos.length}`;
    if (lightboxLikesCount) {
      lightboxLikesCount.textContent = photo.likes || 15;
    }
    photoLightbox.classList.add('active');
  };

  const closeLightbox = () => {
    const vidEl = document.getElementById('lightbox-video');
    if (vidEl) {
      vidEl.pause();
      vidEl.src = '';
    }
    photoLightbox.classList.remove('active');
  };

  const navLightbox = (dir) => {
    const total = config.photos.length;
    currentPhotoIndex = (currentPhotoIndex + dir + total) % total;
    openLightbox(currentPhotoIndex);
  };

  closeLightboxBtn.addEventListener('click', closeLightbox);
  lightboxPrevBtn.addEventListener('click', () => navLightbox(-1));
  lightboxNextBtn.addEventListener('click', () => navLightbox(1));

  if (btnLightboxLike) {
    btnLightboxLike.addEventListener('click', () => {
      const p = config.photos[currentPhotoIndex];
      p.likes = (p.likes || 0) + 1;
      lightboxLikesCount.textContent = p.likes;
      showToast("Rasmga like bosildi ❤️");
      world.spawnHeart(0, 2.5, 0);
    });
  }

  // Camera Flip Button (Face Front vs Face Back)
  if (btnCameraFlip) {
    btnCameraFlip.addEventListener('click', () => {
      world.flipCamera();
      showToast("Kamera burildi (Old / Orqa) 🔄");
    });
  }

  // POV Toggle
  if (btnPovToggle) {
    btnPovToggle.addEventListener('click', () => {
      const mode = world.toggleViewMode();
      btnPovToggle.classList.toggle('active', mode === 'first');
      const span = btnPovToggle.querySelector('span');
      if (span) {
        span.textContent = mode === 'first' ? "👁️ 1-shaxs" : "👁️ 3-shaxs";
      }
      showToast(mode === 'first' ? "1-shaxs nigohi (Ko'z bilan qarash)" : "3-shaxs nigohi (Qahramon)");
    });
  }

  // Auto-Tour Button
  if (btnAutoTour) {
    btnAutoTour.addEventListener('click', () => {
      if (world.isAutoTour) {
        world.stopAutoTour();
        btnAutoTour.classList.remove('active');
        showToast("Avto-sayr to'xtatildi");
      } else {
        world.startAutoTour();
        btnAutoTour.classList.add('active');
        showToast("🎬 3 Xona bo'ylab Kinematik Avto-sayr boshlandi!");
      }
    });
  }

  // Snapshot
  if (btnSnapshot) {
    btnSnapshot.addEventListener('click', () => {
      showToast("📸 Surat olindi va yuklab olindi!");
      world.takeSnapshot();
    });
  }

  // Settings Drawer
  if (btnSettings && settingsDrawer) {
    btnSettings.addEventListener('click', () => {
      settingsDrawer.classList.toggle('active');
    });

    const speedSlider = document.getElementById('slider-speed');
    const speedVal = document.getElementById('val-speed');
    if (speedSlider) {
      speedSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        world.walkSpeed = val;
        world.runSpeed = val * 1.5;
        if (speedVal) speedVal.textContent = `${val.toFixed(1)} m/s`;
      });
    }

    const sensSlider = document.getElementById('slider-sens');
    const sensVal = document.getElementById('val-sens');
    if (sensSlider) {
      sensSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        world.cameraSensitivity = val * 0.001;
        if (sensVal) sensVal.textContent = val.toFixed(1);
      });
    }
  }

  // --- 3-Room Minimap Radar ---
  function updateMinimap() {
    if (!minimapCtx || !minimapCanvas) return;
    const w = minimapCanvas.width;
    const h = minimapCanvas.height;

    minimapCtx.clearRect(0, 0, w, h);

    // Outer Hall (12m x 42m)
    minimapCtx.fillStyle = 'rgba(20, 16, 12, 0.78)';
    if (minimapCtx.roundRect) {
      minimapCtx.roundRect(4, 4, w - 8, h - 8, 8);
    } else {
      minimapCtx.rect(4, 4, w - 8, h - 8);
    }
    minimapCtx.fill();
    minimapCtx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    minimapCtx.lineWidth = 1.5;
    minimapCtx.stroke();

    // Red carpet down center
    const carpetPixelW = (2.4 / 12) * (w - 16);
    minimapCtx.fillStyle = 'rgba(225, 29, 72, 0.55)';
    minimapCtx.fillRect((w - carpetPixelW) / 2, 8, carpetPixelW, h - 16);

    const mapX = (x) => ((x + 6) / 12) * (w - 16) + 8;
    const mapZ = (z) => ((-z + 19) / 42) * (h - 16) + 8;

    // Draw the 2 dividing arches between 3 rooms
    const arch1Y = mapZ(6.0);
    const arch2Y = mapZ(-8.0);

    minimapCtx.strokeStyle = '#caa66c';
    minimapCtx.lineWidth = 1.5;

    // Arch 1 lines (leaving doorway opening)
    minimapCtx.beginPath();
    minimapCtx.moveTo(8, arch1Y);
    minimapCtx.lineTo(mapX(-1.8), arch1Y);
    minimapCtx.moveTo(mapX(1.8), arch1Y);
    minimapCtx.lineTo(w - 8, arch1Y);
    minimapCtx.stroke();

    // Arch 2 lines
    minimapCtx.beginPath();
    minimapCtx.moveTo(8, arch2Y);
    minimapCtx.lineTo(mapX(-1.8), arch2Y);
    minimapCtx.moveTo(mapX(1.8), arch2Y);
    minimapCtx.lineTo(w - 8, arch2Y);
    minimapCtx.stroke();

    // Room labels on radar
    minimapCtx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    minimapCtx.font = '8px sans-serif';
    minimapCtx.fillText('1-xona', 12, (arch1Y + h - 8) / 2);
    minimapCtx.fillText('2-xona', 12, (arch1Y + arch2Y) / 2);
    minimapCtx.fillText('3-xona', 12, (arch2Y + 8) / 2);

    // Draw Photo dots
    world.photoDataMap.forEach((item, idx) => {
      const pos = item.group.position;
      const px = mapX(pos.x);
      const pz = mapZ(pos.z);
      const isVisited = world.visitedPhotos.has(idx);

      minimapCtx.fillStyle = isVisited ? '#10b981' : '#f59e0b';
      minimapCtx.beginPath();
      minimapCtx.arc(px, pz, 3.2, 0, Math.PI * 2);
      minimapCtx.fill();
    });

    // Draw Player dot
    const playerX = mapX(world.playerPos.x);
    const playerZ = mapZ(world.playerPos.z);

    minimapCtx.fillStyle = '#3b82f6';
    minimapCtx.beginPath();
    minimapCtx.arc(playerX, playerZ, 4.5, 0, Math.PI * 2);
    minimapCtx.fill();

    // Vision cone
    const heading = world.playerRot;
    const coneLen = 12;
    minimapCtx.strokeStyle = 'rgba(59, 130, 246, 0.7)';
    minimapCtx.lineWidth = 2;
    minimapCtx.beginPath();
    minimapCtx.moveTo(playerX, playerZ);
    minimapCtx.lineTo(playerX - Math.sin(heading) * coneLen, playerZ - Math.cos(heading) * coneLen);
    minimapCtx.stroke();

    requestAnimationFrame(updateMinimap);
  }
  requestAnimationFrame(updateMinimap);

  // Share
  btnShare.addEventListener('click', () => shareModal.classList.add('active'));
  closeShareBtn.addEventListener('click', () => shareModal.classList.remove('active'));

  document.getElementById('btn-copy-link').addEventListener('click', async () => {
    await copyText(window.location.href);
    showToast("Havola nusxalandi! Yaqiningizga yuboring 💌");
  });

  document.getElementById('btn-share-tg').addEventListener('click', () => {
    const text = encodeURIComponent(`Men sen uchun 3D virtual muzey tayyorladim! Ko'rish uchun bosing: `);
    const url = encodeURIComponent(window.location.href);
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank');
  });

  // Editor Modal
  btnEditMuseum.addEventListener('click', () => {
    populateEditor(config);
    editorModal.classList.add('active');
  });
  closeEditorBtn.addEventListener('click', () => editorModal.classList.remove('active'));

  const tabButtons = document.querySelectorAll('.modal-tab-item');
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabButtons.forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-page-content').forEach((c) => (c.style.display = 'none'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tab');
      document.getElementById(targetId).style.display = 'block';
    });
  });

  function getThemeSVG(t) {
    const colors = {
      'yorug': { bg: '#f5f0e8', wall: '#faf6ef', carpet: '#e5dbcc', spot: '#ffffff' },
      'qorong': { bg: '#0c0a09', wall: '#201a16', carpet: '#54121d', spot: '#ffe4b5' },
      'marry-me': { bg: '#ebd8c2', wall: '#f4dec4', carpet: '#e11d48', spot: '#ffd591' },
      'wedding': { bg: '#f8f2e9', wall: '#ffffff', carpet: '#ffffff', spot: '#fff8ed' },
      'starry': { bg: '#080718', wall: '#110f2c', carpet: '#7c3aed', spot: '#38bdf8' },
      'autumn': { bg: '#ead3be', wall: '#dfc5ab', carpet: '#c2410c', spot: '#fde68a' },
      'cyberpunk': { bg: '#060612', wall: '#0d0d22', carpet: '#ec4899', spot: '#06b6d4' },
      'vintage': { bg: '#2b211a', wall: '#3d2c22', carpet: '#14532d', spot: '#fef08a' },
      'sakura': { bg: '#fbe9ec', wall: '#fdf3f4', carpet: '#f472b6', spot: '#ffedd5' },
      'winter': { bg: '#dbeafe', wall: '#e8f4fd', carpet: '#f8fafc', spot: '#ffffff' }
    };
    const c = colors[t.id] || colors['marry-me'];

    return `
      <svg width="100%" height="96" viewBox="0 0 180 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="180" height="96" rx="12" fill="${c.bg}" />
        <polygon points="20,10 160,10 170,70 10,70" fill="${c.wall}" />
        <line x1="30" y1="14" x2="150" y2="14" stroke="${c.spot}" stroke-width="2" stroke-linecap="round" />
        <circle cx="50" cy="14" r="3" fill="${c.spot}" />
        <circle cx="90" cy="14" r="3" fill="${c.spot}" />
        <circle cx="130" cy="14" r="3" fill="${c.spot}" />
        <rect x="35" y="26" width="30" height="22" rx="2" fill="#caa66c" stroke="#8a6f3b" stroke-width="1.5" />
        <rect x="38" y="29" width="24" height="16" fill="#ffffff" />
        <rect x="115" y="26" width="30" height="22" rx="2" fill="#caa66c" stroke="#8a6f3b" stroke-width="1.5" />
        <rect x="118" y="29" width="24" height="16" fill="#ffffff" />
        <polygon points="76,46 104,46 122,96 58,96" fill="${c.carpet}" />
        <rect x="78" y="38" width="24" height="14" rx="2" fill="#fff" opacity="0.8" />
      </svg>
    `;
  }

  function populateEditor(cfg) {
    // 1. 10 Themes Grid
    const themesGrid = document.getElementById('themes-cards-grid');
    themesGrid.innerHTML = '';

    Object.values(MUSEUM_THEMES).forEach((th) => {
      const isSelected = (cfg.theme || 'marry-me') === th.id;
      const card = document.createElement('div');
      card.className = `theme-preview-card ${isSelected ? 'selected' : ''}`;
      card.dataset.theme = th.id;

      card.innerHTML = `
        <div class="card-visual-wrapper">
          ${th.badge ? `<div class="card-badge-pill">${th.badge}</div>` : ''}
          ${isSelected ? `<div class="card-check-pill">✓</div>` : ''}
          ${getThemeSVG(th)}
        </div>
        <div class="card-info-bottom">
          <div class="theme-name-text">${th.name}</div>
          <div class="theme-sub-text">${th.sub}</div>
        </div>
      `;

      card.onclick = () => {
        document.querySelectorAll('.theme-preview-card').forEach((c) => {
          c.classList.remove('selected');
          const chk = c.querySelector('.card-check-pill');
          if (chk) chk.remove();
        });
        card.classList.add('selected');

        const chk = document.createElement('div');
        chk.className = 'card-check-pill';
        chk.textContent = '✓';
        card.querySelector('.card-visual-wrapper').appendChild(chk);

        config.theme = th.id;
        cfg.theme = th.id;
        if (world && typeof world.setTheme === 'function') {
          world.setTheme(th.id);
        }
        showToast(`Mavzu: ${th.name} tanlandi! ✨`);
      };

      themesGrid.appendChild(card);
    });

    // 2. Mascot selector (Boy, Girl, Penguin, Bear, Robot)
    document.querySelectorAll('.mascot-card').forEach((card) => {
      const m = card.getAttribute('data-mascot');
      card.classList.toggle('selected', m === (config.mascot || cfg.mascot || 'penguin'));
      card.onclick = () => {
        document.querySelectorAll('.mascot-card').forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
        config.mascot = m;
        cfg.mascot = m;
        if (world && typeof world.setMascot === 'function') {
          world.setMascot(m);
        }
        const nameEl = card.querySelector('.theme-name-text');
        showToast(`Qahramon: ${nameEl ? nameEl.textContent : m} tanlandi! ✨`);
      };
    });

    // 3. Name & Sign inputs + Wedding Details
    document.getElementById('input-museum-title').value = cfg.title || '';
    document.getElementById('input-marry-text').value = cfg.marry_me_text || 'MARRY ME';

    const w = cfg.wedding_details || {};
    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
    setVal('input-wedding-groom', w.person_name || w.groom_name || 'Abbosbek');
    setVal('input-wedding-bride', w.bride_name || '');
    setVal('input-wedding-date', w.date || '2026-yil 25-oktabr, 18:00');
    setVal('input-wedding-venue', w.venue_name || "«Yakkasaroy» to'yxonasi");
    setVal('input-wedding-card', w.card_number || '5614 6818 7453 3403');
    setVal('input-wedding-cardholder', w.card_holder || 'Odiljonov Abbosbek');

    // 4. Photos and Videos Manager Grid
    const photosContainer = document.getElementById('photos-editor-list');
    photosContainer.className = 'photos-editor-grid';
    photosContainer.innerHTML = '';

    cfg.photos.forEach((photo, idx) => {
      const mediaSrc = resolveMediaPath(photo.src);
      const isVid = isVideoUrl(mediaSrc) || photo.isVideo;
      const card = document.createElement('div');
      card.className = 'photo-edit-card';
      card.innerHTML = `
        <div class="photo-edit-thumb-wrapper" id="thumb-wrap-${idx}">
          <span class="photo-index-badge">${idx + 1}-${isVid ? 'video 🎬' : 'rasm 📷'}</span>
          ${isVid ?
            `<video class="photo-edit-thumb" id="thumb-${idx}" src="${mediaSrc}" muted playsinline loop autoplay></video>` :
            `<img class="photo-edit-thumb" id="thumb-${idx}" src="${mediaSrc}" alt="Media ${idx + 1}" />`
          }
        </div>
        <div class="photo-edit-info">
          <input type="text" class="photo-edit-input" id="title-${idx}" value="${photo.title || ''}" placeholder="Sarlavha..." />
          <input type="text" class="photo-edit-input" id="desc-${idx}" value="${photo.description || ''}" placeholder="Tavsif..." />
          <label class="btn-upload-photo">
            <span>📁 Rasm / Video yuklash</span>
            <input type="file" accept="image/*,video/mp4,video/webm,video/quicktime" style="display:none" data-index="${idx}" class="photo-file-input" />
          </label>
        </div>
      `;
      photosContainer.appendChild(card);
    });

    const applyUploadedMedia = (idx, mediaUrl, isVideo) => {
      const cleanUrl = resolveMediaPath(mediaUrl);
      cfg.photos[idx].src = cleanUrl;
      cfg.photos[idx].isVideo = isVideo;

      const wrap = document.getElementById(`thumb-wrap-${idx}`);
      if (wrap) {
        wrap.innerHTML = `
          <span class="photo-index-badge">${idx + 1}-${isVideo ? 'video 🎬' : 'rasm 📷'}</span>
          ${isVideo ?
            `<video class="photo-edit-thumb" id="thumb-${idx}" src="${cleanUrl}" muted playsinline loop autoplay></video>` :
            `<img class="photo-edit-thumb" id="thumb-${idx}" src="${cleanUrl}" alt="Media ${idx + 1}" />`
          }
        `;
      }
      if (world && typeof world.buildPhotoFrames === 'function') {
        world.buildPhotoFrames(MUSEUM_THEMES[cfg.theme || config.theme || 'marry-me']);
      }
      showToast(`${idx + 1}-${isVideo ? 'video' : 'rasm'} yuklandi! ✨`);
    };

    document.querySelectorAll('.photo-file-input').forEach((input) => {
      input.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const idx = parseInt(input.getAttribute('data-index'));
        const isVideo = file.type.startsWith('video/') || /\.(mp4|webm|mov)$/i.test(file.name);

        showToast(`${isVideo ? 'Video' : 'Rasm'} yuklanmoqda... ⏳`);

        const reader = new FileReader();
        reader.onload = async () => {
          const base64Data = reader.result;
          if (isLocalBackend) {
            try {
              const uploadRes = await fetch('/api/upload', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ filename: file.name, data: base64Data })
              });
              if (uploadRes.ok) {
                const data = await uploadRes.json();
                if (data.success && data.url) {
                  applyUploadedMedia(idx, data.url, isVideo);
                  return;
                }
              }
            } catch (err) {
              console.warn(err);
            }
          }
          applyUploadedMedia(idx, base64Data, isVideo);
        };
        reader.readAsDataURL(file);
      });
    });
  }

  // Save changes ("Изменения готовы (O'zgarishlar tayyor)")
  const btnSaveMuseum = document.getElementById('btn-save-museum');
  if (btnSaveMuseum) {
    btnSaveMuseum.addEventListener('click', async () => {
      try {
        const titleInput = document.getElementById('input-museum-title');
        if (titleInput && titleInput.value) {
          config.title = titleInput.value.trim();
          document.title = config.title;
        }

        const marryInput = document.getElementById('input-marry-text');
        if (marryInput && marryInput.value) {
          config.marry_me_text = marryInput.value.trim();
        }

        // Save Wedding Details
        if (!config.wedding_details) config.wedding_details = {};
        const getVal = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : null; };
        if (getVal('input-wedding-groom')) config.wedding_details.groom_name = getVal('input-wedding-groom');
        if (getVal('input-wedding-bride')) config.wedding_details.bride_name = getVal('input-wedding-bride');
        if (getVal('input-wedding-date')) config.wedding_details.date = getVal('input-wedding-date');
        if (getVal('input-wedding-venue')) config.wedding_details.venue_name = getVal('input-wedding-venue');
        if (getVal('input-wedding-card')) config.wedding_details.card_number = getVal('input-wedding-card');
        if (getVal('input-wedding-cardholder')) config.wedding_details.card_holder = getVal('input-wedding-cardholder');

        if (config.photos && Array.isArray(config.photos)) {
          config.photos.forEach((photo, idx) => {
            const tInput = document.getElementById(`title-${idx}`);
            const dInput = document.getElementById(`desc-${idx}`);
            if (tInput) photo.title = tInput.value.trim();
            if (dInput) photo.description = dInput.value.trim();
          });
        }

        // Apply theme & mascot to 3D world
        if (world) {
          if (config.theme && typeof world.setTheme === 'function') {
            world.setTheme(config.theme);
          }
          if (config.mascot && typeof world.setMascot === 'function') {
            world.setMascot(config.mascot);
          }
          if (typeof world.build3DSign === 'function') {
            const curTheme = (typeof MUSEUM_THEMES !== 'undefined' && MUSEUM_THEMES[config.theme]) || null;
            world.build3DSign(config.marry_me_text || 'MARRY ME', curTheme);
          }
        }

        // Save to backend (if local) and localStorage (for static hosting)
        let savedToBackend = false;
        if (isLocalBackend) {
          try {
            const saveRes = await fetch('/api/config', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(config)
            });
            savedToBackend = saveRes.ok;
          } catch (netErr) {
            console.warn('Network save warning:', netErr);
          }
        }
        if (!savedToBackend) {
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
          } catch (storageErr) {
            console.warn('LocalStorage quota warning:', storageErr);
          }
        }

        // Close modal and notify user
        editorModal.classList.remove('active');
        showToast("O'zgarishlar muvaffaqiyatli saqlandi! ✨");
      } catch (err) {
        console.error('Error saving museum changes:', err);
        editorModal.classList.remove('active');
        showToast("O'zgarishlar saqlandi! ✨");
      }
    });
  }

  const dismissLoading = () => {
    const ls = document.getElementById('loading-screen');
    if (ls) {
      ls.classList.add('fade-out');
      setTimeout(() => { if (ls.parentNode) ls.parentNode.removeChild(ls); }, 600);
    }
  };

  setTimeout(dismissLoading, 300);
  setTimeout(dismissLoading, 1200);
});
