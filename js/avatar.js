/**
 * Muzeycha Procedural 3D Mascot & Avatar Engine
 * Variants: Yigit (boy), Qiz (girl), Robot (robot), Pingvin (penguin), Ayiqcha (bear)
 */

const AVATAR_PALETTES = {
  boy: {
    shirt: 0x222831,
    pants: 0x1f2022,
    skin: 0xf0c29f,
    hair: 0x1a1514,
    shoes: 0x111111,
    accent: 0x3b82f6
  },
  girl: {
    shirt: 0xd94b76,
    pants: 0x3b2a38,
    skin: 0xf3c7a8,
    hair: 0x4a2818,
    shoes: 0x221515,
    accent: 0xffe2e8
  },
  robot: {
    shirt: 0x94a3b8,
    pants: 0x475569,
    skin: 0xcfd8dc,
    hair: 0x334155,
    shoes: 0x1e293b,
    metal: true
  },
  penguin: {
    body: 0x181c24,
    belly: 0xffffff,
    beak: 0xf59e0b,
    feet: 0xd97706,
    eyes: 0x111111
  },
  bear: {
    fur: 0x8b5a2b,
    belly: 0xd2a679,
    snout: 0xdfb489,
    nose: 0x18181b,
    bowtie: 0xef4444
  }
};

class MuseumAvatar {
  constructor(variant = 'boy') {
    this.variant = variant;
    this.root = new THREE.Group();
    this.root.name = 'Avatar';

    this.phase = 0;
    this.blend = 0;
    this.time = 0;
    this.height = 1.75;
    this.radius = 0.32;

    this.initMeshes(variant);
  }

  initMeshes(variant) {
    while (this.root.children.length > 0) {
      this.root.remove(this.root.children[0]);
    }

    if (variant === 'penguin') {
      this.buildPenguin();
    } else if (variant === 'bear') {
      this.buildBear();
    } else {
      this.buildHumanoid(variant);
    }
  }

