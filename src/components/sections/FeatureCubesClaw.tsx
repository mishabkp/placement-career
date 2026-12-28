import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  ClipboardCheck,
  Code2,
  Compass,
  Crosshair,
  FileText,
  Mic,
  Sparkles,
  Target,
  type LucideIcon,
} from 'lucide-react';

export interface CubeModule {
  id: string;
  num: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  tag: string;
  link: string;
  color: string;
  bgTint: string;
  textColor: string;
  iconKey: 'resume' | 'interview' | 'skill-gap' | 'roadmap' | 'coding' | 'assessment';
  icon: LucideIcon;
  // Clean 2-row tiered positions so every cube is 100% unobstructed
  pos: [number, number, number];
  pedestalHeight: number;
  rotY: number;
}

const CUBE_SIZE = 1.56;

export const FEATURE_CUBES: CubeModule[] = [
  // All 6 cubes cleanly separated in ONE wide gallery arc so every title is 100% visible
  {
    id: 'resume',
    num: '01',
    title: 'RESUME AI',
    shortTitle: 'Resume AI',
    subtitle: 'ATS Scanner & Audit',
    tag: 'AUDIT',
    link: '/resume',
    color: '#FFE600',
    bgTint: '#1D1B10',
    textColor: '#1A1A1A',
    iconKey: 'resume',
    icon: FileText,
    pos: [-5.2, 0.24 + CUBE_SIZE / 2, 0.35],
    pedestalHeight: 0.24,
    rotY: 0.16,
  },
  {
    id: 'interview',
    num: '02',
    title: 'AI INTERVIEW',
    shortTitle: 'AI Interview',
    subtitle: 'Voice & Panel Mocks',
    tag: 'SIMULATE',
    link: '/interview',
    color: '#00F5D4',
    bgTint: '#0D211F',
    textColor: '#053B34',
    iconKey: 'interview',
    icon: Mic,
    pos: [-3.12, 0.24 + CUBE_SIZE / 2, 0.05],
    pedestalHeight: 0.24,
    rotY: 0.1,
  },
  {
    id: 'skill-gap',
    num: '03',
    title: 'SKILL GAP',
    shortTitle: 'Skill Gap',
    subtitle: 'Benchmark Radar',
    tag: 'ANALYZE',
    link: '/skill-gap',
    color: '#9B5DE5',
    bgTint: '#1B1426',
    textColor: '#FFFFFF',
    iconKey: 'skill-gap',
    icon: Target,
    pos: [-1.04, 0.24 + CUBE_SIZE / 2, -0.15],
    pedestalHeight: 0.24,
    rotY: 0.04,
  },
  {
    id: 'roadmap',
    num: '04',
    title: 'ROADMAP',
    shortTitle: 'Roadmap',
    subtitle: '4-Month Pathway',
    tag: 'PLAN',
    link: '/career-roadmap',
    color: '#4ADE80',
    bgTint: '#102116',
    textColor: '#063B1B',
    iconKey: 'roadmap',
    icon: Compass,
    pos: [1.04, 0.24 + CUBE_SIZE / 2, -0.15],
    pedestalHeight: 0.24,
    rotY: -0.04,
  },
  {
    id: 'coding',
    num: '05',
    title: 'CODING COACH',
    shortTitle: 'Coding Coach',
    subtitle: 'DSA Question Bank',
    tag: 'PRACTICE',
    link: '/coding',
    color: '#FF9F68',
    bgTint: '#241812',
    textColor: '#3B1904',
    iconKey: 'coding',
    icon: Code2,
    pos: [3.12, 0.24 + CUBE_SIZE / 2, 0.05],
    pedestalHeight: 0.24,
    rotY: -0.1,
  },
  {
    id: 'assessment',
    num: '06',
    title: 'ASSESSMENT',
    shortTitle: 'Assessment',
    subtitle: 'Aptitude & MCQs',
    tag: 'TEST',
    link: '/assessment',
    color: '#38BDF8',
    bgTint: '#0E1E29',
    textColor: '#052C44',
    iconKey: 'assessment',
    icon: ClipboardCheck,
    pos: [5.2, 0.24 + CUBE_SIZE / 2, 0.35],
    pedestalHeight: 0.24,
    rotY: -0.16,
  },
];

