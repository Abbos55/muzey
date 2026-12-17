/**
 * Muzeycha Advanced 3D Multi-Room World Engine
 * 3-Room Museum (Entrance Hall, Main Gallery, Finale Sanctuary)
 * Romantic Props (Heart Balloons, Gift Boxes, Diamond Ring, Rose Arches)
 * Front-facing Camera Angle & Camera Flip (Old/Orqa)
 * True Physics Colliders for all 3 rooms and obstacles
 */

// Canvas roundRect Polyfill
if (!CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    if (typeof r === 'undefined') r = 0;
    if (typeof r === 'number') r = { tl: r, tr: r, br: r, bl: r };
    this.beginPath();
    this.moveTo(x + r.tl, y);
    this.lineTo(x + w - r.tr, y);
    this.quadraticCurveTo(x + w, y, x + w, y + r.tr);
    this.lineTo(x + w, y + h - r.br);
    this.quadraticCurveTo(x + w, y + h, x + w - r.br, y + h);
    this.lineTo(x + r.bl, y + h);
    this.quadraticCurveTo(x, y + h, x, y + h - r.bl);
    this.lineTo(x, y + r.tl);
    this.quadraticCurveTo(x, y, x + r.tl, y);
    this.closePath();
    return this;
  };
}

const MUSEUM_THEMES = {
  'yorug': {
    id: 'yorug',
    name: "Yorug'",
    sub: "Klassik oq galereya",
    badge: null,
    background: 0xf4eee4,
    fogDensity: 0.005,
    ambientColor: 0xffffff,
    ambientIntensity: 0.95,
    sunColor: 0xfff8ee,
    sunIntensity: 0.9,
    floorColor: 0xddd0bc,
    floorRoughness: 0.28,
    floorMetalness: 0.02,
    ceilingColor: 0xf8f5f0,
    wallsColor: 0xf5f0e8,
    frameColor: 0xb48d5e,
    carpetColor: 0xc4b59d,
    carpetMap: null,
    spotColor: 0xffffff,
    hasCandles: false,
    hasPiano: true,
    particlesType: null,
    signText: "BIZNING MUZEYIMIZ"
  },
  'qorong': {
    id: 'qorong',
    name: "Qorong'i",
    sub: "Sirli tun va qahramon nuri",
    badge: null,
    background: 0x090706,
    fogDensity: 0.016,
    ambientColor: 0x181412,
    ambientIntensity: 0.35,
    sunColor: 0xffedd5,
    sunIntensity: 0.4,
    floorColor: 0x141210,
    floorRoughness: 0.22,
    floorMetalness: 0.25,
    ceilingColor: 0x0a0907,
    wallsColor: 0x14110e,
    frameColor: 0xd4af37,
    hasCarpet: false,
    carpetColor: 0x141210,
    carpetMap: null,
    spotColor: 0xffedd5,
    hasCandles: false,
    hasPiano: false,
    particlesType: 'floor_sparkles',
    signText: "TUNGI MO'JIZA"
  },
  'marry-me': {
    id: 'marry-me',
    name: "Marry me",
    sub: "Sevgi va taklif muhiti",
    badge: "Yangi",
    background: 0xead8c2,
    fogDensity: 0.007,
    ambientColor: 0xffd29e,
    ambientIntensity: 0.9,
    sunColor: 0xffc285,
    sunIntensity: 0.85,
    floorColor: 0xdcc3a6,
    floorRoughness: 0.14,
    floorMetalness: 0.15,
    ceilingColor: 0xf1dcc0,
    wallsColor: 0xf4dec4,
    frameColor: 0xcaa66c,
    carpetColor: 0xe11d48,
    carpetMap: 'assets/carpet-color.webp',
    spotColor: 0xffd591,
    hasCandles: true,
    hasPiano: true,
    particlesType: 'roses',
    signText: "MARRY ME"
  },
  'wedding': {
    id: 'wedding',
    name: "To'y taklifnomasi",
    sub: "Oq gullar va tantana",
    badge: "Yangi",
    background: 0xf8f2e9,
    fogDensity: 0.006,
    ambientColor: 0xfff0d8,
    ambientIntensity: 0.95,
    sunColor: 0xffe2bc,
    sunIntensity: 0.9,
    floorColor: 0xecdcc6,
    floorRoughness: 0.12,
    floorMetalness: 0.25,
    ceilingColor: 0xf8efe1,
    wallsColor: 0xfdfaf6,
    frameColor: 0xe8c57e,
    carpetColor: 0xffffff,
    carpetMap: 'assets/carpet-color.webp',
    spotColor: 0xfff8ed,
    hasCandles: true,
    hasPiano: true,
    particlesType: 'roses',
    signText: "BAXTLI BO'LING"
  },
  'starry': {
    id: 'starry',
    name: "Yulduzli tun",
    sub: "Moviy koinot va yulduzlar",
    badge: null,
    background: 0x080718,
    fogDensity: 0.012,
    ambientColor: 0x8b5cf6,
    ambientIntensity: 0.45,
    sunColor: 0x38bdf8,
    sunIntensity: 0.6,
    floorColor: 0x110f2c,
    floorRoughness: 0.15,
    floorMetalness: 0.35,
    ceilingColor: 0x09071c,
    wallsColor: 0x151238,
    frameColor: 0xa78bfa,
    carpetColor: 0x7c3aed,
    carpetMap: null,
    spotColor: 0x38bdf8,
    hasCandles: true,
    hasPiano: true,
    particlesType: 'stars',
    signText: "YULDUZLARIM"
  },
  'autumn': {
    id: 'autumn',
    name: "Oltin kuz",
    sub: "Iliq xazon va shamlar",
    badge: null,
    background: 0xead3be,
    fogDensity: 0.008,
    ambientColor: 0xfbbf24,
    ambientIntensity: 0.8,
    sunColor: 0xf59e0b,
    sunIntensity: 0.85,
    floorColor: 0x854d0e,
    floorRoughness: 0.35,
    floorMetalness: 0.05,
    ceilingColor: 0xecdcc8,
    wallsColor: 0xdfc5ab,
    frameColor: 0xd97706,
    carpetColor: 0xc2410c,
    carpetMap: null,
    spotColor: 0xfde68a,
    hasCandles: true,
    hasPiano: true,
    particlesType: 'leaves',
    signText: "OLTIN FASL"
  },
  'cyberpunk': {
    id: 'cyberpunk',
    name: "Kiberpank",
    sub: "Neon chiroqlar va kelajak",
    badge: null,
    background: 0x060612,
    fogDensity: 0.014,
    ambientColor: 0x06b6d4,
    ambientIntensity: 0.5,
    sunColor: 0xec4899,
    sunIntensity: 0.7,
    floorColor: 0x0d0d22,
    floorRoughness: 0.08,
    floorMetalness: 0.6,
    ceilingColor: 0x070714,
    wallsColor: 0x13132e,
    frameColor: 0x06b6d4,
    carpetColor: 0xdb2777,
    carpetMap: null,
    spotColor: 0x22d3ee,
    hasCandles: false,
    hasPiano: true,
    particlesType: 'cyber',
    signText: "NEON LOVE"
  },
  'vintage': {
    id: 'vintage',
    name: "Vintage",
    sub: "Aristokrat yog'och va oltin",
    badge: null,
    background: 0x2b211a,
    fogDensity: 0.01,
    ambientColor: 0xfef08a,
    ambientIntensity: 0.65,
    sunColor: 0xfacc15,
    sunIntensity: 0.8,
    floorColor: 0x3f2e22,
    floorRoughness: 0.22,
    floorMetalness: 0.1,
    ceilingColor: 0x261d17,
    wallsColor: 0x3d2c22,
    frameColor: 0xca8a04,
    carpetColor: 0x14532d,
    carpetMap: null,
    spotColor: 0xfef08a,
    hasCandles: true,
    hasPiano: true,
    particlesType: null,
    signText: "ABADIYAT"
  },
  'sakura': {
    id: 'sakura',
    name: "Sakura",
    sub: "Pushti gilos gullari",
    badge: "Yangi",
    background: 0xfbe9ec,
    fogDensity: 0.007,
    ambientColor: 0xfbcfe8,
    ambientIntensity: 0.95,
    sunColor: 0xf472b6,
    sunIntensity: 0.85,
    floorColor: 0xecd5d8,
    floorRoughness: 0.18,
    floorMetalness: 0.08,
    ceilingColor: 0xfcf0f2,
    wallsColor: 0xfdf3f4,
    frameColor: 0xf472b6,
    carpetColor: 0xf472b6,
    carpetMap: 'assets/carpet-color.webp',
    spotColor: 0xffedd5,
    hasCandles: true,
    hasPiano: true,
    particlesType: 'sakura',
    signText: "BAHOR GULLARI"
  },
  'winter': {
    id: 'winter',
    name: "Qorli qish",
    sub: "Kumush qor va muz qasri",
    badge: "Yangi",
    background: 0xdbeafe,
    fogDensity: 0.009,
    ambientColor: 0xe0f2fe,
    ambientIntensity: 0.9,
    sunColor: 0xbae6fd,
    sunIntensity: 0.85,
    floorColor: 0xcfdce8,
    floorRoughness: 0.08,
    floorMetalness: 0.3,
    ceilingColor: 0xeff6ff,
    wallsColor: 0xe8f4fd,
    frameColor: 0x38bdf8,
    carpetColor: 0xf8fafc,
    carpetMap: 'assets/carpet-color.webp',
    spotColor: 0xffffff,
    hasCandles: true,
    hasPiano: true,
    particlesType: 'snow',
    signText: "QISHKI ERTAK"
  }
};

class MuseumWorld {
  constructor(container, config, onPhotoSelect, onProgressUpdate, audioManager, onInteractiveOpen, onProximityChange) {
    this.container = container;
    this.config = config;
    this.onPhotoSelect = onPhotoSelect;
    this.onProgressUpdate = onProgressUpdate;
    this.audio = audioManager;
    this.onInteractiveOpen = onInteractiveOpen;
    this.onProximityChange = onProximityChange;
    this.interactiveObjects = [];
    this.activeProximityType = null;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.clock = new THREE.Clock();

    // Calibration settings
    this.walkSpeed = 2.4;
    this.runSpeed = 3.6;
    this.turnSpeed = 8.0;
    this.cameraSensitivity = 0.0022;
    this.cameraDistance = 3.8;
    this.cameraHeight = 1.9;

    // View mode: 'third' or 'first'
    this.viewMode = 'third';

    // Player initial position in Room 1 (Entrance Hall)
    this.player = new THREE.Group();
    this.playerPos = new THREE.Vector3(0, 0, 14.5);
    this.playerRot = 0;              // Heading forward (-Z)
    this.playerSpeed = 0;
    this.playerRadius = 0.38;

    // Camera oriented facing the character (Front view on load!)
    this.cameraYaw = Math.PI;        // In front facing character
    this.cameraPitch = 0.18;
    this.targetCameraYaw = Math.PI;
    this.targetCameraPitch = 0.18;

    // Controls
    this.inputVector = { x: 0, y: 0 };
    this.keys = { forward: false, backward: false, left: false, right: false, shift: false };

    // Colliders (Walls, Partitions, Piano, Props)
    this.colliders = [];

    // Scene Collections
    this.frameMeshes = [];
    this.frameGroups = [];
    this.photoDataMap = new Map();
    this.visitedPhotos = new Set();
    this.candleLights = [];
    this.particlesSystem = null;
    this.themeObjects = new THREE.Group();
    this.romanticPropsGroup = new THREE.Group();
    this.heartsGroup = new THREE.Group();

    // Raycaster
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    this.stepTimer = 0;
    this.isAutoTour = false;
    this.autoTourIndex = 0;
    this.autoTourTimer = 0;

    this.init();
  }

  init() {
    this.initRenderer();
    this.initSceneLighting();
    this.buildThemeEnvironment(this.config.theme || 'marry-me');
    this.initAvatar();
    this.initControls();

    window.addEventListener('resize', () => this.onWindowResize());
    this.animate();
  }

  initRenderer() {
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 100);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    if (THREE.sRGBEncoding) this.renderer.outputEncoding = THREE.sRGBEncoding;

