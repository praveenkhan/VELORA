export function scrollToSection(targetId) {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  const behavior = prefersReducedMotion ? 'auto' : 'smooth'

  if (!targetId || targetId === 'home') {
    window.scrollTo({ top: 0, behavior })
    return
  }

  const target = document.getElementById(targetId)
  if (target) {
    target.scrollIntoView({ behavior, block: 'start' })
  }
}
