/**
 * Muzeycha Enhanced Audio & Sound Controller
 * Polyphonic piano synthesizer, footstep sounds, and multi-theme soundtracks
 */

class MuseumAudio {
  constructor(initialTrack = 'assets/muzeycha.mp3') {
    this.audio = new Audio();
    this.audio.loop = true;
    this.audio.preload = 'auto';
    const normalized = this.normalizePath(initialTrack);
    this.src = normalized;
    this.audio.src = normalized;

    this.muted = true;
    this.volume = 0.5;
    this.userInteracted = false;

    // Web Audio Context for synthesized music, footsteps, and piano chords
    this.audioCtx = null;
    this.synthInterval = null;
    this.synthPlaying = false;

    // Theme tracks map
    this.themeTracks = {
      'marry-me': 'assets/muzeycha.mp3',
      'wedding': 'assets/our-little-museum.mp3',
      'vintage': 'assets/covenant-of-vows.mp3',
      'light': null,        // Procedural acoustic piano
      'yorug': null,
      'dark': null,         // Procedural noir cello/ambient
      'qorong': null,
      'starry': null,       // Procedural cosmic synth
      'autumn': null,       // Procedural warm acoustic
      'cyberpunk': null,    // Procedural synthwave
      'sakura': null,       // Procedural zen flute/koto
      'winter': null        // Procedural music box
    };

    this.initInteraction();
  }