    this.container.appendChild(this.renderer.domElement);
    this.scene.add(this.themeObjects);
    this.scene.add(this.romanticPropsGroup);
    this.scene.add(this.heartsGroup);
  }

  initSceneLighting() {
    this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x555555, 0.95);
    this.hemiLight.position.set(0, 10, 0);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xffffff, 0.9);
    this.sunLight.position.set(4, 16, 8);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 2048;
    this.sunLight.shadow.mapSize.height = 2048;
    this.sunLight.shadow.bias = -0.0003;
    this.sunLight.shadow.camera.left = -14;
    this.sunLight.shadow.camera.right = 14;
    this.sunLight.shadow.camera.top = 25;
    this.sunLight.shadow.camera.bottom = -25;
    this.sunLight.shadow.camera.near = 1.0;
    this.sunLight.shadow.camera.far = 60.0;
    this.scene.add(this.sunLight);
  }

  // --- Flip Camera Angle (Face front vs Face back) ---
  flipCamera() {
    if (this.viewMode === 'first') {
      this.playerRot = (this.playerRot + Math.PI) % (Math.PI * 2);
      this.targetCameraYaw = this.playerRot;
      this.cameraYaw = this.playerRot;
    } else {
      this.targetCameraYaw = (this.targetCameraYaw + Math.PI) % (Math.PI * 2);
    }
  }

  // --- Dynamic Theme Switching (Supports all 10 themes) ---
  setTheme(themeId) {
    if (!MUSEUM_THEMES[themeId]) themeId = 'marry-me';
    this.config.theme = themeId;
    this.buildThemeEnvironment(themeId);
    if (this.audio) {
      this.audio.setTheme(themeId);
    }
  }

  buildThemeEnvironment(themeId) {
    const t = MUSEUM_THEMES[themeId] || MUSEUM_THEMES['marry-me'];

    this.scene.background = new THREE.Color(t.background);
    this.scene.fog = new THREE.FogExp2(t.background, t.fogDensity);

    this.hemiLight.color.set(t.ambientColor);
    this.hemiLight.intensity = t.ambientIntensity;
    this.sunLight.color.set(t.sunColor);
    this.sunLight.intensity = t.sunIntensity;

    while (this.themeObjects.children.length > 0) {
      const obj = this.themeObjects.children[0];
      this.themeObjects.remove(obj);
      if (obj.geometry) obj.geometry.dispose();
    }
    while (this.romanticPropsGroup.children.length > 0) {
      const obj = this.romanticPropsGroup.children[0];
      this.romanticPropsGroup.remove(obj);
      if (obj.geometry) obj.geometry.dispose();
    }

    this.frameMeshes = [];
    this.photoDataMap.clear();
    this.candleLights = [];
    this.colliders = [];

    // 1. Build 3 Connected Rooms (Entrance Hall, Main Gallery, Finale Sanctuary)
    this.build3Rooms(t);

    // 2. Build Red / Theme Carpets through all 3 rooms
    this.buildCarpet(t);

    // 3. Build 10 Photo Frames distributed across all 3 rooms
    this.buildPhotoFrames(t);

    // 4. Build Romantic Love Props (Balloons, Gifts, Diamond Ring, Arches)
    this.buildRomanticLoveProps(t);

    // 5. Build Theme Props & Piano
    this.buildThemeProps(t);

    // 6. Build Particles (Roses, Sakura, Snow, Stars, etc.)
    this.buildParticles(t.particlesType);

    // 7. Build Glowing 3D Sign in Room 3
    this.build3DSign(this.config.marry_me_text || t.signText, t);

    // 8. Setup Colliders for 3 rooms and obstacles
    this.initColliders();

    // 9. Dedicated character spotlight & floor sparkles for Qorong'i Dark Theme (Matching Screenshot)
    if (themeId === 'qorong' || t.id === 'qorong') {
      const charSpot = new THREE.SpotLight(0xffeed8, 4.2, 22.0, Math.PI / 4.0, 0.75, 1.2);
      charSpot.position.set(this.playerPos.x, 8.5, this.playerPos.z);
      const spotTarget = new THREE.Object3D();
      spotTarget.position.copy(this.playerPos);
      charSpot.target = spotTarget;
      charSpot.castShadow = true;
      charSpot.shadow.bias = -0.0005;
      this.themeObjects.add(charSpot);
      this.themeObjects.add(spotTarget);
      this.charSpot = charSpot;
      this.charSpotTarget = spotTarget;

      this.buildFloorSparkles();
    } else {
      this.charSpot = null;
      this.charSpotTarget = null;
    }

    // CRITICAL: Ensure player is ALWAYS in this.scene and NEVER lost
    if (!this.scene.children.includes(this.player)) {
      this.scene.add(this.player);
    }
    if (this.avatar && !this.player.children.includes(this.avatar.root)) {
      this.player.add(this.avatar.root);
    }
    if (this.avatar) {
      this.avatar.root.visible = (this.viewMode !== 'first');
    }
  }

  buildFloorSparkles() {
    const sparkleCount = 65;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(sparkleCount * 3);
    const col = new Float32Array(sparkleCount * 3);
    this.sparklePhases = new Float32Array(sparkleCount);
    this.sparkleBaseY = new Float32Array(sparkleCount);

    const colors = [
      new THREE.Color(0x34d399), // Emerald mint green
      new THREE.Color(0x10b981), // Jade green
      new THREE.Color(0xfbbf24), // Gold
      new THREE.Color(0xfef08a), // Warm yellow sparkle
      new THREE.Color(0x6ee7b7)  // Soft light green
    ];

    for (let i = 0; i < sparkleCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = 0.18 + Math.random() * 0.95;
      pos[i * 3] = Math.cos(ang) * rad;
      const y = 0.02 + Math.random() * 0.12;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = 14.5 + Math.sin(ang) * rad;

      this.sparkleBaseY[i] = y;
      this.sparklePhases[i] = Math.random() * Math.PI * 2;

      const c = colors[i % colors.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const p = new THREE.Points(geo, mat);
    this.themeObjects.add(p);
    this.floorSparkles = p;
  }

  // --- 3 Connected Rooms Architecture ---
  build3Rooms(t) {
    const hallW = 12.0;
    const totalL = 42.0; // from Z = +19.0 to Z = -23.0
    const hallH = 5.6;

    // Continuous Floor
    const floorGeo = new THREE.PlaneGeometry(hallW, totalL);
    const floorMat = new THREE.MeshStandardMaterial({
      color: t.floorColor,
      roughness: t.floorRoughness,
      metalness: t.floorMetalness
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -2.0);
    floor.receiveShadow = true;
    this.themeObjects.add(floor);

    // Ceiling
    const ceilGeo = new THREE.PlaneGeometry(hallW, totalL);
    const ceilMat = new THREE.MeshStandardMaterial({ color: t.ceilingColor, roughness: 0.85 });
    const ceiling = new THREE.Mesh(ceilGeo, ceilMat);
    ceiling.position.set(0, hallH, -2.0);
    ceiling.rotation.x = Math.PI / 2;
    this.themeObjects.add(ceiling);

    // Outer Boundary Walls
    const wallMat = new THREE.MeshStandardMaterial({ color: t.wallsColor, roughness: 0.85 });

    const addWall = (w, h, pos, rotY) => {
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallMat);
      wall.position.copy(pos);
      wall.rotation.y = rotY;
      wall.receiveShadow = true;
      this.themeObjects.add(wall);
    };

    // Left outer wall
    addWall(totalL, hallH, new THREE.Vector3(-hallW / 2, hallH / 2, -2.0), Math.PI / 2);
    // Right outer wall
    addWall(totalL, hallH, new THREE.Vector3(hallW / 2, hallH / 2, -2.0), -Math.PI / 2);
    // Entrance front wall (Z = +19.0)
    addWall(hallW, hallH, new THREE.Vector3(0, hallH / 2, 19.0), Math.PI);
    // Finale back wall (Z = -23.0)
    addWall(hallW, hallH, new THREE.Vector3(0, hallH / 2, -23.0), 0);

    // --- Dividing Partition Walls with Grand Arched Doorways ---
    // Arch 1 between Room 1 & Room 2 at Z = +6.0
    // Arch 2 between Room 2 & Room 3 at Z = -8.0
    const doorW = 3.6;
    const sideWallW = (hallW - doorW) / 2; // 4.2m on each side

    const buildArchPartition = (zPos, roomName) => {
      // Left partition wall
      const leftW = new THREE.Mesh(new THREE.BoxGeometry(sideWallW, hallH, 0.3), wallMat);
      leftW.position.set(-hallW / 2 + sideWallW / 2, hallH / 2, zPos);
      leftW.castShadow = true;
      leftW.receiveShadow = true;
      this.themeObjects.add(leftW);

      // Right partition wall
      const rightW = new THREE.Mesh(new THREE.BoxGeometry(sideWallW, hallH, 0.3), wallMat);
      rightW.position.set(hallW / 2 - sideWallW / 2, hallH / 2, zPos);
      rightW.castShadow = true;
      rightW.receiveShadow = true;
      this.themeObjects.add(rightW);

      // Top lintel above doorway
      const topLintel = new THREE.Mesh(new THREE.BoxGeometry(doorW, hallH - 4.1, 0.3), wallMat);
      topLintel.position.set(0, 4.1 + (hallH - 4.1) / 2, zPos);
      this.themeObjects.add(topLintel);

      // Decorative Golden Arch Frame
      const archMat = new THREE.MeshStandardMaterial({ color: t.frameColor, roughness: 0.3, metalness: 0.8 });
      for (const side of [-doorW / 2, doorW / 2]) {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 4.2, 12), archMat);
        pillar.position.set(side, 2.1, zPos);
        this.themeObjects.add(pillar);
      }
      const archBeam = new THREE.Mesh(new THREE.TorusGeometry(doorW / 2, 0.1, 8, 24, Math.PI), archMat);
      archBeam.position.set(0, 4.1 - 0.1, zPos);
      this.themeObjects.add(archBeam);

      // Room name badge above arch
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'rgba(25, 20, 16, 0.85)';
      ctx.roundRect(20, 15, 472, 98, 20);
      ctx.fill();
      ctx.strokeStyle = `#${((t && t.frameColor !== undefined) ? t.frameColor : 0xf472b6).toString(16).padStart(6, '0')}`;
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.font = 'bold 40px "SF Pro Display", Georgia, serif';
      ctx.fillStyle = '#ffd591';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(roomName, 256, 64);

      const signTex = new THREE.CanvasTexture(canvas);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), new THREE.MeshBasicMaterial({ map: signTex, transparent: true }));
      sign.position.set(0, 4.5, zPos + 0.18);
      this.themeObjects.add(sign);
    };

    buildArchPartition(6.0, "2-Xona: Asosiy Galereya");
    buildArchPartition(-8.0, "3-Xona: Romantik Maskun");
  }

  buildCarpet(t) {
    if (t.hasCarpet === false) {
      // Warm circular spotlight pool on the dark floor under character (Matching Screenshot)
      const poolCanvas = document.createElement('canvas');
      poolCanvas.width = 512;
      poolCanvas.height = 512;
      const pCtx = poolCanvas.getContext('2d');
      const grad = pCtx.createRadialGradient(256, 256, 15, 256, 256, 250);
      grad.addColorStop(0, 'rgba(255, 238, 205, 0.42)');
      grad.addColorStop(0.35, 'rgba(255, 222, 175, 0.22)');
      grad.addColorStop(0.7, 'rgba(255, 210, 150, 0.07)');
      grad.addColorStop(1, 'rgba(255, 210, 150, 0)');
      pCtx.fillStyle = grad;
      pCtx.fillRect(0, 0, 512, 512);

      const poolTex = new THREE.CanvasTexture(poolCanvas);
      const lightPool = new THREE.Mesh(
        new THREE.PlaneGeometry(3.6, 3.6),
        new THREE.MeshBasicMaterial({
          map: poolTex,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      lightPool.rotation.x = -Math.PI / 2;
      lightPool.position.set(0, 0.02, 14.5);
      this.themeObjects.add(lightPool);
      return;
    }

    const carpetW = 2.4;
    const totalL = 38.0;

    let carpetMat;
    if (t.carpetMap) {
      const tex = new THREE.TextureLoader().load(t.carpetMap);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(1.5, 18);
      carpetMat = new THREE.MeshStandardMaterial({
        map: tex,
        color: t.carpetColor,
        roughness: 0.85
      });
    } else {
      carpetMat = new THREE.MeshStandardMaterial({
        color: t.carpetColor,
        roughness: 0.75,
        metalness: 0.05
      });
    }

    const carpet = new THREE.Mesh(new THREE.PlaneGeometry(carpetW, totalL), carpetMat);
    carpet.rotation.x = -Math.PI / 2;
    carpet.position.set(0, 0.015, -2.0);
    carpet.receiveShadow = true;
    this.themeObjects.add(carpet);

    // Golden fringe edges
    const fringeMat = new THREE.MeshStandardMaterial({ color: t.frameColor, roughness: 0.3, metalness: 0.8 });
    for (const side of [-1, 1]) {
      const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, totalL), fringeMat);
      fringe.position.set(side * (carpetW / 2 + 0.02), 0.018, -2.0);
      this.themeObjects.add(fringe);
    }

    // Cylindrical glass candle lanterns along the red carpet (Matching Screenshot)
    if (t.id === 'marry-me' || t.hasCandles) {
      const lanternMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.32,
        roughness: 0.05,
        metalness: 0.1
      });
      const waxMat = new THREE.MeshStandardMaterial({ color: 0xfffcf5, roughness: 0.6 });
      const flameMat = new THREE.MeshBasicMaterial({ color: 0xffa028 });

      for (let z = 16.0; z >= -21.0; z -= 2.2) {
        for (const side of [-1, 1]) {
          const lx = side * (carpetW / 2 + 0.22);

          const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.38, 14, 1, true), lanternMat);
          glass.position.set(lx, 0.19, z);
          this.themeObjects.add(glass);

          const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.18, 10), waxMat);
          wax.position.set(lx, 0.09, z);
          this.themeObjects.add(wax);

          const flame = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), flameMat);
          flame.scale.set(0.8, 1.6, 0.8);
          flame.position.set(lx, 0.20, z);
          this.themeObjects.add(flame);
        }
      }

      // Scattered Red Rose Petals on the carpet & floor (Matching Screenshot)
      const petalColors = [0xbe123c, 0xe11d48, 0x9f1239, 0x881337];
      const pGeo = new THREE.PlaneGeometry(0.065, 0.05);

      for (let i = 0; i < 130; i++) {
        const pColor = petalColors[i % petalColors.length];
        const pMat = new THREE.MeshBasicMaterial({ color: pColor, side: THREE.DoubleSide });
        const petal = new THREE.Mesh(pGeo, pMat);
        petal.rotation.x = -Math.PI / 2;
        petal.rotation.z = Math.random() * Math.PI * 2;

        const px = (Math.random() - 0.5) * (carpetW * 1.35);
        const pz = 16.0 - Math.random() * 37.5;
        petal.position.set(px, 0.022, pz);
        this.themeObjects.add(petal);
      }
    }
  }

  buildPhotoFrames(t) {
    const photos = this.config.photos || [];
    const hallW = 12.0;

    // Clear any previous frame groups/meshes & video elements
    if (this.videoElements && this.videoElements.length) {
      this.videoElements.forEach(item => {
        try {
          item.video.pause();
          item.video.src = '';
        } catch (e) {}
      });
    }
    this.videoElements = [];

    if (this.frameGroups && this.frameGroups.length) {
      this.frameGroups.forEach(grp => {
        this.themeObjects.remove(grp);
      });
    }
    this.frameGroups = [];
    this.frameMeshes = [];
    this.photoDataMap.clear();

    // Distributed across 3 rooms at natural museum eye level (Y = 1.85m):
    // Room 1 (Entrance, Z: +18 to +6): Photos 1, 2, 3, 4 (immediately visible on both walls)
    // Room 2 (Main Gallery, Z: +6 to -8): Photos 5, 6, 7, 8
    // Room 3 (Finale Sanctuary, Z: -8 to -23): Photos 9, 10 (Hero centerpiece above arch)
    const wallDist = hallW / 2 - 0.12;
    const slots = [
      // Room 1: Entrance Gallery
      { pos: new THREE.Vector3(-wallDist, 1.85, 12.5), rotY: Math.PI / 2 },
      { pos: new THREE.Vector3(wallDist, 1.85, 12.5), rotY: -Math.PI / 2 },
      { pos: new THREE.Vector3(-wallDist, 1.85, 9.0), rotY: Math.PI / 2 },
      { pos: new THREE.Vector3(wallDist, 1.85, 9.0), rotY: -Math.PI / 2 },

      // Room 2: Main Grand Gallery
      { pos: new THREE.Vector3(-wallDist, 1.85, 2.5), rotY: Math.PI / 2 },
      { pos: new THREE.Vector3(wallDist, 1.85, 2.5), rotY: -Math.PI / 2 },
      { pos: new THREE.Vector3(-wallDist, 1.85, -3.5), rotY: Math.PI / 2 },
      { pos: new THREE.Vector3(wallDist, 1.85, -3.5), rotY: -Math.PI / 2 },

      // Room 3: Finale Romantic Sanctuary
      { pos: new THREE.Vector3(-wallDist, 1.85, -13.5), rotY: Math.PI / 2 },
      // Photo 10: Grand Portrait Centerpiece inside the love arch (Matching Screenshot)
      { pos: new THREE.Vector3(0, 2.38, -22.75), rotY: 0, isHero: true }
    ];

    const texLoader = new THREE.TextureLoader();
    const frameMat = new THREE.MeshStandardMaterial({
      color: t.frameColor,
      roughness: 0.32,
      metalness: 0.75
    });
    const matPaper = new THREE.MeshStandardMaterial({
      color: 0xfdfaf4,
      roughness: 0.95
    });

    slots.forEach((slot, idx) => {
      const photo = photos[idx] || {
        id: idx + 1,
        src: `assets/photos/photo_${idx + 1}.jpg`,
        title: `Esdalik #${idx + 1}`,
        description: 'Chiroyli xotiralar',
        date: '2026'
      };
      const mediaSrc = (photo.src || '').replace(/^\/(assets|uploads)\//, '$1/');

      const maxW = slot.isHero ? 1.35 : 2.0;
      const maxH = slot.isHero ? 1.85 : 1.5;
      const fD = 0.08;

      // Initial proportional dimensions (standard 4:3)
      let initialW = maxW;
      let initialH = maxW / (4 / 3);
      if (initialH > maxH) {
        initialH = maxH;
        initialW = initialH * (4 / 3);
      }

      const group = new THREE.Group();
      group.position.copy(slot.pos);
      group.rotation.y = slot.rotY;

      // Outer Luxury Frame Box
      const frameMesh = new THREE.Mesh(
        new THREE.BoxGeometry(initialW + 0.16, initialH + 0.16, fD),
        frameMat
      );
      frameMesh.castShadow = true;
      group.add(frameMesh);

      // Inner Mat Board (Clean ivory paper)
      const matMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(initialW + 0.04, initialH + 0.04),
        matPaper
      );
      matMesh.position.z = fD / 2 + 0.003;
      group.add(matMesh);

      // Overhead Spotlight Fixture
      const lamp = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.02, initialW * 0.5, 8),
        frameMat
      );
      lamp.position.set(0, initialH / 2 + 0.22, 0.28);
      lamp.rotation.z = Math.PI / 2;
      group.add(lamp);

      // Photo Canvas Texture with dynamic natural aspect-ratio preservation
      const photoMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const photoMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(initialW, initialH),
        photoMat
      );
      photoMesh.position.z = fD / 2 + 0.006;
      photoMesh.userData = { photoIndex: idx, photo: photo };
      group.add(photoMesh);

      const spot = new THREE.SpotLight(t.spotColor, 1.35, 6.0, Math.PI / 4, 0.5, 1.2);
      spot.position.set(0, initialH / 2 + 0.26, 0.35);
      spot.target = photoMesh;
      group.add(spot);
      group.add(spot.target);

      const isVideo = Boolean(photo.isVideo || /\.(mp4|webm|mov)(\?.*)?$/i.test(mediaSrc));

      if (isVideo) {
        // High Performance Video Texture for 3D Video Playback!
        const videoEl = document.createElement('video');
        videoEl.src = mediaSrc;
        videoEl.crossOrigin = 'anonymous';
        videoEl.loop = true;
        videoEl.muted = true;
        videoEl.setAttribute('muted', '');
        videoEl.preload = 'auto';
        videoEl.playsInline = true;
        videoEl.setAttribute('playsinline', '');
        videoEl.setAttribute('webkit-playsinline', '');
        videoEl.autoplay = true;

        videoEl.onloadedmetadata = () => {
          if (videoEl.videoWidth && videoEl.videoHeight) {
            const vAspect = videoEl.videoWidth / videoEl.videoHeight;
            let fitW = maxW;
            let fitH = fitW / vAspect;
            if (fitH > maxH) {
              fitH = maxH;
              fitW = fitH * vAspect;
            }

            photoMesh.geometry.dispose();
            photoMesh.geometry = new THREE.PlaneGeometry(fitW, fitH);

            frameMesh.geometry.dispose();
            frameMesh.geometry = new THREE.BoxGeometry(fitW + 0.16, fitH + 0.16, fD);

            matMesh.geometry.dispose();
            matMesh.geometry = new THREE.PlaneGeometry(fitW + 0.04, fitH + 0.04);

            lamp.position.y = fitH / 2 + 0.22;
            lamp.scale.set(fitW / maxW, 1, 1);
            spot.position.y = fitH / 2 + 0.26;
          }
        };

        const videoTex = new THREE.VideoTexture(videoEl);
        if (THREE.sRGBEncoding) videoTex.encoding = THREE.sRGBEncoding;
        videoTex.minFilter = THREE.LinearFilter;
        videoTex.magFilter = THREE.LinearFilter;
        videoTex.format = THREE.RGBAFormat;

        photoMat.map = videoTex;
        photoMat.needsUpdate = true;

        videoEl.play().catch(e => console.log('Video autoplay:', e));

        this.videoElements.push({
          video: videoEl,
          mesh: photoMesh,
          group: group,
          worldPos: new THREE.Vector3()
        });
      } else {
        // Load image texture with exact natural aspect-ratio preservation
        texLoader.load(mediaSrc, (loadedTex) => {
          if (THREE.sRGBEncoding) loadedTex.encoding = THREE.sRGBEncoding;
          loadedTex.generateMipmaps = true;
          loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
          photoMat.map = loadedTex;
          photoMat.needsUpdate = true;

          if (loadedTex.image && loadedTex.image.width && loadedTex.image.height) {
            const imgAspect = loadedTex.image.width / loadedTex.image.height;
            let fitW = maxW;
            let fitH = fitW / imgAspect;
            if (fitH > maxH) {
              fitH = maxH;
              fitW = fitH * imgAspect;
            }

            photoMesh.geometry.dispose();
            photoMesh.geometry = new THREE.PlaneGeometry(fitW, fitH);

            frameMesh.geometry.dispose();
            frameMesh.geometry = new THREE.BoxGeometry(fitW + 0.16, fitH + 0.16, fD);

            matMesh.geometry.dispose();
            matMesh.geometry = new THREE.PlaneGeometry(fitW + 0.04, fitH + 0.04);

            lamp.position.y = fitH / 2 + 0.22;
            lamp.scale.set(fitW / maxW, 1, 1);
            spot.position.y = fitH / 2 + 0.26;
          }
        });
      }

      this.themeObjects.add(group);
      this.frameGroups.push(group);
      this.frameMeshes.push(photoMesh);
      this.photoDataMap.set(idx, { mesh: photoMesh, photo: photo, group: group });
    });
  }

  // --- Romantic Love Props (Balloons, Gifts, Diamond Ring, Flowers) ---
  buildRomanticLoveProps(t) {
    // 1. Clusters of 3D Heart Balloons (floating in Room 1 & Room 3)
    const balloonPositions = [
      new THREE.Vector3(-3.8, 0, 16.0),
      new THREE.Vector3(3.8, 0, 16.0),
      new THREE.Vector3(-3.5, 0, -18.0),
      new THREE.Vector3(3.5, 0, -18.0)
    ];

    balloonPositions.forEach((bPos) => {
      this.createHeartBalloonCluster(bPos.x, bPos.z);
    });

    // 2. Luxury Wrapped Gift Boxes with Golden Bows (placed along carpet & pedestals)
    const giftPositions = [
      { x: -1.6, z: 12.0, size: 0.45, color: 0xd9264a },
      { x: -1.8, z: 11.5, size: 0.35, color: 0xffffff },
      { x: 1.6, z: -5.0, size: 0.48, color: 0xd9264a },
      { x: 1.8, z: -5.6, size: 0.36, color: 0xf59e0b },
      { x: -2.0, z: -19.5, size: 0.55, color: 0xd9264a },
      { x: -1.5, z: -20.2, size: 0.4, color: 0xffffff }
    ];

    giftPositions.forEach((g) => {
      this.createGiftBox(g.x, g.z, g.size, g.color);
    });

    // 3. Giant Glowing Diamond Engagement Ring on velvet pedestal (in Room 3)
    this.createEngagementRingPedestal(2.8, -17.5);

    // 4. Lush Rose Floral Trellis Arch around Photo 10 (Hero Centerpiece)
    this.buildHeroRoseArch(t);

    // 5. Grand Palace Crystal Chandelier in Room 2 (Main Gallery)
    this.buildGrandChandelier(t);

    // 6. Architectural Moldings & Baseboards
    this.buildArchitecturalTrims(t);

    // 7. Wedding Ceremony Interactive Showcase in Room 3 (Groom, ATM, Yandex Location, Invitation Box)
    this.buildWeddingCeremonyRoom(t);
  }

  buildHeroRoseArch(t) {
    const archGroup = new THREE.Group();
    archGroup.position.set(0, 0, -22.7);

    // 1. Grand Square Floral Wall Arch (Exact match to screenshot)
    const archW = 3.4;
    const archH = 3.45;
    const innerW = 1.45;
    const innerH = 1.95;
    const borderThickness = 0.50;

    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x14532d,
      roughness: 0.65
    });

    const colW = (archW - innerW) / 2;
    const baseCols = [
      { x: -(innerW / 2 + colW / 2), y: archH / 2, w: colW, h: archH },
      { x: (innerW / 2 + colW / 2),  y: archH / 2, w: colW, h: archH },
      { x: 0, y: archH - borderThickness / 2, w: innerW, h: borderThickness },
      { x: 0, y: borderThickness / 2, w: innerW, h: borderThickness }
    ];

    baseCols.forEach(b => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, 0.34), leafMat);
      box.position.set(b.x, b.y, 0);
      archGroup.add(box);
    });

    // Hundreds of dense 3D rose clusters across the square arch
    const roseColors = [0xbe123c, 0xe11d48, 0x9f1239, 0xfecdd3, 0xfffbeb];
    const roseMats = roseColors.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.42 }));

    const roseCount = 150;
    for (let i = 0; i < roseCount; i++) {
      let rx = 0, ry = 0;
      const section = Math.random();
      if (section < 0.35) {
        rx = -(innerW / 2 + Math.random() * colW);
        ry = 0.15 + Math.random() * (archH - 0.2);
      } else if (section < 0.70) {
        rx = (innerW / 2 + Math.random() * colW);
        ry = 0.15 + Math.random() * (archH - 0.2);
      } else if (section < 0.88) {
        rx = (Math.random() - 0.5) * innerW;
        ry = archH - borderThickness + Math.random() * borderThickness;
      } else {
        rx = (Math.random() - 0.5) * innerW;
        ry = 0.1 + Math.random() * borderThickness;
      }

      const rz = 0.16 + (Math.random() - 0.5) * 0.08;
      const roseGroup = new THREE.Group();
      roseGroup.position.set(rx, ry, rz);

      const rMat = roseMats[i % roseMats.length];
      const rSize = 0.075 + Math.random() * 0.035;
      const roseCore = new THREE.Mesh(new THREE.SphereGeometry(rSize, 8, 8), rMat);
      roseGroup.add(roseCore);

      for (let p = 0; p < 4; p++) {
        const petal = new THREE.Mesh(new THREE.SphereGeometry(rSize * 0.7, 6, 6), rMat);
        petal.scale.set(1.2, 0.4, 1.2);
        petal.position.set(
          Math.cos((p * Math.PI) / 2) * (rSize * 0.55),
          0.01,
          Math.sin((p * Math.PI) / 2) * (rSize * 0.55)
        );
        roseGroup.add(petal);
      }

      archGroup.add(roseGroup);
    }

    // 2. Glowing 3D "MARRY ME" text in serif font right beneath the hero frame (Matching Screenshot)
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 1024;
    signCanvas.height = 256;
    const sCtx = signCanvas.getContext('2d');
    sCtx.font = 'bold 96px "Times New Roman", Georgia, serif';
    sCtx.textAlign = 'center';
    sCtx.textBaseline = 'middle';
    sCtx.shadowColor = '#fbbf24';
    sCtx.shadowBlur = 28;
    sCtx.fillStyle = '#ffedd5';
    sCtx.fillText(this.config.marry_me_text || 'MARRY ME', 512, 128);

    const signTex = new THREE.CanvasTexture(signCanvas);
    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 0.6),
      new THREE.MeshBasicMaterial({
        map: signTex,
        transparent: true,
        blending: THREE.AdditiveBlending
      })
    );
    signMesh.position.set(0, 1.35, 0.22);
    archGroup.add(signMesh);

    // Warm golden point light shining from the sign
    const signGlow = new THREE.PointLight(0xffedd5, 1.8, 5.5);
    signGlow.position.set(0, 1.45, 0.45);
    archGroup.add(signGlow);

    // 3. "Bizning muzeyimiz" backlit title on the wall above the arch (Matching Screenshot)
    const topTextCanvas = document.createElement('canvas');
    topTextCanvas.width = 1024;
    topTextCanvas.height = 128;
    const tCtx = topTextCanvas.getContext('2d');
    tCtx.font = 'bold 54px "Times New Roman", Georgia, serif';
    tCtx.textAlign = 'center';
    tCtx.textBaseline = 'middle';
    tCtx.fillStyle = '#2c1e15';
    tCtx.fillText('Bizning muzeyimiz', 512, 64);

    const topTextTex = new THREE.CanvasTexture(topTextCanvas);
    const topTextMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 0.4),
      new THREE.MeshBasicMaterial({ map: topTextTex, transparent: true })
    );
    topTextMesh.position.set(0, 4.35, 0.05);
    archGroup.add(topTextMesh);

    // 4. Golden Cove Lighting Bar along top of the wall (Matching Screenshot)
    const coveLight = new THREE.Mesh(
      new THREE.BoxGeometry(9.6, 0.14, 0.14),
      new THREE.MeshBasicMaterial({ color: 0xffedd5 })
    );
    coveLight.position.set(0, 5.25, 0.08);
    archGroup.add(coveLight);

    const coveSpot = new THREE.SpotLight(0xffd59e, 2.4, 14.0, Math.PI / 3, 0.8, 1.2);
    coveSpot.position.set(0, 5.25, 0.45);
    coveSpot.target = topTextMesh;
    archGroup.add(coveSpot);
    archGroup.add(coveSpot.target);

    this.themeObjects.add(archGroup);

    // 5. Side Pedestals with Vases & Glowing Floor Orbs (Matching Screenshot)
    const urnMat = new THREE.MeshStandardMaterial({ color: 0xf5eee6, roughness: 0.35 });
    const vaseBlack = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.2 });
    const orbMat = new THREE.MeshStandardMaterial({
      color: 0xfff3d6,
      emissive: 0xffd8a8,
      emissiveIntensity: 0.75,
      roughness: 0.2
    });

    const pedestalConfigs = [
      { x: -3.2, z: -17.5, h: 1.1 },
      { x: 3.2,  z: -17.5, h: 1.1 },
      { x: -3.6, z: -20.5, h: 0.95 },
      { x: 3.6,  z: -20.5, h: 0.95 }
    ];

    pedestalConfigs.forEach(p => {
      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.55, p.h, 0.55), urnMat);
      ped.position.set(p.x, p.h / 2, p.z);
      ped.castShadow = true;
      this.themeObjects.add(ped);

      const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.45, 12), vaseBlack);
      vase.position.set(p.x, p.h + 0.22, p.z);
      this.themeObjects.add(vase);

      const bouquet = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), new THREE.MeshStandardMaterial({ color: 0xfff1f2, roughness: 0.5 }));
      bouquet.scale.set(1.1, 0.9, 1.1);
      bouquet.position.set(p.x, p.h + 0.46, p.z);
      this.themeObjects.add(bouquet);

      for (const offset of [-0.45, 0.45]) {
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), orbMat);
        orb.position.set(p.x + offset, 0.12, p.z + (Math.random() - 0.5) * 0.4);
        this.themeObjects.add(orb);
      }
    });

    // 6. Ceiling Hanging LED Fairy Light Curtains (Matching Screenshot)
    this.buildCeilingFairyLightCurtains();
  }

  buildCeilingFairyLightCurtains() {
    const strandCount = 55;
    const pointsPerStrand = 14;
    const totalPoints = strandCount * pointsPerStrand;

    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(totalPoints * 3);
    const col = new Float32Array(totalPoints * 3);

    const warmLight = new THREE.Color(0xfff4e0);
    const goldLight = new THREE.Color(0xfde68a);

    let idx = 0;
    for (let s = 0; s < strandCount; s++) {
      const sx = (Math.random() - 0.5) * 9.6;
      const sz = -12.5 - Math.random() * 9.8;
      const dropLen = 1.8 + Math.random() * 1.8;
      const topY = 5.4;

      for (let p = 0; p < pointsPerStrand; p++) {
        const py = topY - (p / (pointsPerStrand - 1)) * dropLen;
        pos[idx * 3] = sx + (Math.random() - 0.5) * 0.02;
        pos[idx * 3 + 1] = py;
        pos[idx * 3 + 2] = sz + (Math.random() - 0.5) * 0.02;

        const c = p % 2 === 0 ? warmLight : goldLight;
        col[idx * 3] = c.r;
        col[idx * 3 + 1] = c.g;
        col[idx * 3 + 2] = c.b;

        idx++;
      }
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const fairyLights = new THREE.Points(geo, mat);
    this.themeObjects.add(fairyLights);
    this.fairyLightsSystem = fairyLights;
  }

  buildGrandChandelier(t) {
    const chGroup = new THREE.Group();
    chGroup.position.set(0, 4.3, -1.0); // Center of Room 2 (Main Gallery)

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.18,
      metalness: 0.9
    });

    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.85,
      opacity: 0.95,
      transparent: true,
      roughness: 0.05,
      ior: 1.8,
      reflectivity: 0.8
    });

    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.3, 8), goldMat);
    chain.position.y = 0.65;
    chGroup.add(chain);

    const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.16, 16), goldMat);
    canopy.position.y = 1.3;
    canopy.rotation.x = Math.PI;
    chGroup.add(canopy);

    const ringRadii = [0.45, 0.85, 1.25];
    ringRadii.forEach((r, idx) => {
      const ringY = -idx * 0.22;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 8, 32), goldMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = ringY;
      chGroup.add(ring);

      for (let a = 0; a < 4; a++) {
        const armAngle = (a * Math.PI) / 2;
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, r, 6), goldMat);
        arm.rotation.z = Math.PI / 2;
        arm.rotation.y = armAngle;
        arm.position.y = ringY;
        chGroup.add(arm);
      }

      const crystalCount = 12 + idx * 8;
      for (let c = 0; c < crystalCount; c++) {
        const ang = (c / crystalCount) * Math.PI * 2;
        const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 1), crystalMat);
        prism.scale.set(0.6, 1.8, 0.6);
        prism.position.set(Math.cos(ang) * r, ringY - 0.12, Math.sin(ang) * r);
        chGroup.add(prism);
      }
    });

    const chLight = new THREE.PointLight(0xffe6b8, 1.6, 14.0, 1.6);
    chLight.position.set(0, -0.3, 0);
    chGroup.add(chLight);

    this.themeObjects.add(chGroup);
  }

  buildArchitecturalTrims(t) {
    const hallW = 12.0;
    const totalL = 42.0;
    const hallH = 5.6;

    const trimMat = new THREE.MeshStandardMaterial({
      color: t.frameColor,
      roughness: 0.35,
      metalness: 0.6
    });

    for (const side of [-hallW / 2 + 0.04, hallW / 2 - 0.04]) {
      const baseboard = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, totalL), trimMat);
      baseboard.position.set(side, 0.14, -2.0);
      this.themeObjects.add(baseboard);

      const crown = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, totalL), trimMat);
      crown.position.set(side, hallH - 0.08, -2.0);
      this.themeObjects.add(crown);

      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, totalL), trimMat);
      rail.position.set(side, 3.9, -2.0);
      this.themeObjects.add(rail);
    }

    for (const z of [18.96, -22.96]) {
      const baseboard = new THREE.Mesh(new THREE.BoxGeometry(hallW, 0.28, 0.08), trimMat);
      baseboard.position.set(0, 0.14, z);
      this.themeObjects.add(baseboard);

      const crown = new THREE.Mesh(new THREE.BoxGeometry(hallW, 0.16, 0.12), trimMat);
      crown.position.set(0, hallH - 0.08, z);
      this.themeObjects.add(crown);
    }
  }

  createHeartBalloonCluster(x, z) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);

    const colors = [0xf43f5e, 0xfb7185, 0xffffff, 0xe11d48];
    const stringMat = new THREE.LineBasicMaterial({ color: 0xcccccc });

    for (let i = 0; i < 5; i++) {
      const bx = (Math.random() - 0.5) * 0.5;
      const bz = (Math.random() - 0.5) * 0.5;
      const by = 2.4 + Math.random() * 0.8;

      // Heart Shape geometry
      const heartShape = new THREE.Shape();
      const s = 0.22;
      heartShape.moveTo(0, s * 0.3);
      heartShape.bezierCurveTo(0, s * 0.6, -s * 0.5, s * 1.0, -s * 0.9, s * 0.6);
      heartShape.bezierCurveTo(-s * 1.2, s * 0.2, -s * 0.9, -s * 0.4, 0, -s * 1.0);
      heartShape.bezierCurveTo(s * 0.9, -s * 0.4, s * 1.2, s * 0.2, s * 0.9, s * 0.6);
      heartShape.bezierCurveTo(s * 0.5, s * 1.0, 0, s * 0.6, 0, s * 0.3);

      const extrudeSettings = { depth: 0.14, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.05, bevelThickness: 0.05 };
      const heartGeo = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
      const balloonMat = new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        roughness: 0.15,
        metalness: 0.2
      });
      const balloon = new THREE.Mesh(heartGeo, balloonMat);
      balloon.position.set(bx, by, bz);
      balloon.scale.set(0.9, 0.9, 0.9);
      group.add(balloon);

      // String line
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(bx, by - 0.2, bz),
        new THREE.Vector3(0, 0, 0)
      ]);
      const line = new THREE.Line(lineGeo, stringMat);
      group.add(line);
    }

    this.romanticPropsGroup.add(group);
  }

  createGiftBox(x, z, size, boxColor) {
    const group = new THREE.Group();
    group.position.set(x, size / 2, z);

    const boxMat = new THREE.MeshStandardMaterial({ color: boxColor, roughness: 0.3 });
    const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.2, metalness: 0.8 });

    // Main box
    const box = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), boxMat);
    box.castShadow = true;
    group.add(box);

    // Ribbons
    const ribH = new THREE.Mesh(new THREE.BoxGeometry(size + 0.01, size + 0.01, size * 0.2), ribbonMat);
    group.add(ribH);
    const ribV = new THREE.Mesh(new THREE.BoxGeometry(size * 0.2, size + 0.01, size + 0.01), ribbonMat);
    group.add(ribV);

    // Bow on top
    const bowL = new THREE.Mesh(new THREE.TorusGeometry(size * 0.14, size * 0.04, 8, 16), ribbonMat);
    bowL.position.set(-size * 0.08, size / 2 + size * 0.08, 0);
    bowL.rotation.y = Math.PI / 4;
    group.add(bowL);

    const bowR = new THREE.Mesh(new THREE.TorusGeometry(size * 0.14, size * 0.04, 8, 16), ribbonMat);
    bowR.position.set(size * 0.08, size / 2 + size * 0.08, 0);
    bowR.rotation.y = -Math.PI / 4;
    group.add(bowR);

    this.romanticPropsGroup.add(group);
  }

  createEngagementRingPedestal(x, z) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);

    // Marble column pedestal
    const colMat = new THREE.MeshStandardMaterial({ color: 0xfbf8f3, roughness: 0.25 });
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 1.0, 20), colMat);
    col.position.y = 0.5;
    col.castShadow = true;
    group.add(col);

    // Velvet cushion
    const cushionMat = new THREE.MeshStandardMaterial({ color: 0x9f1239, roughness: 0.7 });
    const cushion = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.12, 18), cushionMat);
    cushion.position.y = 1.05;
    group.add(cushion);

    // Golden Ring
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.15, metalness: 0.95 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.035, 12, 32), goldMat);
    ring.rotation.x = Math.PI / 3;
    ring.position.set(0, 1.25, 0);
    group.add(ring);

    // Sparkling Diamond Crystal
    const diamondMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.8,
      opacity: 1,
      transparent: true,
      roughness: 0.05,
      ior: 2.4,
      reflectivity: 0.9
    });
    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 1), diamondMat);
    diamond.position.set(0, 1.45, 0.05);
    group.add(diamond);

    // Glowing point light on the diamond
    const ringLight = new THREE.PointLight(0xffeed6, 1.1, 3.5);
    ringLight.position.set(0, 1.6, 0);
    group.add(ringLight);

    this.romanticPropsGroup.add(group);
  }

  buildThemeProps(t) {
    if (t.hasCandles) this.buildCandles();
    if (t.hasPiano) this.loadPianoModel();
    this.loadViolinModel();
  }

  buildCandles() {
    const waxMat = new THREE.MeshStandardMaterial({ color: 0xfffcf5, roughness: 0.6 });
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xff9d26 });

    // Line candles along the central red carpet throughout all 3 rooms
    for (let z = 16.0; z >= -20.0; z -= 2.4) {
      // Don't place candles inside the doorways
      if ((z > 4.8 && z < 7.2) || (z > -9.2 && z < -6.8)) continue;

      for (const side of [-1, 1]) {
        const group = new THREE.Group();
        group.position.set(side * 1.35, 0, z);

        const glass = new THREE.Mesh(
          new THREE.CylinderGeometry(0.12, 0.12, 0.35, 12, 1, true),
          new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, roughness: 0.1 })
        );
        glass.position.y = 0.18;
        group.add(glass);

        const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.2, 8), waxMat);
        wax.position.y = 0.1;
        group.add(wax);

        const flame = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), flameMat);
        flame.position.y = 0.23;
        flame.scale.set(0.7, 1.5, 0.7);
        group.add(flame);

        if (Math.abs(z % 4.8) < 0.8) {
          const pLight = new THREE.PointLight(0xffa834, 0.45, 2.5);
          pLight.position.set(0, 0.25, 0);
          group.add(pLight);
          this.candleLights.push(pLight);
        }

        this.themeObjects.add(group);
      }
    }
  }

  loadPianoModel() {
    const loader = new THREE.GLTFLoader();
    if (window.MeshoptDecoder) loader.setMeshoptDecoder(window.MeshoptDecoder);

    // Place Piano in Room 3 (Finale)
    loader.load('assets/piano.glb', (gltf) => {
      const piano = gltf.scene;
      piano.scale.set(1.35, 1.35, 1.35);
      piano.position.set(-2.8, 0, -17.5);
      piano.rotation.y = Math.PI / 4;
      piano.userData = { isPiano: true };
      piano.traverse((c) => {
        if (c.isMesh) {
          c.castShadow = true;
          c.receiveShadow = true;
        }
      });
      this.themeObjects.add(piano);
      this.pianoObject = piano;
    }, undefined, () => {
      this.buildProceduralPiano();
    });
  }

  buildProceduralPiano() {
    const group = new THREE.Group();
    group.position.set(-2.8, 0, -17.5);
    group.rotation.y = Math.PI / 4;

    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15 });
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.2 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.6, 1.4), whiteMat);
    body.position.y = 0.8;
    group.add(body);

    const keys = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.3), blackMat);
    keys.position.set(0, 0.6, 0.7);
    group.add(keys);

    for (const [x, z] of [[-0.65, -0.55], [0.65, -0.55], [0, 0.55]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.7, 8), whiteMat);
      leg.position.set(x, 0.35, z);
      group.add(leg);
    }
    this.themeObjects.add(group);
    this.pianoObject = group;
  }

  loadViolinModel() {
    const ped = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.4, 0.9, 16),
      new THREE.MeshStandardMaterial({ color: 0xf5f0e8, roughness: 0.3 })
    );
    ped.position.set(2.6, 0.45, -2.5); // In Room 2
    ped.castShadow = true;
    this.themeObjects.add(ped);

    const loader = new THREE.GLTFLoader();
    if (window.MeshoptDecoder) loader.setMeshoptDecoder(window.MeshoptDecoder);
    loader.load('assets/violin.glb', (gltf) => {
      const violin = gltf.scene;
      violin.scale.set(1.2, 1.2, 1.2);
      violin.position.set(2.6, 0.95, -2.5);
      violin.rotation.set(0.2, -Math.PI / 3, 0.1);
      this.themeObjects.add(violin);
    });
  }

  build3DSign(text, t) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = 'rgba(20, 16, 12, 0.92)';
    ctx.roundRect(40, 30, 944, 196, 30);
    ctx.fill();

    ctx.strokeStyle = `#${((t && t.frameColor !== undefined) ? t.frameColor : 0xf472b6).toString(16).padStart(6, '0')}`;
    ctx.lineWidth = 8;
    ctx.stroke();

    ctx.font = 'bold 72px "SF Pro Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffd591';
    ctx.shadowColor = '#ffaa3b';
    ctx.shadowBlur = 18;
    ctx.fillText(text, 512, 128);

    const tex = new THREE.CanvasTexture(canvas);
    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 0.95),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true })
    );
    signMesh.position.set(0, 4.2, -22.8);
    this.themeObjects.add(signMesh);

    const signLight = new THREE.PointLight(0xffbb66, 1.2, 6.0);
    signLight.position.set(0, 3.6, -22.2);
    this.themeObjects.add(signLight);
  }

  buildParticles(type) {
    const count = 180;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 1] = Math.random() * 5.0 + 0.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 38;
      speeds[i] = 0.4 + Math.random() * 0.5;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.particleSpeeds = speeds;

    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');

    let color = 0xffffff;
    let size = 0.16;

    if (type === 'roses') {
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.ellipse(32, 32, 28, 18, Math.PI / 4, 0, Math.PI * 2);
      ctx.fill();
      color = 0xef4444;
      size = 0.18;
    } else if (type === 'sakura') {
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.ellipse(32, 32, 26, 16, Math.PI / 3, 0, Math.PI * 2);
      ctx.fill();
      color = 0xfbcfe8;
      size = 0.16;
    } else if (type === 'leaves') {
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.ellipse(32, 32, 28, 20, Math.PI / 5, 0, Math.PI * 2);
      ctx.fill();
      color = 0xf59e0b;
      size = 0.2;
    } else if (type === 'snow') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(32, 32, 24, 0, Math.PI * 2);
      ctx.fill();
      color = 0xffffff;
      size = 0.12;
    } else if (type === 'stars' || type === 'cyber') {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(32, 32, 20, 0, Math.PI * 2);
      ctx.fill();
      color = type === 'cyber' ? 0x06b6d4 : 0xa855f7;
      size = 0.14;
    } else {
      ctx.fillStyle = '#ffd591';
      ctx.beginPath();
      ctx.arc(32, 32, 16, 0, Math.PI * 2);
      ctx.fill();
      color = 0xfff4d6;
      size = 0.08;
    }

    const tex = new THREE.CanvasTexture(canvas);
    const mat = new THREE.PointsMaterial({
      map: tex,
      color: color,
      size: size,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    });

    this.particlesSystem = new THREE.Points(geo, mat);
    this.themeObjects.add(this.particlesSystem);
  }

  // --- Physics Collisions for 3 Rooms & Obstacles ---
  initColliders() {
    this.colliders = [
      // Partition Wall 1 (at Z = 6.0, doorway [-1.8 to 1.8])
      { type: 'box', minX: -6.0, maxX: -1.75, minZ: 5.85, maxZ: 6.15, name: 'Part1Left' },
      { type: 'box', minX: 1.75, maxX: 6.0, minZ: 5.85, maxZ: 6.15, name: 'Part1Right' },

      // Partition Wall 2 (at Z = -8.0, doorway [-1.8 to 1.8])
      { type: 'box', minX: -6.0, maxX: -1.75, minZ: -8.15, maxZ: -7.85, name: 'Part2Left' },
      { type: 'box', minX: 1.75, maxX: 6.0, minZ: -8.15, maxZ: -7.85, name: 'Part2Right' },

      // Grand Piano in Room 3
      { type: 'box', minX: -4.1, maxX: -1.5, minZ: -18.9, maxZ: -16.1, name: 'Piano' },

      // Ring Pedestal in Room 3
      { type: 'circle', x: 2.8, z: -17.5, radius: 0.65, name: 'RingPedestal' },

      // Violin Pedestal in Room 2
      { type: 'circle', x: 2.6, z: -2.5, radius: 0.55, name: 'ViolinPedestal' }
    ];
  }

  resolveCollisions() {
    const r = this.playerRadius;

    // Room Outer Bounds: X in [-5.4, 5.4], Z in [-22.5, 18.5]
    this.playerPos.x = Math.max(-5.4 + r, Math.min(5.4 - r, this.playerPos.x));
    this.playerPos.z = Math.max(-22.4 + r, Math.min(18.4 - r, this.playerPos.z));

    // Internal Obstacles & Partition Walls
    for (const c of this.colliders) {
      if (c.type === 'box') {
        const cx = Math.max(c.minX, Math.min(this.playerPos.x, c.maxX));
        const cz = Math.max(c.minZ, Math.min(this.playerPos.z, c.maxZ));
        const dx = this.playerPos.x - cx;
        const dz = this.playerPos.z - cz;
        const dist = Math.hypot(dx, dz);

        if (dist < r) {
          if (dist === 0) {
            this.playerPos.x += r;
          } else {
            const overlap = r - dist;
            this.playerPos.x += (dx / dist) * overlap;
            this.playerPos.z += (dz / dist) * overlap;
          }
        }
      } else if (c.type === 'circle') {
        const dx = this.playerPos.x - c.x;
        const dz = this.playerPos.z - c.z;
        const dist = Math.hypot(dx, dz);
        if (dist < c.radius + r) {
          const overlap = (c.radius + r) - dist;
          if (dist > 0) {
            this.playerPos.x += (dx / dist) * overlap;
            this.playerPos.z += (dz / dist) * overlap;
          } else {
            this.playerPos.x += overlap;
          }
        }
      }
    }
  }

  initAvatar() {
    this.avatar = new MuseumAvatar(this.config.mascot || 'penguin');
    this.player.add(this.avatar.root);
    this.player.position.copy(this.playerPos);
    if (!this.scene.children.includes(this.player)) {
      this.scene.add(this.player);
    }

    // Soft omnidirectional fill light centered on mascot
    if (!this.playerFillLight) {
      this.playerFillLight = new THREE.PointLight(0xfff3e0, 0.75, 4.8);
      this.playerFillLight.position.set(0, 1.8, 1.2);
      this.player.add(this.playerFillLight);
    }
  }

  getEyeHeight() {
    const m = (this.avatar && this.avatar.variant) || this.config.mascot || 'boy';
    if (m === 'penguin') return 1.05;
    if (m === 'bear') return 1.22;
    return 1.56;
  }

  getEyeForwardOffset() {
    const m = (this.avatar && this.avatar.variant) || this.config.mascot || 'boy';
    if (m === 'bear') return 0.22;
    if (m === 'penguin') return 0.18;
    return 0.12;
  }

  setMascot(variant) {
    if (this.avatar) {
      this.avatar.setVariant(variant);
    }
    this.config.mascot = variant;
    if (this.viewMode === 'first') {
      this.updateCamera();
    }
  }

  toggleViewMode() {
    this.viewMode = this.viewMode === 'third' ? 'first' : 'third';
    if (this.viewMode === 'first') {
      this.cameraPitch = 0.0;
      this.targetCameraPitch = 0.0;
      this.targetCameraYaw = this.playerRot;
      this.cameraYaw = this.playerRot;
      if (this.avatar) {
        this.avatar.root.visible = false;
      }
    } else {
      this.targetCameraYaw = this.playerRot - Math.PI;
      this.cameraYaw = this.playerRot - Math.PI;
      this.cameraPitch = 0.18;
      this.targetCameraPitch = 0.18;
      if (this.avatar) {
        this.avatar.root.visible = true;
      }
    }
    return this.viewMode;
  }

  initControls() {
    window.addEventListener('keydown', (e) => this.handleKeyDown(e));
    window.addEventListener('keyup', (e) => this.handleKeyUp(e));

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragDist = 0;
    let videosUnlocked = false;

    const unlockVideos = () => {
      if (videosUnlocked || !this.videoElements) return;
      videosUnlocked = true;
      this.videoElements.forEach(item => {
        if (item.video && item.video.paused) {
          item.video.play().catch(() => {});
        }
      });
    };

    const onStart = (x, y, target) => {
      unlockVideos();
      if (target && (target.closest('.joystick-zone') || target.closest('button') || target.closest('.modal-container') || target.closest('.hud-card'))) {
        return;
      }
      isDragging = true;
      dragDist = 0;
      prevX = x;
      prevY = y;
    };

    const onMove = (x, y) => {
      if (!isDragging) return;
      const dx = x - prevX;
      const dy = y - prevY;
      dragDist += Math.hypot(dx, dy);
      prevX = x;
      prevY = y;

      if (this.viewMode === 'first') {
        this.playerRot -= dx * this.cameraSensitivity * 1.5;
        this.targetCameraYaw = this.playerRot;
        this.cameraYaw = this.playerRot;
        this.cameraPitch = Math.max(-0.85, Math.min(0.85, this.cameraPitch - dy * (this.cameraSensitivity * 1.2)));
        this.targetCameraPitch = this.cameraPitch;
      } else {
        this.targetCameraYaw -= dx * this.cameraSensitivity;
        this.targetCameraPitch = Math.max(0.04, Math.min(0.65, this.targetCameraPitch - dy * (this.cameraSensitivity * 0.8)));
      }
    };

    const onEnd = () => { isDragging = false; };

    this.container.addEventListener('mousedown', (e) => onStart(e.clientX, e.clientY, e.target));
    window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', onEnd);

    this.container.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) onStart(e.touches[0].clientX, e.touches[0].clientY, e.target);
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) onMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener('touchend', onEnd);

    this.container.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('.joystick-zone')) return;
      if (dragDist > 10) return;
      this.handlePointerClick(e.clientX, e.clientY);
    });
  }

  handleKeyDown(e) {
    const k = e.key.toLowerCase();
    if (['w', 'arrowup'].includes(k)) this.keys.forward = true;
    if (['s', 'arrowdown'].includes(k)) this.keys.backward = true;
    if (['a', 'arrowleft'].includes(k)) this.keys.left = true;
    if (['d', 'arrowright'].includes(k)) this.keys.right = true;
    if (e.shiftKey) this.keys.shift = true;

    if (k === 'v') this.toggleViewMode();
    if (k === 'f') this.flipCamera();
    if (k === ' ' || k === 'enter') this.inspectNearestPhoto();

    if (k === 'e') {
      this.interactWithNearbyObject();
    }

    if (this.isAutoTour) this.stopAutoTour();
  }

  handleKeyUp(e) {
    const k = e.key.toLowerCase();
    if (['w', 'arrowup'].includes(k)) this.keys.forward = false;
    if (['s', 'arrowdown'].includes(k)) this.keys.backward = false;
    if (['a', 'arrowleft'].includes(k)) this.keys.left = false;
    if (['d', 'arrowright'].includes(k)) this.keys.right = false;
    if (!e.shiftKey) this.keys.shift = false;
  }

  setJoystickVector(vec) {
    this.inputVector = vec;
    if (this.isAutoTour && (vec.x !== 0 || vec.y !== 0)) {
      this.stopAutoTour();
    }
  }

  interactWithNearbyObject() {
    const pianoPos = new THREE.Vector3(-2.8, 0, -17.5);
    if (this.playerPos.distanceTo(pianoPos) < 2.8) {
      if (this.audio) {
        this.audio.playPianoChord(Math.floor(Math.random() * 6));
        this.spawnHeart(pianoPos.x, 1.2, pianoPos.z);
      }
    }
  }

  startAutoTour() {
    this.isAutoTour = true;
    this.autoTourIndex = 0;
    this.autoTourTimer = 0;
  }

  stopAutoTour() {
    this.isAutoTour = false;
  }

  updateAutoTour(delta) {
    if (!this.isAutoTour || this.frameMeshes.length === 0) return;

    const currentSlot = this.photoDataMap.get(this.autoTourIndex);
    if (!currentSlot) return;

    const targetPos = new THREE.Vector3();
    currentSlot.mesh.getWorldPosition(targetPos);

    const offsetDir = new THREE.Vector3(0, 0, 1.8).applyAxisAngle(new THREE.Vector3(0, 1, 0), currentSlot.group.rotation.y);
    const dest = targetPos.clone().add(offsetDir);
    dest.y = 0;

    const toDest = dest.clone().sub(this.playerPos);
    const dist = toDest.length();

    if (dist > 0.4) {
      toDest.normalize();
      this.playerPos.addScaledVector(toDest, this.walkSpeed * 0.85 * delta);
      this.playerRot = Math.atan2(toDest.x, toDest.z);
      this.playerSpeed = this.walkSpeed * 0.85;
      this.targetCameraYaw = this.playerRot;
    } else {
      this.playerSpeed = 0;
      this.autoTourTimer += delta;
      this.markPhotoVisited(this.autoTourIndex);

      if (this.autoTourTimer > 3.5) {
        this.autoTourTimer = 0;
        this.autoTourIndex = (this.autoTourIndex + 1) % this.frameMeshes.length;
      }
    }
  }

  spawnHeart(x, y, z) {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.font = '48px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('❤️', 32, 32);

    const tex = new THREE.CanvasTexture(canvas);
    const heart = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    heart.position.set(x + (Math.random() - 0.5) * 0.4, y, z + (Math.random() - 0.5) * 0.4);
    heart.scale.set(0.6, 0.6, 0.6);
    heart.userData = { life: 0 };
    this.heartsGroup.add(heart);
  }

  updateHearts(delta) {
    for (let i = this.heartsGroup.children.length - 1; i >= 0; i--) {
      const h = this.heartsGroup.children[i];
      h.userData.life += delta;
      h.position.y += delta * 1.2;
      h.material.opacity = Math.max(0, 1.0 - h.userData.life / 2.0);
      if (h.userData.life >= 2.0) {
        this.heartsGroup.remove(h);
      }
    }
  }

  takeSnapshot() {
    this.renderer.render(this.scene, this.camera);
    const dataURL = this.renderer.domElement.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataURL;
    a.download = `muzeycha-esdalik-${Date.now()}.png`;
    a.click();
  }

    triggerInteractive(type) {
    if (type === 'groom') {
      this.spawnHeart(0, 2.0, -20.6);
      if (this.audio) this.audio.playPianoChord(5);
    }
    if (this.onInteractiveOpen) {
      this.onInteractiveOpen(type, this.config.wedding_details);
    }
  }

