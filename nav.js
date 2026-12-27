// Toggle hairline separation on the sticky header once scrolled past y = 0.
(() => {
  const header = document.querySelector('header.top')
  if (!header) return
  const sync = () => header.classList.toggle('scrolled', scrollY > 8)
  addEventListener('scroll', sync, { passive: true })
  sync()
})()