function drawMinimalIcon(
  ctx: CanvasRenderingContext2D,
  key: CubeModule['iconKey'],
  cx: number,
  cy: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (key === 'resume') {
    ctx.beginPath();
    ctx.roundRect(cx - 28, cy - 36, 56, 72, 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy - 12);
    ctx.lineTo(cx + 14, cy - 12);
    ctx.moveTo(cx - 14, cy + 6);
    ctx.lineTo(cx + 14, cy + 6);
    ctx.moveTo(cx - 14, cy + 22);
    ctx.lineTo(cx + 2, cy + 22);
    ctx.stroke();
  } else if (key === 'interview') {
    ctx.beginPath();
    ctx.roundRect(cx - 14, cy - 36, 28, 44, 14);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy + 2, 26, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy + 28);
    ctx.lineTo(cx, cy + 40);
    ctx.moveTo(cx - 14, cy + 40);
    ctx.lineTo(cx + 14, cy + 40);
    ctx.stroke();
  } else if (key === 'skill-gap') {
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
  } else if (key === 'roadmap') {
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 14, cy - 14);
    ctx.lineTo(cx + 4, cy + 4);
    ctx.lineTo(cx - 14, cy + 14);
    ctx.lineTo(cx - 4, cy - 4);
    ctx.closePath();
    ctx.fill();
  } else if (key === 'coding') {
    ctx.beginPath();
    ctx.moveTo(cx - 18, cy - 18);
    ctx.lineTo(cx - 36, cy);
    ctx.lineTo(cx - 18, cy + 18);
    ctx.moveTo(cx + 18, cy - 18);
    ctx.lineTo(cx + 36, cy);
    ctx.lineTo(cx + 18, cy + 18);
    ctx.moveTo(cx + 7, cy - 26);
    ctx.lineTo(cx - 7, cy + 26);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.roundRect(cx - 28, cy - 30, 56, 66, 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(cx - 14, cy - 38, 28, 14, 6);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy + 6);
    ctx.lineTo(cx - 4, cy + 16);
    ctx.lineTo(cx + 16, cy - 6);
    ctx.stroke();
  }
  ctx.restore();
}

