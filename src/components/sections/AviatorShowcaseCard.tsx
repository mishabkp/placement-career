import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import { Flame, Plane, Sparkles } from 'lucide-react';
import {
  animateAviatorDetails,
  createAviatorModel,
} from '../games/aviatorModel';

export function AviatorShowcaseCard() {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const takingOffRef = useRef(false);
  const [takeOffMode, setTakeOffMode] = useState<'blitz' | 'chill' | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const width = host.clientWidth || 900;
    const height = host.clientHeight || 460;

    const scene = new THREE.Scene();

    // Camera angled slightly low-right so the plane matches the exact iconic 3/4 hero pose
    const camera = new THREE.PerspectiveCamera(36, width / height, 1, 1200);
    camera.position.set(0, 6, 175);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    // Rich Studio / Atmospheric Lighting tuned to Placement Pal colors
    const hemi = new THREE.HemisphereLight(0xfff9e9, 0x0f2d2a, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff4d2, 2.1);
    keyLight.position.set(110, 140, 160);
    scene.add(keyLight);

    // Cool teal rim light for glossy glass dome reflection (Placement Pal #00F5D4)
    const rimTeal = new THREE.DirectionalLight(0x00f5d4, 1.35);
    rimTeal.position.set(-140, 60, 80);
    scene.add(rimTeal);

    // Warm yellow bounce light from below-front
    const bounceYellow = new THREE.DirectionalLight(0xffe600, 0.55);
    bounceYellow.position.set(60, -110, 90);
    scene.add(bounceYellow);

    // Soft floating atmospheric bokeh / cloud puffs around the plane
    const puffGroup = new THREE.Group();
    const puffGeo = new THREE.DodecahedronGeometry(6, 1);
    const puffMat = new THREE.MeshStandardMaterial({
      color: 0xfff9e9,
      transparent: true,
      opacity: 0.16,
      roughness: 1,
    });
    const puffs: { mesh: THREE.Mesh; baseX: number; speed: number; phase: number }[] = [];
    for (let i = 0; i < 14; i++) {
      const mesh = new THREE.Mesh(puffGeo, puffMat);
      const baseX = (Math.random() - 0.5) * 260;
      const baseY = (Math.random() - 0.5) * 110;
      const baseZ = -40 - Math.random() * 90;
      const s = 0.6 + Math.random() * 1.9;
      mesh.scale.set(s * 1.6, s * 0.75, s);
      mesh.position.set(baseX, baseY, baseZ);
      puffGroup.add(mesh);
      puffs.push({ mesh, baseX, speed: 0.35 + Math.random() * 0.5, phase: Math.random() * Math.PI * 2 });
    }
    scene.add(puffGroup);

    // Shared Sculpted Aviator + Pilot Model (exact reference silhouette)
    const aviator = createAviatorModel();
    const plane = aviator.group;
    plane.scale.set(0.84, 0.84, 0.84);
    // Exact iconic 3/4 tilted hero pose from screenshot
    plane.rotation.set(0.16, -0.58, 0.24);
    plane.position.set(0, -4, 10);
    scene.add(plane);

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 900;
      const h = host.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    let time = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      time += 0.016;

      // Animate soft background cloud drift
      puffs.forEach((p) => {
        p.mesh.position.x -= p.speed * (takingOffRef.current ? 4.5 : 0.45);
        p.mesh.position.y += Math.sin(time + p.phase) * 0.04;
        if (p.mesh.position.x < -150) p.mesh.position.x = 150;
      });

      animateAviatorDetails(aviator, time, {
        speedMultiplier: takingOffRef.current ? 2.6 : 1.0,
        boosting: takingOffRef.current,
      });

      if (takingOffRef.current) {
        // Dramatic rocket take-off zooming toward the right-top sky into /games!
        plane.position.x += 5.4;
        plane.position.y += 2.2;
        plane.position.z += 2.6;
        plane.rotation.z += 0.008;
        plane.rotation.y += (0.05 - plane.rotation.y) * 0.06;
      } else {
        // Reference-inspired smooth hovering motion + mouse tilt/rotation
        const targetRotY = -0.58 + Math.sin(time * 0.85) * 0.14 + pointerRef.current.x * 0.34;
        const targetRotZ = 0.24 + Math.sin(time * 1.15) * 0.07 - pointerRef.current.y * 0.18;
        const targetRotX = 0.16 + Math.cos(time * 0.7) * 0.05 + pointerRef.current.y * 0.14;
        const targetY = -4 + Math.sin(time * 1.6) * 4.5;
        const targetX = pointerRef.current.x * 10;

        plane.rotation.y += (targetRotY - plane.rotation.y) * 0.06;
        plane.rotation.z += (targetRotZ - plane.rotation.z) * 0.06;
        plane.rotation.x += (targetRotX - plane.rotation.x) * 0.06;
        plane.position.y += (targetY - plane.position.y) * 0.07;
        plane.position.x += (targetX - plane.position.x) * 0.05;
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  const handleMouseLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  const handleTakeOff = (mode: 'blitz' | 'chill') => {
    if (takeOffMode) return;
    takingOffRef.current = true;
    setTakeOffMode(mode);
    setTimeout(() => {
      navigate(`/games?mode=${mode}`);
    }, 680);
  };

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1600px] mx-auto w-full overflow-x-clip">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-[2.5rem] border-2 border-[#FFE600]/35 dark:border-[#FFE600]/25 shadow-[0_30px_90px_-20px_rgba(30,28,16,0.65)] overflow-visible"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 28%, #006B5B 0%, #1F2A26 42%, #1E1C10 82%, #12100A 100%)',
        }}
      >
        {/* Inner Clipped Atmospheric Sky & Soft Mist */}
        <div className="absolute inset-0 rounded-[2.4rem] overflow-hidden pointer-events-none">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[340px] bg-[#00F5D4]/25 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[380px] h-[260px] bg-[#FFE600]/15 rounded-full blur-[110px]" />
          <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-[#0B0D12]/90 via-[#1E1C10]/60 to-transparent" />
          {/* Soft Dark Cloud Silhouette Horizon */}
          <div className="absolute -bottom-16 -left-16 w-80 h-44 rounded-full bg-[#0F1314]/80 blur-2xl" />
          <div className="absolute -bottom-14 left-1/3 w-96 h-40 rounded-full bg-[#131715]/75 blur-2xl" />
          <div className="absolute -bottom-16 -right-12 w-80 h-48 rounded-full bg-[#0D1113]/85 blur-2xl" />
        </div>

        {/* Centered Hero Stage (Exact Reference Composition!) */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-[460px] sm:min-h-[540px] lg:min-h-[580px] px-4 py-12 sm:py-16 overflow-visible">
          {/* Top Small Subtle Pill */}
          <div className="mb-3 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-[#FFE600]/35 text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-[#FFE600]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>₹25 Income / Orb · Core &amp; IT Quiz Revive</span>
          </div>

          {/* GIANT CENTERED TITLE BEHIND THE 3D PLANE */}
          <div className="relative w-full max-w-5xl flex flex-col items-center justify-center select-none overflow-visible">
            <span className="font-heading text-xl sm:text-2xl lg:text-3xl font-black tracking-[0.28em] text-[#FFF9E9]/95 uppercase drop-shadow-[0_6px_20px_rgba(0,0,0,0.45)] -mb-2 sm:-mb-4 z-10">
              THE
            </span>
            <h2
              className="font-heading font-black uppercase text-[#FFF9E9] tracking-[0.04em] leading-[0.88] drop-shadow-[0_18px_45px_rgba(0,0,0,0.55)] z-10"
              style={{
                fontSize: 'clamp(3.2rem, 15.5vw, 12.5rem)',
              }}
            >
              AVIATOR
            </h2>

            {/* 3D Sculpted Aviator + Pilot Canvas Overlapping & Popping OUT of the Card */}
            <div
              ref={canvasHostRef}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[44%] w-full sm:w-[115%] max-w-[1050px] h-[270px] sm:h-[470px] lg:h-[520px] z-20"
            />
          </div>

          {/* Subtitle positioned below the plane */}
          <p className="relative z-30 mt-16 sm:mt-24 text-xs sm:text-sm text-[#EDE6D3]/85 font-medium max-w-md px-2 leading-relaxed">
            Dodge bugs &amp; TLEs, collect Skill Orbs for <strong className="text-[#FFE600]">₹25 income each</strong>, and answer quick placement quizzes to revive!
          </p>

          {/* Centered Dual Glass Mode Bar (matching FLY CHILL | SHOOT 'EM UP!) */}
          <div className="relative z-30 mt-6 w-full max-w-xs sm:w-auto sm:max-w-none inline-flex flex-col sm:flex-row items-stretch rounded-2xl sm:rounded-full overflow-hidden border border-[#FFF9E9]/30 bg-black/35 backdrop-blur-xl shadow-[0_16px_45px_rgba(0,0,0,0.45)]">
            <button
              type="button"
              disabled={Boolean(takeOffMode)}
              onClick={() => handleTakeOff('chill')}
              className="px-7 sm:px-9 py-3.5 text-xs sm:text-sm font-black uppercase tracking-widest text-[#FFF9E9] hover:bg-white/10 transition-colors flex items-center justify-center gap-2 border-b sm:border-b-0 sm:border-r border-[#FFF9E9]/20 cursor-pointer disabled:opacity-60"
            >
              <Plane className="h-4 w-4 text-[#00F5D4]" />
              <span>{takeOffMode === 'chill' ? 'Launching...' : 'Fly Chill'}</span>
            </button>

            <button
              type="button"
              disabled={Boolean(takeOffMode)}
              onClick={() => handleTakeOff('blitz')}
              className="px-8 sm:px-10 py-3.5 text-xs sm:text-sm font-black uppercase tracking-widest bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-80"
            >
              <Flame className="h-4 w-4" />
              <span>{takeOffMode === 'blitz' ? 'Taking Off...' : 'Take Off Now'}</span>
            </button>
          </div>
        </div>

        {/* Take-off Flash Transition Overlay */}
        {takeOffMode && (
          <div className="fixed inset-0 z-50 pointer-events-none bg-[#FFE600]/15 backdrop-blur-[2px] animate-pulse" />
        )}
      </div>
    </section>
  );
}
