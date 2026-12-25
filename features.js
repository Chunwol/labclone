// 기능 찾기, 사진 크게 보기, 지금 보는 묶음 표시
const en = document.documentElement.lang === 'en'
const input = document.getElementById('find'), count = document.getElementById('count'), none = document.getElementById('none')
const items = [...document.querySelectorAll('.feature')].map((node) => ({ node, name: document.querySelector(`.plan a[href="#${node.id}"]`), text: `${node.closest('.group').querySelector('h2').textContent} ${node.textContent}`.toLowerCase() }))
const find = () => {
  const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  let shown = 0
  for (const { node, name, text } of items) {
    const hit = words.every((word) => text.includes(word))
    node.hidden = !hit; shown += hit
    if (words.length) name.dataset.hit = hit ? '1' : '0'; else delete name.dataset.hit
  }
  for (const group of document.querySelectorAll('.group')) group.hidden = !group.querySelector('.feature:not([hidden])')
  none.hidden = shown > 0
  count.textContent = en ? (words.length ? `${shown} found` : `${items.length} in all`) : words.length ? `${shown}개 찾음` : `모두 ${items.length}개`
}
input.closest('.find').hidden = false
input.addEventListener('input', find)
// 가려진 기능의 이름을 누르면 찾기를 비우고 그리로 간다.
for (const { node, name } of items) name.addEventListener('click', () => { if (node.hidden) { input.value = ''; find() } })
find()

const dialog = document.getElementById('viewer'), big = dialog.querySelector('img'), title = dialog.querySelector('p')
for (const button of document.querySelectorAll('.zoom')) button.addEventListener('click', () => {
  const small = button.querySelector('img')
  big.src = small.src; big.alt = small.alt; title.textContent = small.alt
  dialog.showModal()
})
dialog.querySelector('button').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close() })

const jumps = [...document.querySelectorAll('.jump a')], strip = document.querySelector('.jump')
const watch = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue
    for (const jump of jumps) {
      if (jump.hash !== `#${target.querySelector('h2').id}`) { jump.removeAttribute('aria-current'); continue }
      jump.setAttribute('aria-current', 'true'); strip.scrollLeft = jump.offsetLeft - 40
    }
  }
}, { rootMargin: '-30% 0px -65% 0px' })
document.querySelectorAll('.group').forEach((group) => watch.observe(group))
