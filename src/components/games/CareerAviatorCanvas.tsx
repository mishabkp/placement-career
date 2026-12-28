import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type GameMode = 'blitz' | 'chill';
export type GameStatus = 'idle' | 'playing' | 'paused_quiz' | 'gameover';

export interface AviatorStats {
  distance: number;
  energy: number;
  income: number;
  round: number;
  orbs: number;
  shieldActive: boolean;
}

interface CareerAviatorCanvasProps {
  mode: GameMode;
  status: GameStatus;
  reviveSignal: number;
  restartSignal: number;
  onStatsUpdate: (stats: AviatorStats) => void;
  onCrash: (reason: 'obstacle' | 'energy', finalStats: AviatorStats) => void;
}

interface CollectibleItem {
  mesh: THREE.Mesh;
  kind: 'orb' | 'coffee';
  angle: number;
  distance: number;
  collected: boolean;
}

interface ObstacleItem {
  mesh: THREE.Mesh;
  angle: number;
  distance: number;
  hit: boolean;
  rotSpeed: number;
}

const ROUND_THEMES = [
  { sky: 0xfff3d6, fog: 0xffe8b8, sea: 0x00bfa5 }, // Round 1: Aptitude Morning
  { sky: 0xffd7b5, fog: 0xffc49b, sea: 0x008b7a }, // Round 2: DSA Sunset
  { sky: 0x13192b, fog: 0x1a2238, sea: 0x0d2538 }, // Round 3+: System Design Night
];

function createAirplane(): {
  group: THREE.Group;
  propeller: THREE.Group;
  shieldRing: THREE.Mesh;
} {
  const group = new THREE.Group();

  // Fuselage (Placement Pal Yellow)
  const cockpitGeo = new THREE.BoxGeometry(58, 28, 28);
  const cockpitMat = new THREE.MeshPhongMaterial({
    color: 0xffe600,
    flatShading: true,
  });
  const cockpit = new THREE.Mesh(cockpitGeo, cockpitMat);
  cockpit.castShadow = true;
  cockpit.receiveShadow = true;
  group.add(cockpit);

  // Nose cone (Dark Charcoal)
  const noseGeo = new THREE.BoxGeometry(18, 26, 26);
  const noseMat = new THREE.MeshPhongMaterial({
    color: 0x1a1a1a,
    flatShading: true,
  });
  const nose = new THREE.Mesh(noseGeo, noseMat);
  nose.position.x = 34;
  nose.castShadow = true;
  group.add(nose);

  // Windshield (Teal)
  const glassGeo = new THREE.BoxGeometry(18, 12, 20);
  const glassMat = new THREE.MeshPhongMaterial({
    color: 0x00f5d4,
    transparent: true,
    opacity: 0.85,
    flatShading: true,
  });
  const glass = new THREE.Mesh(glassGeo, glassMat);
  glass.position.set(8, 16, 0);
  group.add(glass);

  // Main Wings (Teal accent)
  const wingGeo = new THREE.BoxGeometry(28, 6, 124);
  const wingMat = new THREE.MeshPhongMaterial({
    color: 0x00f5d4,
    flatShading: true,
  });
  const wing = new THREE.Mesh(wingGeo, wingMat);
  wing.position.set(4, 2, 0);
  wing.castShadow = true;
  group.add(wing);

  // Tail fin
  const tailGeo = new THREE.BoxGeometry(16, 20, 6);
  const tailMat = new THREE.MeshPhongMaterial({
    color: 0x9b5de5,
    flatShading: true,
  });
  const tail = new THREE.Mesh(tailGeo, tailMat);
  tail.position.set(-28, 14, 0);
  tail.castShadow = true;
  group.add(tail);

  // Tail stabilizer
  const stabGeo = new THREE.BoxGeometry(14, 4, 42);
  const stab = new THREE.Mesh(stabGeo, wingMat);
  stab.position.set(-26, 4, 0);
  group.add(stab);

  // Propeller
  const propeller = new THREE.Group();
  const hubGeo = new THREE.BoxGeometry(8, 8, 8);
  const hub = new THREE.Mesh(hubGeo, noseMat);
  propeller.add(hub);

  const bladeGeo = new THREE.BoxGeometry(3, 48, 8);
  const bladeMat = new THREE.MeshPhongMaterial({
    color: 0xffffff,
    flatShading: true,
  });
  const blade1 = new THREE.Mesh(bladeGeo, bladeMat);
  blade1.position.x = 4;
  propeller.add(blade1);

  const blade2 = blade1.clone();
  blade2.rotation.x = Math.PI / 2;
  propeller.add(blade2);

  propeller.position.set(45, 0, 0);
  group.add(propeller);

  // Revive Shield Halo
  const shieldGeo = new THREE.TorusGeometry(54, 2.5, 10, 32);
  const shieldMat = new THREE.MeshBasicMaterial({
    color: 0x00f5d4,
    transparent: true,
    opacity: 0.75,
  });
  const shieldRing = new THREE.Mesh(shieldGeo, shieldMat);
  shieldRing.rotation.y = Math.PI / 2;
  shieldRing.visible = false;
  group.add(shieldRing);

  group.scale.set(0.32, 0.32, 0.32);
  return { group, propeller, shieldRing };
}

