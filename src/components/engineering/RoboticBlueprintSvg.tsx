import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "../../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Progressive Robotic-Arm CAD Blueprint:
 * - Draws engineering lines progressively via GSAP ScrollTrigger strokeDashoffset
 *   (advances on scroll down, reverses cleanly on scroll up)
 * - Subtle horizontal scanning line & illuminated mechanical joints
 */
export function RoboticBlueprintSvg() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const paths = container.querySelectorAll<SVGGeometryElement>(".bp-draw");
    paths.forEach((p) => {
      const len = p.getTotalLength ? p.getTotalLength() : 280;
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 82%",
        end: "center 40%",
        scrub: 0.6,
      },
    });

    tl.to(paths, {
      strokeDashoffset: 0,
      stagger: 0.04,
      ease: "none",
    });

    const joints = container.querySelectorAll<SVGCircleElement>(".bp-joint");
    tl.fromTo(
      joints,
      { opacity: 0.25, scale: 0.8 },
      { opacity: 1, scale: 1.1, stagger: 0.05, transformOrigin: "center" },
      0.3,
    );

    const scanTween = scanLineRef.current
      ? gsap.fromTo(
          scanLineRef.current,
          { top: "6%" },
          {
            top: "92%",
            duration: 3.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
        )
      : null;

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
      scanTween?.kill();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-2xl border border-blue-500/30 bg-[#050A18] p-4 shadow-2xl sm:p-5"
    >
      {/* Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(96, 165, 250, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(96, 165, 250, 0.12) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Subtle Scanning Line */}
      {!reducedMotion && (
        <div
          ref={scanLineRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-blue-400/75 to-transparent shadow-[0_0_12px_rgba(96,165,250,0.65)]"
          style={{ top: "12%" }}
        />
      )}

      {/* Robotic Arm Technical SVG */}
      <svg
        viewBox="0 0 420 260"
        className="relative z-10 my-auto h-full w-full"
        fill="none"
        aria-label="Technical robotic arm blueprint"
      >
        {/* Dimension Construction Lines */}
        <line
          className="bp-draw"
          x1="40"
          y1="226"
          x2="380"
          y2="226"
          stroke="#60A5FA"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <line
          className="bp-draw"
          x1="60"
          y1="38"
          x2="60"
          y2="226"
          stroke="#60A5FA"
          strokeWidth="1"
          strokeOpacity="0.45"
        />

        {/* Pedestal Base */}
        <rect
          className="bp-draw"
          x="108"
          y="196"
          width="110"
          height="24"
          rx="3"
          stroke="#F8FAFC"
          strokeWidth="1.6"
        />
        <rect
          className="bp-draw"
          x="128"
          y="174"
          width="70"
          height="22"
          rx="2"
          stroke="#60A5FA"
          strokeWidth="1.6"
        />

        {/* Lower Arm Boom */}
        <path
          className="bp-draw"
          d="M150 174 L112 96 L136 86 L176 164 Z"
          stroke="#F8FAFC"
          strokeWidth="1.6"
        />
        {/* Hydraulic Piston */}
        <line
          className="bp-draw"
          x1="186"
          y1="176"
          x2="146"
          y2="112"
          stroke="#60A5FA"
          strokeWidth="2"
        />

        {/* Forearm Boom */}
        <path
          className="bp-draw"
          d="M124 88 L266 56 L272 76 L130 106 Z"
          stroke="#F8FAFC"
          strokeWidth="1.6"
        />

        {/* Wrist & Dual-Claw Gripper */}
        <rect
          className="bp-draw"
          x="270"
          y="54"
          width="28"
          height="24"
          rx="3"
          stroke="#60A5FA"
          strokeWidth="1.6"
        />
        <path
          className="bp-draw"
          d="M298 58 L334 46 L342 56 M298 74 L334 86 L342 76"
          stroke="#F8FAFC"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Precision Angular Arcs */}
        <circle
          className="bp-draw"
          cx="124"
          cy="94"
          r="34"
          stroke="#60A5FA"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Illuminated Mechanical Joints */}
        <circle
          className="bp-joint"
          cx="163"
          cy="170"
          r="8"
          fill="#3B82F6"
          fillOpacity="0.45"
          stroke="#F8FAFC"
          strokeWidth="1.6"
        />
        <circle
          className="bp-joint"
          cx="124"
          cy="94"
          r="9"
          fill="#8B5CF6"
          fillOpacity="0.5"
          stroke="#F8FAFC"
          strokeWidth="1.6"
        />
        <circle
          className="bp-joint"
          cx="276"
          cy="66"
          r="7"
          fill="#F97316"
          fillOpacity="0.55"
          stroke="#F8FAFC"
          strokeWidth="1.6"
        />
      </svg>
    </div>
  );
}
