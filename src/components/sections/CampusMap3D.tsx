import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { ExternalLink, Globe2, MapPin, Pause, Play, RotateCcw, Satellite } from 'lucide-react';

// Exact center of MGM College of Engineering & Pharmaceutical Sciences, Valanchery
const CAMPUS_LNG = 76.11372;
const CAMPUS_LAT = 10.89708;
const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=10.89737,76.11394';
const GOOGLE_SATELLITE_EMBED =
  'https://maps.google.com/maps?q=10.89737,76.11394&t=k&z=17&output=embed';

// Exact surveyed OpenStreetMap building footprints for MGM College, Valanchery & surroundings
const CAMPUS_3D_GEOJSON = {
  type: 'FeatureCollection',
  features: [
    // Main Engineering Academic Block (way 801633957)
    {
      type: 'Feature',
      properties: {
        height: 32,
        base: 0,
        color: '#FFE600',
        name: 'Main Engineering Block',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [76.1137733, 10.8972587],
            [76.113795, 10.8970645],
            [76.1142224, 10.8971104],
            [76.1142007, 10.8973047],
            [76.1137733, 10.8972587],
          ],
        ],
      },
    },
    // Roof Accent Tier on Main Block
    {
      type: 'Feature',
      properties: {
        height: 36,
        base: 32,
        color: '#1A1A1A',
        name: 'Main Engineering Roof',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [76.11386, 10.89722],
            [76.113875, 10.89711],
            [76.11412, 10.897135],
            [76.114105, 10.897245],
            [76.11386, 10.89722],
          ],
        ],
      },
    },
    // MGM College Block (way 1037040071)
    {
      type: 'Feature',
      properties: {
        height: 28,
        base: 0,
        color: '#00F5D4',
        name: 'MGM Academic Wing',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [76.1132856, 10.8970247],
            [76.1134666, 10.8970663],
            [76.1135806, 10.896363],
            [76.1134016, 10.8963621],
            [76.1132856, 10.8970247],
          ],
        ],
      },
    },
    // Mechanical Workshop (way 804326847)
    {
      type: 'Feature',
      properties: {
        height: 18,
        base: 0,
        color: '#FF9F68',
        name: 'Mechanical Workshop',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [76.1126245, 10.8967992],
            [76.1126882, 10.8965076],
            [76.1127985, 10.896341],
            [76.1130233, 10.8964202],
            [76.1128875, 10.8968492],
            [76.1126245, 10.8967992],
          ],
        ],
      },
    },
    // Campus Canteen (way 804326850)
    {
      type: 'Feature',
      properties: {
        height: 15,
        base: 0,
        color: '#FAF3DF',
        name: 'Campus Canteen',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [76.1140583, 10.8976656],
            [76.1141389, 10.8974032],
            [76.1142958, 10.8974115],
            [76.1141898, 10.8976739],
            [76.1140583, 10.8976656],
          ],
        ],
      },
    },
    // College Masjid (way 804326851)
    {
      type: 'Feature',
      properties: {
        height: 16,
        base: 0,
        color: '#E8E2CF',
        name: 'College Masjid',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [76.1115174, 10.8975573],
            [76.1115811, 10.8976822],
            [76.1116871, 10.8976323],
            [76.1116871, 10.897524],
            [76.1115174, 10.8975573],
          ],
        ],
      },
    },
    // Surrounding Valanchery Structure (way 892388048)
    {
      type: 'Feature',
      properties: {
        height: 12,
        base: 0,
        color: '#CDC7AA',
        name: 'Valanchery Surroundings',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [76.1081929, 10.8955639],
            [76.1083557, 10.8955361],
            [76.108331, 10.8954214],
            [76.1081575, 10.8954631],
            [76.1081929, 10.8955639],
          ],
        ],
      },
    },
  ],
};

const CAMPUS_LANDMARKS = [
  { label: 'Main Block', lng: 76.114, lat: 10.89718, color: '#FFE600', text: '#1A1A1A' },
  { label: 'MGM Academic Wing', lng: 76.11343, lat: 10.8967, color: '#00F5D4', text: '#004D42' },
  { label: 'Mech Workshop', lng: 76.11282, lat: 10.89658, color: '#FF9F68', text: '#1A1A1A' },
  { label: 'Canteen', lng: 76.11417, lat: 10.89754, color: '#FAF3DF', text: '#1E1C10' },
];

