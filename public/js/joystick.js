/**
 * Virtual Analog Touch Joystick
 * Smooth multi-touch & mouse navigation controller
 */
class VirtualJoystick {
  constructor(containerElement, options = {}) {
    this.container = containerElement;
    this.options = Object.assign({
      maxRadius: 46,
      deadZone: 6,
      onMove: null,
      onEnd: null
    }, options);

    this.active = false;
    this.touchId = null;
    this.origin = { x: 0, y: 0 };
    this.vector = { x: 0, y: 0 }; // Normalized -1.0 to 1.0

    this.base = this.container.querySelector('.joystick-base');
    this.knob = this.container.querySelector('.joystick-knob');

    this.initEvents();
  }

  initEvents() {
    // Touch Events
    this.base.addEventListener('touchstart', (e) => this.handleStart(e.changedTouches[0]), { passive: false });
    window.addEventListener('touchmove', (e) => {
      if (!this.active) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === this.touchId) {
          this.handleMove(e.changedTouches[i]);
          e.preventDefault();
          break;
        }
      }
    }, { passive: false });
    window.addEventListener('touchend', (e) => {
      if (!this.active) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === this.touchId) {
          this.handleEnd();
          break;
        }
      }
    });
    window.addEventListener('touchcancel', () => this.handleEnd());

    // Mouse Events for desktop testing
    this.base.addEventListener('mousedown', (e) => {
      e.preventDefault();
      this.handleStart({ clientX: e.clientX, clientY: e.clientY, identifier: 'mouse' });
    });
    window.addEventListener('mousemove', (e) => {
      if (!this.active || this.touchId !== 'mouse') return;
      this.handleMove({ clientX: e.clientX, clientY: e.clientY });
    });
    window.addEventListener('mouseup', () => {
      if (this.active && this.touchId === 'mouse') this.handleEnd();
    });
  }

  handleStart(touch) {
    this.active = true;
    this.touchId = touch.identifier;
    const rect = this.base.getBoundingClientRect();
    this.origin = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
    this.handleMove(touch);
  }

  handleMove(touch) {
    const dx = touch.clientX - this.origin.x;
    const dy = touch.clientY - this.origin.y;
    const dist = Math.hypot(dx, dy);

    if (dist < this.options.deadZone) {
      this.vector = { x: 0, y: 0 };
      this.updateKnobPosition(0, 0);
      return;
    }

    const angle = Math.atan2(dy, dx);
    const clampedDist = Math.min(dist, this.options.maxRadius);
    const clampedX = Math.cos(angle) * clampedDist;
    const clampedY = Math.sin(angle) * clampedDist;

    this.updateKnobPosition(clampedX, clampedY);

    // Normalize: x in [-1, 1], y in [-1, 1] (negative y is forward!)
    this.vector = {
      x: clampedX / this.options.maxRadius,
      y: -(clampedY / this.options.maxRadius)
    };

    if (this.options.onMove) {
      this.options.onMove(this.vector);
    }
  }

  handleEnd() {
    this.active = false;
    this.touchId = null;
    this.vector = { x: 0, y: 0 };
    this.updateKnobPosition(0, 0);
    if (this.options.onEnd) {
      this.options.onEnd();
    }
  }

  updateKnobPosition(x, y) {
    if (this.knob) {
      this.knob.style.transform = `translate(${x}px, ${y}px)`;
    }
  }
}

window.VirtualJoystick = VirtualJoystick;
