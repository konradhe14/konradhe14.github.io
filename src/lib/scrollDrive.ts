// Shared, non-React scroll signal sampled once per frame by <ScrollDriver />
// (in HeroScene.tsx) and read by every scene/camera rig without re-sampling.
export const scrollState = { progress: 0, speed: 1 };

let lastScrollY = 0;
let energy = 0;
let reducedMotion: boolean | null = null;

export function prefersReducedMotion() {
  if (reducedMotion === null) {
    reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  return reducedMotion;
}

export function sampleScroll(delta: number) {
  const scrollY = window.scrollY;
  const rawVelocity = Math.abs(scrollY - lastScrollY);
  lastScrollY = scrollY;

  if (prefersReducedMotion()) {
    scrollState.progress = 0;
    scrollState.speed = 1;
    return;
  }

  energy = Math.max(energy * Math.exp(-delta * 1.5), Math.min(rawVelocity * 0.04, 2.5));

  const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  scrollState.progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
  scrollState.speed = 1 + energy;
}
