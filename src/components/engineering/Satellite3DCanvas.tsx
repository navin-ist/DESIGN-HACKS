import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "../../hooks/useReducedMotion";

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/** Generate a crinkled gold Kapton MLI thermal blanket texture + bump map. */
function createGoldMliTextures() {
  const size = 256;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d")!;

  cCtx.fillStyle = "#c98a1e";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);

  // Crinkle facets
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const w = 10 + Math.random() * 28;
    const h = 8 + Math.random() * 24;
    const shade = Math.random();
    cCtx.save();
    cCtx.translate(x, y);
    cCtx.rotate(Math.random() * Math.PI);
    cCtx.fillStyle =
      shade > 0.55
        ? `rgba(255, 222, 120, ${0.14 + Math.random() * 0.2})`
        : `rgba(110, 62, 8, ${0.15 + Math.random() * 0.2})`;
    cCtx.beginPath();
    cCtx.moveTo(-w / 2, 0);
    cCtx.lineTo(0, -h / 2);
    cCtx.lineTo(w / 2, 0);
    cCtx.lineTo(0, h / 2);
    cCtx.closePath();
    cCtx.fill();
    cCtx.restore();

    bCtx.save();
    bCtx.translate(x, y);
    bCtx.rotate(Math.random() * Math.PI);
    const v = Math.floor(70 + shade * 155);
    bCtx.fillStyle = `rgba(${v},${v},${v},0.42)`;
    bCtx.fillRect(-w / 2, -h / 2, w, h);
    bCtx.restore();
  }

  // Kapton tape seam lines
  cCtx.strokeStyle = "rgba(95, 52, 6, 0.55)";
  cCtx.lineWidth = 2;
  for (let y = 64; y < size; y += 64) {
    cCtx.beginPath();
    cCtx.moveTo(0, y);
    cCtx.lineTo(size, y);
    cCtx.stroke();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

/** Generate a realistic photovoltaic solar cell array texture. */
function createSolarCellTexture() {
  const w = 256;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Dark carbon substrate
  ctx.fillStyle = "#080f1e";
  ctx.fillRect(0, 0, w, h);

  const cols = 4;
  const rows = 6;
  const pad = 4;
  const cellW = (w - pad * (cols + 1)) / cols;
  const cellH = (h - pad * (rows + 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = pad + c * (cellW + pad);
      const y = pad + r * (cellH + pad);

      const grad = ctx.createLinearGradient(x, y, x + cellW, y + cellH);
      grad.addColorStop(0, "#0d2b6b");
      grad.addColorStop(0.5, "#143d8f");
      grad.addColorStop(1, "#0a2154");
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, cellW, cellH);

      // Fine silver busbars
      ctx.strokeStyle = "rgba(186, 214, 255, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + cellW * 0.33, y);
      ctx.lineTo(x + cellW * 0.33, y + cellH);
      ctx.moveTo(x + cellW * 0.66, y);
      ctx.lineTo(x + cellW * 0.66, y + cellH);
      ctx.stroke();

      // Subtle cell border
      ctx.strokeStyle = "rgba(148, 197, 255, 0.4)";
      ctx.lineWidth = 0.8;
      ctx.strokeRect(x, y, cellW, cellH);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Realistic 3D Orbital Satellite:
 * - Crinkled gold Kapton MLI bus, carbon longerons, thermal radiators, star trackers,
 *   RCS thruster pods, optical Earth-observation payload, and tripod parabolic dish.
 * - Dual 3-segment hinged solar wings that unfold smoothly when entering view and
 *   reset closed when scrolled out of view.
 * - Aspect-aware camera framing + ResizeObserver so it always fits the card size.
 */
export function Satellite3DCanvas() {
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
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);

    const updateSize = () => {
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 240);
      const aspect = w / h;
      camera.aspect = aspect;
      // Pull camera back on narrower cards so full 45-deg wingspan fits cleanly
      const dist = aspect < 1.15 ? 5.2 / Math.max(aspect / 1.15, 0.62) : 5.2;
      camera.position.set(0.2, dist * 0.22, dist);
      camera.lookAt(0, 0.02, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    updateSize();

    // Realistic orbital lighting: harsh solar key + cool Earthshine + subtle space fill
    scene.add(new THREE.AmbientLight(0x94a3b8, 0.55));

    const sunLight = new THREE.DirectionalLight(0xfffcf0, 3.2);
    sunLight.position.set(6, 7, 5);
    scene.add(sunLight);

    const earthShine = new THREE.DirectionalLight(0x38bdf8, 1.7);
    earthShine.position.set(-5, -6, 3);
    scene.add(earthShine);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.25);
    rimLight.position.set(-4, 4, -6);
    scene.add(rimLight);

    // Deep-space starfield (transparent canvas over aesthetic watermark)
    const starCount = 150;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 18;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      starPos[i * 3 + 2] = -4 - Math.random() * 14;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xf1f5f9,
      size: 0.045,
      transparent: true,
      opacity: 0.78,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Procedural Materials
    const mli = createGoldMliTextures();
    const goldMliMat = new THREE.MeshStandardMaterial({
      map: mli.map,
      bumpMap: mli.bumpMap,
      bumpScale: 0.025,
      metalness: 0.86,
      roughness: 0.3,
    });

    const solarTex = createSolarCellTexture();
    const solarPanelMat = new THREE.MeshStandardMaterial({
      map: solarTex,
      metalness: 0.75,
      roughness: 0.18,
    });

    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0x161e2e,
      metalness: 0.6,
      roughness: 0.42,
    });

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.9,
      roughness: 0.25,
    });

    const radiatorMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.35,
      roughness: 0.38,
    });

    const dishMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.2,
      roughness: 0.45,
      side: THREE.DoubleSide,
    });

    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x0284c7,
      emissiveIntensity: 0.65,
      metalness: 0.95,
      roughness: 0.08,
    });

    const beaconMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });

    const satellite = new THREE.Group();
    scene.add(satellite);

    // 1. Main Octagonal Gold MLI Bus + Carbon Corner Longerons
    const bus = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.92, 8), goldMliMat);
    satellite.add(bus);

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.96, 0.045), carbonMat);
      rib.position.set(Math.cos(angle) * 0.47, 0, Math.sin(angle) * 0.47);
      rib.rotation.y = -angle;
      satellite.add(rib);
    }

    // Upper & Lower Structural Adapter Rings
    const topRing = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 16), carbonMat);
    topRing.position.y = 0.47;
    satellite.add(topRing);

    const botRing = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.5, 0.14, 16), carbonMat);
    botRing.position.y = -0.5;
    satellite.add(botRing);

    // Thermal Radiator Louvers on front/back faces
    const radiatorFront = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 0.03), radiatorMat);
    radiatorFront.position.set(0, -0.22, 0.46);
    satellite.add(radiatorFront);

    // 2. Optical Earth-Observation Payload + Star Trackers
    const opticalBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.17, 0.26, 24),
      carbonMat,
    );
    opticalBarrel.rotation.x = Math.PI / 2;
    opticalBarrel.position.set(0, 0.14, 0.52);
    satellite.add(opticalBarrel);

    const opticalRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.15, 0.015, 10, 24),
      titaniumMat,
    );
    opticalRing.position.set(0, 0.14, 0.65);
    satellite.add(opticalRing);

    const opticalLens = new THREE.Mesh(new THREE.CircleGeometry(0.13, 24), lensMat);
    opticalLens.position.set(0, 0.14, 0.652);
    satellite.add(opticalLens);

    // Angled Star Tracker Baffles
    [-1, 1].forEach((side) => {
      const tracker = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.038, 0.16, 14),
        carbonMat,
      );
      tracker.position.set(side * 0.28, 0.36, 0.34);
      tracker.rotation.set(-0.55, 0, side * -0.45);
      satellite.add(tracker);
    });

    // 3. Aft Hall-Effect Ion Thruster + RCS Pods
    const thrusterBell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.21, 0.22, 20, 1, true),
      titaniumMat,
    );
    thrusterBell.position.y = -0.66;
    satellite.add(thrusterBell);

    const thrusterPlasma = new THREE.Mesh(
      new THREE.CircleGeometry(0.13, 20),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.7,
        side: THREE.DoubleSide,
      }),
    );
    thrusterPlasma.rotation.x = Math.PI / 2;
    thrusterPlasma.position.y = -0.73;
    satellite.add(thrusterPlasma);

    // Telemetry Beacon LEDs
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), beaconMat);
    beacon.position.set(0.32, 0.52, 0.28);
    satellite.add(beacon);

    // 4. Gimbaled High-Gain Parabolic Dish with Tripod Feed Struts
    const dishGroup = new THREE.Group();
    dishGroup.position.set(0, 0.52, 0);
    satellite.add(dishGroup);

    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, 0.2, 12), titaniumMat);
    mast.position.y = 0.1;
    dishGroup.add(mast);

    const dishProfile = [
      new THREE.Vector2(0.02, 0.0),
      new THREE.Vector2(0.14, 0.025),
      new THREE.Vector2(0.28, 0.085),
      new THREE.Vector2(0.4, 0.19),
    ];
    const dishMesh = new THREE.Mesh(new THREE.LatheGeometry(dishProfile, 32), dishMat);
    dishMesh.position.y = 0.19;
    dishGroup.add(dishMesh);

    const subReflector = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.03, 0.06, 12),
      carbonMat,
    );
    subReflector.position.y = 0.45;
    dishGroup.add(subReflector);

    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 6), titaniumMat);
      strut.position.set(Math.cos(a) * 0.18, 0.37, Math.sin(a) * 0.18);
      strut.lookAt(0, 0.45, 0);
      strut.rotateX(Math.PI / 2);
      dishGroup.add(strut);
    }

    // 5. Dual 3-Segment Hinged Solar Wings with A-Frame Yoke
    const buildSolarWing = (dir: -1 | 1) => {
      const root = new THREE.Group();
      root.position.set(dir * 0.48, 0.02, 0);
      satellite.add(root);

      // A-frame deployment yoke
      const yokeA = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.28, 8), titaniumMat);
      yokeA.rotation.z = Math.PI / 2;
      yokeA.rotation.y = 0.32 * dir;
      yokeA.position.set(dir * 0.13, 0, 0.08);
      root.add(yokeA);

      const yokeB = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.28, 8), titaniumMat);
      yokeB.rotation.z = Math.PI / 2;
      yokeB.rotation.y = -0.32 * dir;
      yokeB.position.set(dir * 0.13, 0, -0.08);
      root.add(yokeB);

      const segW = 0.56;
      const segD = 0.58;

      const makePanel = () => {
        const seg = new THREE.Group();
        const frame = new THREE.Mesh(new THREE.BoxGeometry(segW, 0.024, segD), carbonMat);
        frame.position.x = dir * (segW / 2);
        seg.add(frame);

        const cells = new THREE.Mesh(
          new THREE.BoxGeometry(segW - 0.03, 0.028, segD - 0.03),
          solarPanelMat,
        );
        cells.position.x = dir * (segW / 2);
        seg.add(cells);

        const hinge = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.02, 0.14, 10),
          titaniumMat,
        );
        hinge.rotation.x = Math.PI / 2;
        hinge.position.x = dir * segW;
        seg.add(hinge);

        return seg;
      };

      const innerPivot = new THREE.Group();
      innerPivot.position.x = dir * 0.24;
      root.add(innerPivot);
      innerPivot.add(makePanel());

      const midPivot = new THREE.Group();
      midPivot.position.x = dir * segW;
      innerPivot.add(midPivot);
      midPivot.add(makePanel());

      const outerPivot = new THREE.Group();
      outerPivot.position.x = dir * segW;
      midPivot.add(outerPivot);
      outerPivot.add(makePanel());

      return { root, innerPivot, midPivot, outerPivot };
    };

    const leftWing = buildSolarWing(-1);
    const rightWing = buildSolarWing(1);

    let inView = false;
    let deployRaw = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.15 },
    );
    observer.observe(container);

    const resizeObs = new ResizeObserver(updateSize);
    resizeObs.observe(container);
    window.addEventListener("resize", updateSize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      // Open wings smoothly when visible; close smoothly when scrolled out of view
      const targetDeploy = inView ? 1 : 0;
      const speed = inView ? 0.48 : 0.9;
      if (deployRaw < targetDeploy) {
        deployRaw = Math.min(1, deployRaw + dt * speed);
      } else if (deployRaw > targetDeploy) {
        deployRaw = Math.max(0, deployRaw - dt * speed);
      }

      if (!inView && deployRaw <= 0.001) return;

      // Two-stage mechanical deployment:
      // Stage 1 (0 -> 0.45): Boom swings out from stowed vertical position
      // Stage 2 (0.25 -> 1.0): Accordion solar panels unfold smoothly
      const boomT = easeInOutCubic(deployRaw / 0.48);
      const foldT = easeInOutCubic((deployRaw - 0.22) / 0.78);

      leftWing.root.rotation.z = lerp(-1.45, 0, boomT);
      leftWing.midPivot.rotation.z = lerp(Math.PI * 0.94, 0, foldT);
      leftWing.outerPivot.rotation.z = lerp(-Math.PI * 0.94, 0, foldT);

      rightWing.root.rotation.z = lerp(1.45, 0, boomT);
      rightWing.midPivot.rotation.z = lerp(-Math.PI * 0.94, 0, foldT);
      rightWing.outerPivot.rotation.z = lerp(Math.PI * 0.94, 0, foldT);

      // Subtle solar-tracking pitch oscillation once deployed
      const trackPitch = Math.sin(t * 0.42) * 0.09 * foldT;
      leftWing.root.rotation.x = trackPitch;
      rightWing.root.rotation.x = trackPitch;

      // Realistic zero-G orbital drift & 45-degree north-south diagonal attitude
      satellite.position.y = Math.sin(t * 0.72) * 0.08;
      satellite.position.x = Math.cos(t * 0.45) * 0.04;
      satellite.rotation.x = 0.24 + Math.sin(t * 0.52) * 0.045;
      satellite.rotation.y = -0.26 + Math.sin(t * 0.35) * 0.14;
      satellite.rotation.z = -Math.PI / 4 + Math.cos(t * 0.44) * 0.04;

      // Parabolic dish gimbal scan
      dishGroup.rotation.y = Math.sin(t * 0.65) * 0.34;
      dishGroup.rotation.x = 0.1 + Math.cos(t * 0.48) * 0.09;

      // Beacon & ion thruster subtle pulse
      const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 4.5));
      beaconMat.color.setRGB(0.2 * pulse, 0.9 * pulse, 0.6 * pulse);
      stars.rotation.y = t * 0.012;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      resizeObs.disconnect();
      window.removeEventListener("resize", updateSize);
      mli.map.dispose();
      mli.bumpMap.dispose();
      solarTex.dispose();
      scene.traverse((obj) => {
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.LineSegments ||
          obj instanceof THREE.Points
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
      <div className="flex h-full min-h-[280px] w-full items-center justify-center rounded-2xl border border-slate-700/50 bg-[#050A18] font-[var(--font-mono)] text-xs text-sky-300">
        3D ORBITAL SATELLITE // SOLAR ARRAY TELEMETRY
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Orbital Satellite with deploying solar wings"
      className="relative z-10 h-full min-h-[340px] w-full overflow-hidden"
    />
  );
}