function createCubeDecalTexture(cube: CubeModule, isTop = false): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, size, size);

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(14, 14, size - 28, size - 28, 66);
  ctx.clip();

  // Base refined fill with soft diagonal sheen
  ctx.fillStyle = cube.color;
  ctx.fillRect(0, 0, size, size);

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, 'rgba(255,255,255,0.3)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.04)');
  grad.addColorStop(1, 'rgba(0,0,0,0.12)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle architectural hairline inset
  ctx.strokeStyle = 'rgba(255,255,255,0.42)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(30, 30, size - 60, size - 60, 50);
  ctx.stroke();

  if (isTop) {
    // Clean geometric lock-on ring + centered icon on top face (where the claw hovers!)
    ctx.strokeStyle = cube.textColor;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 138, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.88;
    drawMinimalIcon(ctx, cube.iconKey, size / 2, size / 2, cube.textColor);
  } else {
    // Top meta row: module number + small tag
    ctx.fillStyle = cube.textColor;
    ctx.globalAlpha = 0.65;
    ctx.font = '700 32px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(cube.num, 58, 92);

    ctx.textAlign = 'right';
    ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cube.tag, size - 58, 90);
    ctx.globalAlpha = 1;

    // Minimal centered icon badge
    ctx.save();
    ctx.fillStyle = cube.textColor;
    ctx.globalAlpha = 0.1;
    ctx.beginPath();
    ctx.roundRect(size / 2 - 58, 128, 116, 116, 30);
    ctx.fill();
    ctx.restore();

    drawMinimalIcon(ctx, cube.iconKey, size / 2, 186, cube.textColor);

    // Bold Rubik/Aviator-inspired condensed title
    ctx.fillStyle = cube.textColor;
    ctx.font = '900 50px "Rubik", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    const words = cube.title.split(' ');
    if (words.length > 1 && cube.title.length > 10) {
      ctx.fillText(words[0], size / 2, 326);
      ctx.fillText(words.slice(1).join(' '), size / 2, 378);
    } else {
      ctx.fillText(cube.title, size / 2, 344);
    }

    // Refined subtitle
    ctx.globalAlpha = 0.72;
    ctx.font = '600 25px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cube.subtitle, size / 2, 434);
    ctx.globalAlpha = 1;
  }

  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createClawAssembly(): {
  carriage: THREE.Group;
  cable: THREE.Mesh;
  head: THREE.Group;
  prongs: THREE.Group[];
  ledMat: THREE.MeshStandardMaterial;
  beamMat: THREE.MeshBasicMaterial;
  beam: THREE.Mesh;
} {
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xe9ecf2,
    metalness: 0.85,
    roughness: 0.2,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x16181f,
    metalness: 0.68,
    roughness: 0.34,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xffe600,
    emissive: 0x554800,
    roughness: 0.25,
  });
  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x00f5d4,
    emissive: 0x00f5d4,
    emissiveIntensity: 1.1,
    roughness: 0.18,
  });

  // Top sliding gantry carriage riding smoothly along overhead bridge
  const carriage = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(1.18, 0.4, 0.9, 3, 0.08), darkMat);
  carriage.add(body);
  const band = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.92), accentMat);
  band.position.y = 0.06;
  carriage.add(band);

  // Telescoping braided cable
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 10), metalMat);

  // Hanging swinging claw head
  const head = new THREE.Group();
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.56, 0.52, 20), darkMat);
  head.add(hub);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.065, 10, 28), accentMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -0.2;
  head.add(ring);

  const led = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.1, 18), ledMat);
  led.position.y = -0.28;
  head.add(led);

  // Volumetric spotlight cone shining down from claw lens onto target cube
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xffe600,
    transparent: true,
    opacity: 0.06,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.5, 24, 1, true), beamMat);
  beam.position.y = -1.55;
  head.add(beam);

  // 3 articulated curved prongs
  const prongs: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.y = (i * Math.PI * 2) / 3;

    const upperArm = new THREE.Mesh(new RoundedBoxGeometry(0.13, 0.86, 0.15, 2, 0.03), metalMat);
    upperArm.position.set(0.38, -0.36, 0);
    upperArm.rotation.z = 0.52;
    pivot.add(upperArm);

    const lowerArm = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.84, 0.13, 2, 0.03), metalMat);
    lowerArm.position.set(0.55, -0.98, 0);
    lowerArm.rotation.z = -0.44;
    pivot.add(lowerArm);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), accentMat);
    tip.position.set(0.39, -1.35, 0);
    pivot.add(tip);

    head.add(pivot);
    prongs.push(pivot);
  }

  return { carriage, cable, head, prongs, ledMat, beamMat, beam };
}

