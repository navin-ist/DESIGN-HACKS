import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "../../hooks/useReducedMotion";

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

/**
 * Procedural Burj Khalifa champagne-silver aluminum & sky-reflective glass facade texture.
 */
function createBurjCladdingTexture() {
  const w = 128;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  const skyGrad = ctx.createLinearGradient(0, 0, w, h);
  skyGrad.addColorStop(0, "#94a3b8");
  skyGrad.addColorStop(0.45, "#475569");
  skyGrad.addColorStop(1, "#1e293b");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Vertical stainless-steel tubular fins
  for (let x = 0; x < w; x += 6) {
    ctx.fillStyle = "rgba(241, 245, 249, 0.42)";
    ctx.fillRect(x, 0, 1.5, h);
  }

  // Horizontal aluminum spandrel bands + subtle warm interior lights
  for (let y = 0; y < h; y += 10) {
    ctx.fillStyle = "rgba(226, 232, 240, 0.35)";
    ctx.fillRect(0, y, w, 1.5);

    if (Math.random() > 0.45) {
      ctx.fillStyle =
        Math.random() > 0.5
          ? "rgba(254, 240, 138, 0.28)"
          : "rgba(186, 230, 253, 0.25)";
      ctx.fillRect(0, y + 2, w, 5);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Photorealistic 3D Burj Khalifa Supertall Tower:
 * - 24 spiraling Y-shaped clustered tubular setbacks (no cartoon wireframes)
 * - Champagne-silver aluminum fins & reflective sky-glass cladding
 * - Sculpted podium plaza, reflecting pool, observation deck glow & needle spire
 * - Fast tier-by-tier upward construction when entering view
 */
export function BurjKhalifaCardCanvas() {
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
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);

    const updateSize = () => {
      const w = Math.max(container.clientWidth, 200);
      const h = Math.max(container.clientHeight, 240);
      const aspect = w / h;
      camera.aspect = aspect;
      const dist = aspect < 1.25 ? 7.6 / Math.max(aspect / 1.25, 0.65) : 7.6;
      camera.position.set(0, dist * 0.28, dist);
      camera.lookAt(0, 2.35, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    updateSize();

    // Golden-hour sunlight + cool twilight sky reflection
    scene.add(new THREE.AmbientLight(0xcbd5e1, 0.55));
    const goldenSun = new THREE.DirectionalLight(0xfff4d6, 3.1);
    goldenSun.position.set(5, 8, 5);
    scene.add(goldenSun);

    const twilightFill = new THREE.DirectionalLight(0x60a5fa, 1.55);
    twilightFill.position.set(-5, 5, 3);
    scene.add(twilightFill);

    const plazaGlow = new THREE.PointLight(0xf59e0b, 2.0, 8);
    plazaGlow.position.set(0.8, 0.4, 1.8);
    scene.add(plazaGlow);

    const root = new THREE.Group();
    scene.add(root);

    // Dubai-style Sculpted Podium & Reflecting Pool Base
    const poolMat = new THREE.MeshStandardMaterial({
      color: 0x071426,
      metalness: 0.94,
      roughness: 0.08,
    });
    const pool = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.38, 0.12, 56), poolMat);
    pool.position.y = -0.06;
    root.add(pool);

    const plazaRim = new THREE.Mesh(
      new THREE.TorusGeometry(2.26, 0.022, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.55 }),
    );
    plazaRim.rotation.x = Math.PI / 2;
    plazaRim.position.y = 0.01;
    root.add(plazaRim);

    // Cladding & Metal Materials
    const claddingTex = createBurjCladdingTexture();
    const glassCladdingMat = new THREE.MeshStandardMaterial({
      map: claddingTex,
      color: 0xdbeafe,
      metalness: 0.92,
      roughness: 0.14,
      emissive: 0x0f172a,
      emissiveIntensity: 0.25,
    });

    const champagneSteelMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.16,
    });

    const deckLightMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.85,
    });

    interface Tier {
      group: THREE.Group;
      threshold: number;
    }
    const tiers: Tier[] = [];

    // 24 Finely-Stepped Spiraling Y-Wing Tubular Lobes (real Burj Khalifa silhouette)
    const numTiers = 24;
    let currentY = 0;

    for (let i = 0; i < numTiers; i++) {
      const tierGroup = new THREE.Group();
      const tNorm = i / numTiers;
      const tierH = 0.21 - tNorm * 0.045;
      // Exponential-like graceful taper matching Burj Khalifa's real profile
      const baseSpread = 1.05 * Math.pow(1 - tNorm * 0.86, 1.25);

      // Central hexagonal core
      const coreR = Math.max(0.045, baseSpread * 0.34);
      const core = new THREE.Mesh(
        new THREE.CylinderGeometry(coreR * 0.96, coreR, tierH, 12),
        glassCladdingMat,
      );
      core.position.y = currentY + tierH / 2;
      tierGroup.add(core);

      // Three Y-wings: each wing is a cluster of 2 overlapping cylindrical lobes
      for (let w = 0; w < 3; w++) {
        // Spiraling setback drops one wing lobe at upper levels
        if (i > 14 && w === 2) continue;
        if (i > 19 && w === 1) continue;

        const angle = (w * Math.PI * 2) / 3 + i * 0.025;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);

        const innerR = Math.max(0.035, baseSpread * 0.28);
        const innerDist = baseSpread * 0.36;
        const innerLobe = new THREE.Mesh(
          new THREE.CylinderGeometry(innerR * 0.96, innerR, tierH, 14),
          glassCladdingMat,
        );
        innerLobe.position.set(
          cosA * innerDist,
          currentY + tierH / 2,
          sinA * innerDist,
        );
        tierGroup.add(innerLobe);

        if (i < 18) {
          const outerR = Math.max(0.028, baseSpread * 0.22);
          const outerDist = baseSpread * 0.68;
          const outerLobe = new THREE.Mesh(
            new THREE.CylinderGeometry(outerR * 0.95, outerR, tierH, 14),
            glassCladdingMat,
          );
          outerLobe.position.set(
            cosA * outerDist,
            currentY + tierH / 2,
            sinA * outerDist,
          );
          tierGroup.add(outerLobe);
        }
      }

      // Subtle warm observation deck ring ("At The Top")
      if (i === 12 || i === 18) {
        const ring = new THREE.Mesh(
          new THREE.CylinderGeometry(baseSpread * 0.44, baseSpread * 0.44, 0.016, 20),
          deckLightMat,
        );
        ring.position.y = currentY + tierH;
        tierGroup.add(ring);
      }

      tierGroup.scale.y = 0.001;
      root.add(tierGroup);
      tiers.push({ group: tierGroup, threshold: i / (numTiers + 1) });
      currentY += tierH;
    }

    // Needle-thin Telescoping Stainless-Steel Spire + Aviation Strobe
    const spireGroup = new THREE.Group();
    const spireH = 1.35;
    const spire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.005, 0.034, spireH, 12),
      champagneSteelMat,
    );
    spire.position.y = currentY + spireH / 2;
    spireGroup.add(spire);

    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xfef08a }),
    );
    beacon.position.y = currentY + spireH + 0.02;
    spireGroup.add(beacon);

    spireGroup.scale.y = 0.001;
    root.add(spireGroup);
    tiers.push({ group: spireGroup, threshold: numTiers / (numTiers + 1) });

    let inView = false;
    let buildProgress = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.12 },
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

      if (inView && buildProgress < 1) {
        buildProgress = Math.min(1, buildProgress + dt * 0.9);
      } else if (!inView && buildProgress > 0) {
        buildProgress = Math.max(0, buildProgress - dt * 1.4);
      }

      if (!inView && buildProgress <= 0.001) return;

      tiers.forEach(({ group, threshold }) => {
        const local = easeOutCubic((buildProgress - threshold) / 0.14);
        group.scale.y = Math.max(0.001, local);
        group.visible = local > 0.01;
      });

      root.rotation.y = t * 0.28;
      beacon.visible = buildProgress > 0.92 && Math.sin(t * 6) > -0.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      resizeObs.disconnect();
      window.removeEventListener("resize", updateSize);
      claddingTex.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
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
      <div className="flex h-44 w-full items-center justify-center rounded-2xl border border-amber-400/25 bg-[#050A18] font-[var(--font-mono)] text-xs text-amber-300">
        SUPERTALL TOWER // STRUCTURAL DESIGN
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-amber-400/25 bg-gradient-to-b from-[#070E22] via-[#050A18] to-[#03060F]">
      <div
        ref={containerRef}
        aria-label="Photorealistic fast-constructing 3D Burj Khalifa supertall tower"
        className="h-64 w-full"
      />
    </div>
  );
}
