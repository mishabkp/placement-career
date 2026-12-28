import * as THREE from 'three';

export interface AviatorModelRefs {
  group: THREE.Group;
  turbineFans: THREE.Object3D[];
  scarfRibbons: THREE.Mesh[][];
  noseBarrel: THREE.Object3D;
  shieldRing: THREE.Mesh;
  boostGlows: THREE.Mesh[];
}

/**
 * Shared sculpted stylized 3D Aviator + Pilot model inspired by the
 * iconic "Little Aviator" silhouette, adapted to Placement Pal's palette:
 * - Matte Olive-Charcoal fuselage (#3B3828) harmonizing with #1E1C10
 * - Signature Yellow (#FFE600) nose ring, wingtips, tail tips & flowing scarf
 * - Icy Teal (#00F5D4) glossy bubble cockpit dome & aviator goggle lenses
 * - Cream (#FFF9E9) jet intake rings & Soft Purple (#9B5DE5) subtle accents
 */
export function createAviatorModel(options?: { includeShield?: boolean }): AviatorModelRefs {
  const group = new THREE.Group();
  const turbineFans: THREE.Object3D[] = [];
  const boostGlows: THREE.Mesh[] = [];
  const scarfRibbons: THREE.Mesh[][] = [];

  // Shared Materials (Placement Pal theme)
  const hullMat = new THREE.MeshStandardMaterial({
    color: 0x3b3828, // warm olive-charcoal matching #1E1C10 & classic aviator feel
    roughness: 0.58,
    metalness: 0.15,
    flatShading: true,
  });

  const yellowMat = new THREE.MeshStandardMaterial({
    color: 0xffe600, // Placement Pal signature yellow
    emissive: 0x332b00,
    emissiveIntensity: 0.35,
    roughness: 0.35,
    metalness: 0.1,
    flatShading: true,
  });

  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x1e1c10, // deep charcoal
    roughness: 0.38,
    metalness: 0.65,
    flatShading: true,
  });

  const gunMetalMat = new THREE.MeshStandardMaterial({
    color: 0x2f333a,
    roughness: 0.32,
    metalness: 0.72,
    flatShading: true,
  });

  const creamMat = new THREE.MeshStandardMaterial({
    color: 0xfff9e9, // Placement Pal cream
    roughness: 0.4,
    metalness: 0.1,
    flatShading: true,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x62f5e6,
    emissive: 0x004d43,
    emissiveIntensity: 0.35,
    roughness: 0.08,
    metalness: 0.15,
    transmission: 0.45,
    transparent: true,
    opacity: 0.78,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });

  const tealGlowMat = new THREE.MeshBasicMaterial({
    color: 0x00f5d4,
  });

  const purpleAccentMat = new THREE.MeshStandardMaterial({
    color: 0x9b5de5,
    roughness: 0.4,
    metalness: 0.3,
    flatShading: true,
  });

  const boostMat = new THREE.MeshBasicMaterial({
    color: 0xffe600,
    transparent: true,
    opacity: 0.0,
  });

  // ── 1. CHUBBY SCULPTED FUSELAGE (LatheGeometry along X-axis) ──
  // Profile defined in (radius, y) then rotated so +Y becomes +X (nose forward)
  const hullPoints = [
    new THREE.Vector2(0.01, -44), // rear tip
    new THREE.Vector2(8, -42),
    new THREE.Vector2(15, -32),
    new THREE.Vector2(21, -14),
    new THREE.Vector2(26, 6),
    new THREE.Vector2(28, 22),
    new THREE.Vector2(26.5, 34), // nose rim base
    new THREE.Vector2(22, 36),
  ];
  const fuselageGeo = new THREE.LatheGeometry(hullPoints, 16);
  fuselageGeo.rotateZ(-Math.PI / 2);
  // Slightly wider oval cross-section for that chunky charming aviator look
  fuselageGeo.scale(1, 0.92, 1.04);
  const fuselage = new THREE.Mesh(fuselageGeo, hullMat);
  fuselage.castShadow = true;
  fuselage.receiveShadow = true;
  group.add(fuselage);

  // Inner dark recessed bulkhead behind glass dome
  const bulkhead = new THREE.Mesh(new THREE.CylinderGeometry(23.5, 23.5, 4, 18), darkMetalMat);
  bulkhead.rotation.z = Math.PI / 2;
  bulkhead.position.set(33, 0, 0);
  group.add(bulkhead);

  // Internal cross struts visible through the glass dome
  const strutH = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.5, 46), darkMetalMat);
  strutH.position.set(37, 0, 0);
  group.add(strutH);
  const strutV = new THREE.Mesh(new THREE.BoxGeometry(2.5, 42, 2.5), darkMetalMat);
  strutV.position.set(37, 0, 0);
  group.add(strutV);

  // Glowing inner cockpit core behind glass dome
  const coreGlow = new THREE.Mesh(new THREE.SphereGeometry(9, 12, 12), tealGlowMat);
  coreGlow.position.set(35, 0, 0);
  group.add(coreGlow);

  // ── 2. THICK SIGNATURE YELLOW NOSE RING ──
  const noseRingGeo = new THREE.TorusGeometry(24.5, 4.2, 12, 24);
  noseRingGeo.rotateY(Math.PI / 2);
  noseRingGeo.scale(1, 0.93, 1.03);
  const noseRing = new THREE.Mesh(noseRingGeo, yellowMat);
  noseRing.position.set(34.5, 0, 0);
  noseRing.castShadow = true;
  group.add(noseRing);

  // Small top rivet/sight mount on the nose ring
  const topSight = new THREE.Mesh(new THREE.BoxGeometry(6, 5, 4), gunMetalMat);
  topSight.position.set(35, 24, 0);
  group.add(topSight);

  // ── 3. HUGE GLOSSY GLASS BUBBLE DOME ──
  const domeGeo = new THREE.SphereGeometry(23.5, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.52);
  domeGeo.rotateZ(-Math.PI / 2);
  domeGeo.scale(0.88, 0.92, 1.02);
  const dome = new THREE.Mesh(domeGeo, glassMat);
  dome.position.set(33.5, 0, 0);
  group.add(dome);

  // Diagonal glass frame ribs
  for (let i = 0; i < 4; i++) {
    const ribGeo = new THREE.TorusGeometry(22.8, 0.9, 6, 20, Math.PI);
    ribGeo.rotateY(Math.PI / 2);
    ribGeo.rotateX((i * Math.PI) / 4);
    ribGeo.scale(0.88, 0.92, 1.02);
    const rib = new THREE.Mesh(ribGeo, new THREE.MeshBasicMaterial({
      color: 0x1e1c10,
      transparent: true,
      opacity: 0.45,
    }));
    rib.position.set(33.5, 0, 0);
    group.add(rib);
  }

  // ── 4. CHUNKY FRONT NOSE CONE / BARREL (with cooling holes ring) ──
  const noseBarrel = new THREE.Group();
  noseBarrel.position.set(48, 0, 0);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 8.5, 6, 12), darkMetalMat);
  collar.rotation.z = Math.PI / 2;
  collar.position.x = 2;
  noseBarrel.add(collar);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.8, 22, 14), gunMetalMat);
  barrel.rotation.z = Math.PI / 2;
  barrel.position.x = 14;
  noseBarrel.add(barrel);

  // Muzzle hole dark cap
  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 2, 12), new THREE.MeshBasicMaterial({ color: 0x0b0d12 }));
  muzzle.rotation.z = Math.PI / 2;
  muzzle.position.x = 24.5;
  noseBarrel.add(muzzle);

  // Tiny cooling ring accents along the barrel
  for (let r = 0; r < 3; r++) {
    const cooling = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 5.8, 1.6, 12), darkMetalMat);
    cooling.rotation.z = Math.PI / 2;
    cooling.position.x = 9 + r * 5;
    noseBarrel.add(cooling);
  }
  group.add(noseBarrel);

  // ── 5. SWEPT-BACK TAPERED WINGS WITH YELLOW WINGTIPS ──
  const createWing = (side: 1 | -1) => {
    const wingGroup = new THREE.Group();

    // Inner wing body
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(14, -4);
    wingShape.lineTo(2, -40);
    wingShape.lineTo(-15, -36);
    wingShape.closePath();

    const extrudeSettings = {
      depth: 4.5,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 1.1,
      bevelThickness: 1.1,
    };
    const innerGeo = new THREE.ExtrudeGeometry(wingShape, extrudeSettings);
    innerGeo.rotateX(Math.PI / 2);
    const innerWing = new THREE.Mesh(innerGeo, hullMat);
    innerWing.castShadow = true;
    wingGroup.add(innerWing);

    // Bright painted wingtip panel
    const tipShape = new THREE.Shape();
    tipShape.moveTo(2, -39);
    tipShape.lineTo(5, -38.5);
    tipShape.lineTo(-3, -58);
    tipShape.lineTo(-15, -52);
    tipShape.lineTo(-15, -35);
    tipShape.closePath();

    const tipGeo = new THREE.ExtrudeGeometry(tipShape, {
      ...extrudeSettings,
      depth: 3.8,
    });
    tipGeo.rotateX(Math.PI / 2);
    const tipWing = new THREE.Mesh(tipGeo, yellowMat);
    tipWing.position.y = -0.3;
    tipWing.castShadow = true;
    wingGroup.add(tipWing);

    wingGroup.position.set(12, -3, side * 18);
    if (side === 1) {
      wingGroup.scale.z = -1;
    }
    wingGroup.rotation.x = side * -0.06; // slight dihedral
    wingGroup.rotation.y = side * -0.08;
    return wingGroup;
  };
  group.add(createWing(-1));
  group.add(createWing(1));

  // ── 6. SIDE CHUNKY JET TURBINES / BOOSTERS (Matching screenshot!) ──
  const createSideTurbines = (side: 1 | -1) => {
    const tGroup = new THREE.Group();

    // Big upper turbine with Cream outer rim
    const outerBig = new THREE.Mesh(new THREE.CylinderGeometry(8.8, 10.5, 22, 14), creamMat);
    outerBig.rotation.z = Math.PI / 2;
    outerBig.castShadow = true;
    tGroup.add(outerBig);

    const innerBig = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 6.8, 22.8, 12), darkMetalMat);
    innerBig.rotation.z = Math.PI / 2;
    tGroup.add(innerBig);

    // Spinning turbine fan inside big intake
    const fan = new THREE.Group();
    fan.position.x = 8;
    for (let b = 0; b < 4; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(1.5, 11.5, 2.2), gunMetalMat);
      blade.rotation.x = (b * Math.PI) / 4;
      fan.add(blade);
    }
    tGroup.add(fan);
    turbineFans.push(fan);

    // Boost flame cone behind big turbine
    const flame = new THREE.Mesh(new THREE.ConeGeometry(7, 22, 10), boostMat);
    flame.rotation.z = Math.PI / 2;
    flame.position.x = -20;
    tGroup.add(flame);
    boostGlows.push(flame);

    // Smaller lower booster pod right next to it
    const smallBody = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 5.2, 20, 12), creamMat);
    smallBody.rotation.z = Math.PI / 2;
    smallBody.position.set(1, -10.5, side * -8);
    tGroup.add(smallBody);

    const smallSleeve = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 10, 12), gunMetalMat);
    smallSleeve.rotation.z = Math.PI / 2;
    smallSleeve.position.set(-4, -10.5, side * -8);
    tGroup.add(smallSleeve);

    const smallCore = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 21, 10), darkMetalMat);
    smallCore.rotation.z = Math.PI / 2;
    smallCore.position.set(1, -10.5, side * -8);
    tGroup.add(smallCore);

    // Tiny purple accent collar for brand harmony
    const accent = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 5.8, 2.2, 12), purpleAccentMat);
    accent.rotation.z = Math.PI / 2;
    accent.position.set(3, -10.5, side * -8);
    tGroup.add(accent);

    tGroup.position.set(18, -11, side * 26);
    return tGroup;
  };
  group.add(createSideTurbines(1));
  group.add(createSideTurbines(-1));

  // ── 7. UPPER SHOULDER BLASTER / BOOST PODS ──
  for (const side of [-1, 1] as const) {
    const pod = new THREE.Group();
    const mount = new THREE.Mesh(new THREE.BoxGeometry(16, 6, 6), darkMetalMat);
    pod.add(mount);

    const upperTube = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.4, 24, 10), gunMetalMat);
    upperTube.rotation.z = Math.PI / 2;
    upperTube.position.set(10, 2.5, 0);
    pod.add(upperTube);

    const lowerTube = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.9, 18, 10), darkMetalMat);
    lowerTube.rotation.z = Math.PI / 2;
    lowerTube.position.set(8, -1.5, 0);
    pod.add(lowerTube);

    pod.position.set(10, 20, side * 14);
    pod.rotation.z = 0.08;
    group.add(pod);
  }

  // ── 8. TAIL FIN, STABILIZERS & BELLY FIN ──
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(14, 0);
  finShape.lineTo(-4, 26);
  finShape.lineTo(-14, 24);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 3.5,
    bevelEnabled: true,
    bevelSize: 0.8,
    bevelThickness: 0.8,
    bevelSegments: 2,
  });
  finGeo.translate(0, 0, -1.75);
  const tailFin = new THREE.Mesh(finGeo, hullMat);
  tailFin.position.set(-34, 8, 0);
  group.add(tailFin);

  // Horizontal Tail Stabilizers with Yellow Tips
  for (const side of [-1, 1] as const) {
    const stab = new THREE.Mesh(new THREE.BoxGeometry(15, 3.6, 20), hullMat);
    stab.position.set(-33, 2, side * 16);
    stab.rotation.y = side * -0.25;
    group.add(stab);

    const stabTip = new THREE.Mesh(new THREE.BoxGeometry(11, 3.4, 9), yellowMat);
    stabTip.position.set(-37, 2, side * 27);
    stabTip.rotation.y = side * -0.35;
    group.add(stabTip);
  }

  // Rear exhaust cone
  const rearCone = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 11.5, 8, 12), darkMetalMat);
  rearCone.rotation.z = Math.PI / 2;
  rearCone.position.set(-42, 0, 0);
  group.add(rearCone);

  const bellyFin = new THREE.Mesh(new THREE.BoxGeometry(14, 5, 14), yellowMat);
  bellyFin.position.set(16, -24, 0);
  bellyFin.rotation.z = -0.15;
  group.add(bellyFin);

  // ── 9. CUTE STYLIZED PILOT (Exact silhouette from screenshot!) ──
  const pilot = new THREE.Group();
  pilot.position.set(-8, 18, 0);

  // Dark cockpit collar rim
  const rim = new THREE.Mesh(new THREE.TorusGeometry(11.5, 2.2, 8, 16), darkMetalMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -2;
  pilot.add(rim);

  // Jacket shoulders
  const shoulders = new THREE.Mesh(new THREE.BoxGeometry(14, 12, 16), darkMetalMat);
  shoulders.position.y = 2;
  pilot.add(shoulders);

  // Yellow scarf collar wrap
  const collarWrap = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 9, 4.5, 12), yellowMat);
  collarWrap.position.y = 7.5;
  pilot.add(collarWrap);

  // Rounded Head (warm skin tone)
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xf5caa2,
    roughness: 0.7,
    flatShading: true,
  });
  const head = new THREE.Mesh(new THREE.SphereGeometry(9.2, 16, 14), skinMat);
  head.position.y = 16;
  head.scale.set(0.95, 1.05, 0.96);
  pilot.add(head);

  // Cute tiny vertical eyes
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a });
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.2, 1.2), eyeMat);
  eyeL.position.set(8.2, 16.5, 3.1);
  pilot.add(eyeL);
  const eyeR = eyeL.clone();
  eyeR.position.z = -3.1;
  pilot.add(eyeR);

  // Aviator Leather Helmet (dome + ear cups)
  const helmetMat = new THREE.MeshStandardMaterial({
    color: 0x2a2d34,
    roughness: 0.55,
    metalness: 0.25,
    flatShading: true,
  });
  const helmetDome = new THREE.Mesh(
    new THREE.SphereGeometry(10.2, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.6),
    helmetMat
  );
  helmetDome.position.set(-1.2, 17.5, 0);
  helmetDome.rotation.z = 0.28;
  pilot.add(helmetDome);

  // Helmet side ear cups
  for (const side of [-1, 1] as const) {
    const ear = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 3.5, 12), helmetMat);
    ear.rotation.x = Math.PI / 2;
    ear.position.set(-1.5, 15.5, side * 9.5);
    pilot.add(ear);

    const earRing = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 3.9, 10), yellowMat);
    earRing.rotation.x = Math.PI / 2;
    earRing.position.set(-1.5, 15.5, side * 9.5);
    pilot.add(earRing);
  }

  // Dual Round Aviator Goggles perched on helmet forehead
  const goggleBand = new THREE.Mesh(new THREE.TorusGeometry(9.6, 1.2, 6, 18), darkMetalMat);
  goggleBand.rotation.x = Math.PI / 2;
  goggleBand.rotation.y = 0.25;
  goggleBand.position.set(-0.5, 22, 0);
  pilot.add(goggleBand);

  for (const side of [-1, 1] as const) {
    const gFrame = new THREE.Mesh(new THREE.CylinderGeometry(4.1, 4.1, 3.6, 12), gunMetalMat);
    gFrame.rotation.z = Math.PI / 2 + 0.35;
    gFrame.position.set(5.8, 22.8, side * 4.4);
    pilot.add(gFrame);

    const gLens = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.0, 3.9, 12), glassMat);
    gLens.rotation.z = Math.PI / 2 + 0.35;
    gLens.position.set(5.9, 22.8, side * 4.4);
    pilot.add(gLens);
  }

  // Twin Flowing Yellow Scarf Ribbons streaming behind the pilot
  for (const rIdx of [0, 1]) {
    const ribbon: THREE.Mesh[] = [];
    const segCount = 5;
    for (let i = 0; i < segCount; i++) {
      const w = 8.5 - i * 0.6;
      const seg = new THREE.Mesh(
        new THREE.BoxGeometry(w, 1.6, rIdx === 0 ? 5.2 : 4.2),
        yellowMat
      );
      seg.position.set(-7 - i * 7.2, 8 - i * 0.6, rIdx === 0 ? 3.5 : -3.5);
      pilot.add(seg);
      ribbon.push(seg);
    }
    scarfRibbons.push(ribbon);
  }

  group.add(pilot);

  // Optional Revive Shield Halo (used inside gameplay)
  const shieldGeo = new THREE.TorusGeometry(62, 2.8, 10, 36);
  const shieldMat = new THREE.MeshBasicMaterial({
    color: 0x00f5d4,
    transparent: true,
    opacity: 0.78,
  });
  const shieldRing = new THREE.Mesh(shieldGeo, shieldMat);
  shieldRing.rotation.y = Math.PI / 2;
  shieldRing.visible = Boolean(options?.includeShield && false);
  group.add(shieldRing);

  return { group, turbineFans, scarfRibbons, noseBarrel, shieldRing, boostGlows };
}