export function FeatureCubesClaw() {
  const hostRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const [hoveredCube, setHoveredCube] = useState<CubeModule | null>(null);
  const [grabbingCube, setGrabbingCube] = useState<CubeModule | null>(null);
  const [transitionFlash, setTransitionFlash] = useState<string | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const width = host.clientWidth || 1100;
    const height = host.clientHeight || 500;

    const scene = new THREE.Scene();

    const aspect = width / height;
    const camera = new THREE.PerspectiveCamera(35, aspect, 0.1, 100);
    const computeCamZ = (a: number) => (a < 2.15 ? 12.6 * (2.15 / Math.max(a, 1.15)) : 12.6);
    camera.position.set(0, 3.85, computeCamZ(aspect));
    camera.lookAt(0, 1.75, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    // Rich Editorial Lighting
    const hemi = new THREE.HemisphereLight(0xfff9e9, 0x0a1e1c, 1.2);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff6dc, 1.8);
    keyLight.position.set(4, 13, 9);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimTeal = new THREE.DirectionalLight(0x00f5d4, 1.0);
    rimTeal.position.set(-9, 5, -3);
    scene.add(rimTeal);

    const rimYellow = new THREE.DirectionalLight(0xffe600, 0.65);
    rimYellow.position.set(9, 4, -4);
    scene.add(rimYellow);

    // Sleek Architectural Stage Base (Wide Single-Row Gallery)
    const floor = new THREE.Mesh(
      new RoundedBoxGeometry(13.2, 0.36, 3.4, 3, 0.1),
      new THREE.MeshStandardMaterial({
        color: 0x13161c,
        roughness: 0.3,
        metalness: 0.45,
      })
    );
    floor.position.set(0, -0.18, 0.1);
    floor.receiveShadow = true;
    scene.add(floor);

    // Thin illuminated hairline along front stage edge
    const frontEdge = new THREE.Mesh(
      new THREE.BoxGeometry(12.8, 0.04, 0.06),
      new THREE.MeshBasicMaterial({ color: 0xffe600, transparent: true, opacity: 0.45 })
    );
    frontEdge.position.set(0, 0.01, 1.74);
    scene.add(frontEdge);

    // Sleek Matching Plinths under each of the 6 separate cubes
    const plinthTrimMats = new Map<string, THREE.MeshBasicMaterial>();
    FEATURE_CUBES.forEach((data) => {
      const pHeight = data.pedestalHeight;
      const plinth = new THREE.Mesh(
        new RoundedBoxGeometry(1.86, pHeight, 1.86, 2, 0.06),
        new THREE.MeshStandardMaterial({
          color: 0x1c212b,
          roughness: 0.38,
          metalness: 0.42,
        })
      );
      plinth.position.set(data.pos[0], pHeight / 2, data.pos[2]);
      plinth.rotation.y = data.rotY;
      plinth.receiveShadow = true;
      plinth.castShadow = true;
      scene.add(plinth);

      // Glowing accent collar on top of each plinth
      const trimMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(data.color),
        transparent: true,
        opacity: 0.32,
      });
      plinthTrimMats.set(data.id, trimMat);
      const collar = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.035, 1.78), trimMat);
      collar.position.set(data.pos[0], pHeight + 0.004, data.pos[2]);
      collar.rotation.y = data.rotY;
      scene.add(collar);
    });

    // Overhead Gantry Bridge Rail (spans all 6 cubes cleanly)
    const RAIL_Y = 5.25;
    const bridgeRail = new THREE.Group();
    const mainBar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.095, 13.0, 14),
      new THREE.MeshStandardMaterial({ color: 0x455066, metalness: 0.85, roughness: 0.24 })
    );
    mainBar.rotation.z = Math.PI / 2;
    bridgeRail.add(mainBar);
    bridgeRail.position.set(0, RAIL_Y, 0);
    scene.add(bridgeRail);

    // Side rails so the bridge glides along Z cleanly like a real claw machine
    const sideRailGeo = new THREE.CylinderGeometry(0.075, 0.075, 2.8, 12);
    sideRailGeo.rotateX(Math.PI / 2);
    const sideRailMat = new THREE.MeshStandardMaterial({
      color: 0x2a3342,
      metalness: 0.82,
      roughness: 0.3,
    });
    for (const sx of [-6.35, 6.35]) {
      const sr = new THREE.Mesh(sideRailGeo, sideRailMat);
      sr.position.set(sx, RAIL_Y, 0.1);
      scene.add(sr);
    }

    // Drop Reticle Ring (sits directly on top of the targeted cube!)
    const reticleMat = new THREE.MeshBasicMaterial({
      color: 0xffe600,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
    });
    const reticle = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.72, 36), reticleMat);
    reticle.rotation.x = -Math.PI / 2;
    scene.add(reticle);

    // Claw Assembly
    const claw = createClawAssembly();
    claw.carriage.position.set(0, RAIL_Y, 0);
    claw.head.position.set(0, 4.75, 0);
    scene.add(claw.carriage);
    scene.add(claw.cable);
    scene.add(claw.head);

    // Build 6 Glossy Tactile Rounded Cubes
    const cubeGroups: THREE.Group[] = [];
    const hitTargets: THREE.Object3D[] = [];
    const cubeMeta = new Map<
      THREE.Group,
      {
        data: CubeModule;
        basePos: THREE.Vector3;
        baseRotY: number;
      }
    >();

    const roundedGeo = new RoundedBoxGeometry(CUBE_SIZE, CUBE_SIZE, CUBE_SIZE, 5, 0.2);
    const decalGeo = new THREE.PlaneGeometry(CUBE_SIZE * 0.94, CUBE_SIZE * 0.94);

    FEATURE_CUBES.forEach((data) => {
      const grp = new THREE.Group();
      const bodyMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(data.color),
        roughness: 0.2,
        metalness: 0.05,
        clearcoat: 0.9,
        clearcoatRoughness: 0.12,
      });

      const body = new THREE.Mesh(roundedGeo, bodyMat);
      body.castShadow = true;
      body.receiveShadow = true;
      body.userData.cubeGroup = grp;
      grp.add(body);
      hitTargets.push(body);

      // Front label face
      const frontTex = createCubeDecalTexture(data, false);
      const frontDecal = new THREE.Mesh(
        decalGeo,
        new THREE.MeshBasicMaterial({ map: frontTex, transparent: true })
      );
      frontDecal.position.z = CUBE_SIZE / 2 + 0.009;
      frontDecal.userData.cubeGroup = grp;
      grp.add(frontDecal);

      // Top target face (visible directly under hovering claw!)
      const topTex = createCubeDecalTexture(data, true);
      const topDecal = new THREE.Mesh(
        decalGeo,
        new THREE.MeshBasicMaterial({ map: topTex, transparent: true })
      );
      topDecal.rotation.x = -Math.PI / 2;
      topDecal.position.y = CUBE_SIZE / 2 + 0.009;
      topDecal.userData.cubeGroup = grp;
      grp.add(topDecal);

      grp.position.set(...data.pos);
      grp.rotation.y = data.rotY;
      scene.add(grp);

      cubeGroups.push(grp);
      cubeMeta.set(grp, {
        data,
        basePos: new THREE.Vector3(...data.pos),
        baseRotY: data.rotY,
      });
    });

    // Interaction State
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-10, -10);
    let hoveredGroup: THREE.Group | null = null;
    let clawTargetX = 0;
    let clawTargetZ = 0.08;
    let clawTargetY = 4.85;
    let prevClawX = 0;
    let swayAngle = 0;

    const grab = {
      active: false,
      group: null as THREE.Group | null,
      phase: 'idle' as 'idle' | 'drop' | 'clamp' | 'lift',
      timer: 0,
      link: '',
    };

    const startGrab = (grp: THREE.Group) => {
      if (grab.active) return;
      const meta = cubeMeta.get(grp);
      if (!meta) return;
      grab.active = true;
      grab.group = grp;
      grab.phase = 'drop';
      grab.timer = 0;
      grab.link = meta.data.link;
      hoveredGroup = grp;
      setGrabbingCube(meta.data);
      setHoveredCube(meta.data);
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      pointer.set(-10, -10);
      if (!grab.active) {
        hoveredGroup = null;
        setHoveredCube(null);
      }
    };

    const onClick = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
      if (hoveredGroup && !grab.active) {
        startGrab(hoveredGroup);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && hoveredGroup && !grab.active) {
        e.preventDefault();
        startGrab(hoveredGroup);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('click', onClick);
    window.addEventListener('keydown', onKeyDown);

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 1100;
      const h = host.clientHeight || 500;
      const a = w / h;
      camera.aspect = a;
      camera.position.z = computeCamZ(a);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Hover resolution via direct 3D raycast
      if (!grab.active) {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        const nextHover =
          hits.length > 0 ? ((hits[0].object.userData.cubeGroup as THREE.Group) ?? null) : null;

        if (nextHover !== hoveredGroup) {
          hoveredGroup = nextHover;
          if (nextHover) {
            const meta = cubeMeta.get(nextHover);
            setHoveredCube(meta ? meta.data : null);
            renderer.domElement.style.cursor = 'pointer';
          } else {
            setHoveredCube(null);
            renderer.domElement.style.cursor = 'default';
          }
        }

        if (hoveredGroup) {
          const meta = cubeMeta.get(hoveredGroup)!;
          // Claw smoothly descends to hover RIGHT ABOVE the selected cube's top face!
          clawTargetX = meta.basePos.x;
          clawTargetZ = meta.basePos.z;
          clawTargetY = meta.basePos.y + CUBE_SIZE / 2 + 1.55;

          claw.ledMat.color.set(meta.data.color);
          claw.ledMat.emissive.set(meta.data.color);
          claw.beamMat.color.set(meta.data.color);
          claw.beamMat.opacity += (0.22 - claw.beamMat.opacity) * 0.12;

          reticleMat.color.set(meta.data.color);
          reticleMat.opacity += (0.85 - reticleMat.opacity) * 0.15;
          reticle.position.set(
            meta.basePos.x,
            meta.basePos.y + CUBE_SIZE / 2 + 0.19,
            meta.basePos.z
          );
        } else {
          clawTargetX = THREE.MathUtils.clamp(pointer.x > -2 ? pointer.x * 5.6 : 0, -5.2, 5.2);
          clawTargetZ = 0.08;
          clawTargetY = 4.35 + Math.sin(elapsed * 2) * 0.08;

          claw.ledMat.color.set(0x00f5d4);
          claw.ledMat.emissive.set(0x00f5d4);
          claw.beamMat.opacity += (0.04 - claw.beamMat.opacity) * 0.08;
          reticleMat.opacity += (0 - reticleMat.opacity) * 0.15;
        }
      }

      // Grab state machine
      let prongAngle = hoveredGroup ? -0.24 : 0.05;
      if (grab.active && grab.group) {
        const meta = cubeMeta.get(grab.group)!;
        grab.timer += dt;

        clawTargetX = meta.basePos.x;
        clawTargetZ = meta.basePos.z;

        if (grab.phase === 'drop') {
          clawTargetY = meta.basePos.y + CUBE_SIZE / 2 + 1.1;
          prongAngle = -0.3;
          if (grab.timer > 0.24) {
            grab.phase = 'clamp';
            grab.timer = 0;
          }
        } else if (grab.phase === 'clamp') {
          clawTargetY = meta.basePos.y + CUBE_SIZE / 2 + 1.02;
          prongAngle = 0.25;
          if (grab.timer > 0.15) {
            grab.phase = 'lift';
            grab.timer = 0;
          }
        } else if (grab.phase === 'lift') {
          clawTargetY = 4.8;
          prongAngle = 0.27;
          grab.group.position.x += (claw.head.position.x - grab.group.position.x) * 14 * dt;
          grab.group.position.y +=
            (claw.head.position.y - (CUBE_SIZE / 2 + 1.02) - grab.group.position.y) * 14 * dt;
          grab.group.position.z += (claw.head.position.z + 2.4 - grab.group.position.z) * 5.5 * dt;
          grab.group.rotation.y += 2.6 * dt;
          grab.group.scale.lerp(new THREE.Vector3(1.22, 1.22, 1.22), 7 * dt);

          if (grab.timer > 0.34) {
            setTransitionFlash(meta.data.color);
          }

          if (grab.timer > 0.52) {
            const targetLink = grab.link;
            grab.active = false;
            grab.phase = 'idle';
            navigate(targetLink);
            return;
          }
        }
      }

      // Smooth claw + overhead bridge glide with velocity-driven sway
      prevClawX = claw.head.position.x;
      claw.head.position.x += (clawTargetX - claw.head.position.x) * Math.min(1, 9 * dt);
      claw.head.position.z += (clawTargetZ - claw.head.position.z) * Math.min(1, 9 * dt);
      claw.head.position.y += (clawTargetY - claw.head.position.y) * Math.min(1, 10 * dt);

      const vx = (claw.head.position.x - prevClawX) / Math.max(dt, 0.001);
      const targetSway = THREE.MathUtils.clamp(-vx * 0.032, -0.22, 0.22);
      swayAngle += (targetSway - swayAngle) * Math.min(1, 9 * dt);
      claw.head.rotation.z = swayAngle;

      bridgeRail.position.z = claw.head.position.z;
      claw.carriage.position.set(claw.head.position.x, RAIL_Y, claw.head.position.z);

      const cableLen = Math.max(0.18, RAIL_Y - claw.head.position.y);
      claw.cable.scale.set(1, cableLen, 1);
      claw.cable.position.set(
        claw.head.position.x,
        claw.head.position.y + cableLen / 2,
        claw.head.position.z
      );

      claw.prongs.forEach((p) => {
        p.rotation.z += (prongAngle - p.rotation.z) * Math.min(1, 14 * dt);
      });

      const pulse = 1 + Math.sin(elapsed * 5.5) * 0.07;
      reticle.scale.set(pulse, pulse, 1);

      // Animate cubes & plinth rim glow cleanly (no collisions!)
      cubeGroups.forEach((grp, idx) => {
        if (grab.active && grab.group === grp && grab.phase === 'lift') return;

        const meta = cubeMeta.get(grp)!;
        const isHover = hoveredGroup === grp;
        const trimMat = plinthTrimMats.get(meta.data.id);
        if (trimMat) {
          trimMat.opacity += ((isHover ? 0.95 : 0.25) - trimMat.opacity) * 0.14;
        }

        const targetY = meta.basePos.y + (isHover ? 0.18 : 0) + Math.sin(elapsed * 1.8 + idx) * 0.025;
        const targetScale = isHover ? 1.04 : 1.0;

        grp.position.x += (meta.basePos.x - grp.position.x) * Math.min(1, 10 * dt);
        grp.position.y += (targetY - grp.position.y) * Math.min(1, 10 * dt);
        grp.position.z += (meta.basePos.z - grp.position.z) * Math.min(1, 10 * dt);

        grp.rotation.x += ((isHover ? 0.08 : 0) - grp.rotation.x) * Math.min(1, 10 * dt);
        grp.rotation.y += ((isHover ? 0 : meta.baseRotY) - grp.rotation.y) * Math.min(1, 10 * dt);
        grp.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), Math.min(1, 10 * dt));
      });

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [navigate]);

  const active = grabbingCube ?? hoveredCube;

  return (
    <div className="mb-20 space-y-5 relative">
      {/* ══════════════ JOURNEY COFFEE-THEMED 3D CLAW ARENA ══════════════ */}
      <div
        className="relative rounded-[2.5rem] border border-[#d4a36a]/30 shadow-[0_32px_95px_-22px_rgba(12,7,5,0.9)] overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 24%, #4a2d20 0%, #2c1d16 44%, #221611 80%, #160e0a 100%)',
        }}
      >
        {/* Top Highlight Hairline & Soft Caramel Ambient Mist */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4a36a]/65 to-transparent" />
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[300px] rounded-full bg-[#b86e4b]/22 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#160e0a]/90 to-transparent" />

        {/* Giant Aviator-Style Background Editorial Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-14 sm:top-10 flex flex-col items-center justify-center text-center z-0"
        >
          <span className="font-heading text-xs sm:text-sm font-black tracking-[0.38em] text-[#d4a36a]/85 uppercase mb-0.5">
            THE
          </span>
          <span
            className="font-heading font-black uppercase text-[#ebdcc5]/[0.13] tracking-[0.06em] leading-[0.86]"
            style={{ fontSize: 'clamp(2.8rem, 13.5vw, 10.5rem)' }}
          >
            MODULES
          </span>
        </div>

        {/* Sleek Top Arcade Console Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8 pt-5 sm:pt-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#160e0a]/55 backdrop-blur-xl border border-[#ebdcc5]/15 shadow-sm">
            <span
              className={`w-2 h-2 rounded-full ${active ? 'animate-ping' : 'opacity-80'}`}
              style={{ backgroundColor: active ? active.color : '#d4a36a' }}
            />
            <span className="text-[11px] font-semibold tracking-wide text-[#ebdcc5]">
              {grabbingCube
                ? `Launching ${grabbingCube.shortTitle}...`
                : hoveredCube
                ? `Target Locked · ${hoveredCube.num} ${hoveredCube.title}`
                : 'Hover a cube to lock the claw'}
            </span>
          </div>

          <div className="hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#160e0a]/45 backdrop-blur-md border border-[#ebdcc5]/15 text-[10px] font-mono uppercase tracking-[0.16em] text-[#ebdcc5]/80">
            <Crosshair className="h-3.5 w-3.5 text-[#d4a36a]" />
            <span>Click or</span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#ebdcc5]/10 border border-[#ebdcc5]/20 text-[#d4a36a] font-bold">
              Space
            </kbd>
            <span>to grab</span>
          </div>
        </div>

        {/* Desktop / Tablet 3D WebGL Claw Canvas */}
        <div ref={hostRef} className="hidden md:block relative z-10 w-full h-[440px] lg:h-[500px]" />

        {/* Mobile Tactile Glossy 2x3 Cube Grid (crisp & thumb-friendly on phones) */}
        <div className="md:hidden relative z-10 grid grid-cols-2 gap-3 px-4 pt-6 pb-4">
          {FEATURE_CUBES.map((cube) => {
            const Icon = cube.icon;
            return (
              <button
                key={cube.id}
                type="button"
                onClick={() => {
                  setTransitionFlash(cube.color);
                  setTimeout(() => navigate(cube.link), 220);
                }}
                style={{ backgroundColor: cube.color, color: cube.textColor }}
                className="relative rounded-3xl p-4 aspect-square flex flex-col justify-between text-left shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)] border border-white/35 active:scale-95 transition-transform cursor-pointer overflow-hidden"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
                <div className="relative z-10 flex items-center justify-between text-[10px] font-mono font-bold opacity-70">
                  <span>{cube.num}</span>
                  <span className="font-sans tracking-wider">{cube.tag}</span>
                </div>
                <div className="relative z-10 my-auto flex flex-col items-center text-center gap-1.5">
                  <div className="w-10 h-10 rounded-xl bg-black/10 flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="font-heading font-black text-xs leading-tight tracking-tight uppercase">
                    {cube.title}
                  </div>
                  <div className="text-[10px] font-semibold opacity-75 leading-tight">
                    {cube.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Subtle Bottom Status Strip inside Frame */}
        <div className="relative z-10 px-4 sm:px-6 pb-5 flex items-center justify-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium text-[#D8D1BF]/80 text-center">
            <Sparkles className="h-3.5 w-3.5 text-[#FFE600] shrink-0" />
            <span>
              {active
                ? `${active.title} — ${active.subtitle}`
                : 'Gallery Stage · 6 Placement Pal Modules'}
            </span>
          </div>
        </div>
      </div>

      {/* Smooth Module Launch Color Flash */}
      {transitionFlash && (
        <div
          className="fixed inset-0 z-50 pointer-events-none transition-opacity duration-300 opacity-30"
          style={{ backgroundColor: transitionFlash }}
        />
      )}
    </div>
  );
}
