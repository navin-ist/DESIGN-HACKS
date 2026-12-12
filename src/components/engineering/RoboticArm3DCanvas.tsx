import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { useReducedMotion } from "../../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Scene 2 — Embedded Real-Time 3D Industrial Robotic Arm:
 * - Articulated 6-axis robotic arm (rotating base, shoulder/elbow circular joints,
 *   hydraulic piston, dual-finger gripper, brushed aluminium & dark titanium PBR)
 * - Progressive blueprint wireframe -> solid metallic transition via GSAP ScrollTrigger
 * - Pauses rendering automatically when scrolled out of view
 */
export function RoboticArm3DCanvas() {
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

    const w = container.clientWidth || 520;
    const h = container.clientHeight || 390;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 60);
    camera.position.set(3.2, 2.2, 5.4);
    camera.lookAt(0, 0.7, 0);

    // Studio Lighting
    scene.add(new THREE.AmbientLight(0x94a3b8, 0.6));
    const key = new THREE.DirectionalLight(0xf8fafc, 2.4);
    key.position.set(5, 8, 5);
    scene.add(key);

    const blueRim = new THREE.DirectionalLight(0x3b82f6, 1.8);
    blueRim.position.set(-5, 3, -4);
    scene.add(blueRim);

    const orangeRim = new THREE.PointLight(0xf97316, 1.4, 12);
    orangeRim.position.set(2.5, 2.0, 2.8);
    scene.add(orangeRim);

    // Materials
    const darkMetal = new THREE.MeshStandardMaterial({
      color: 0x161f30,
      metalness: 0.85,
      roughness: 0.32,
      transparent: true,
      opacity: 0.35,
    });
    const brushedAlum = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.92,
      roughness: 0.22,
      transparent: true,
      opacity: 0.35,
    });
    const orangeCap = new THREE.MeshStandardMaterial({
      color: 0xea580c,
      metalness: 0.45,
      roughness: 0.35,
      transparent: true,
      opacity: 0.65,
    });
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.8,
    });

    const addPart = (
      parent: THREE.Object3D,
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      pos: [number, number, number] = [0, 0, 0],
      rot: [number, number, number] = [0, 0, 0],
    ) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(...pos);
      m.rotation.set(...rot);
      parent.add(m);
      const wire = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), wireMat);
      wire.position.set(...pos);
      wire.rotation.set(...rot);
      parent.add(wire);
    };

    const grid = new THREE.GridHelper(10, 20, 0x3b82f6, 0x0f1e36);
    grid.position.y = -1.1;
    scene.add(grid);

    const root = new THREE.Group();
    root.position.set(0, -1.1, 0);
    scene.add(root);

    addPart(root, new THREE.CylinderGeometry(1.15, 1.32, 0.28, 32), darkMetal, [0, 0.14, 0]);

    const waist = new THREE.Group();
    waist.position.y = 0.28;
    root.add(waist);
    addPart(waist, new THREE.CylinderGeometry(0.75, 0.85, 0.46, 24), brushedAlum, [0, 0.23, 0]);

    const shoulder = new THREE.Group();
    shoulder.position.y = 0.56;
    waist.add(shoulder);
    addPart(shoulder, new THREE.CylinderGeometry(0.36, 0.36, 0.86, 24), darkMetal, [0, 0, 0], [Math.PI / 2, 0, 0]);
    addPart(shoulder, new THREE.CylinderGeometry(0.22, 0.22, 0.92, 20), orangeCap, [0, 0, 0], [Math.PI / 2, 0, 0]);
    addPart(shoulder, new THREE.BoxGeometry(0.16, 1.8, 0.34), brushedAlum, [-0.14, 0.92, 0]);
    addPart(shoulder, new THREE.BoxGeometry(0.16, 1.8, 0.34), brushedAlum, [0.14, 0.92, 0]);

    // Hydraulic piston
    const anchor = new THREE.Object3D();
    anchor.position.set(0.55, 0.16, 0);
    waist.add(anchor);
    const target = new THREE.Object3D();
    target.position.set(0.3, 0.9, 0);
    shoulder.add(target);
    const pistonBarrel = new THREE.Group();
    waist.add(pistonBarrel);
    addPart(pistonBarrel, new THREE.CylinderGeometry(0.09, 0.09, 0.8, 14), darkMetal, [0, 0.4, 0]);

    const elbow = new THREE.Group();
    elbow.position.y = 1.82;
    shoulder.add(elbow);
    addPart(elbow, new THREE.CylinderGeometry(0.28, 0.28, 0.66, 22), darkMetal, [0, 0, 0], [Math.PI / 2, 0, 0]);
    addPart(elbow, new THREE.CylinderGeometry(0.17, 0.17, 0.72, 18), orangeCap, [0, 0, 0], [Math.PI / 2, 0, 0]);
    addPart(elbow, new THREE.CylinderGeometry(0.15, 0.2, 1.48, 16), brushedAlum, [0, 0.74, 0]);

    const wrist = new THREE.Group();
    wrist.position.y = 1.5;
    elbow.add(wrist);
    addPart(wrist, new THREE.CylinderGeometry(0.2, 0.22, 0.26, 18), darkMetal, [0, 0.12, 0]);

    const leftF = new THREE.Group();
    leftF.position.set(-0.15, 0.28, 0);
    wrist.add(leftF);
    addPart(leftF, new THREE.BoxGeometry(0.06, 0.36, 0.12), brushedAlum, [0, 0.18, 0]);

    const rightF = new THREE.Group();
    rightF.position.set(0.15, 0.28, 0);
    wrist.add(rightF);
    addPart(rightF, new THREE.BoxGeometry(0.06, 0.36, 0.12), brushedAlum, [0, 0.18, 0]);

    const scrollState = { progress: 0 };
    const st = gsap.to(scrollState, {
      progress: 1,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top 88%",
        end: "top 22%",
        scrub: 0.2,
      },
    });

    let inView = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const onResize = () => {
      const nw = container.clientWidth || 520;
      const nh = container.clientHeight || 390;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    const worldA = new THREE.Vector3();
    const worldB = new THREE.Vector3();
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!inView || document.hidden) return;

      const t = clock.getElapsedTime();
      const p = clamp01(scrollState.progress);

      const solid = clamp01(p / 0.38);
      darkMetal.opacity = lerp(0.32, 0.98, solid);
      brushedAlum.opacity = lerp(0.32, 0.98, solid);
      wireMat.opacity = lerp(0.82, 0.16, solid);

      waist.rotation.y = lerp(-0.85, 1.65, p) + Math.sin(t * 0.95) * 0.32;
      shoulder.rotation.z = lerp(0.42, -0.52, p) + Math.sin(t * 1.45) * 0.16;
      elbow.rotation.z = lerp(-1.1, 0.48, p) - Math.sin(t * 1.6 + 0.7) * 0.22;
      wrist.rotation.y = t * 1.25 + p * 1.8;

      const grip = 0.16 + Math.sin(t * 2.6) * 0.14;
      leftF.rotation.z = grip;
      rightF.rotation.z = -grip;

      anchor.getWorldPosition(worldA);
      target.getWorldPosition(worldB);
      pistonBarrel.position.copy(waist.worldToLocal(worldA.clone()));
      pistonBarrel.lookAt(worldB);
      pistonBarrel.rotateX(Math.PI / 2);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      st.scrollTrigger?.kill();
      st.kill();
      window.removeEventListener("resize", onResize);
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
      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl border border-blue-500/30 bg-[#050A18] font-[var(--font-mono)] text-xs text-blue-300">
        3D ROBOTIC ARM // CAD KINEMATICS
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Industrial Robotic Arm"
      className="relative h-full min-h-[340px] w-full overflow-hidden rounded-2xl border border-blue-500/30 bg-[#040814]"
    />
  );
}