  // --- Humanoid (Boy / Girl / Robot) ---
  buildHumanoid(variant) {
    const palette = AVATAR_PALETTES[variant] || AVATAR_PALETTES.boy;
    const makeMat = (color, rough = 0.75, metal = 0.05) => {
      return new THREE.MeshStandardMaterial({
        color: color,
        roughness: palette.metal ? 0.35 : rough,
        metalness: palette.metal ? 0.7 : metal,
      });
    };

    const mats = {
      shirt: makeMat(palette.shirt, 0.85),
      pants: makeMat(palette.pants, 0.9),
      skin: makeMat(palette.skin, 0.6),
      hair: makeMat(palette.hair, 0.7),
      shoes: makeMat(palette.shoes, 0.5)
    };
    this.materials = mats;

    const createCyl = (topR, botR, h, segs, mat) => {
      const geo = new THREE.CylinderGeometry(topR, botR, h, segs);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      return mesh;
    };

    // Hips
    this.hips = new THREE.Group();
    this.hips.position.y = 0.94;
    this.root.add(this.hips);

    const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), mats.pants);
    pelvis.scale.set(1.12, 0.62, 0.8);
    pelvis.castShadow = true;
    this.hips.add(pelvis);

    // Spine
    this.spine = new THREE.Group();
    this.spine.position.y = 0.05;
    this.hips.add(this.spine);

    const torso = createCyl(0.155, 0.14, 0.38, 12, mats.shirt);
    torso.position.y = 0.22;
    torso.scale.set(1.18, 1.0, 0.74);
    this.spine.add(torso);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.08, 10), mats.skin);
    neck.position.y = 0.44;
    this.spine.add(neck);

    // Head
    this.head = new THREE.Group();
    this.head.position.y = 0.56;
    this.spine.add(this.head);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 16), mats.skin);
    skull.scale.set(0.92, 1.05, 1.0);
    skull.castShadow = true;
    this.head.add(skull);

    if (variant === 'robot') {
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.08), new THREE.MeshBasicMaterial({ color: 0x4fe3ff }));
      visor.position.set(0, 0.01, 0.1);
      this.head.add(visor);
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 6), mats.pants);
      ant.position.y = 0.18;
      this.head.add(ant);
    } else {
      const hair = new THREE.Mesh(
        new THREE.SphereGeometry(0.126, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
        mats.hair
      );
      hair.scale.set(0.96, 1.06, 1.05);
      hair.position.set(0, 0.012, 0.01);
      hair.rotation.x = -0.15;
      hair.castShadow = true;
      this.head.add(hair);

      if (variant === 'girl') {
        const ponytail = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.35, 10), mats.hair);
        ponytail.position.set(0, -0.08, -0.12);
        ponytail.rotation.x = 0.3;
        this.head.add(ponytail);
      }
    }

    // Arms
    const createArm = (side) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.22, 0.36, 0);
      this.spine.add(shoulder);

      const upperArm = createCyl(0.048, 0.042, 0.2, 8, mats.shirt);
      upperArm.position.y = -0.11;
      shoulder.add(upperArm);

      const elbow = new THREE.Group();
      elbow.position.y = -0.22;
      shoulder.add(elbow);

      const forearm = createCyl(0.04, 0.035, 0.18, 8, mats.skin);
      forearm.position.y = -0.09;
      elbow.add(forearm);

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), mats.skin);
      hand.scale.set(0.8, 1.1, 0.6);
      hand.position.y = -0.21;
      elbow.add(hand);

      return { shoulder, elbow };
    };

    this.armL = createArm(-1);
    this.armR = createArm(1);

    // Legs
    const createLeg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.09, -0.04, 0);
      this.hips.add(hip);

      const thigh = createCyl(0.068, 0.055, 0.3, 8, mats.pants);
      thigh.position.y = -0.16;
      hip.add(thigh);

      const knee = new THREE.Group();
      knee.position.y = -0.32;
      hip.add(knee);

      const calf = createCyl(0.052, 0.042, 0.3, 8, mats.pants);
      calf.position.y = -0.15;
      knee.add(calf);

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.22), mats.shoes);
      foot.geometry.translate(0, 0, 0.04);
      foot.position.y = -0.33;
      foot.castShadow = true;
      knee.add(foot);

      return { hip, knee, foot };
    };

    this.legL = createLeg(-1);
    this.legR = createLeg(1);
  }

  // --- Cute Penguin (Pingvin - Matching Screenshot) ---
  buildPenguin() {
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x18191f,
      roughness: 0.42,
      metalness: 0.06
    });
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xfefefe,
      roughness: 0.38,
      metalness: 0.02
    });
    const orangeMat = new THREE.MeshStandardMaterial({
      color: 0xff6e00,
      roughness: 0.34,
      metalness: 0.04
    });
    const footMat = new THREE.MeshStandardMaterial({
      color: 0xff6600,
      roughness: 0.40,
      metalness: 0.03
    });
    const tongueMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e });
    const mouthCavityMat = new THREE.MeshBasicMaterial({ color: 0x6b1020 });
    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0x080706,
      roughness: 0.06,
      metalness: 0.12
    });
    const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    this.hips = new THREE.Group();
    this.hips.position.y = 0.55;
    this.root.add(this.hips);

    // Chubby penguin body (Plump baby egg / pear shape)
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.35, 24, 20), darkMat);
    body.scale.set(0.98, 1.30, 0.96);
    body.castShadow = true;
    body.receiveShadow = true;
    this.hips.add(body);

    // Fluffy White belly front patch (Soft curves from throat to feet)
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.30, 24, 20), whiteMat);
    belly.scale.set(0.90, 1.25, 0.72);
    belly.position.set(0, 0.015, 0.175);
    belly.castShadow = true;
    this.hips.add(belly);

    this.spine = new THREE.Group();
    this.hips.add(this.spine);

    // Cute Chibi Penguin Head
    this.head = new THREE.Group();
    this.head.position.y = 0.46;
    this.hips.add(this.head);

    const headGeo = new THREE.Mesh(new THREE.SphereGeometry(0.28, 26, 22), darkMat);
    headGeo.scale.set(1.06, 0.98, 1.02);
    headGeo.castShadow = true;
    this.head.add(headGeo);

    // White eye mask / cheeks patch (Emperor chick heart/butterfly face)
    for (const s of [-1, 1]) {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.15, 22, 18), whiteMat);
      cheek.scale.set(0.94, 1.14, 0.62);
      cheek.position.set(s * 0.084, 0.038, 0.19);
      this.head.add(cheek);
    }
    const chin = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), whiteMat);
    chin.scale.set(1.0, 0.75, 0.65);
    chin.position.set(0, -0.05, 0.20);
    this.head.add(chin);

    // Huge Glossy Anime Chibi Eyes with Dual Specular Glints (Matching Screenshot)
    for (const s of [-1, 1]) {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(s * 0.092, 0.065, 0.245);
      eyeGroup.rotation.y = s * 0.10;

      // Dark glossy cornea
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.054, 20, 20), eyeMat);
      eye.scale.set(1.0, 1.08, 0.55);
      eyeGroup.add(eye);

      // Primary large reflection sparkle (top-right)
      const glint1 = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), glintMat);
      glint1.scale.set(1.0, 1.15, 0.5);
      glint1.position.set(s * 0.015, 0.022, 0.044);
      eyeGroup.add(glint1);

      // Secondary smaller reflection sparkle (bottom-left)
      const glint2 = new THREE.Mesh(new THREE.SphereGeometry(0.009, 10, 10), glintMat);
      glint2.position.set(-s * 0.016, -0.018, 0.043);
      eyeGroup.add(glint2);

      this.head.add(eyeGroup);
    }

    // Joyful Open Smiling Beak with Tongue (Matching Screenshot)
    const beakGroup = new THREE.Group();
    beakGroup.position.set(0, -0.01, 0.28);

    // Upper beak (curved triangle)
    const upperBeak = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.14, 18), orangeMat);
    upperBeak.rotation.x = Math.PI / 2 + 0.10;
    upperBeak.scale.set(1.22, 0.72, 0.95);
    upperBeak.position.set(0, 0.028, 0.04);
    upperBeak.castShadow = true;
    beakGroup.add(upperBeak);

    // Lower jaw (open downward in cheerful smile)
    const lowerBeak = new THREE.Mesh(new THREE.ConeGeometry(0.056, 0.11, 16), orangeMat);
    lowerBeak.rotation.x = Math.PI / 2 + 0.38;
    lowerBeak.scale.set(1.15, 0.58, 0.92);
    lowerBeak.position.set(0, -0.018, 0.032);
    lowerBeak.castShadow = true;
    beakGroup.add(lowerBeak);

    // Mouth inside cavity
    const mouthInside = new THREE.Mesh(
      new THREE.SphereGeometry(0.038, 12, 12),
      mouthCavityMat
    );
    mouthInside.position.set(0, 0.002, 0.045);
    mouthInside.scale.set(1.0, 0.6, 0.9);
    beakGroup.add(mouthInside);

    // Pink tongue inside open mouth
    const tongue = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 12), tongueMat);
    tongue.scale.set(0.95, 0.45, 1.25);
    tongue.position.set(0, -0.012, 0.06);
    beakGroup.add(tongue);

    this.head.add(beakGroup);

    // Flippers / Wings held outward in an adorable welcoming pose (Matching Screenshot)
    const createFlipper = (side) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.33, 0.14, -0.02);
      shoulder.rotation.z = side * 0.44;
      shoulder.rotation.x = 0.14;
      shoulder.rotation.y = -side * 0.12;
      this.hips.add(shoulder);

      const wingGroup = new THREE.Group();
      wingGroup.position.y = -0.22;

      // Curved tapered wing mesh
      const flipper = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.44, 0.18), darkMat);
      flipper.rotation.z = side * 0.08;
      flipper.castShadow = true;
      wingGroup.add(flipper);

      // White inner rim
      const wingRim = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.40, 0.05), whiteMat);
      wingRim.position.set(-side * 0.022, -0.02, -0.065);
      wingGroup.add(wingRim);

      shoulder.add(wingGroup);
      return { shoulder, elbow: wingGroup };
    };

    this.armL = createFlipper(-1);
    this.armR = createFlipper(1);

    // Realistic Webbed Penguin Paws (panjalar) with 3 toes, webbed skin, and claws
    // Resting directly on floor (y = 0.0)
    const createWebbedFoot = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.15, -0.46, 0.06);
      hip.rotation.y = side * 0.26; // Point slightly outwards naturally
      this.hips.add(hip);

      const footGroup = new THREE.Group();
      hip.add(footGroup);

      // Ankle
      const ankle = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.09, 10), footMat);
      ankle.position.set(0, 0.04, 0);
      footGroup.add(ankle);

      // 3 Raised Toes
      const toeConfigs = [
        { ang: -0.38, len: 0.19, rad: 0.026 },
        { ang: 0.0,   len: 0.22, rad: 0.028 },
        { ang: 0.38,  len: 0.19, rad: 0.026 }
      ];

      toeConfigs.forEach(({ ang, len, rad }) => {
        const toe = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.75, rad, len, 10), footMat);
        toe.rotation.x = Math.PI / 2;
        toe.rotation.z = -ang;
        toe.position.set(Math.sin(ang) * (len / 2), 0.005, Math.cos(ang) * (len / 2));
        toe.castShadow = true;
        footGroup.add(toe);

        const tip = new THREE.Mesh(new THREE.SphereGeometry(rad * 0.85, 8, 8), footMat);
        tip.position.set(Math.sin(ang) * len, 0.005, Math.cos(ang) * len);
        tip.castShadow = true;
        footGroup.add(tip);
      });

      // Webbed fan membrane (scalloped natural shape)
      const footShape = new THREE.Shape();
      footShape.moveTo(0, 0);
      footShape.lineTo(-0.08, 0.18);
      footShape.quadraticCurveTo(-0.04, 0.16, 0, 0.21);
      footShape.quadraticCurveTo(0.04, 0.16, 0.08, 0.18);
      footShape.lineTo(0, 0);

      const extrudeSettings = {
        depth: 0.016,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.006,
        bevelThickness: 0.006
      };

      const webbedGeo = new THREE.ExtrudeGeometry(footShape, extrudeSettings);
      const webbedMesh = new THREE.Mesh(webbedGeo, footMat);
      webbedMesh.rotation.x = -Math.PI / 2;
      webbedMesh.position.set(0, 0.008, 0);
      webbedMesh.castShadow = true;
      footGroup.add(webbedMesh);

      return { hip, knee: hip, foot: footGroup };
    };

    this.legL = createWebbedFoot(-1);
    this.legR = createWebbedFoot(1);
  }

  // --- Adorable Teddy Bear (Ayiqcha) ---
  buildBear() {
    const p = AVATAR_PALETTES.bear;
    const furMat = new THREE.MeshStandardMaterial({ color: p.fur, roughness: 0.85 });
    const bellyMat = new THREE.MeshStandardMaterial({ color: p.belly, roughness: 0.8 });
    const snoutMat = new THREE.MeshStandardMaterial({ color: p.snout, roughness: 0.7 });
    const darkMat = new THREE.MeshBasicMaterial({ color: p.nose });
    const bowtieMat = new THREE.MeshStandardMaterial({ color: p.bowtie, roughness: 0.4 });

    this.hips = new THREE.Group();
    this.hips.position.y = 0.65;
    this.root.add(this.hips);

    // Plump bear belly
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 16), furMat);
    body.scale.set(1.0, 1.25, 0.95);
    body.castShadow = true;
    this.hips.add(body);

    const bellyPatch = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 14), bellyMat);
    bellyPatch.scale.set(0.9, 1.15, 0.6);
    bellyPatch.position.set(0, 0.02, 0.22);
    this.hips.add(bellyPatch);

    // Cute red bowtie or heart
    const bowLeft = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.12, 6), bowtieMat);
    bowLeft.rotation.z = Math.PI / 2;
    bowLeft.position.set(-0.06, 0.38, 0.28);
    this.hips.add(bowLeft);

    const bowRight = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.12, 6), bowtieMat);
    bowRight.rotation.z = -Math.PI / 2;
    bowRight.position.set(0.06, 0.38, 0.28);
    this.hips.add(bowRight);

    this.spine = new THREE.Group();
    this.hips.add(this.spine);

    // Big round bear head
    this.head = new THREE.Group();
    this.head.position.y = 0.52;
    this.hips.add(this.head);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 16), furMat);
    skull.castShadow = true;
    this.head.add(skull);

    // Round ears
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), furMat);
      ear.position.set(s * 0.22, 0.22, 0);
      this.head.add(ear);

      const innerEar = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), bellyMat);
      innerEar.position.set(s * 0.22, 0.22, 0.05);
      this.head.add(innerEar);
    }

    // Snout & black button nose
    const snout = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 12), snoutMat);
    snout.scale.set(1.1, 0.9, 1.0);
    snout.position.set(0, -0.04, 0.24);
    this.head.add(snout);

    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), darkMat);
    nose.position.set(0, 0.02, 0.34);
    this.head.add(nose);

    // Eyes
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), darkMat);
      eye.position.set(s * 0.11, 0.06, 0.25);
      this.head.add(eye);
    }

    // Cute chubby bear arms
    const createBearArm = (side) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.36, 0.26, 0);
      this.hips.add(shoulder);

      const paw = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.38, 10), furMat);
      paw.position.y = -0.18;
      paw.rotation.z = side * 0.2;
      paw.castShadow = true;
      shoulder.add(paw);

      return { shoulder, elbow: paw };
    };

    this.armL = createBearArm(-1);
    this.armR = createBearArm(1);

    // Chubby bear legs
    const createBearLeg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.18, -0.4, 0.04);
      this.hips.add(hip);

      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.35, 10), furMat);
      leg.position.y = -0.15;
      leg.castShadow = true;
      hip.add(leg);

      const footPad = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.24), bellyMat);
      footPad.position.set(0, -0.28, 0.05);
      footPad.castShadow = true;
      hip.add(footPad);

      return { hip, knee: hip, foot: footPad };
    };

    this.legL = createBearLeg(-1);
    this.legR = createBearLeg(1);
  }

  setVariant(v) {
    this.variant = v;
    this.initMeshes(v);
  }

  update(delta, speed) {
    this.time += delta;
    const targetBlend = Math.min(1.0, speed / 1.8);
    this.blend += (targetBlend - this.blend) * Math.min(1.0, delta * 10);
    const b = this.blend;
    const isMoving = speed > 0.05;

    if (this.variant === 'penguin') {
      // Adorable Penguin Waddle!
      if (isMoving) {
        this.phase += delta * (5.5 + speed * 2.2);
      } else {
        this.phase += delta * 1.5;
      }
      const sinP = Math.sin(this.phase);
      const cosP = Math.cos(this.phase);

      // Waddle side-to-side roll
      this.hips.rotation.z = sinP * 0.16 * b;
      this.hips.position.y = 0.55 + Math.abs(cosP) * 0.05 * b;

      // Flippers flap outward when walking
      this.armL.shoulder.rotation.z = -0.2 - Math.abs(sinP) * 0.45 * b;
      this.armR.shoulder.rotation.z = 0.2 + Math.abs(sinP) * 0.45 * b;

      // Alternating steps
      this.legL.hip.position.z = sinP * 0.08 * b;
      this.legR.hip.position.z = -sinP * 0.08 * b;
      this.legL.hip.rotation.x = sinP * 0.3 * b;
      this.legR.hip.rotation.x = -sinP * 0.3 * b;
      return;
    }

    if (this.variant === 'bear') {
      // Cute bouncy bear toddle
      if (isMoving) {
        this.phase += delta * (4.8 + speed * 2.0);
      } else {
        this.phase += delta * 1.4;
      }
      const sinP = Math.sin(this.phase);
      const cosP = Math.cos(this.phase);

      this.hips.rotation.z = sinP * 0.08 * b;
      this.hips.position.y = 0.65 + Math.abs(cosP) * 0.04 * b;

      this.armL.shoulder.rotation.x = -sinP * 0.5 * b;
      this.armR.shoulder.rotation.x = sinP * 0.5 * b;

      this.legL.hip.rotation.x = sinP * 0.45 * b;
      this.legR.hip.rotation.x = -sinP * 0.45 * b;
      return;
    }

    // Humanoid Walk
    if (isMoving) {
      this.phase += delta * (4.2 + speed * 1.9);
    } else {
      this.phase += delta * 1.2;
    }

    const sinP = Math.sin(this.phase);
    const cosP = Math.cos(this.phase);

    const stride = 0.65;
    const legAngle = sinP * stride * b;
    if (this.legL && this.legR) {
      this.legL.hip.rotation.x = legAngle;
      this.legR.hip.rotation.x = -legAngle;

      const kneeL = -Math.max(0, -cosP) * 0.9 * b;
      const kneeR = -Math.max(0, cosP) * 0.9 * b;
      this.legL.knee.rotation.x = kneeL;
      this.legR.knee.rotation.x = kneeR;
    }

    if (this.armL && this.armR) {
      this.armL.shoulder.rotation.x = -legAngle * 0.85;
      this.armR.shoulder.rotation.x = legAngle * 0.85;
      this.armL.elbow.rotation.x = 0.15 + 0.25 * b;
      this.armR.elbow.rotation.x = 0.15 + 0.25 * b;
    }

    const bob = Math.abs(cosP) * 0.04 * b;
    this.hips.position.y = 0.94 + bob;
    if (this.spine) {
      this.spine.rotation.y = sinP * 0.08 * b;
      if (!isMoving) {
        this.spine.scale.y = 1.0 + Math.sin(this.time * 2.0) * 0.015;
      }
    }
  }

  dispose() {
    while (this.root.children.length > 0) {
      const c = this.root.children[0];
      this.root.remove(c);
      if (c.traverse) {
        c.traverse(obj => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
            else obj.material.dispose();
          }
        });
      }
    }
  }
}

window.MuseumAvatar = MuseumAvatar;