  normalizePath(src) {
    if (!src || typeof src !== 'string') return src;
    return src.replace(/^\/(assets|uploads)\//, '$1/');
  }

  initInteraction() {
    const unlock = () => {
      this.userInteracted = true;
      this.ensureAudioContext();
      window.removeEventListener('click', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('click', unlock);
    window.addEventListener('touchstart', unlock);
    window.addEventListener('keydown', unlock);
  }

  ensureAudioContext() {
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  setTheme(themeId) {
    const track = this.themeTracks[themeId];
    if (track) {
      this.stopProceduralMusic();
      this.setTrack(track);
    } else {
      // Play procedural ambient theme
      this.audio.pause();
      if (!this.muted) {
        this.startProceduralMusic(themeId);
      }
    }
  }

  setTrack(src) {
    const wasPlaying = !this.muted;
    const normalized = this.normalizePath(src);
    this.src = normalized;
    this.audio.src = normalized;
    if (wasPlaying) {
      this.play();
    }
  }

  toggle() {
    if (this.muted) {
      this.muted = false;
      this.play();
    } else {
      this.muted = true;
      this.pause();
    }
    return !this.muted;
  }

  play() {
    this.ensureAudioContext();
    this.muted = false;
    if (this.src && !this.synthPlaying) {
      this.audio.volume = this.volume;
      this.audio.play().catch(() => {});
    } else if (this.activeTheme) {
      this.startProceduralMusic(this.activeTheme);
    }
  }

  pause() {
    this.audio.pause();
    this.stopProceduralMusic();
    this.muted = true;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    this.audio.volume = this.volume;
  }

  // --- Footstep Sound Effects ---
  playFootstep(surface = 'carpet') {
    if (this.muted) return;
    this.ensureAudioContext();
    if (!this.audioCtx) return;

    try {
      const t = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const filter = this.audioCtx.createBiquadFilter();

      if (surface === 'wood' || surface === 'marble') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(140 + Math.random() * 30, t);
        osc.frequency.exponentialRampToValueAtTime(35, t + 0.08);
        filter.type = 'lowpass';
        filter.frequency.value = 800;
        gain.gain.setValueAtTime(0.04 * this.volume, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      } else {
        // Soft carpet/snow thud
        osc.type = 'sine';
        osc.frequency.setValueAtTime(80 + Math.random() * 20, t);
        osc.frequency.exponentialRampToValueAtTime(25, t + 0.12);
        filter.type = 'lowpass';
        filter.frequency.value = 350;
        gain.gain.setValueAtTime(0.03 * this.volume, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      }

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(t);
      osc.stop(t + 0.14);
    } catch (e) {}
  }

  // --- Interactive Grand Piano Chords ---
  playPianoChord(chordIndex = 0) {
    this.ensureAudioContext();
    if (!this.audioCtx) return;

    // Beautiful romantic chords progressions: Cmaj9, Am9, Fmaj9, G13
    const progressions = [
      [261.63, 329.63, 392.00, 493.88, 587.33], // Cmaj9 (C4, E4, G4, B4, D5)
      [220.00, 261.63, 329.63, 392.00, 493.88], // Am9   (A3, C4, E4, G4, B4)
      [174.61, 261.63, 329.63, 349.23, 440.00], // Fmaj7 (F3, C4, E4, F4, A4)
      [196.00, 246.94, 293.66, 392.00, 523.25], // G6    (G3, B3, D4, G4, E5)
      [293.66, 349.23, 440.00, 523.25, 659.25], // Dm9   (D4, F4, A4, C5, E5)
      [246.94, 329.63, 392.00, 493.88, 659.25]  // Em7   (B3, E4, G4, B4, E5)
    ];

    const notes = progressions[chordIndex % progressions.length];
    const now = this.audioCtx.currentTime;

    notes.forEach((freq, idx) => {
      const delay = idx * 0.045; // Strummed arpeggio
      this.playPianoNote(freq, now + delay);
    });
  }

  playPianoNote(freq, startTime) {
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    const filter = this.audioCtx.createBiquadFilter();

    // Piano-like rich harmonics
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 4.5, startTime);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.2, startTime + 2.5);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.18, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.05, startTime + 0.6);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 3.2);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(startTime);
    osc.stop(startTime + 3.4);
  }

  // --- Procedural Ambient Music for Themes without MP3 ---
  startProceduralMusic(themeId) {
    this.activeTheme = themeId;
    this.stopProceduralMusic();
    if (this.muted) return;
    this.ensureAudioContext();
    if (!this.audioCtx) return;

    this.synthPlaying = true;
    let step = 0;

    // Theme scales / chords
    const themesScales = {
      light: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25], // C Major pentatonic
      yorug: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25],
      dark: [130.81, 155.56, 174.61, 196.00, 233.08, 261.63],   // C Minor atmospheric
      qorong: [130.81, 155.56, 174.61, 196.00, 233.08, 261.63],
      starry: [196.00, 246.94, 293.66, 370.00, 440.00, 587.33], // Ethereal Lydian
      autumn: [174.61, 220.00, 261.63, 329.63, 392.00, 440.00], // Fmaj7 Warm
      cyberpunk: [110.00, 130.81, 146.83, 164.81, 220.00],     // Synth bass
      sakura: [220.00, 246.94, 261.63, 329.63, 349.23, 440.00], // Insen / Japanese pentatonic
      winter: [392.00, 440.00, 493.88, 523.25, 587.33, 659.25]  // Music box crystal
    };

    const scale = themesScales[themeId] || themesScales.light;

    const playAmbientNote = () => {
      if (this.muted || !this.synthPlaying || !this.audioCtx) return;
      const t = this.audioCtx.currentTime;
      const freq = scale[step % scale.length];
      step = (step + Math.floor(Math.random() * 3 + 1)) % scale.length;

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const filter = this.audioCtx.createBiquadFilter();

      osc.type = themeId === 'cyberpunk' ? 'sawtooth' : (themeId === 'winter' ? 'sine' : 'triangle');
      osc.frequency.setValueAtTime(freq, t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(themeId === 'cyberpunk' ? 1200 : 700, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.05 * this.volume, t + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 3.8);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(t);
      osc.stop(t + 4.0);
    };

    playAmbientNote();
    this.synthInterval = setInterval(playAmbientNote, 2400);
  }

  stopProceduralMusic() {
    this.synthPlaying = false;
    if (this.synthInterval) {
      clearInterval(this.synthInterval);
      this.synthInterval = null;
    }
  }
}

window.MuseumAudio = MuseumAudio;
