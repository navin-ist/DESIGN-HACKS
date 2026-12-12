import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { useReducedMotion } from "../../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Draws crisp neon-etched engineering symbols matching the reference cube faces:
 * - Gear (amber/orange)
 * - City skyline (ice-blue / electric blue)
 * - Lightning bolt (violet/purple)
 * - Microchip (warm gold/amber)
 */
function createSymbolTexture(
  symbol: "gear" | "city" | "lightning" | "chip",
  strokeHex: string,
  glowHex: string,
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(size / 2, size / 2);

  const drawShape = () => {
    if (symbol === "gear") {
      const rOut = 136;
      const rIn = 98;
      const teeth = 10;
      ctx.beginPath();
      for (let i = 0; i < teeth * 2; i++) {
        const a = (i / (teeth * 2)) * Math.PI * 2;
        const r = i % 2 === 0 ? rOut : rIn;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.stroke();
    } else if (symbol === "city") {
      ctx.strokeRect(-132, -16, 46, 152);
      ctx.strokeRect(-76, -64, 48, 200);
      ctx.strokeRect(-18, -122, 60, 258);
      ctx.strokeRect(50, -56, 50, 192);
      ctx.strokeRect(108, 4, 36, 132);
      ctx.beginPath();
      ctx.moveTo(12, -122);
      ctx.lineTo(12, -166);
      ctx.stroke();
      ctx.lineWidth = 5;
      for (let y = -92; y <= 102; y += 32) {
        ctx.beginPath();
        ctx.moveTo(-4, y);
        ctx.lineTo(26, y);
        ctx.stroke();
      }
      for (let y = -34; y <= 102; y += 34) {
        ctx.beginPath();
        ctx.moveTo(-64, y);
        ctx.lineTo(-40, y);
        ctx.moveTo(64, y);
        ctx.lineTo(88, y);
        ctx.stroke();
      }
    } else if (symbol === "lightning") {
      ctx.beginPath();
      ctx.moveTo(30, -148);
      ctx.lineTo(-80, 14);
      ctx.lineTo(6, 14);
      ctx.lineTo(-34, 148);
      ctx.lineTo(84, -20);
      ctx.lineTo(0, -20);
      ctx.closePath();
      ctx.stroke();
    } else {
      ctx.strokeRect(-80, -80, 160, 160);
      ctx.strokeRect(-40, -40, 80, 80);
      for (let i = -2; i <= 2; i++) {
        const p = i * 28;
        ctx.beginPath();
        ctx.moveTo(p, -80);
        ctx.lineTo(p, -132);
        ctx.moveTo(p, 80);
        ctx.lineTo(p, 132);
        ctx.moveTo(-80, p);
        ctx.lineTo(-132, p);
        ctx.moveTo(80, p);
        ctx.lineTo(132, p);
        ctx.stroke();
      }
    }
  };

  ctx.strokeStyle = glowHex;
  ctx.shadowColor = glowHex;
  ctx.shadowBlur = 12;
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  drawShape();

  ctx.shadowBlur = 4;
  ctx.strokeStyle = strokeHex;
  ctx.lineWidth = 4.5;
  drawShape();

  ctx.restore();
  const tx = new THREE.CanvasTexture(canvas);
  tx.needsUpdate = true;
  return tx;
}

function createRockBumpTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = 70 + Math.floor(Math.random() * 145);
    img.data[i] = n;
    img.data[i + 1] = n;
    img.data[i + 2] = n;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tx = new THREE.CanvasTexture(canvas);
  tx.wrapS = THREE.RepeatWrapping;
  tx.wrapT = THREE.RepeatWrapping;
  tx.repeat.set(8, 5);
  tx.needsUpdate = true;
  return tx;
}

function createQuadrantGlassTexture(
  rgbaEdgeGlow: string,
  rgbaCornerTint: string,
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, size, size);

  // Smooth diagonal crystal tint (no oval blotch)
  const diag = ctx.createLinearGradient(0, 0, size, size);
  diag.addColorStop(0, rgbaCornerTint);
  diag.addColorStop(0.5, "rgba(0, 0, 0, 0)");
  diag.addColorStop(1, rgbaEdgeGlow);
  ctx.fillStyle = diag;
  ctx.fillRect(0, 0, size, size);

  // Subtle inner glass edge bevel highlight
  ctx.strokeStyle = rgbaEdgeGlow;
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, size - 6, size - 6);

  const tx = new THREE.CanvasTexture(canvas);
  tx.needsUpdate = true;
  return tx;
}

function createSoftGlowTexture(rgbaInner: string, rgbaMid: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    4,
    size / 2,
    size / 2,
    size / 2,
  );
  grad.addColorStop(0, rgbaInner);
  grad.addColorStop(0.42, rgbaMid);
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tx = new THREE.CanvasTexture(canvas);
  tx.needsUpdate = true;
  return tx;
}

