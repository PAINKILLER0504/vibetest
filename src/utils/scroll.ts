const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

function animateScrollTo(targetY: number, duration: number): void {
  const startY = window.scrollY
  const distance = targetY - startY
  if (Math.abs(distance) < 1) return
  const start = performance.now()
  const step = (now: number): void => {
    const t = Math.min(1, (now - start) / duration)
    window.scrollTo(0, startY + distance * easeInOutCubic(t))
    if (t < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

/** 平滑滚动到某个 section，自动减去 sticky 顶栏高度 */
export function scrollToSection(id: string): void {
  const el = document.getElementById(id)
  if (!el) return
  const header = document.querySelector<HTMLElement>('.site-header')
  const offset = header ? header.offsetHeight + 18 : 80
  const targetY = el.getBoundingClientRect().top + window.scrollY - offset
  animateScrollTo(targetY, 520)
}

export function scrollToTop(): void {
  animateScrollTo(0, 420)
}