const INLINE_3D_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  sources: {
    satellite: {
      type: 'raster',
      tiles: [
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      maxzoom: 19,
      attribution: 'Tiles © Esri',
    },
    roads: {
      type: 'raster',
      tiles: [
        'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      maxzoom: 19,
    },
    terrainDem: {
      type: 'raster-dem',
      tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
      tileSize: 256,
      maxzoom: 15,
      encoding: 'terrarium',
    },
    campus3d: {
      type: 'geojson',
      data: CAMPUS_3D_GEOJSON as unknown as maplibregl.GeoJSONSourceSpecification['data'],
    },
  },
  terrain: {
    source: 'terrainDem',
    exaggeration: 1.45,
  },
  layers: [
    {
      id: 'background',
      type: 'background',
      paint: { 'background-color': '#182018' },
    },
    {
      id: 'esri-satellite',
      type: 'raster',
      source: 'satellite',
      paint: {
        'raster-opacity': 1,
      },
    },
    {
      id: 'esri-roads',
      type: 'raster',
      source: 'roads',
      paint: {
        'raster-opacity': 0.85,
      },
    },
    {
      id: 'campus-3d-buildings',
      type: 'fill-extrusion',
      source: 'campus3d',
      paint: {
        'fill-extrusion-color': ['get', 'color'],
        'fill-extrusion-height': ['get', 'height'],
        'fill-extrusion-base': ['get', 'base'],
        'fill-extrusion-opacity': 0.88,
        'fill-extrusion-vertical-gradient': true,
      },
    },
  ],
};

export function CampusMap3D() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<maplibregl.Map | null>(null);
  const [viewMode, setViewMode] = useState<'3d' | 'satellite'>('3d');
  const [isOrbiting, setIsOrbiting] = useState(true);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  useEffect(() => {
    if (viewMode !== '3d' || !mapContainerRef.current) return;

    let map: maplibregl.Map | null = null;

    try {
      map = new maplibregl.Map({
        container: mapContainerRef.current,
        style: INLINE_3D_STYLE,
        center: [CAMPUS_LNG, CAMPUS_LAT],
        zoom: 17.1,
        pitch: 64,
        bearing: -28,
        maxPitch: 80,
        attributionControl: false,
      });

      mapInstanceRef.current = map;

      map.addControl(
        new maplibregl.NavigationControl({ visualizePitch: true, showCompass: true }),
        'bottom-right'
      );

      // Main Glowing Campus Marker
      const markerEl = document.createElement('div');
      markerEl.className = 'flex flex-col items-center pointer-events-auto cursor-pointer';
      markerEl.innerHTML = `
        <div class="px-2.5 py-1 rounded-full bg-[#1A1A1A] text-[#FFE600] font-extrabold text-[10px] tracking-wide shadow-lg border border-[#FFE600]/80 whitespace-nowrap mb-1">
          MGM College • Valanchery
        </div>
        <div class="relative flex items-center justify-center">
          <span class="absolute w-7 h-7 rounded-full bg-[#FFE600]/45 animate-ping"></span>
          <span class="relative w-4 h-4 rounded-full bg-[#FFE600] border-2 border-[#1A1A1A] shadow-md"></span>
        </div>
      `;

      new maplibregl.Marker({ element: markerEl, anchor: 'bottom' })
        .setLngLat([76.11398, 10.89718])
        .setPopup(
          new maplibregl.Popup({ offset: 22, closeButton: false }).setHTML(
            '<div style="font-family:sans-serif;padding:4px 2px;"><strong style="font-size:12px;color:#1E1C10;">MGM College of Engineering</strong><div style="font-size:11px;color:#4B4731;margin-top:2px;">Valanchery, Malappuram, Kerala</div></div>'
          )
        )
        .addTo(map);

      // Compact 3D Building Tag Pins
      CAMPUS_LANDMARKS.slice(1).forEach((lm) => {
        const el = document.createElement('div');
        el.className =
          'px-2 py-0.5 rounded-full text-[9px] font-black shadow-md border border-black/20 whitespace-nowrap pointer-events-none';
        el.style.backgroundColor = lm.color;
        el.style.color = lm.text;
        el.textContent = lm.label;
        new maplibregl.Marker({ element: el, anchor: 'bottom' })
          .setLngLat([lm.lng, lm.lat])
          .addTo(map!);
      });

      // Pause auto-orbit when user grabs the map manually
      const stopOrbit = () => setIsOrbiting(false);
      map.on('mousedown', stopOrbit);
      map.on('touchstart', stopOrbit);
      map.on('wheel', stopOrbit);
    } catch {
      setWebglUnsupported(true);
    }

    return () => {
      mapInstanceRef.current = null;
      if (map) map.remove();
    };
  }, [viewMode]);

  // Smooth 3D Orbit Rotation around MGM Campus
  useEffect(() => {
    if (viewMode !== '3d' || !isOrbiting) return;

    let rafId = 0;
    let lastTime = performance.now();

    const spin = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      const map = mapInstanceRef.current;
      if (map && !document.hidden) {
        map.setBearing((map.getBearing() + dt * 5.5) % 360);
      }
      rafId = requestAnimationFrame(spin);
    };

    rafId = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, isOrbiting]);

  const reset3DCamera = () => {
    setIsOrbiting(true);
    mapInstanceRef.current?.flyTo({
      center: [CAMPUS_LNG, CAMPUS_LAT],
      zoom: 17.1,
      pitch: 64,
      bearing: -28,
      duration: 900,
    });
  };

  return (
    <div className="rounded-3xl p-5 sm:p-6 bg-white/75 dark:bg-[#141822]/75 backdrop-blur-2xl border-2 border-white/90 dark:border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF3DF] dark:bg-[#12151E] text-[#006B5B] dark:text-[#00F5D4] font-black text-[10px] uppercase tracking-wider border border-[#CDC7AA]/40 dark:border-white/10 mb-1">
            <MapPin className="h-3 w-3" />
            Campus 3D Map
          </div>
          <h4 className="font-heading text-base sm:text-lg font-black text-[#1E1C10] dark:text-[#F5F0E1] leading-tight">
            MGM College, Valanchery
          </h4>
        </div>

        {/* 3D / Satellite Toggle */}
        <div className="flex items-center gap-1 bg-[#FAF3DF] dark:bg-[#12151E] p-1 rounded-full border border-[#CDC7AA]/40 dark:border-white/10">
          <button
            type="button"
            onClick={() => {
              setWebglUnsupported(false);
              setViewMode('3d');
            }}
            className={`px-2.5 py-1 rounded-full text-[10px] font-black flex items-center gap-1 transition-all cursor-pointer ${
              viewMode === '3d'
                ? 'bg-[#1A1A1A] text-[#FFE600] shadow-xs'
                : 'text-[#4B4731] dark:text-[#C4BDA8] hover:text-[#1E1C10]'
            }`}
          >
            <Globe2 className="h-3 w-3" />
            <span>3D View</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('satellite')}
            className={`px-2.5 py-1 rounded-full text-[10px] font-black flex items-center gap-1 transition-all cursor-pointer ${
              viewMode === 'satellite'
                ? 'bg-[#1A1A1A] text-[#00F5D4] shadow-xs'
                : 'text-[#4B4731] dark:text-[#C4BDA8] hover:text-[#1E1C10]'
            }`}
          >
            <Satellite className="h-3 w-3" />
            <span>Satellite</span>
          </button>
        </div>
      </div>

      {/* Interactive Map Viewport */}
      <div className="relative w-full h-[250px] sm:h-[275px] rounded-2xl overflow-hidden border border-[#CDC7AA]/50 dark:border-white/10 bg-[#182018]">
        {viewMode === '3d' && !webglUnsupported ? (
          <>
            <div ref={mapContainerRef} className="w-full h-full" />
            <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5">
              <button
                type="button"
                onClick={reset3DCamera}
                title="Reset 3D Campus Angle"
                className="px-2.5 py-1.5 rounded-xl bg-white/90 hover:bg-[#FFE600] text-[#1A1A1A] text-[10px] font-black shadow-md border border-[#CDC7AA]/50 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset 3D</span>
              </button>
              <button
                type="button"
                onClick={() => setIsOrbiting((p) => !p)}
                title={isOrbiting ? 'Pause 3D Orbit' : 'Play 3D Orbit'}
                className="px-2.5 py-1.5 rounded-xl bg-[#1A1A1A]/85 hover:bg-[#1A1A1A] text-[#FFE600] text-[10px] font-black shadow-md border border-[#FFE600]/40 flex items-center gap-1 transition-colors cursor-pointer"
              >
                {isOrbiting ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{isOrbiting ? 'Orbiting' : 'Orbit'}</span>
              </button>
            </div>
          </>
        ) : (
          <iframe
            title="MGM College of Engineering Valanchery Campus Map"
            src={GOOGLE_SATELLITE_EMBED}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        )}
      </div>

      {/* Footer Metadata & External Link */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#4B4731] dark:text-[#C4BDA8]">
        <span className="font-mono text-[10px] text-[#7C775F] dark:text-[#8F8875]">
          10.8974° N, 76.1139° E • 3D Terrain &amp; Campus Blocks
        </span>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#006B5B] dark:text-[#00F5D4] font-black hover:underline"
        >
          <span>Open in Maps</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
