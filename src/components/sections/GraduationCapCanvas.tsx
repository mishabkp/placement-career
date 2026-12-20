import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface CapTargetState {
  /** Normalized viewport offsets (-1 = left/bottom edge, +1 = right/top edge) */
  vx: number;
  vy: number;
  z: number;
  /** Euler rotations in radians */
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  opacity: number;
  /** Secondary finale pedestal/plaque reveal (0 = hidden, 1 = landed) */
  pedestal: number;
}

export interface GraduationCapCanvasProps {
  targetStateRef: React.MutableRefObject<CapTargetState>;
  scrollVelocityRef: React.MutableRefObject<number>;
  impulseRef: React.MutableRefObject<number>;
}

/**
 * Soft radial shadow texture underneath the floating cap.
 */
function createShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.5
    );
    grad.addColorStop(0, 'rgba(10, 6, 4, 0.45)');
    grad.addColorStop(0.55, 'rgba(10, 6, 4, 0.16)');
    grad.addColorStop(1, 'rgba(10, 6, 4, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a crisp canvas texture for the front gold crest ("PAL · 26") on the skullcap
 * so 360-degree scroll rotations clearly show front vs side vs back orientation.
 */
function createCrestTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Thin top & bottom gold rules
    ctx.strokeStyle = 'rgba(229, 193, 108, 0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(140, 42);
    ctx.lineTo(372, 42);
    ctx.moveTo(140, 118);
    ctx.lineTo(372, 118);
    ctx.stroke();

    // Editorial serif-style lettering
    ctx.fillStyle = '#E8C677';
    ctx.font = '700 42px Georgia, serif';
    ctx.fillText('PLACEMENT', 256, 78);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Persistent full-viewport Three.js WebGL stage rendering a studio-lit
 * 3D Black Graduation Cap with gold crest, inlaid trim, articulated physics tassel,
 * and a cream/gold finale pedestal disc.
 */
export function GraduationCapCanvas({
  targetStateRef,
  scrollVelocityRef,
  impulseRef,
}: GraduationCapCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // ── 1. Scene, Camera, Renderer ──
    const scene = new THREE.Scene();
    const fov = 34;
    const camZ = 8.4;
    const camera = new THREE.PerspectiveCamera(
      fov,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.25, camZ);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    container.appendChild(renderer.domElement);

    // ── 2. High-Contrast Warm Studio Lighting (reads crisply on both dark espresso & cream) ──
    const ambient = new THREE.AmbientLight('#f5ead8', 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff4dc', 3.2);
    keyLight.position.set(4.5, 6.5, 5.5);
    scene.add(keyLight);

    const warmCreamRim = new THREE.DirectionalLight('#ebdcc5', 2.4);
    warmCreamRim.position.set(-5.5, 3.2, -3.5);
    scene.add(warmCreamRim);

    const backEdgeRim = new THREE.DirectionalLight('#ffd782', 1.85);
    backEdgeRim.position.set(2.0, 2.5, -6.0);
    scene.add(backEdgeRim);

    const bottomFill = new THREE.PointLight('#d4a36a', 1.35, 14);
    bottomFill.position.set(-2.0, -2.5, 3.5);
    scene.add(bottomFill);

    // ── 3. Build 3D Black Graduation Cap ──
    const capRoot = new THREE.Group();
    scene.add(capRoot);

    const satinBlackMat = new THREE.MeshStandardMaterial({
      color: '#191816',
      roughness: 0.5,
      metalness: 0.22,
    });

    const crownBlackMat = new THREE.MeshStandardMaterial({
      color: '#141311',
      roughness: 0.58,
      metalness: 0.16,
      side: THREE.DoubleSide,
    });

    const bevelTrimMat = new THREE.MeshStandardMaterial({
      color: '#2e2a24',
      roughness: 0.42,
      metalness: 0.3,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: '#e8c468',
      roughness: 0.24,
      metalness: 0.78,
    });

    const deepGoldMat = new THREE.MeshStandardMaterial({
      color: '#b88f38',
      roughness: 0.32,
      metalness: 0.68,
    });

    const terracottaMat = new THREE.MeshStandardMaterial({
      color: '#b86e4b',
      roughness: 0.38,
      metalness: 0.28,
    });

    // 3a. Mortarboard Rounded Square Plate
    const boardHalf = 1.52;
    const cornerR = 0.08;
    const boardShape = new THREE.Shape();
    boardShape.moveTo(-boardHalf + cornerR, -boardHalf);
    boardShape.lineTo(boardHalf - cornerR, -boardHalf);
    boardShape.quadraticCurveTo(boardHalf, -boardHalf, boardHalf, -boardHalf + cornerR);
    boardShape.lineTo(boardHalf, boardHalf - cornerR);
    boardShape.quadraticCurveTo(boardHalf, boardHalf, boardHalf - cornerR, boardHalf);
    boardShape.lineTo(-boardHalf + cornerR, boardHalf);
    boardShape.quadraticCurveTo(-boardHalf, boardHalf, -boardHalf, boardHalf - cornerR);
    boardShape.lineTo(-boardHalf, -boardHalf + cornerR);
    boardShape.quadraticCurveTo(-boardHalf, -boardHalf, -boardHalf + cornerR, -boardHalf);

    const boardGeo = new THREE.ExtrudeGeometry(boardShape, {
      depth: 0.075,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.036,
      bevelThickness: 0.028,
    });
    boardGeo.center();

    const boardMesh = new THREE.Mesh(boardGeo, satinBlackMat);
    boardMesh.rotation.x = Math.PI / 2;
    boardMesh.rotation.z = Math.PI / 4;
    boardMesh.position.y = 0.35;
    capRoot.add(boardMesh);

    // Subtle Gold Inlay Perimeter Line on top face (catches rim lights beautifully)
    const inlayPts = [
      new THREE.Vector3(0, 0.405, 1.88),
      new THREE.Vector3(1.88, 0.405, 0),
      new THREE.Vector3(0, 0.405, -1.88),
      new THREE.Vector3(-1.88, 0.405, 0),
      new THREE.Vector3(0, 0.405, 1.88),
    ];
    const inlayCurve = new THREE.CatmullRomCurve3(inlayPts, false, 'catmullrom', 0.04);
    const inlayGeo = new THREE.TubeGeometry(inlayCurve, 64, 0.011, 8, false);
    const inlayMesh = new THREE.Mesh(inlayGeo, deepGoldMat);
    capRoot.add(inlayMesh);

    // 3b. Curved Skullcap Crown
    const crownGeo = new THREE.CylinderGeometry(0.92, 1.06, 0.76, 64, 4, true);
    const crownMesh = new THREE.Mesh(crownGeo, crownBlackMat);
    crownMesh.position.y = -0.02;
    capRoot.add(crownMesh);

    // Crown top closure
    const crownTopGeo = new THREE.CircleGeometry(0.92, 48);
    const crownTopMesh = new THREE.Mesh(crownTopGeo, satinBlackMat);
    crownTopMesh.rotation.x = -Math.PI / 2;
    crownTopMesh.position.y = 0.33;
    capRoot.add(crownTopMesh);

    // Curved Front Gold Crest Decal (curved cylinder segment on front face)
    const crestTex = createCrestTexture();
    const crestGeo = new THREE.CylinderGeometry(
      1.015,
      1.065,
      0.34,
      36,
      1,
      true,
      -Math.PI * 0.24,
      Math.PI * 0.48
    );
    const crestMat = new THREE.MeshStandardMaterial({
      map: crestTex,
      transparent: true,
      roughness: 0.3,
      metalness: 0.6,
      depthWrite: false,
    });
    const crestMesh = new THREE.Mesh(crestGeo, crestMat);
    crestMesh.position.y = -0.1;
    capRoot.add(crestMesh);

    // Bottom Stitched Headband Rim + Thin Gold Accent Ring
    const rimGeo = new THREE.TorusGeometry(1.05, 0.046, 16, 64);
    const rimMesh = new THREE.Mesh(rimGeo, bevelTrimMat);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.y = -0.39;
    capRoot.add(rimMesh);

    const goldTrimGeo = new THREE.TorusGeometry(1.055, 0.012, 12, 64);
    const goldTrimMesh = new THREE.Mesh(goldTrimGeo, deepGoldMat);
    goldTrimMesh.rotation.x = Math.PI / 2;
    goldTrimMesh.position.y = -0.35;
    capRoot.add(goldTrimMesh);

    // 3c. Center Gold Button
    const buttonBaseGeo = new THREE.CylinderGeometry(0.13, 0.15, 0.06, 32);
    const buttonMesh = new THREE.Mesh(buttonBaseGeo, goldMat);
    buttonMesh.position.y = 0.43;
    capRoot.add(buttonMesh);

    const buttonCapGeo = new THREE.SphereGeometry(0.12, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    const buttonCapMesh = new THREE.Mesh(buttonCapGeo, goldMat);
    buttonCapMesh.position.y = 0.45;
    capRoot.add(buttonCapMesh);

    // 3d. Tassel Cord along top board to front-right corner
    const edgePoint = new THREE.Vector3(1.06, 0.37, 1.06);
    const cordCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.43, 0),
      new THREE.Vector3(0.45, 0.425, 0.43),
      new THREE.Vector3(0.9, 0.415, 0.88),
      new THREE.Vector3(edgePoint.x, 0.38, edgePoint.z),
      new THREE.Vector3(edgePoint.x + 0.07, 0.27, edgePoint.z + 0.07),
    ]);
    const cordGeo = new THREE.TubeGeometry(cordCurve, 28, 0.029, 10, false);
    const cordMesh = new THREE.Mesh(cordGeo, goldMat);
    capRoot.add(cordMesh);

    // 3e. Hanging Articulated Tassel Group
    const tasselPivot = new THREE.Group();
    tasselPivot.position.set(edgePoint.x + 0.07, 0.27, edgePoint.z + 0.07);
    capRoot.add(tasselPivot);

    const dropCordGeo = new THREE.CylinderGeometry(0.027, 0.027, 0.3, 12);
    const dropCordMesh = new THREE.Mesh(dropCordGeo, goldMat);
    dropCordMesh.position.y = -0.15;
    tasselPivot.add(dropCordMesh);

    // Terracotta & Gold Keeper Knot
    const keeperGeo = new THREE.CylinderGeometry(0.074, 0.08, 0.14, 24);
    const keeperMesh = new THREE.Mesh(keeperGeo, terracottaMat);
    keeperMesh.position.y = -0.33;
    tasselPivot.add(keeperMesh);

    const goldRingGeo = new THREE.TorusGeometry(0.08, 0.017, 12, 24);
    const goldRingMesh = new THREE.Mesh(goldRingGeo, goldMat);
    goldRingMesh.rotation.x = Math.PI / 2;
    goldRingMesh.position.y = -0.395;
    tasselPivot.add(goldRingMesh);

    // 18 Golden Fringe Strands
    const fringeGroup = new THREE.Group();
    fringeGroup.position.y = -0.4;
    tasselPivot.add(fringeGroup);

    const strandGeo = new THREE.CylinderGeometry(0.013, 0.023, 0.66, 8);
    const strandCount = 18;
    for (let i = 0; i < strandCount; i++) {
      const angle = (i / strandCount) * Math.PI * 2;
      const radius = i % 2 === 0 ? 0.045 : 0.022;
      const strand = new THREE.Mesh(strandGeo, i % 3 === 0 ? deepGoldMat : goldMat);
      strand.position.set(Math.cos(angle) * radius, -0.33, Math.sin(angle) * radius);
      strand.rotation.z = -Math.cos(angle) * 0.095;
      strand.rotation.x = Math.sin(angle) * 0.095;
      fringeGroup.add(strand);
    }

    // ── 4. Finale Payoff Object: Cream & Gold Achievement Pedestal Plate (KVART Saucer Echo) ──
    const pedestalGroup = new THREE.Group();
    scene.add(pedestalGroup);

    const discGeo = new THREE.CylinderGeometry(1.62, 1.48, 0.11, 64);
    const discMat = new THREE.MeshStandardMaterial({
      color: '#ebdcc5',
      roughness: 0.35,
      metalness: 0.1,
      transparent: true,
      opacity: 0,
    });
    const discMesh = new THREE.Mesh(discGeo, discMat);
    pedestalGroup.add(discMesh);

    const discRimGeo = new THREE.TorusGeometry(1.61, 0.032, 16, 64);
    const discRimMat = new THREE.MeshStandardMaterial({
      color: '#e8c468',
      roughness: 0.25,
      metalness: 0.78,
      transparent: true,
      opacity: 0,
    });
    const discRim = new THREE.Mesh(discRimGeo, discRimMat);
    discRim.rotation.x = Math.PI / 2;
    discRim.position.y = 0.05;
    pedestalGroup.add(discRim);

    // ── 5. Soft Ground Shadow ──
    const shadowTex = createShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(3.9, 3.9);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.7,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.2;
    scene.add(shadowMesh);

    // ── 6. Pointer Parallax & Resize ──
    let pointerX = 0;
    let pointerY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    // ── 7. Render Loop with Viewport-Normalized Projection ──
    const current: CapTargetState = { ...targetStateRef.current };
    let tasselRz = 0.06;
    let tasselVz = 0;
    let tasselRx = 0.04;
    let tasselVx = 0;
    let time = 0;
    let rafId = 0;

    const halfHeightAtZero = Math.tan(THREE.MathUtils.degToRad(fov / 2)) * camZ;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      time += 0.016;
      const target = targetStateRef.current;

      const lerpFactor = 0.12;
      current.vx += (target.vx - current.vx) * lerpFactor;
      current.vy += (target.vy - current.vy) * lerpFactor;
      current.z += (target.z - current.z) * lerpFactor;
      current.rx += (target.rx - current.rx) * lerpFactor;
      current.ry += (target.ry - current.ry) * lerpFactor;
      current.rz += (target.rz - current.rz) * lerpFactor;
      current.scale += (target.scale - current.scale) * lerpFactor;
      current.opacity += (target.opacity - current.opacity) * lerpFactor;
      current.pedestal += (target.pedestal - current.pedestal) * 0.09;

      smoothPtrX += (pointerX - smoothPtrX) * 0.06;
      smoothPtrY += (pointerY - smoothPtrY) * 0.06;

      // Convert normalized viewport (-1..+1) into exact world coordinates for current aspect ratio
      const halfW = halfHeightAtZero * camera.aspect;
      const worldX = current.vx * halfW;
      const worldY = current.vy * halfHeightAtZero + 0.12;

      const floatY = Math.sin(time * 1.6) * 0.055;
      const floatRz = Math.cos(time * 1.1) * 0.016;

      capRoot.position.set(worldX, worldY + floatY, current.z);
      capRoot.rotation.set(
        current.rx + smoothPtrY * 0.08,
        current.ry + smoothPtrX * 0.15,
        current.rz + floatRz
      );
      capRoot.scale.setScalar(Math.max(0.01, current.scale));

      container.style.opacity = current.opacity.toFixed(3);

      // Shadow
      shadowMesh.position.set(worldX, worldY - 1.15 * current.scale, current.z);
      shadowMesh.scale.setScalar(current.scale * (0.95 - floatY * 0.35));
      shadowMat.opacity = Math.max(0, Math.min(0.75, current.opacity * 0.65));

      // Finale Pedestal Disc
      const pVal = current.pedestal;
      pedestalGroup.position.set(
        worldX,
        worldY - 0.5 * current.scale - (1 - pVal) * 1.15,
        current.z
      );
      pedestalGroup.rotation.set(0.08, current.ry * 0.15, 0);
      pedestalGroup.scale.setScalar(Math.max(0.01, current.scale * (0.6 + pVal * 0.42)));
      discMat.opacity = pVal * 0.96;
      discRimMat.opacity = pVal;

      // 2-axis Damped Pendulum Physics for 3D Tassel
      const scrollVel = scrollVelocityRef.current;
      const impulse = impulseRef.current;
      if (Math.abs(impulse) > 0.004) {
        impulseRef.current *= 0.88;
      }

      const targetTasselZ =
        Math.sin(time * 2.0) * 0.05 +
        Math.max(-0.5, Math.min(0.5, scrollVel * 0.01)) +
        impulse * 0.3 -
        current.rz * 0.45;
      const targetTasselX =
        Math.cos(time * 1.65) * 0.04 +
        Math.max(-0.4, Math.min(0.4, Math.abs(scrollVel) * 0.005)) -
        current.rx * 0.25;

      tasselVz = (tasselVz + (targetTasselZ - tasselRz) * 0.08) * 0.9;
      tasselRz += tasselVz;

      tasselVx = (tasselVx + (targetTasselX - tasselRx) * 0.08) * 0.9;
      tasselRx += tasselVx;

      tasselPivot.rotation.z = tasselRz;
      tasselPivot.rotation.x = tasselRx;
      fringeGroup.rotation.z = tasselRz * 0.55;
      fringeGroup.rotation.x = tasselRx * 0.55;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      shadowTex.dispose();
      crestTex.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [targetStateRef, scrollVelocityRef, impulseRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-20 will-change-transform"
    />
  );
}