function createBoxThunderBackingMaterial(
  darkTint: THREE.Color,
  thunderColor: THREE.Color,
  phaseOffset: number,
  uTimeRef: { value: number },
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: uTimeRef,
      uDarkTint: { value: darkTint },
      uThunderCol: { value: thunderColor },
      uPhase: { value: phaseOffset },
    },
    side: THREE.FrontSide,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uDarkTint;
      uniform vec3 uThunderCol;
      uniform float uPhase;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0; // [-1, 1] inside the box
        // Distance from center to nearest of the 4 box edges (0 at center, 1 at all 4 edges)
        float edgeDist = max(abs(p.x), abs(p.y));
        float angle = atan(p.y, p.x);

        // Slow thunder surge radiating OUTWARD from center (0) to all 4 box edges (1)
        float outward = sin((edgeDist - uTime * 0.42 + uPhase * 0.25) * 6.283185);
        float surge = pow(max(0.0, outward), 3.4);

        // Branching jagged lightning bolts radiating from center out to all 4 edges
        float bolt1 = 1.0 - smoothstep(0.0, 0.14, abs(sin(angle * 4.0 + sin(edgeDist * 10.0 - uTime * 3.2) * 0.8 + uPhase)));
        float bolt2 = 1.0 - smoothstep(0.0, 0.10, abs(cos(angle * 6.0 - sin(edgeDist * 14.0 + uTime * 2.4) * 0.7 - uPhase)));
        float bolts = max(bolt1, bolt2 * 0.85) * smoothstep(0.05, 0.98, edgeDist);

        float thunderGlow = surge * (0.3 + 0.7 * bolts);
        vec3 col = uDarkTint + uThunderCol * thunderGlow * 0.92;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

function createEdgeEnergyMaterial(
  colorA: THREE.Color,
  colorB: THREE.Color,
  phaseOffset: number,
  uTimeRef: { value: number },
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: uTimeRef,
      uColorA: { value: colorA },
      uColorB: { value: colorB },
      uPhase: { value: phaseOffset },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uPhase;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        // Slow thunder surge radiating OUTWARD from center (uv=0.5) to all ends (uv=0,1)
        float distFromCenter = abs(vUv.y - 0.5) * 2.0; // 0.0 at center -> 1.0 at ends
        float outwardWave = sin((distFromCenter - uTime * 0.45 + uPhase * 0.12) * 6.283185);
        float thunderSurge = pow(max(0.0, outwardWave), 3.6);
        float crackle = sin(vUv.y * 42.0 - uTime * 6.5 + uPhase * 2.0) * 0.5 + 0.5;
        float thunder = thunderSurge * (0.65 + 0.35 * crackle);

        float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 1.6);

        // Strictly each box's own colour (no generic colour mixing)
        vec3 baseCol = mix(uColorA, uColorB, 0.45 + 0.55 * thunderSurge);
        vec3 col = baseCol * (0.48 + 1.08 * thunder + 0.38 * fresnel);

        float alpha = 0.52 + 0.48 * max(thunder, fresnel * 0.75);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

function createOrbitalRingMaterial(
  colorPrimary: THREE.Color,
  colorSecondary: THREE.Color,
  speed: number,
  uTimeRef: { value: number },
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: uTimeRef,
      uPrimary: { value: colorPrimary },
      uSecondary: { value: colorSecondary },
      uSpeed: { value: speed },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uPrimary;
      uniform vec3 uSecondary;
      uniform float uSpeed;
      varying vec2 vUv;

      void main() {
        // Silky, continuous luminous orbital ribbon (no harsh dotted beads)
        float arc1 = sin(vUv.x * 6.283185 - uTime * uSpeed) * 0.5 + 0.5;
        float arc2 = sin(vUv.x * 12.56637 - uTime * (uSpeed * 1.4)) * 0.5 + 0.5;
        float ribbon = smoothstep(0.18, 0.95, arc1) * (0.72 + 0.28 * arc2);

        float radial = 1.0 - abs(vUv.y - 0.5) * 2.0;
        radial = pow(clamp(radial, 0.0, 1.0), 2.2);

        vec3 col = mix(uPrimary, uSecondary, arc1 * 0.7 + arc2 * 0.3);
        col += vec3(0.45, 0.62, 1.0) * pow(ribbon, 2.6) * 0.42;

        float alpha = radial * (0.14 + 0.78 * ribbon);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,
  });
}

/**
 * Exact Reference-Matched Hero 3D Scene:
 * - Isometric corner-on translucent glass cube with 4 clean illuminated quadrant faces
 *   (NO grid lines cutting across symbols):
 *   Top-Left: Amber Gear | Top-Right: Electric Blue City
 *   Bottom-Left: Violet Lightning | Bottom-Right: Gold Microchip
 * - Razor-thin colored & white-hot glass edges with animated liquid-plasma flow
 * - Two framed sweeping plasma orbital rings (orange-gold to violet) + sparks
 * - 3 soft translucent floating glass cubes + floating rock debris
 * - Jagged stratified dark charcoal mountain catching violet/blue rim light from the cube
 */