/**
 * Shared frame animator for turbine fans + flowing twin scarf ribbons.
 */
export function animateAviatorDetails(
  refs: AviatorModelRefs,
  time: number,
  options?: { speedMultiplier?: number; boosting?: boolean }
) {
  const mult = options?.speedMultiplier ?? 1;
  const boosting = options?.boosting ?? false;

  refs.turbineFans.forEach((fan, idx) => {
    fan.rotation.x += (idx === 0 ? 0.35 : -0.35) * mult;
  });

  refs.scarfRibbons.forEach((ribbon, rIdx) => {
    const phase = rIdx * 1.4;
    ribbon.forEach((seg, i) => {
      const wave = Math.sin(time * (6 * Math.min(mult, 1.8)) - i * 0.85 + phase);
      seg.position.y = 8 - i * 0.4 + wave * (1.2 + i * 1.1);
      seg.rotation.z = wave * (0.14 + i * 0.05);
      seg.rotation.y = Math.cos(time * 4 - i * 0.6 + phase) * 0.12;
    });
  });

  refs.boostGlows.forEach((glow) => {
    const mat = glow.material as THREE.MeshBasicMaterial;
    if (boosting) {
      mat.opacity = 0.75 + Math.sin(time * 30) * 0.2;
      const s = 1 + Math.sin(time * 26) * 0.25;
      glow.scale.set(s, 1, 1);
    } else {
      mat.opacity = Math.max(0, mat.opacity - 0.08);
    }
  });
}