function createCloud(): THREE.Group {
  const cloud = new THREE.Group();
  const geo = new THREE.BoxGeometry(20, 20, 20);
  const mat = new THREE.MeshPhongMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.85,
    flatShading: true,
  });

  const blocks = 3 + Math.floor(Math.random() * 3);
  for (let i = 0; i < blocks; i++) {
    const m = new THREE.Mesh(geo, mat);
    m.position.x = i * 14;
    m.position.y = Math.random() * 8;
    m.position.z = Math.random() * 10 - 5;
    const s = 0.6 + Math.random() * 0.8;
    m.scale.set(s, s, s);
    m.rotation.z = Math.random() * Math.PI;
    cloud.add(m);
  }
  return cloud;
}

export function CareerAviatorCanvas({
  mode,
  status,
  reviveSignal,
  restartSignal,
  onStatsUpdate,
  onCrash,
}: CareerAviatorCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const statusRef = useRef<GameStatus>(status);
  const modeRef = useRef<GameMode>(mode);
  const onStatsRef = useRef(onStatsUpdate);
  const onCrashRef = useRef(onCrash);

  statusRef.current = status;
  modeRef.current = mode;
  onStatsRef.current = onStatsUpdate;
  onCrashRef.current = onCrash;

  const gameStateRef = useRef({
    distance: 0,
    energy: 100,
    orbs: 0,
    shieldTimer: 0,
    shakeTimer: 0,
    mouseX: 0,
    mouseY: 0,
    keys: { up: false, down: false, left: false, right: false },
    resetRequested: false,
    reviveRequested: false,
  });

  useEffect(() => {
    if (restartSignal > 0) {
      gameStateRef.current.resetRequested = true;
    }
  }, [restartSignal]);

  useEffect(() => {
    if (reviveSignal > 0) {
      gameStateRef.current.reviveRequested = true;
    }
  }, [reviveSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(ROUND_THEMES[0].fog, 150, 950);

    const camera = new THREE.PerspectiveCamera(55, width / height, 1, 2000);
    camera.position.set(0, 105, 210);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lights
    const hemiLight = new THREE.HemisphereLight(0xfff9e9, 0x1a1a1a, 1.15);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
    dirLight.position.set(150, 350, 350);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const ambientLight = new THREE.AmbientLight(0xdc8874, 0.35);
    scene.add(ambientLight);

    // Stylized Rotating Sea Cylinder (signature Aviator look)
    const SEA_RADIUS = 600;
    const seaGeo = new THREE.CylinderGeometry(SEA_RADIUS, SEA_RADIUS, 850, 42, 10);
    seaGeo.rotateX(-Math.PI / 2);

    // Displace vertices for stylized low-poly waves
    const posAttr = seaGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const wave = (Math.sin(vx * 0.05) + Math.cos(vz * 0.05)) * 7;
      posAttr.setXYZ(i, vx + wave * 0.4, vy + wave, vz);
    }
    seaGeo.computeVertexNormals();

    const seaMat = new THREE.MeshPhongMaterial({
      color: ROUND_THEMES[0].sea,
      transparent: true,
      opacity: 0.9,
      flatShading: true,
    });
    const sea = new THREE.Mesh(seaGeo, seaMat);
    sea.position.y = -SEA_RADIUS;
    sea.receiveShadow = true;
    scene.add(sea);

    // Sky Clouds Ring
    const skyGroup = new THREE.Group();
    skyGroup.position.y = -SEA_RADIUS;
    const nClouds = 22;
    const stepAngle = (Math.PI * 2) / nClouds;
    for (let i = 0; i < nClouds; i++) {
      const c = createCloud();
      const a = stepAngle * i;
      const h = SEA_RADIUS + 140 + Math.random() * 190;
      c.position.y = Math.sin(a) * h;
      c.position.x = Math.cos(a) * h;
      c.rotation.z = a + Math.PI / 2;
      c.position.z = -120 - Math.random() * 280;
      const s = 1 + Math.random() * 1.6;
      c.scale.set(s, s, s);
      skyGroup.add(c);
    }
    scene.add(skyGroup);

    // Player Airplane
    const { group: plane, propeller, shieldRing } = createAirplane();
    plane.position.set(-20, 105, 0);
    scene.add(plane);

    // Dynamic Entities Pools
    const collectibles: CollectibleItem[] = [];
    const obstacles: ObstacleItem[] = [];

    const orbGeo = new THREE.OctahedronGeometry(6.5, 0);
    const orbMat = new THREE.MeshPhongMaterial({
      color: 0xffe600,
      emissive: 0x665500,
      flatShading: true,
    });

    const coffeeGeo = new THREE.OctahedronGeometry(7.5, 0);
    const coffeeMat = new THREE.MeshPhongMaterial({
      color: 0x9b5de5,
      emissive: 0x3b1866,
      flatShading: true,
    });

    const obstacleGeo = new THREE.IcosahedronGeometry(8.5, 0);
    const obstacleMat = new THREE.MeshPhongMaterial({
      color: 0xff3b3b,
      emissive: 0x550000,
      flatShading: true,
    });

    const spawnWave = (startAngleOffset = 0.35) => {
      // Spawn 3-5 skill orbs / coffee boosts in an arc
      const count = 3 + Math.floor(Math.random() * 3);
      const baseH = SEA_RADIUS + 55 + Math.random() * 115;
      const isCoffee = Math.random() < 0.25;

      for (let i = 0; i < count; i++) {
        const kind = isCoffee && i === Math.floor(count / 2) ? 'coffee' : 'orb';
        const mesh = new THREE.Mesh(
          kind === 'coffee' ? coffeeGeo : orbGeo,
          kind === 'coffee' ? coffeeMat : orbMat
        );
        const angle = startAngleOffset + i * 0.045;
        const dist = baseH + Math.sin(i * 0.8) * 14;
        mesh.position.x = Math.cos(angle) * dist;
        mesh.position.y = Math.sin(angle) * dist - SEA_RADIUS;
        scene.add(mesh);
        collectibles.push({ mesh, kind, angle, distance: dist, collected: false });
      }

      // Spawn 1-2 obstacles in Blitz mode
      if (modeRef.current === 'blitz') {
        const obsCount = 1 + (gameStateRef.current.distance > 400 ? 1 : 0);
        for (let i = 0; i < obsCount; i++) {
          const mesh = new THREE.Mesh(obstacleGeo, obstacleMat);
          const angle = startAngleOffset + 0.06 + i * 0.14;
          const dist = SEA_RADIUS + 45 + Math.random() * 130;
          mesh.position.x = Math.cos(angle) * dist;
          mesh.position.y = Math.sin(angle) * dist - SEA_RADIUS;
          scene.add(mesh);
          obstacles.push({
            mesh,
            angle,
            distance: dist,
            hit: false,
            rotSpeed: 0.04 + Math.random() * 0.05,
          });
        }
      }
    };

    const clearEntities = () => {
      for (const c of collectibles) scene.remove(c.mesh);
      collectibles.length = 0;
      for (const o of obstacles) scene.remove(o.mesh);
      obstacles.length = 0;
    };

    // Input Listeners
    const updatePointer = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
      gameStateRef.current.mouseX = THREE.MathUtils.clamp(nx, -1, 1);
      gameStateRef.current.mouseY = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const onMouseMove = (e: MouseEvent) => updatePointer(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') gameStateRef.current.keys.up = true;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') gameStateRef.current.keys.down = true;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') gameStateRef.current.keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') gameStateRef.current.keys.right = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') gameStateRef.current.keys.up = false;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') gameStateRef.current.keys.down = false;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') gameStateRef.current.keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') gameStateRef.current.keys.right = false;
    };

    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Seed initial entities
    spawnWave(0.45);
    spawnWave(0.85);

    let animId = 0;
    let lastTime = performance.now();
    let spawnTimer = 0;
    let hudTimer = 0;
    const planePos = new THREE.Vector3();

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const gs = gameStateRef.current;

      // Handle Restart
      if (gs.resetRequested) {
        gs.resetRequested = false;
        gs.distance = 0;
        gs.energy = 100;
        gs.orbs = 0;
        gs.shieldTimer = 0;
        gs.shakeTimer = 0;
        plane.position.set(-20, 105, 0);
        clearEntities();
        spawnWave(0.45);
        spawnWave(0.85);
      }

      // Handle Revive
      if (gs.reviveRequested) {
        gs.reviveRequested = false;
        gs.energy = 75;
        gs.shieldTimer = 2.6;
        // Clear obstacles near the plane so the player gets a clean restart
        for (let i = obstacles.length - 1; i >= 0; i--) {
          if (obstacles[i].mesh.position.distanceTo(plane.position) < 95) {
            scene.remove(obstacles[i].mesh);
            obstacles.splice(i, 1);
          }
        }
      }

      const currentStatus = statusRef.current;

      // Idle hover animation
      if (currentStatus === 'idle') {
        propeller.rotation.x += 0.35;
        sea.rotation.z += 0.0025;
        skyGroup.rotation.z += 0.001;
        plane.position.y = 105 + Math.sin(now * 0.003) * 6;
        plane.rotation.z = Math.sin(now * 0.002) * 0.05;
        renderer.render(scene, camera);
        return;
      }

      // Paused for Revive Quiz or Game Over
      if (currentStatus === 'paused_quiz' || currentStatus === 'gameover') {
        renderer.render(scene, camera);
        return;
      }

      // --- PLAYING STATE ---
      propeller.rotation.x += 0.45;
      if (gs.keys.up) gs.mouseY = Math.min(1, gs.mouseY + 1.8 * dt);
      if (gs.keys.down) gs.mouseY = Math.max(-1, gs.mouseY - 1.8 * dt);
      if (gs.keys.right) gs.mouseX = Math.min(1, gs.mouseX + 1.8 * dt);
      if (gs.keys.left) gs.mouseX = Math.max(-1, gs.mouseX - 1.8 * dt);

      const speedFactor = 1 + Math.min(gs.distance / 1500, 1.2);
      const angularSpeed = 0.48 * speedFactor * dt;

      sea.rotation.z += angularSpeed;
      skyGroup.rotation.z += angularSpeed * 0.4;

      // Target Plane Position
      const targetX = THREE.MathUtils.lerp(-55, 35, (gs.mouseX + 1) / 2);
      const targetY = THREE.MathUtils.lerp(42, 185, (gs.mouseY + 1) / 2);

      const dy = targetY - plane.position.y;
      plane.position.y += dy * 6 * dt;
      plane.position.x += (targetX - plane.position.x) * 4 * dt;

      plane.rotation.z = THREE.MathUtils.clamp(dy * 0.015, -0.45, 0.45);
      plane.rotation.x = THREE.MathUtils.clamp(-dy * 0.008, -0.25, 0.25);

      // Shield & Shake timers
      if (gs.shieldTimer > 0) {
        gs.shieldTimer = Math.max(0, gs.shieldTimer - dt);
        shieldRing.visible = true;
        shieldRing.rotation.z += 4 * dt;
      } else {
        shieldRing.visible = false;
      }

      if (gs.shakeTimer > 0) {
        gs.shakeTimer = Math.max(0, gs.shakeTimer - dt);
        camera.position.x = (Math.random() - 0.5) * 6;
        camera.position.y = 105 + (Math.random() - 0.5) * 6;
      } else {
        camera.position.x += (0 - camera.position.x) * 6 * dt;
        camera.position.y += (105 - camera.position.y) * 6 * dt;
      }

      // Distance & Energy Drain
      gs.distance += 24 * speedFactor * dt;
      if (modeRef.current === 'blitz') {
        gs.energy -= 3.6 * dt;
      } else {
        gs.energy = 100;
      }

      // Round progression & Sky color interpolation
      const round = Math.floor(gs.distance / 350) + 1;
      const themeIdx = Math.min(round - 1, ROUND_THEMES.length - 1);
      const targetTheme = ROUND_THEMES[themeIdx];
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.lerp(new THREE.Color(targetTheme.fog), dt * 0.8);
      }
      seaMat.color.lerp(new THREE.Color(targetTheme.sea), dt * 0.8);

      // Spawn waves periodically
      spawnTimer += dt * speedFactor;
      if (spawnTimer > 1.7) {
        spawnTimer = 0;
        spawnWave(0.45);
      }

      planePos.copy(plane.position);

      // Update Collectibles
      for (let i = collectibles.length - 1; i >= 0; i--) {
        const item = collectibles[i];
        item.angle += angularSpeed * 1.15;
        item.mesh.position.x = Math.cos(item.angle) * item.distance;
        item.mesh.position.y = Math.sin(item.angle) * item.distance - SEA_RADIUS;
        item.mesh.rotation.y += 3 * dt;
        item.mesh.rotation.x += 1.5 * dt;

        // Plane is around angle ~ PI/2 (top of the sea cylinder)
        const distToPlane = item.mesh.position.distanceTo(planePos);
        if (!item.collected && distToPlane < 19) {
          item.collected = true;
          gs.orbs += 1;
          gs.energy = Math.min(100, gs.energy + (item.kind === 'coffee' ? 32 : 10));
          scene.remove(item.mesh);
          collectibles.splice(i, 1);
          continue;
        }

        if (item.angle > Math.PI * 0.9) {
          scene.remove(item.mesh);
          collectibles.splice(i, 1);
        }
      }

      // Update Obstacles
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const obs = obstacles[i];
        obs.angle += angularSpeed * 1.25;
        obs.mesh.position.x = Math.cos(obs.angle) * obs.distance;
        obs.mesh.position.y = Math.sin(obs.angle) * obs.distance - SEA_RADIUS;
        obs.mesh.rotation.x += obs.rotSpeed;
        obs.mesh.rotation.y += obs.rotSpeed;

        const distToPlane = obs.mesh.position.distanceTo(planePos);
        if (!obs.hit && distToPlane < 18) {
          obs.hit = true;
          scene.remove(obs.mesh);
          obstacles.splice(i, 1);

          if (gs.shieldTimer <= 0) {
            gs.energy = Math.max(0, gs.energy - 38);
            gs.shakeTimer = 0.35;
            if (gs.energy <= 0) {
              const income = gs.orbs * 25;
              const finalStats: AviatorStats = {
                distance: Math.floor(gs.distance),
                energy: 0,
                income,
                round,
                orbs: gs.orbs,
                shieldActive: false,
              };
              onStatsRef.current(finalStats);
              onCrashRef.current('obstacle', finalStats);
              renderer.render(scene, camera);
              return;
            }
          }
          continue;
        }

        if (obs.angle > Math.PI * 0.9) {
          scene.remove(obs.mesh);
          obstacles.splice(i, 1);
        }
      }

      // Energy depleted crash
      if (gs.energy <= 0) {
        gs.energy = 0;
        const income = gs.orbs * 25;
        const finalStats: AviatorStats = {
          distance: Math.floor(gs.distance),
          energy: 0,
          income,
          round,
          orbs: gs.orbs,
          shieldActive: false,
        };
        onStatsRef.current(finalStats);
        onCrashRef.current('energy', finalStats);
        renderer.render(scene, camera);
        return;
      }

      // Throttled HUD sync
      hudTimer += dt;
      if (hudTimer >= 0.1) {
        hudTimer = 0;
        const income = gs.orbs * 25;
        onStatsRef.current({
          distance: Math.floor(gs.distance),
          energy: Math.round(gs.energy),
          income,
          round,
          orbs: gs.orbs,
          shieldActive: gs.shieldTimer > 0,
        });
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-crosshair select-none touch-none"
      style={{
        background:
          'linear-gradient(180deg, #FFF3D6 0%, #FFE2A8 55%, #00BFA5 100%)',
      }}
    />
  );
}