handlePointerClick(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);

    // 1. Check Interactive Wedding Objects (ATM, Location Pin, Invitation Box, Groom)
    if (this.interactiveObjects && this.interactiveObjects.length) {
      const interMeshes = [];
      this.interactiveObjects.forEach(io => {
        io.mesh.traverse(child => {
          if (child.isMesh) {
            child.userData.parentInteractive = io;
            interMeshes.push(child);
          }
        });
      });

      const interHits = this.raycaster.intersectObjects(interMeshes, false);
      if (interHits.length > 0) {
        const io = interHits[0].object.userData.parentInteractive;
        if (io && io.type) {
          this.triggerInteractive(io.type);
          return;
        }
      }
    }

    // 2. Check Photo Frames
    const intersects = this.raycaster.intersectObjects(this.frameMeshes, false);

    if (intersects.length > 0) {
      const hit = intersects[0].object;
      const idx = hit.userData.photoIndex;
      if (idx !== undefined && this.onPhotoSelect) {
        this.markPhotoVisited(idx);
        this.onPhotoSelect(idx);
        this.spawnHeart(hit.position.x, hit.position.y, hit.position.z);
      }
      return;
    }

    if (this.pianoObject) {
      const pianoHits = this.raycaster.intersectObject(this.pianoObject, true);
      if (pianoHits.length > 0) {
        if (this.audio) {
          this.audio.playPianoChord(Math.floor(Math.random() * 6));
          this.spawnHeart(-2.8, 1.2, -17.5);
        }
      }
    }
  }

  inspectNearestPhoto() {
    let nearestIdx = -1;
    let minDist = 4.2;

    this.photoDataMap.forEach((item, idx) => {
      const worldPos = new THREE.Vector3();
      item.mesh.getWorldPosition(worldPos);
      const d = this.playerPos.distanceTo(worldPos);
      if (d < minDist) {
        minDist = d;
        nearestIdx = idx;
      }
    });

    if (nearestIdx !== -1 && this.onPhotoSelect) {
      this.markPhotoVisited(nearestIdx);
      this.onPhotoSelect(nearestIdx);
    }
  }

  markPhotoVisited(idx) {
    if (!this.visitedPhotos.has(idx)) {
      this.visitedPhotos.add(idx);
      if (this.onProgressUpdate) {
        this.onProgressUpdate(this.visitedPhotos.size, this.frameMeshes.length);
      }
    }
  }

  updateInteractiveAndMedia(delta) {
    // Interactive Proximity Checking (ATM, Location, Invitation Box, Groom)
    if (this.interactiveObjects && this.interactiveObjects.length) {
      let nearestItem = null;
      let minInterDist = 2.9;

      this.interactiveObjects.forEach(io => {
        const d = this.playerPos.distanceTo(io.pos);
        if (d < minInterDist) {
          minInterDist = d;
          nearestItem = io;
        }
      });

      const newType = nearestItem ? nearestItem.type : null;
      if (newType !== this.activeProximityType) {
        this.activeProximityType = newType;
        if (this.onProximityChange) {
          if (nearestItem) {
            this.onProximityChange(nearestItem.type, nearestItem.label, nearestItem.icon);
          } else {
            this.onProximityChange(null);
          }
        }
      }
    }

    // Wedding interactive animations (Groom breathing & head turn, Pin spinning, Box floating)
    const animTime = this.clock.getElapsedTime();
    if (this.groomObject && this.groomObject.userData) {
      const u = this.groomObject.userData;
      if (u.chest) {
        const b = 1.0 + Math.sin(animTime * 2.2) * 0.02;
        u.chest.scale.set(b, b, b);
      }
      if (u.head) {
        const groomWorldPos = new THREE.Vector3(0, 0, -20.6);
        const distToGroom = this.playerPos.distanceTo(groomWorldPos);
        if (distToGroom < 6.5) {
          const dx = this.playerPos.x - groomWorldPos.x;
          const dz = this.playerPos.z - groomWorldPos.z;
          const targetAng = Math.max(-1.45, Math.min(1.45, Math.atan2(dx, dz)));
          u.head.rotation.y += (targetAng - u.head.rotation.y) * 0.09;
        } else {
          u.head.rotation.y += (0 - u.head.rotation.y) * 0.05;
        }
      }
    }
    if (this.locationPinObject && this.locationPinObject.userData) {
      const lu = this.locationPinObject.userData;
      if (lu.pin) {
        lu.pin.rotation.y += delta * 1.6;
        lu.pin.position.y = 1.45 + Math.sin(animTime * 2.6) * 0.08;
      }
      if (lu.ring) {
        const rs = 1.0 + (Math.sin(animTime * 3.2) * 0.5 + 0.5) * 0.45;
        lu.ring.scale.set(rs, rs, 1.0);
      }
    }
    if (this.invitationBoxObject && this.invitationBoxObject.userData) {
      const bu = this.invitationBoxObject.userData;
      if (bu.box) {
        bu.box.position.y = 0.94 + Math.sin(animTime * 2.0) * 0.025;
      }
    }

    // Video proximity play
    if (this.videoElements && this.videoElements.length) {
      this.videoElements.forEach(item => {
        item.mesh.getWorldPosition(item.worldPos);
        const dist = this.playerPos.distanceTo(item.worldPos);
        if (dist < 4.2) {
          if (item.video.paused) {
            item.video.play().catch(() => {});
          }
        }
      });
    }
  }

  updatePlayer(delta) {
    this.updateInteractiveAndMedia(delta);

    if (this.isAutoTour) {
      this.updateAutoTour(delta);
      this.player.position.copy(this.playerPos);
      this.player.rotation.y = this.playerRot;
      if (this.avatar) this.avatar.update(delta, this.playerSpeed);
      return;
    }

    if (this.viewMode === 'first') {
      let inputX = this.inputVector.x;
      let inputZ = -this.inputVector.y;

      if (this.keys.forward) inputZ -= 1;
      if (this.keys.backward) inputZ += 1;
      if (this.keys.left) inputX -= 1;
      if (this.keys.right) inputX += 1;

      const inputLen = Math.hypot(inputX, inputZ);
      if (inputLen > 1.0) {
        inputX /= inputLen;
        inputZ /= inputLen;
      }

      const isMoving = inputLen > 0.05;
      const currentMaxSpeed = this.keys.shift ? this.runSpeed : this.walkSpeed;

      if (isMoving) {
        const fwd = new THREE.Vector3(Math.sin(this.playerRot), 0, Math.cos(this.playerRot));
        const right = new THREE.Vector3(Math.cos(this.playerRot), 0, -Math.sin(this.playerRot));

        const moveDir = new THREE.Vector3()
          .addScaledVector(fwd, -inputZ)
          .addScaledVector(right, inputX)
          .normalize();

        this.playerSpeed = Math.min(currentMaxSpeed, this.playerSpeed + delta * 9);
        this.playerPos.addScaledVector(moveDir, this.playerSpeed * delta);
        this.resolveCollisions();

        this.stepTimer += delta * (this.playerSpeed / 2.0);
        if (this.stepTimer > 0.45) {
          this.stepTimer = 0;
          if (this.audio) {
            const surf = Math.abs(this.playerPos.x) < 1.2 ? 'carpet' : 'wood';
            this.audio.playFootstep(surf);
          }
        }
      } else {
        this.playerSpeed = Math.max(0, this.playerSpeed - delta * 14);
        this.stepTimer = 0;
      }

      this.player.position.copy(this.playerPos);
      this.player.rotation.y = this.playerRot;

      this.photoDataMap.forEach((item, idx) => {
        const worldPos = new THREE.Vector3();
        item.mesh.getWorldPosition(worldPos);
        if (this.playerPos.distanceTo(worldPos) < 3.2) {
          this.markPhotoVisited(idx);
        }
      });
      return;
    }

    // Third Person Mode
    this.cameraYaw += (this.targetCameraYaw - this.cameraYaw) * Math.min(1.0, delta * 14);
    this.cameraPitch += (this.targetCameraPitch - this.cameraPitch) * Math.min(1.0, delta * 14);

    let inputX = this.inputVector.x;
    let inputZ = -this.inputVector.y;

    if (this.keys.forward) inputZ -= 1;
    if (this.keys.backward) inputZ += 1;
    if (this.keys.left) inputX -= 1;
    if (this.keys.right) inputX += 1;

    const inputLen = Math.hypot(inputX, inputZ);
    if (inputLen > 1.0) {
      inputX /= inputLen;
      inputZ /= inputLen;
    }

    const isMoving = inputLen > 0.05;
    const currentMaxSpeed = this.keys.shift ? this.runSpeed : this.walkSpeed;

    if (isMoving) {
      const fwd = new THREE.Vector3(-Math.sin(this.cameraYaw), 0, -Math.cos(this.cameraYaw));
      const right = new THREE.Vector3(Math.cos(this.cameraYaw), 0, -Math.sin(this.cameraYaw));

      const moveDir = new THREE.Vector3()
        .addScaledVector(fwd, -inputZ)
        .addScaledVector(right, inputX)
        .normalize();

      const targetHeading = Math.atan2(moveDir.x, moveDir.z);

      let diff = targetHeading - this.playerRot;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.playerRot += diff * Math.min(1.0, delta * this.turnSpeed);

      this.playerSpeed = Math.min(currentMaxSpeed, this.playerSpeed + delta * 9);
      this.playerPos.addScaledVector(moveDir, this.playerSpeed * delta);

      this.resolveCollisions();

      this.stepTimer += delta * (this.playerSpeed / 2.0);
      if (this.stepTimer > 0.45) {
        this.stepTimer = 0;
        if (this.audio) {
          const surf = Math.abs(this.playerPos.x) < 1.2 ? 'carpet' : 'wood';
          this.audio.playFootstep(surf);
        }
      }
    } else {
      this.playerSpeed = Math.max(0, this.playerSpeed - delta * 14);
      this.stepTimer = 0;
    }

    this.player.position.copy(this.playerPos);
    this.player.rotation.y = this.playerRot;

    if (this.avatar) {
      this.avatar.update(delta, this.playerSpeed);
    }

    this.photoDataMap.forEach((item, idx) => {
      const worldPos = new THREE.Vector3();
      item.mesh.getWorldPosition(worldPos);
      if (this.playerPos.distanceTo(worldPos) < 3.2) {
        this.markPhotoVisited(idx);
      }
    });
  }

  updateCamera() {
    if (this.viewMode === 'first') {
      const eyeH = this.getEyeHeight();
      const fwdOffset = this.getEyeForwardOffset();

      const isMoving = this.playerSpeed > 0.1;
      const bob = isMoving ? Math.sin(this.stepTimer * Math.PI * 4) * 0.022 : 0;

      const eyeX = this.playerPos.x + Math.sin(this.playerRot) * fwdOffset;
      const eyeY = this.playerPos.y + eyeH + bob;
      const eyeZ = this.playerPos.z + Math.cos(this.playerRot) * fwdOffset;

      this.camera.position.set(eyeX, eyeY, eyeZ);

      const lookDirX = Math.sin(this.playerRot) * Math.cos(this.cameraPitch);
      const lookDirY = Math.sin(this.cameraPitch);
      const lookDirZ = Math.cos(this.playerRot) * Math.cos(this.cameraPitch);

      this.camera.lookAt(eyeX + lookDirX, eyeY + lookDirY, eyeZ + lookDirZ);
    } else {
      const yaw = this.cameraYaw;
      const pitch = this.cameraPitch;

      const m = (this.avatar && this.avatar.variant) || this.config.mascot || 'penguin';
      const camDist = m === 'penguin' ? 2.85 : (m === 'bear' ? 3.3 : this.cameraDistance);
      const camH = m === 'penguin' ? 1.15 : (m === 'bear' ? 1.45 : this.cameraHeight);
      const lookH = m === 'penguin' ? 0.52 : (m === 'bear' ? 0.72 : this.getEyeHeight() * 0.85);

      const offsetX = Math.sin(yaw) * Math.cos(pitch) * camDist;
      const offsetZ = Math.cos(yaw) * Math.cos(pitch) * camDist;
      const offsetY = Math.sin(pitch) * camDist + camH;

      const targetCamPos = new THREE.Vector3(
        this.playerPos.x + offsetX,
        this.playerPos.y + offsetY,
        this.playerPos.z + offsetZ
      );

      targetCamPos.x = Math.max(-5.6, Math.min(5.6, targetCamPos.x));
      targetCamPos.z = Math.max(-22.8, Math.min(18.8, targetCamPos.z));
      targetCamPos.y = Math.max(0.4, Math.min(5.2, targetCamPos.y));

      this.camera.position.lerp(targetCamPos, 0.14);

      const lookTarget = new THREE.Vector3(
        this.playerPos.x,
        this.playerPos.y + lookH,
        this.playerPos.z
      );
      this.camera.lookAt(lookTarget);
    }
  }

  updateEffects(time, delta) {
    if (this.particlesSystem) {
      const attr = this.particlesSystem.geometry.attributes.position;
      const count = attr.count;
      for (let i = 0; i < count; i++) {
        let y = attr.getY(i) - this.particleSpeeds[i] * delta;
        let x = attr.getX(i) + Math.sin(time * 2.5 + i) * 0.005;
        let z = attr.getZ(i) + Math.cos(time * 2.0 + i) * 0.005;

        if (y < 0.02) {
          y = 5.2;
          x = (Math.random() - 0.5) * 11;
          z = (Math.random() - 0.5) * 38;
        }
        attr.setXYZ(i, x, y, z);
      }
      attr.needsUpdate = true;
    }

    this.candleLights.forEach((light, i) => {
      light.intensity = 0.45 + Math.sin(time * 8.0 + i * 2.3) * 0.12;
    });

    if (this.floorSparkles && this.sparklePhases) {
      const attr = this.floorSparkles.geometry.attributes.position;
      const count = attr.count;
      for (let i = 0; i < count; i++) {
        const ph = this.sparklePhases[i];
        const y = this.sparkleBaseY[i] + Math.sin(time * 3.0 + ph) * 0.025;
        attr.setY(i, y);
      }
      attr.needsUpdate = true;
    }

    this.updateHearts(delta);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const delta = Math.min(this.clock.getDelta(), 0.1);
    const time = this.clock.getElapsedTime();

    this.updatePlayer(delta);
    this.updateCamera();
    this.updateEffects(time, delta);

    this.renderer.render(this.scene, this.camera);
  }


  // --- Wedding Ceremony Showcase in Room 3 ---
  buildWeddingCeremonyRoom(t) {
    this.interactiveObjects = [];

    // 1. Handsome Realistic Groom Mannequin (Kuyov maketi)
    const groom = this.buildGroomModel();
    this.themeObjects.add(groom);
    this.groomObject = groom;
    this.interactiveObjects.push({
      mesh: groom,
      type: 'groom',
      label: "Abbosbekni tabriklash 🎂",
      icon: '🎂',
      pos: new THREE.Vector3(0, 0, -20.6)
    });

    // 2. 3D ATM / Bankamat for Click & Payme Gift Transfer (O'ng tomonda)
    const atm = this.buildATMModel();
    this.themeObjects.add(atm);
    this.atmObject = atm;
    this.interactiveObjects.push({
      mesh: atm,
      type: 'atm',
      label: "Bankamat (Click / Sovg'a) 💳",
      icon: '💳',
      pos: new THREE.Vector3(2.2, 0, -20.6)
    });

    // 3. 3D Yandex Live Location Emblem (Chap tomonda)
    const locPin = this.buildLocationPinModel();
    this.themeObjects.add(locPin);
    this.locationPinObject = locPin;
    this.interactiveObjects.push({
      mesh: locPin,
      type: 'location',
      label: "Manzil (Yandex Xarita) 📍",
      icon: '📍',
      pos: new THREE.Vector3(-2.2, 0, -20.6)
    });

    // 4. 3D Wedding Invitation Gift Box (Bankamat oldida)
    const invBox = this.buildInvitationBoxModel();
    this.themeObjects.add(invBox);
    this.invitationBoxObject = invBox;
    this.interactiveObjects.push({
      mesh: invBox,
      type: 'invitation',
      label: "Tug'ilgan kun taklifnomasi 💌",
      icon: '💌',
      pos: new THREE.Vector3(2.2, 0, -16.2)
    });

    // Add Walkable Colliders
    this.colliders.push(
      { type: 'circle', x: 0, z: -20.6, radius: 0.70, name: 'GroomPodium' },
      { type: 'box', minX: 1.7, maxX: 2.7, minZ: -21.1, maxZ: -20.1, name: 'ATM' },
      { type: 'circle', x: -2.2, z: -20.6, radius: 0.55, name: 'LocationPedestal' },
      { type: 'circle', x: 2.2, z: -16.2, radius: 0.45, name: 'InvitationPedestal' }
    );
  }

  buildGroomModel() {
    const statue = new THREE.Group();
    statue.position.set(0, 0, -20.6);

    // 1. Classical Monument Pedestal (Marmar va Granit haykal supachasi)
    const graniteMat = new THREE.MeshStandardMaterial({
      color: 0x11141a,
      roughness: 0.16,
      metalness: 0.52
    });
    const goldTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.92,
      roughness: 0.20
    });
    const carraraMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.22,
      metalness: 0.15
    });

    // Tier 1 Base (Polished dark Nero Marquina granite)
    const base1 = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.84, 0.15, 32), graniteMat);
    base1.position.y = 0.075;
    base1.castShadow = true;
    base1.receiveShadow = true;
    statue.add(base1);

    const goldRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.022, 12, 32), goldTrimMat);
    goldRing1.rotation.x = Math.PI / 2;
    goldRing1.position.y = 0.15;
    statue.add(goldRing1);

    // Tier 2 Shaft (Polished White Carrara marble)
    const base2 = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.70, 0.15, 32), carraraMat);
    base2.position.y = 0.225;
    base2.castShadow = true;
    base2.receiveShadow = true;
    statue.add(base2);

    const goldRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.016, 8, 32), goldTrimMat);
    goldRing2.rotation.x = Math.PI / 2;
    goldRing2.position.y = 0.30;
    statue.add(goldRing2);

    // Front Engraved Bronze Plaque (Gravirovka qilingan bronza lavha)
    const plaqueMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.6,
      roughness: 0.3
    });
    const plaqueBox = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.18, 0.025), plaqueMat);
    plaqueBox.position.set(0, 0.225, 0.68);
    statue.add(plaqueBox);

    const pCanvas = document.createElement('canvas');
    pCanvas.width = 512;
    pCanvas.height = 160;
    const pCtx = pCanvas.getContext('2d');
    pCtx.fillStyle = '#0f172a';
    pCtx.fillRect(0, 0, 512, 160);
    pCtx.strokeStyle = '#d4af37';
    pCtx.lineWidth = 6;
    pCtx.strokeRect(8, 8, 496, 144);

    pCtx.font = 'bold 34px sans-serif';
    pCtx.textAlign = 'center';
    pCtx.textBaseline = 'middle';
    pCtx.fillStyle = '#ffffff';
    pCtx.fillText('🏛️ ODILJONOV ABBOSBEK', 256, 45);

    pCtx.font = 'bold 24px sans-serif';
    pCtx.fillStyle = '#38bdf8';
    pCtx.fillText("🎂 TAVALLUD AYYOMI | 2026", 256, 88);

    pCtx.font = 'italic 20px sans-serif';
    pCtx.fillStyle = '#fde047';
    pCtx.fillText("«Tug'ilgan kuningiz muborak bo'lsin!»", 256, 126);

    const plaqueTex = new THREE.CanvasTexture(pCanvas);
    const plaqueMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.62, 0.17),
      new THREE.MeshBasicMaterial({ map: plaqueTex })
    );
    plaqueMesh.position.set(0, 0.225, 0.695);
    statue.add(plaqueMesh);

    // Recessed brass uplight fixtures on plinth perimeter
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const spotHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.016, 12), goldTrimMat);
      spotHousing.position.set(Math.cos(ang) * 0.56, 0.302, Math.sin(ang) * 0.56);
      statue.add(spotHousing);

      const spotLens = new THREE.Mesh(
        new THREE.CircleGeometry(0.018, 12),
        new THREE.MeshBasicMaterial({ color: 0xfef08a })
      );
      spotLens.rotation.x = -Math.PI / 2;
      spotLens.position.set(Math.cos(ang) * 0.56, 0.31, Math.sin(ang) * 0.56);
      statue.add(spotLens);
    }

    // Upward warm monument spotlight
    const upLight = new THREE.PointLight(0xffedd5, 1.5, 4.2, 1.4);
    upLight.position.set(0, 0.45, 0.45);
    statue.add(upLight);

    // Cool rim light from behind (gives dramatic sculptural separation)
    const rimLight = new THREE.PointLight(0x60a5fa, 0.8, 3.8);
    rimLight.position.set(0, 2.2, -1.2);
    statue.add(rimLight);

    // 2. HIGH-DEFINITION SCULPTURAL FIGURE OF ABBOSBEK (1.80m tall, exact photo likeness)
    const figureGroup = new THREE.Group();
    figureGroup.position.y = 0.30; // Stands firmly on top of plinth
    statue.add(figureGroup);

    const loader = new THREE.TextureLoader();
    const fullTex = loader.load('assets/abbosbek_real.png');
    fullTex.colorSpace = THREE.SRGBColorSpace;
    fullTex.generateMipmaps = true;
    fullTex.minFilter = THREE.LinearMipmapLinearFilter;
    fullTex.magFilter = THREE.LinearFilter;

    // Dimensions: 1.80m tall, 0.895m wide (matching 396x797 aspect ratio)
    const figW = 0.895;
    const figH = 1.80;

    // Front high-resolution curved relief mesh
    const frontGeo = new THREE.PlaneGeometry(figW, figH, 24, 24);
    // Add subtle anatomical curvature (curve chest slightly outward)
    const pos = frontGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      // Subtle outward curve along X center
      const curveZ = (1.0 - (vx / (figW / 2)) * (vx / (figW / 2))) * 0.035;
      pos.setZ(i, curveZ);
    }
    frontGeo.computeVertexNormals();

    const frontMat = new THREE.MeshStandardMaterial({
      map: fullTex,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.50,
      metalness: 0.08,
      side: THREE.FrontSide
    });

    const frontMesh = new THREE.Mesh(frontGeo, frontMat);
    frontMesh.position.set(0, figH / 2, 0.02);
    frontMesh.castShadow = true;
    figureGroup.add(frontMesh);

    // Back contoured silhouette mesh
    const backGeo = new THREE.PlaneGeometry(figW, figH, 8, 8);
    const backMat = new THREE.MeshStandardMaterial({
      color: 0x141a24,
      roughness: 0.75,
      metalness: 0.12,
      side: THREE.BackSide
    });
    const backMesh = new THREE.Mesh(backGeo, backMat);
    backMesh.position.set(0, figH / 2, -0.02);
    figureGroup.add(backMesh);

    // 3D Solid Edge Rim (Gives the statue physical 4cm depth & bronze bevel)
    const bevelMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.4,
      roughness: 0.4
    });
    const coreSpine = new THREE.Mesh(new THREE.BoxGeometry(figW * 0.90, figH * 0.98, 0.038), bevelMat);
    coreSpine.position.set(0, figH / 2, 0);
    figureGroup.add(coreSpine);

    // Solid pedestal shoe anchor plate
    const shoePlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.35, 0.04, 20),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.3 })
    );
    shoePlate.position.set(0, 0.02, 0);
    figureGroup.add(shoePlate);

    // 3. Floating Birthday Calligraphy Badge above head
    const badgeCanvas = document.createElement('canvas');
    badgeCanvas.width = 512;
    badgeCanvas.height = 128;
    const bCtx = badgeCanvas.getContext('2d');

    const grad = bCtx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.92)');
    grad.addColorStop(0.5, 'rgba(30, 41, 59, 0.96)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0.92)');
    bCtx.fillStyle = grad;
    bCtx.roundRect(20, 16, 472, 96, 24);
    bCtx.fill();

    bCtx.strokeStyle = '#d4af37';
    bCtx.lineWidth = 4;
    bCtx.stroke();

    bCtx.font = 'bold 36px sans-serif';
    bCtx.textAlign = 'center';
    bCtx.textBaseline = 'middle';
    bCtx.fillStyle = '#ffffff';
    bCtx.fillText('🎂 ODILJONOV ABBOSBEK', 256, 50);

    bCtx.font = '22px sans-serif';
    bCtx.fillStyle = '#fde047';
    bCtx.fillText("✨ Tavallud Ayyomi (Tabriklash) ✨", 256, 88);

    const badgeTex = new THREE.CanvasTexture(badgeCanvas);
    const badgeMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 0.4),
      new THREE.MeshBasicMaterial({ map: badgeTex, transparent: true })
    );
    badgeMesh.position.set(0, 2.22, 0);
    statue.add(badgeMesh);

    statue.userData = { interactiveType: 'groom', figure: figureGroup, head: figureGroup, chest: figureGroup };
    return statue;
  }

  buildATMModel() {
    const atm = new THREE.Group();
    atm.position.set(2.2, 0, -20.6);
    atm.rotation.y = -0.32;

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1e2430,
      metalness: 0.65,
      roughness: 0.35
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.6
    });
    const slotGreen = new THREE.MeshBasicMaterial({ color: 0x22c55e });

    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.72, 0.64), bodyMat);
    cabinet.position.y = 0.86;
    cabinet.castShadow = true;
    atm.add(cabinet);

    const headerBox = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.22, 0.66), trimMat);
    headerBox.position.y = 1.78;
    atm.add(headerBox);

    const sCanvas = document.createElement('canvas');
    sCanvas.width = 512;
    sCanvas.height = 384;
    const sCtx = sCanvas.getContext('2d');
    sCtx.fillStyle = '#0f172a';
    sCtx.fillRect(0, 0, 512, 384);

    sCtx.fillStyle = '#0284c7';
    sCtx.fillRect(0, 0, 512, 80);

    sCtx.font = 'bold 36px sans-serif';
    sCtx.textAlign = 'center';
    sCtx.fillStyle = '#ffffff';
    sCtx.fillText('CLICK & PAYME', 256, 52);

    sCtx.font = 'bold 28px sans-serif';
    sCtx.fillStyle = '#38bdf8';
    sCtx.fillText("TUG'ILGAN KUN SOVG'ASI / HADIYA", 256, 138);

    sCtx.font = '22px sans-serif';
    sCtx.fillStyle = '#94a3b8';
    sCtx.fillText("Karta orqali pul o'tkazish", 256, 182);

    sCtx.fillStyle = '#1e293b';
    sCtx.roundRect(40, 218, 432, 74, 14);
    sCtx.fill();

    sCtx.font = 'bold 26px Courier New, monospace';
    sCtx.fillStyle = '#34d399';
    sCtx.fillText('5614 •••• •••• 3403', 256, 252);

    sCtx.font = 'bold 20px sans-serif';
    sCtx.fillStyle = '#f8fafc';
    sCtx.fillText('Odiljonov Abbosbek', 256, 278);

    sCtx.font = 'bold 22px sans-serif';
    sCtx.fillStyle = '#f59e0b';
    sCtx.fillText("👇 Bosing: Pul o'tkazish oynasi", 256, 340);

    const screenTex = new THREE.CanvasTexture(sCanvas);
    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.56, 0.42),
      new THREE.MeshBasicMaterial({ map: screenTex })
    );
    screenMesh.position.set(0, 1.25, 0.325);
    atm.add(screenMesh);

    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.04), slotGreen);
    slot.position.set(0, 0.95, 0.325);
    atm.add(slot);

    const keypad = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.04), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 }));
    keypad.position.set(0, 0.80, 0.33);
    keypad.rotation.x = -0.3;
    atm.add(keypad);

    const atmLight = new THREE.PointLight(0x38bdf8, 1.2, 3.8);
    atmLight.position.set(0, 1.35, 0.55);
    atm.add(atmLight);

    const badgeCanvas = document.createElement('canvas');
    badgeCanvas.width = 512;
    badgeCanvas.height = 128;
    const bCtx = badgeCanvas.getContext('2d');
    bCtx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    bCtx.roundRect(30, 20, 452, 88, 24);
    bCtx.fill();
    bCtx.strokeStyle = '#38bdf8';
    bCtx.lineWidth = 4;
    bCtx.stroke();
    bCtx.font = 'bold 40px sans-serif';
    bCtx.textAlign = 'center';
    bCtx.textBaseline = 'middle';
    bCtx.fillStyle = '#ffffff';
    bCtx.fillText("💳 Bankamat (Click / Sovg'a)", 256, 64);

    const badgeTex = new THREE.CanvasTexture(badgeCanvas);
    const badgeMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 0.4),
      new THREE.MeshBasicMaterial({ map: badgeTex, transparent: true })
    );
    badgeMesh.position.set(0, 2.05, 0);
    atm.add(badgeMesh);

    atm.userData = { interactiveType: 'atm' };
    return atm;
  }

  buildLocationPinModel() {
    const loc = new THREE.Group();
    loc.position.set(-2.2, 0, -20.6);
    loc.rotation.y = 0.32;

    const pedMat = new THREE.MeshStandardMaterial({ color: 0xf5eee6, roughness: 0.3 });
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.90, 16), pedMat);
    ped.position.y = 0.45;
    ped.castShadow = true;
    loc.add(ped);

    const pinGroup = new THREE.Group();
    pinGroup.position.y = 1.45;
    loc.add(pinGroup);

    const pinRed = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.2, metalness: 0.1 });
    const pinWhite = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });

    const pinHead = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 18), pinRed);
    pinGroup.add(pinHead);

    const pinPoint = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.36, 18), pinRed);
    pinPoint.rotation.x = Math.PI;
    pinPoint.position.y = -0.16;
    pinGroup.add(pinPoint);

    const centerDot = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), pinWhite);
    centerDot.position.z = 0.16;
    pinGroup.add(centerDot);
    const centerDotBack = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), pinWhite);
    centerDotBack.position.z = -0.16;
    pinGroup.add(centerDotBack);

    const ringMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.6, side: THREE.DoubleSide });
    const radarRing = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.48, 24), ringMat);
    radarRing.rotation.x = -Math.PI / 2;
    radarRing.position.y = 0.02;
    loc.add(radarRing);

    const beaconLight = new THREE.PointLight(0xef4444, 1.4, 4.2);
    beaconLight.position.set(0, 1.45, 0);
    loc.add(beaconLight);

    const badgeCanvas = document.createElement('canvas');
    badgeCanvas.width = 512;
    badgeCanvas.height = 128;
    const bCtx = badgeCanvas.getContext('2d');
    bCtx.fillStyle = 'rgba(20, 15, 15, 0.88)';
    bCtx.roundRect(30, 20, 452, 88, 24);
    bCtx.fill();
    bCtx.strokeStyle = '#ef4444';
    bCtx.lineWidth = 4;
    bCtx.stroke();
    bCtx.font = 'bold 38px sans-serif';
    bCtx.textAlign = 'center';
    bCtx.textBaseline = 'middle';
    bCtx.fillStyle = '#ffffff';
    bCtx.fillText('📍 Manzil (Yandex Xarita)', 256, 64);

    const badgeTex = new THREE.CanvasTexture(badgeCanvas);
    const badgeMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 0.4),
      new THREE.MeshBasicMaterial({ map: badgeTex, transparent: true })
    );
    badgeMesh.position.set(0, 2.05, 0);
    loc.add(badgeMesh);

    loc.userData = { interactiveType: 'location', pin: pinGroup, ring: radarRing };
    return loc;
  }

  buildInvitationBoxModel() {
    const chest = new THREE.Group();
    chest.position.set(2.2, 0, -16.2);
    chest.rotation.y = -Math.PI / 4;

    const pedMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.7 });
    const goldRim = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.25 });

    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 0.72, 18), pedMat);
    ped.position.y = 0.36;
    ped.castShadow = true;
    chest.add(ped);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.03, 8, 24), goldRim);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.72;
    chest.add(rim);

    const boxGroup = new THREE.Group();
    boxGroup.position.y = 0.94;
    chest.add(boxGroup);

    const boxMat = new THREE.MeshStandardMaterial({ color: 0x9f1239, roughness: 0.4 });
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.36, 0.44), boxMat);
    box.castShadow = true;
    boxGroup.add(box);

    const ribbonX = new THREE.Mesh(new THREE.BoxGeometry(0.445, 0.365, 0.07), goldRim);
    boxGroup.add(ribbonX);
    const ribbonZ = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.365, 0.445), goldRim);
    boxGroup.add(ribbonZ);

    const bowGroup = new THREE.Group();
    bowGroup.position.set(0, 0.20, 0);
    for (const angle of [0, Math.PI / 2]) {
      const torus = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.024, 8, 18), goldRim);
      torus.rotation.x = Math.PI / 2;
      torus.rotation.y = angle;
      bowGroup.add(torus);
    }
    boxGroup.add(bowGroup);

    const boxLight = new THREE.PointLight(0xfde047, 1.4, 3.8);
    boxLight.position.set(0, 1.25, 0);
    chest.add(boxLight);

    const badgeCanvas = document.createElement('canvas');
    badgeCanvas.width = 512;
    badgeCanvas.height = 128;
    const bCtx = badgeCanvas.getContext('2d');
    bCtx.fillStyle = 'rgba(28, 14, 20, 0.9)';
    bCtx.roundRect(30, 20, 452, 88, 24);
    bCtx.fill();
    bCtx.strokeStyle = '#d4af37';
    bCtx.lineWidth = 4;
    bCtx.stroke();
    bCtx.font = 'bold 38px sans-serif';
    bCtx.textAlign = 'center';
    bCtx.textBaseline = 'middle';
    bCtx.fillStyle = '#ffffff';
    bCtx.fillText('💌 Taklifnoma (Bosing)', 256, 64);

    const badgeTex = new THREE.CanvasTexture(badgeCanvas);
    const badgeMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 0.4),
      new THREE.MeshBasicMaterial({ map: badgeTex, transparent: true })
    );
    badgeMesh.position.set(0, 1.48, 0);
    chest.add(badgeMesh);

    chest.userData = { interactiveType: 'invitation', box: boxGroup };
    return chest;
  }

  onWindowResize() {
    if (!this.container || !this.camera || !this.renderer) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }
}

window.MUSEUM_THEMES = MUSEUM_THEMES;
window.MuseumWorld = MuseumWorld;
