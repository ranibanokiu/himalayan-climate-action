---
name: motion-experience
description: >-
  Implement purposeful smooth scrolling, GSAP ScrollTrigger storytelling,
  Three.js / React Three Fiber 3D glacier visuals, mountain parallax, and
  accessible Framer Motion transitions with full prefers-reduced-motion support.
---

# Motion Experience Skill

Use this skill when implementing 3D scenes, scroll-triggered storytelling, parallax layers, or interactive transitions.

## Engineering Guidelines

1. **Purposeful, Performant Motion:**
   - Use **Three.js / React Three Fiber** for atmospheric 3D floating ice particles, drifting snow mist, and subtle glacier depth in the hero (`dpr={[1, 1.5]}`, lightweight `BufferGeometry`, no heavy post-processing shaders).
   - Use **GSAP + ScrollTrigger** for scroll-scrubbed mountain parallax, glacial progress lines, and documentary section reveals. Always wrap in `gsap.context()` inside `useEffect` and call `ctx.revert()` on unmount.
   - Use **Framer Motion** for card hover elevation, interactive tab/accordion transitions, and staggered entrance reveals (`viewport={{ once: true, amount: 0.2 }}`).
2. **Strict Reduced-Motion Accessibility:**
   - Check `window.matchMedia('(prefers-reduced-motion: reduce)')` via `useReducedMotion()`.
   - When enabled: freeze or simplify Three.js particle animation, skip GSAP parallax scrubbing, and render Framer Motion reveals immediately without translation.
3. **GPU-Composited Properties Only:**
   - Animate `transform` and `opacity`; avoid animating layout properties (`top`, `left`, `width`, `height`) to maintain 60fps.
