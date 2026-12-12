import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "../../hooks/useReducedMotion";

function createGlassCurtainTexture() {
  const w = 256;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#0f274a");
  bg.addColorStop(0.5, "#081730");
  bg.addColorStop(1, "#040b1a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const cols = 10;
  const rows = 32;
  const padX = 4;
  const padY = 4;
  const winW = (w - padX * (cols + 1)) / cols;
  const winH = (h - padY * (rows + 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const rnd = Math.random();
      if (rnd > 0.3) {
        ctx.fillStyle =
          rnd > 0.86
            ? "rgba(56, 189, 248, 0.92)"
            : rnd > 0.66
              ? "rgba(251, 191, 36, 0.72)"
              : "rgba(148, 197, 255, 0.44)";
      } else {
        ctx.fillStyle = "rgba(12, 28, 56, 0.9)";
      }
      ctx.fillRect(
        padX + c * (winW + padX),
        padY + r * (winH + padY),
        winW,
        winH,
      );
    }
  }

  // Structural floor slabs
  ctx.strokeStyle = "rgba(148, 163, 184, 0.32)";
  ctx.lineWidth = 1.5;
  for (let y = 0; y < h; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * High-realism 3D Digital Twin Engineering Campus:
 * - Stepped glass curtain-wall towers with rooftop helipad & comms spires (ECE / Civil)
 * - Smart-grid substation transformers, solar micro-array & wind turbines (EEE)
 * - Scanning holographic CAD ring & live wireless telemetry packets
 */
export function DigitalTwinCardCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglUnsupported(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);

    const updateSize = () => {
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 240);
      const aspect = w / h;
      camera.aspect = aspect;
      const dist = aspect < 1.15 ? 9.4 / Math.max(aspect / 1.15, 0.62) : 9.4;
      camera.position.set(0, dist * 0.44, dist);
      camera.lookAt(0, 0.85, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    updateSize();

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.65));
    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.6);
    keyLight.position.set(6, 10, 6);
    scene.add(keyLight);

    const cyanLight = new THREE.PointLight(0x38bdf8, 3.0, 18);
    cyanLight.position.set(-4, 4.5, 4);
    scene.add(cyanLight);

    const amberLight = new THREE.PointLight(0xf59e0b, 2.0, 16);
    amberLight.position.set(4, 3.5, -3);
    scene.add(amberLight);

    const root = new THREE.Group();
    scene.add(root);

    // Multi-tier Digital Twin Base Platform
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x071022,
      metalness: 0.88,
      roughness: 0.22,
    });
    const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(3.55, 3.85, 0.24, 56), baseMat);
    baseDisc.position.y = -0.12;
    root.add(baseDisc);

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.68, 0.032, 10, 64),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 }),
    );
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.y = 0.02;
    root.add(outerRing);

    const midRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.02, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.55 }),
    );
    midRing.rotation.x = Math.PI / 2;
    midRing.position.y = 0.025;
    root.add(midRing);

    // Vertical holographic CAD scan ring
    const scanRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.85, 0.016, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 }),
    );
    scanRing.rotation.x = Math.PI / 2;
    root.add(scanRing);

    const grid = new THREE.GridHelper(6.4, 24, 0x38bdf8, 0x172554);
    grid.position.y = 0.015;
    root.add(grid);

    // Stepped Smart-Campus Towers with High-Res Glass Curtain Facades
    const facadeTex = createGlassCurtainTexture();
    const bldgMat = new THREE.MeshStandardMaterial({
      map: facadeTex,
      emissive: 0x0284c7,
      emissiveMap: facadeTex,
      emissiveIntensity: 0.65,
      metalness: 0.88,
      roughness: 0.14,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.92,
      roughness: 0.2,
    });
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.3,
    });

    const addSteppedTower = (
      x: number,
      z: number,
      w: number,
      h: number,
      hasSpire: boolean,
      hasHelipad = false,
    ) => {
      const lowerH = h * 0.6;
      const upperH = h * 0.4;

      const lowerGeo = new THREE.BoxGeometry(w, lowerH, w);
      const lower = new THREE.Mesh(lowerGeo, bldgMat);
      lower.position.set(x, lowerH / 2, z);
      root.add(lower);
      const lowerWire = new THREE.LineSegments(new THREE.EdgesGeometry(lowerGeo), wireMat);
      lowerWire.position.copy(lower.position);
      root.add(lowerWire);

      const upperGeo = new THREE.BoxGeometry(w * 0.72, upperH, w * 0.72);
      const upper = new THREE.Mesh(upperGeo, bldgMat);
      upper.position.set(x, lowerH + upperH / 2, z);
      root.add(upper);
      const upperWire = new THREE.LineSegments(new THREE.EdgesGeometry(upperGeo), wireMat);
      upperWire.position.copy(upper.position);
      root.add(upperWire);

      if (hasHelipad) {
        const padRing = new THREE.Mesh(
          new THREE.RingGeometry(w * 0.18, w * 0.24, 24),
          new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide }),
        );
        padRing.rotation.x = -Math.PI / 2;
        padRing.position.set(x, h + 0.015, z);
        root.add(padRing);
      }

      if (hasSpire) {
        const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.04, 0.55, 10), steelMat);
        spire.position.set(x, h + 0.27, z);
        root.add(spire);

        const beacon = new THREE.Mesh(
          new THREE.SphereGeometry(0.045, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
        );
        beacon.position.set(x, h + 0.56, z);
        root.add(beacon);
      }
    };

    addSteppedTower(0, 0, 0.76, 2.8, true, true);
    addSteppedTower(-1.12, 0.45, 0.58, 1.95, true);
    addSteppedTower(1.12, 0.3, 0.62, 2.25, true);
    addSteppedTower(-0.78, -0.95, 0.52, 1.55, false);
    addSteppedTower(0.88, -0.85, 0.54, 1.75, false);

    // EEE Smart-Grid Solar Micro-Array + Substation Transformers
    const solarMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      metalness: 0.85,
      roughness: 0.14,
      emissive: 0x0f2d6b,
      emissiveIntensity: 0.45,
    });
    for (let i = -1; i <= 1; i++) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.025, 0.28), solarMat);
      panel.position.set(i * 0.55, 0.18, 1.55);
      panel.rotation.x = 0.42;
      root.add(panel);
    }

    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xb45309,
      emissiveIntensity: 0.4,
      metalness: 0.9,
      roughness: 0.2,
    });
    [-0.35, 0.35].forEach((sx) => {
      const xfmr = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.24), steelMat);
      xfmr.position.set(sx, 0.12, -1.55);
      root.add(xfmr);
      const busbar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.14, 8), copperMat);
      busbar.position.set(sx, 0.29, -1.55);
      root.add(busbar);
    });

    // Rotating 3-Blade Wind Turbines
    const rotors: THREE.Group[] = [];
    const turbineMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.5,
      roughness: 0.28,
    });
    [
      [-2.2, -0.35],
      [2.2, -0.45],
    ].forEach(([tx, tz]) => {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.055, 1.35, 10), turbineMat);
      mast.position.set(tx, 0.67, tz);
      root.add(mast);

      const rotor = new THREE.Group();
      rotor.position.set(tx, 1.35, tz + 0.05);
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.5, 0.014), turbineMat);
        blade.position.y = 0.25;
        const pivot = new THREE.Group();
        pivot.rotation.z = (b * Math.PI * 2) / 3;
        pivot.add(blade);
        rotor.add(pivot);
      }
      root.add(rotor);
      rotors.push(rotor);
    });

    // Holographic Telemetry Arcs & Traveling Data Packets
    const arcCurves: THREE.QuadraticBezierCurve3[] = [
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-1.12, 2.5, 0.45),
        new THREE.Vector3(0, 3.65, 0.2),
        new THREE.Vector3(1.12, 2.8, 0.3),
      ),
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-0.78, 1.55, -0.95),
        new THREE.Vector3(0, 3.0, -0.3),
        new THREE.Vector3(0.88, 1.75, -0.85),
      ),
    ];

    const packets: { mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; offset: number }[] = [];
    arcCurves.forEach((curve, idx) => {
      const pts = curve.getPoints(36);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(
        lineGeo,
        new THREE.LineBasicMaterial({
          color: idx === 0 ? 0x38bdf8 : 0xf59e0b,
          transparent: true,
          opacity: 0.55,
        }),
      );
      root.add(line);

      const pkt = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 10, 10),
        new THREE.MeshBasicMaterial({ color: idx === 0 ? 0x38bdf8 : 0xfbbf24 }),
      );
      root.add(pkt);
      packets.push({ mesh: pkt, curve, offset: idx * 0.45 });
    });

    let inView = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.08 },
    );
    observer.observe(container);

    const resizeObs = new ResizeObserver(updateSize);
    resizeObs.observe(container);
    window.addEventListener("resize", updateSize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!inView || document.hidden) return;

      const t = clock.getElapsedTime();
      root.rotation.y = t * 0.24;

      // Vertical holographic CAD scan ring sweep
      scanRing.position.y = 0.2 + ((Math.sin(t * 0.9) + 1) * 0.5) * 2.4;

      rotors.forEach((r, idx) => {
        r.rotation.z = t * (2.4 + idx * 0.4);
      });

      packets.forEach((p) => {
        const u = (t * 0.5 + p.offset) % 1;
        p.mesh.position.copy(p.curve.getPoint(u));
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      resizeObs.disconnect();
      window.removeEventListener("resize", updateSize);
      facadeTex.dispose();
      scene.traverse((obj) => {
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.LineSegments ||
          obj instanceof THREE.Line
        ) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (reducedMotion || webglUnsupported) {
    return (
      <div className="flex h-full min-h-[320px] w-full items-center justify-center rounded-2xl border border-sky-500/30 bg-[#050A18] font-[var(--font-mono)] text-xs text-sky-300">
        3D DIGITAL TWIN // SMART ENGINEERING CAMPUS
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Digital Twin Engineering Campus"
      className="relative h-full min-h-[340px] w-full overflow-hidden rounded-2xl border border-sky-500/30 bg-gradient-to-br from-[#060E22] via-[#040815] to-[#02040B]"
    />
  );
}