export function HeroCubeStage3D() {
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

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03050c, 0.04);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.38, 8.35);

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.44,
      0.42,
      0.68,
    );
    composer.addPass(bloomPass);

    // ── Cinematic Lighting ────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x334155, 0.45));

    const topKey = new THREE.DirectionalLight(0xcbd5e1, 0.78);
    topKey.position.set(2.5, 7.5, 5.5);
    scene.add(topKey);

    const violetLight = new THREE.PointLight(0x8b5cf6, 2.4, 12);
    violetLight.position.set(-0.2, 0.2, 3.2);
    scene.add(violetLight);

    const blueLight = new THREE.PointLight(0x38bdf8, 2.2, 12);
    blueLight.position.set(3.4, 2.0, 3.2);
    scene.add(blueLight);

    const amberLight = new THREE.PointLight(0xf59e0b, 2.1, 12);
    amberLight.position.set(2.1, -1.0, 2.6);
    scene.add(amberLight);

    // Orbiting ring light casting subtle moving coloured reflections onto glass & mountain
    const ringGlowLight = new THREE.PointLight(0x60a5fa, 1.8, 9);
    scene.add(ringGlowLight);

    // Strong rim light illuminating the jagged mountain ridges right below the cube
    const mountainRimLight = new THREE.PointLight(0x8b5cf6, 4.6, 12);
    mountainRimLight.position.set(1.75, -1.05, 1.8);
    scene.add(mountainRimLight);

    const mountainCoolRim = new THREE.PointLight(0x3b82f6, 3.6, 12);
    mountainCoolRim.position.set(-1.6, -1.2, 1.6);
    scene.add(mountainCoolRim);

    // Deep navy space blue-purple atmospheric nebula glow behind cube & mountain
    const nebulaTex = createSoftGlowTexture(
      "rgba(124, 58, 237, 0.42)",
      "rgba(37, 99, 235, 0.22)",
    );
    const nebulaSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: nebulaTex,
        transparent: true,
        depthWrite: false,
      }),
    );
    nebulaSprite.position.set(width < 768 ? 0 : 2.3, 0.92, -3.6);
    nebulaSprite.scale.set(12.5, 9.5, 1);
    scene.add(nebulaSprite);

    const horizonGlowTex = createSoftGlowTexture(
      "rgba(59, 130, 246, 0.28)",
      "rgba(139, 92, 246, 0.14)",
    );
    const horizonGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: horizonGlowTex,
        transparent: true,
        depthWrite: false,
      }),
    );
    horizonGlow.position.set(0.4, -1.35, -4.2);
    horizonGlow.scale.set(18, 6.5, 1);
    scene.add(horizonGlow);

    // ── Isometric 4-Quadrant Glass Cube Structure (Top-Right) ─────────────
    const cubeAnchor = new THREE.Group();
    const isMobInit = width < 768;
    cubeAnchor.position.set(isMobInit ? 0 : 2.3, isMobInit ? 0.85 : 0.92, 0);
    scene.add(cubeAnchor);

    const mainStructure = new THREE.Group();
    cubeAnchor.add(mainStructure);

    // ── Single Upright 3D Glass Cube (2 Perpendicular Front Faces) ────────
    const cubeSize = 1.98;
    const half = cubeSize * 0.5; // 0.99
    const panelH = half; // 0.99 height per stacked panel

    // Solid light-black interior (not transparent) so edges & logos pop crisply
    const coreGlassMat = new THREE.MeshStandardMaterial({
      color: 0x0d1018,
      emissive: 0x05070c,
      emissiveIntensity: 0.2,
      metalness: 0.28,
      roughness: 0.34,
      transparent: false,
      depthWrite: true,
    });
    const coreCube = new THREE.Mesh(
      new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize),
      coreGlassMat,
    );
    mainStructure.add(coreCube);

    // Per-box colours (diagonal Gold on 1st & 4th; Violet on 2nd; Blue on 3rd):
    // 1st Top-Left (Gear): Dark Gold | 2nd Bottom-Left (Lightning): Dark Violet
    // 3rd Top-Right (City): Dark Blue | 4th Bottom-Right (Microchip): Dark Gold
    const glowGearTex = createQuadrantGlassTexture(
      "rgba(146, 64, 14, 0.24)",
      "rgba(217, 119, 6, 0.38)",
    );
    const glowLightningTex = createQuadrantGlassTexture(
      "rgba(91, 33, 182, 0.26)",
      "rgba(124, 58, 237, 0.40)",
    );
    const glowCityTex = createQuadrantGlassTexture(
      "rgba(30, 58, 138, 0.26)",
      "rgba(37, 99, 235, 0.40)",
    );
    const glowChipTex = createQuadrantGlassTexture(
      "rgba(146, 64, 14, 0.24)",
      "rgba(217, 119, 6, 0.38)",
    );

    // Distinct illuminated logos per box matching each box's colour
    const texGear = createSymbolTexture("gear", "#fde68a", "#d97706");
    const texLightning = createSymbolTexture("lightning", "#ddd6fe", "#7c3aed");
    const texCity = createSymbolTexture("city", "#bfdbfe", "#2563eb");
    const texChip = createSymbolTexture("chip", "#fde68a", "#d97706");

    const addFacePanel = (
      symTex: THREE.CanvasTexture,
      glowTex: THREE.CanvasTexture,
      tintBlackHex: number,
      thunderHex: number,
      phaseIdx: number,
      pos: [number, number, number],
      glowPos: [number, number, number],
      rotY: number,
    ) => {
      // Box-colour-based deep dark black backing with inward thunder from all 4 edges to center
      const backPos: [number, number, number] = [
        glowPos[0] - (rotY === 0 ? 0 : 0.002),
        glowPos[1],
        glowPos[2] - (rotY === 0 ? 0.002 : 0),
      ];
      const tintBacking = new THREE.Mesh(
        new THREE.PlaneGeometry(cubeSize * 0.98, panelH * 0.98),
        createBoxThunderBackingMaterial(
          new THREE.Color(tintBlackHex),
          new THREE.Color(thunderHex),
          phaseIdx,
          sharedTimeUniform,
        ),
      );
      tintBacking.position.set(...backPos);
      tintBacking.rotation.y = rotY;
      mainStructure.add(tintBacking);

      const glassPane = new THREE.Mesh(
        new THREE.PlaneGeometry(cubeSize * 0.96, panelH * 0.94),
        new THREE.MeshBasicMaterial({
          map: glowTex,
          transparent: true,
          opacity: 0.28,
          blending: THREE.AdditiveBlending,
          side: THREE.FrontSide,
          depthWrite: false,
        }),
      );
      glassPane.position.set(...glowPos);
      glassPane.rotation.y = rotY;
      mainStructure.add(glassPane);

      const symPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(1.04, 0.92),
        new THREE.MeshBasicMaterial({
          map: symTex,
          transparent: true,
          opacity: 0.99,
          side: THREE.FrontSide,
          depthWrite: false,
        }),
      );
      symPlane.position.set(...pos);
      symPlane.rotation.y = rotY;
      mainStructure.add(symPlane);
    };

    const faceOff = half + 0.014;
    const glowOff = half + 0.004;
    const yOff = panelH * 0.5;
    const sharedTimeUniform = { value: 0 };

    // Left Visible Vertical Face (+Z, rotated -45 deg -> Front-Left):
    // 1st (Top-Left): Gold-tinted black + Gold thunder | 2nd (Bottom-Left): Violet-tinted black + Violet thunder
    addFacePanel(
      texGear,
      glowGearTex,
      0x140e05,
      0xd97706,
      0,
      [0, yOff, faceOff],
      [0, yOff, glowOff],
      0,
    );
    addFacePanel(
      texLightning,
      glowLightningTex,
      0x0e0719,
      0x7c3aed,
      1,
      [0, -yOff, faceOff],
      [0, -yOff, glowOff],
      0,
    );

    // Right Visible Vertical Face (+X, rotated -45 deg -> Front-Right):
    // 3rd (Top-Right): Blue-tinted black + Blue thunder | 4th (Bottom-Right): Gold-tinted black + Gold thunder
    addFacePanel(
      texCity,
      glowCityTex,
      0x070e1b,
      0x2563eb,
      2,
      [faceOff, yOff, 0],
      [glowOff, yOff, 0],
      Math.PI / 2,
    );
    addFacePanel(
      texChip,
      glowChipTex,
      0x140e05,
      0xd97706,
      3,
      [faceOff, -yOff, 0],
      [glowOff, -yOff, 0],
      Math.PI / 2,
    );

    // Subtle bottom smoked-glass rim glow (visible when tilted backward -22 deg)
    const bottomGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(cubeSize * 0.96, cubeSize * 0.96),
      new THREE.MeshBasicMaterial({
        map: glowLightningTex,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        depthWrite: false,
      }),
    );
    bottomGlow.position.set(0, -half - 0.003, 0);
    bottomGlow.rotation.x = Math.PI / 2;
    mainStructure.add(bottomGlow);

    // ── Exact Connected 12 Outer Edges + Central Front Vertical Corner ────
    const H = half;
    const L = cubeSize;

    const addPlasmaEdge = (
      length: number,
      pos: [number, number, number],
      rot: [number, number, number],
      colorHexA: number,
      colorHexB: number,
      phase: number,
      thickness = 0.056,
    ) => {
      // Square-profiled beveled glass frame bar matching the crystal cube reference
      const geo = new THREE.BoxGeometry(thickness, length, thickness, 1, 20, 1);
      const mat = createEdgeEnergyMaterial(
        new THREE.Color(colorHexA),
        new THREE.Color(colorHexB),
        phase,
        sharedTimeUniform,
      );
      const beam = new THREE.Mesh(geo, mat);
      beam.position.set(...pos);
      beam.rotation.set(...rot);
      mainStructure.add(beam);
    };

    let ei = 0;
    // Central front vertical corner (+X, +Z): matching each box's own colour
    addPlasmaEdge(H, [H, yOff, H], [0, 0, 0], 0x92400e, 0x1e40af, ei++, 0.062);
    addPlasmaEdge(H, [H, -yOff, H], [0, 0, 0], 0x5b21b6, 0xd97706, ei++, 0.062);

    // Far-left vertical edge (-X, +Z): Box 1 (Dark Gold) top, Box 2 (Dark Violet) bottom
    addPlasmaEdge(H, [-H, yOff, H], [0, 0, 0], 0x92400e, 0xd97706, ei++, 0.054);
    addPlasmaEdge(H, [-H, -yOff, H], [0, 0, 0], 0x5b21b6, 0x7c3aed, ei++, 0.054);

    // Far-right vertical edge (+X, -Z): Box 3 (Dark Blue) top, Box 4 (Dark Gold) bottom
    addPlasmaEdge(H, [H, yOff, -H], [0, 0, 0], 0x1e3a8a, 0x2563eb, ei++, 0.054);
    addPlasmaEdge(H, [H, -yOff, -H], [0, 0, 0], 0x92400e, 0xd97706, ei++, 0.054);

    // Back vertical edge (-X, -Z)
    addPlasmaEdge(L, [-H, 0, -H], [0, 0, 0], 0x4c1d95, 0x1e3a8a, ei++, 0.042);

    // Left face (+Z) horizontal bars: Box 1 (Dark Gold) & Box 2 (Dark Violet)
    addPlasmaEdge(L, [0, H, H], [0, 0, Math.PI / 2], 0x92400e, 0xd97706, ei++, 0.056);
    addPlasmaEdge(L, [0, 0.022, H], [0, 0, Math.PI / 2], 0x92400e, 0xd97706, ei++, 0.036);
    addPlasmaEdge(L, [0, -0.022, H], [0, 0, Math.PI / 2], 0x5b21b6, 0x7c3aed, ei++, 0.036);
    addPlasmaEdge(L, [0, -H, H], [0, 0, Math.PI / 2], 0x5b21b6, 0x7c3aed, ei++, 0.056);

    // Right face (+X) horizontal bars: Box 3 (Dark Blue) & Box 4 (Dark Gold)
    addPlasmaEdge(L, [H, H, 0], [Math.PI / 2, 0, 0], 0x1e3a8a, 0x2563eb, ei++, 0.056);
    addPlasmaEdge(L, [H, 0.022, 0], [Math.PI / 2, 0, 0], 0x1e3a8a, 0x2563eb, ei++, 0.036);
    addPlasmaEdge(L, [H, -0.022, 0], [Math.PI / 2, 0, 0], 0x92400e, 0xd97706, ei++, 0.036);
    addPlasmaEdge(L, [H, -H, 0], [Math.PI / 2, 0, 0], 0x92400e, 0xd97706, ei++, 0.056);

    // Top-back & bottom-back outer glass frame bars
    addPlasmaEdge(L, [-H, H, 0], [Math.PI / 2, 0, 0], 0x92400e, 0x5b21b6, ei++, 0.044);
    addPlasmaEdge(L, [0, H, -H], [0, 0, Math.PI / 2], 0x1e3a8a, 0x2563eb, ei++, 0.044);
    addPlasmaEdge(L, [-H, -H, 0], [Math.PI / 2, 0, 0], 0x5b21b6, 0x1e3a8a, ei++, 0.044);
    addPlasmaEdge(L, [0, -H, -H], [0, 0, Math.PI / 2], 0x92400e, 0x5b21b6, ei++, 0.044);

    // ── Sleek Aesthetic Purple & Blue Orbital Ribbons ─────────────────────
    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.set(1.18, -0.18, 0.28);
    cubeAnchor.add(orbitGroup);

    const ring1Radius = 2.48;
    const primaryRing = new THREE.Mesh(
      new THREE.TorusGeometry(ring1Radius, 0.022, 18, 180),
      createOrbitalRingMaterial(
        new THREE.Color(0x6d28d9),
        new THREE.Color(0x38bdf8),
        0.95,
        sharedTimeUniform,
      ),
    );
    primaryRing.scale.set(1.12, 0.56, 1);
    orbitGroup.add(primaryRing);

    const ring2Radius = 2.68;
    const secondaryRing = new THREE.Mesh(
      new THREE.TorusGeometry(ring2Radius, 0.015, 16, 180),
      createOrbitalRingMaterial(
        new THREE.Color(0x4f46e5),
        new THREE.Color(0x8b5cf6),
        -0.75,
        sharedTimeUniform,
      ),
    );
    secondaryRing.rotation.set(0.28, 0.16, 0.42);
    secondaryRing.scale.set(1.06, 0.6, 1);
    orbitGroup.add(secondaryRing);

    const ring3Radius = 2.84;
    const tertiaryRing = new THREE.Mesh(
      new THREE.TorusGeometry(ring3Radius, 0.01, 14, 180),
      createOrbitalRingMaterial(
        new THREE.Color(0x2563eb),
        new THREE.Color(0x7c3aed),
        0.65,
        sharedTimeUniform,
      ),
    );
    tertiaryRing.rotation.set(-0.22, 0.14, -0.34);
    tertiaryRing.scale.set(1.14, 0.54, 1);
    orbitGroup.add(tertiaryRing);

    // Subtle fine ambient motes along the orbital ribbon
    const sparkTex = createSoftGlowTexture(
      "rgba(186, 230, 253, 0.85)",
      "rgba(139, 92, 246, 0.35)",
    );
    const sparkCount = 48;
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkAngles = new Float32Array(sparkCount);
    for (let i = 0; i < sparkCount; i++) {
      sparkAngles[i] = (i / sparkCount) * Math.PI * 2;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
    const ringSparks = new THREE.Points(
      sparkGeo,
      new THREE.PointsMaterial({
        map: sparkTex,
        color: 0xa5b4fc,
        size: 0.075,
        transparent: true,
        opacity: 0.58,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    primaryRing.add(ringSparks);

    // ── Aesthetic Smoked-Glass Floating Mini Cubes in Space ───────────────
    const miniCubeConfigs: {
      pos: [number, number, number];
      size: number;
      color: number;
      edge: number;
      speed: number;
    }[] = [
      { pos: [-0.65, 0.42, -1.0], size: 0.36, color: 0x0f172a, edge: 0x38bdf8, speed: 0.36 },
      { pos: [4.75, 2.35, -2.0], size: 0.44, color: 0x1e1b4b, edge: 0xa855f7, speed: 0.3 },
      { pos: [-3.95, -1.45, -2.4], size: 0.3, color: 0x172554, edge: 0x60a5fa, speed: 0.26 },
      { pos: [0.35, 2.38, -2.6], size: 0.26, color: 0x1c1917, edge: 0xf59e0b, speed: 0.32 },
      { pos: [4.85, -1.05, -2.2], size: 0.28, color: 0x1e1b4b, edge: 0xc084fc, speed: 0.28 },
    ];
    const miniCubes: { group: THREE.Group; baseY: number; speed: number; idx: number }[] = [];
    miniCubeConfigs.forEach((mc, idx) => {
      const g = new THREE.Group();
      const boxGeo = new THREE.BoxGeometry(mc.size, mc.size, mc.size);
      const mesh = new THREE.Mesh(
        boxGeo,
        new THREE.MeshPhysicalMaterial({
          color: mc.color,
          emissive: mc.edge,
          emissiveIntensity: 0.14,
          roughness: 0.12,
          metalness: 0.25,
          clearcoat: 0.45,
          transparent: true,
          opacity: 0.46,
          depthWrite: false,
        }),
      );
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(boxGeo),
        new THREE.LineBasicMaterial({
          color: mc.edge,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
        }),
      );
      g.add(mesh);
      g.add(edges);
      g.position.set(...mc.pos);
      g.rotation.set(0.4 + idx * 0.5, 0.7 + idx * 0.4, 0.2);
      scene.add(g);
      miniCubes.push({ group: g, baseY: mc.pos[1], speed: mc.speed, idx });
    });

    // ── Multi-Colored Moving Stars & Cosmic Dust Particles ────────────────
    const starPalette = [
      new THREE.Color(0xf8fafc), // Crisp white
      new THREE.Color(0x60a5fa), // Electric blue
      new THREE.Color(0xc084fc), // Soft violet
      new THREE.Color(0xfbbf24), // Warm gold
      new THREE.Color(0x22d3ee), // Cyan
    ];

    const starCount = 740;
    const farStarPos = new Float32Array(starCount * 3);
    const farStarCol = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      if (i < 520) {
        farStarPos[i * 3] = (Math.random() - 0.5) * 30;
        farStarPos[i * 3 + 1] = -1.5 + Math.random() * 13;
        farStarPos[i * 3 + 2] = -9.5 + Math.random() * 5.0;
      } else {
        // Extra dense star cluster in the top-right sky above the mountain
        farStarPos[i * 3] = 1.2 + Math.random() * 12.5;
        farStarPos[i * 3 + 1] = 1.6 + Math.random() * 7.2;
        farStarPos[i * 3 + 2] = -9.2 + Math.random() * 5.2;
      }
      const c = starPalette[i % starPalette.length];
      farStarCol[i * 3] = c.r;
      farStarCol[i * 3 + 1] = c.g;
      farStarCol[i * 3 + 2] = c.b;
    }
    const farStarGeo = new THREE.BufferGeometry();
    farStarGeo.setAttribute("position", new THREE.BufferAttribute(farStarPos, 3));
    farStarGeo.setAttribute("color", new THREE.BufferAttribute(farStarCol, 3));
    const farStars = new THREE.Points(
      farStarGeo,
      new THREE.PointsMaterial({
        vertexColors: true,
        size: 0.05,
        transparent: true,
        opacity: 0.92,
      }),
    );
    scene.add(farStars);

    const dustCount = 220;
    const nearDustPos = new Float32Array(dustCount * 3);
    const nearDustCol = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      nearDustPos[i * 3] = (Math.random() - 0.5) * 18;
      nearDustPos[i * 3 + 1] = -2.8 + Math.random() * 7.8;
      nearDustPos[i * 3 + 2] = -4.2 + Math.random() * 4.8;
      const c = starPalette[(i * 2) % starPalette.length];
      nearDustCol[i * 3] = c.r;
      nearDustCol[i * 3 + 1] = c.g;
      nearDustCol[i * 3 + 2] = c.b;
    }
    const nearDustGeo = new THREE.BufferGeometry();
    nearDustGeo.setAttribute("position", new THREE.BufferAttribute(nearDustPos, 3));
    nearDustGeo.setAttribute("color", new THREE.BufferAttribute(nearDustCol, 3));
    const nearDust = new THREE.Points(
      nearDustGeo,
      new THREE.PointsMaterial({
        vertexColors: true,
        size: 0.038,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
      }),
    );
    scene.add(nearDust);

    // ── Jagged Stratified Dark Charcoal Rocky Mountain (Matching Reference) ─
    const rockBumpTex = createRockBumpTexture();
    const terrainGeo = new THREE.PlaneGeometry(32, 13, 88, 38);
    terrainGeo.rotateX(-Math.PI / 2);
    const posAttr = terrainGeo.attributes.position;
    const stoneColors = new Float32Array(posAttr.count * 3);

    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i);

      const rawRidge =
        Math.abs(Math.sin(vx * 0.42 + vz * 0.16)) * 1.25 +
        Math.abs(Math.cos(vx * 0.95 - vz * 0.58)) * 0.45;
      const stepped = Math.floor(rawRidge * 4.5) / 4.5 + (rawRidge % 0.22) * 0.55;
      const crag = Math.abs(Math.sin(vx * 2.1 + vz * 1.9)) * 0.2;
      const saddle = 1.0 - 0.22 * Math.exp(-Math.pow((vx - 1.56) / 2.2, 2));
      const y = (stepped + crag) * saddle;
      posAttr.setY(i, y);

      const shade = lerp(0.03, 0.13, clamp01(y / 1.65));
      stoneColors[i * 3] = shade;
      stoneColors[i * 3 + 1] = shade * 0.99;
      stoneColors[i * 3 + 2] = shade * 1.05;
    }
    terrainGeo.setAttribute("color", new THREE.BufferAttribute(stoneColors, 3));
    terrainGeo.computeVertexNormals();

    const terrain = new THREE.Mesh(
      terrainGeo,
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        bumpMap: rockBumpTex,
        bumpScale: 0.18,
        roughness: 0.85,
        metalness: 0.18,
        flatShading: true,
      }),
    );
    terrain.position.set(0, -3.08, -1.7);
    scene.add(terrain);

    // Floating jagged rock debris hovering near mountain flanks (18 varied rocks)
    const rockDebris: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];
    const debrisCoords: [number, number, number, number][] = [
      [-1.7, -1.75, -0.9, 0.09],
      [-1.1, -1.55, -0.6, 0.06],
      [4.1, -1.65, -1.0, 0.085],
      [4.6, -1.48, -1.2, 0.055],
      [-2.4, -1.95, -1.1, 0.07],
      [-3.1, -1.6, -1.4, 0.12],
      [-0.3, -1.85, -1.2, 0.065],
      [0.8, -1.62, -0.8, 0.05],
      [1.9, -1.78, -0.7, 0.07],
      [3.1, -1.52, -0.9, 0.095],
      [5.1, -1.72, -1.5, 0.13],
      [-4.2, -1.75, -1.6, 0.11],
      [2.4, -1.42, -1.3, 0.048],
      [-0.8, -1.38, -1.5, 0.052],
      [3.7, -1.92, -0.8, 0.065],
      [-2.8, -2.08, -0.7, 0.08],
      [1.3, -2.02, -0.9, 0.06],
      [4.4, -1.95, -0.6, 0.075],
    ];
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.92,
      metalness: 0.15,
      flatShading: true,
    });
    debrisCoords.forEach(([x, y, z, s], idx) => {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), rockMat);
      m.position.set(x, y, z);
      m.rotation.set(idx, idx * 0.7, idx * 0.4);
      scene.add(m);
      rockDebris.push({ mesh: m, baseY: y, phase: idx * 1.3 });
    });

    // Subtle cosmic mist wisps above mountain ridges
    const smokeTex = createSoftGlowTexture(
      "rgba(148, 163, 184, 0.16)",
      "rgba(71, 85, 105, 0.06)",
    );
    const smokeWisps: { sprite: THREE.Sprite; baseX: number; speed: number; phase: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: smokeTex,
          color: 0x94a3b8,
          transparent: true,
          opacity: 0.12,
          depthWrite: false,
        }),
      );
      const bx = -2.4 + i * 1.45;
      sp.position.set(bx, -2.18 + (i % 3) * 0.16, -1.5);
      sp.scale.set(3.6, 1.35, 1);
      scene.add(sp);
      smokeWisps.push({
        sprite: sp,
        baseX: bx,
        speed: 0.1 + (i % 3) * 0.04,
        phase: i * 1.1,
      });
    }

    // ── GSAP ScrollTrigger Parallax & Depth ───────────────────────────────
    const scrollState = { progress: 0 };
    const scrollTween = gsap.to(scrollState, {
      progress: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
      },
    });

    let isPaused = document.hidden;
    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
    const onPointerMove = (e: MouseEvent) => {
      pointer.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    const onVisibility = () => {
      isPaused = document.hidden;
    };
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
      bloomPass.setSize(w, h);
      cubeAnchor.position.x = w < 768 ? 0 : 2.3;
      cubeAnchor.position.y = w < 768 ? 0.85 : 0.92;
      nebulaSprite.position.x = w < 768 ? 0 : 2.3;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (isPaused) return;

      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.elapsedTime;
      const p = clamp01(scrollState.progress);

      sharedTimeUniform.value = t;

      // Smooth mouse-responsive parallax
      pointer.x = lerp(pointer.x, pointer.tx, 0.05);
      pointer.y = lerp(pointer.y, pointer.ty, 0.05);
      camera.position.x = pointer.x * 0.16;
      camera.position.y = 0.36 - pointer.y * 0.12;
      camera.lookAt(0, 0.25, 0);

      // Y: central vertical edge faces camera, X: gentler -0.24 rad pitch, Z: 0 deg
      // Subtle, restrained movement
      mainStructure.rotation.y =
        -Math.PI / 4 - (window.innerWidth < 768 ? 0 : 0.22) + Math.sin(t * 0.4) * 0.025 + pointer.x * 0.03;
      mainStructure.rotation.x = -0.24 + Math.sin(t * 0.48) * 0.018 + pointer.y * 0.02;
      mainStructure.rotation.z = 0;
      const breath = 1.0 + Math.sin(t * 0.85) * 0.008;
      mainStructure.scale.set(breath, breath, breath);

      cubeAnchor.position.y =
        (window.innerWidth < 768 ? 0.78 : 0.78) +
        Math.sin(t * 0.85) * 0.035 -
        p * 1.15;

      primaryRing.rotation.z += dt * 0.18;
      secondaryRing.rotation.z -= dt * 0.14;
      tertiaryRing.rotation.z += dt * 0.11;
      orbitGroup.rotation.y = Math.sin(t * 0.2) * 0.08;

      // Coordinated orbiting ring light casting reflections onto glass & mountain
      const ringLightAngle = t * 1.15;
      ringGlowLight.position.set(
        cubeAnchor.position.x + Math.cos(ringLightAngle) * 2.5,
        cubeAnchor.position.y + Math.sin(ringLightAngle) * 0.9,
        Math.sin(ringLightAngle) * 2.2,
      );
      ringGlowLight.color.setHSL((t * 0.08) % 1, 0.85, 0.6);

      const sPos = sparkGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < sparkCount; i++) {
        sparkAngles[i] += dt * (0.48 + (i % 5) * 0.09);
        const a = sparkAngles[i];
        const j = Math.sin(t * 3 + i) * 0.05;
        sPos.setXYZ(
          i,
          Math.cos(a) * (ring1Radius + j),
          Math.sin(a) * (ring1Radius + j),
          Math.sin(a * 3 + t) * 0.04,
        );
      }
      sPos.needsUpdate = true;

      for (const mc of miniCubes) {
        mc.group.rotation.x += dt * mc.speed * 0.5;
        mc.group.rotation.y += dt * mc.speed * 0.7;
        mc.group.position.y = mc.baseY + Math.sin(t * 0.9 + mc.idx * 1.7) * 0.12;
      }

      for (const rd of rockDebris) {
        rd.mesh.position.y = rd.baseY + Math.sin(t * 1.1 + rd.phase) * 0.08 - p * 0.4;
        rd.mesh.rotation.y += dt * 0.25;
      }

      farStars.rotation.y = t * 0.015 + p * 0.12;
      nearDust.rotation.y = t * 0.032 + p * 0.35;
      nearDust.position.y = Math.sin(t * 0.35) * 0.12;
      terrain.position.y = -3.08 - p * 0.45;

      for (const sw of smokeWisps) {
        sw.sprite.position.x = sw.baseX + Math.sin(t * sw.speed + sw.phase) * 0.85;
        sw.sprite.position.y = -2.18 + Math.cos(t * sw.speed * 0.7 + sw.phase) * 0.14 - p * 0.4;
      }

      const heroFade = p > 0.14 ? lerp(1, 0.14, clamp01((p - 0.14) / 0.18)) : 1;
      container.style.opacity = String(heroFade);

      composer.render();
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      scrollTween.scrollTrigger?.kill();
      scrollTween.kill();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);

      [
        texGear,
        texCity,
        texLightning,
        texChip,
        glowGearTex,
        glowCityTex,
        glowLightningTex,
        glowChipTex,
        rockBumpTex,
        nebulaTex,
        horizonGlowTex,
        smokeTex,
        sparkTex,
      ].forEach((tx) => tx.dispose());
      scene.traverse((obj) => {
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.LineSegments ||
          obj instanceof THREE.Points ||
          obj instanceof THREE.Sprite
        ) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material?.dispose();
        }
      });
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (reducedMotion || webglUnsupported) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-[#03050c] via-[#070b19] to-[#03050c]"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen overflow-hidden bg-gradient-to-b from-[#03050c] via-[#070b19] to-[#03050c]"
    />
  );
}
