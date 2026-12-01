export default defineNuxtPlugin(() => {
  if (typeof window === 'undefined') {
    return
  }

  const media = window.matchMedia('(prefers-reduced-motion: reduce)')

  function syncMotionClass() {
    document.documentElement.classList.toggle('motion-on', !media.matches)
  }

  syncMotionClass()
  media.addEventListener('change', syncMotionClass)
})
