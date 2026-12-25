// Q&A 찾기와 공개 질문 목록. 자바스크립트가 없어도 질문과 답은 모두 읽을 수 있다.
const en = document.documentElement.lang === 'en'
const items = [...document.querySelectorAll('.qa details')], find = document.getElementById('find'), count = document.getElementById('count'), none = document.getElementById('none')

find.closest('.find').hidden = false
find.addEventListener('input', () => {
  const words = find.value.toLowerCase().split(/\s+/).filter(Boolean)
  let shown = 0
  for (const item of items) {
    item.hidden = !words.every((word) => item.textContent.toLowerCase().includes(word))
    if (!item.hidden) shown++
  }
  for (const group of document.querySelectorAll('.qa > section')) group.hidden = !group.querySelector('details:not([hidden])')
  none.hidden = shown > 0
  count.textContent = !words.length ? '' : en ? `${shown} found` : `${shown}개 찾음`
})

/** 주소에 질문이 적혀 있으면 그 질문을 펼친다. */
function open() {
  const item = document.getElementById(decodeURIComponent(location.hash.slice(1)))
  if (item?.tagName === 'DETAILS') { item.open = true; item.scrollIntoView() }
}
addEventListener('hashchange', open)
open()

const list = document.getElementById('public'), state = document.getElementById('public-state')
try {
  const response = await fetch('https://api.github.com/repos/Chunwol/labclone/issues?labels=question&state=all&per_page=20', { headers: { Accept: 'application/vnd.github+json' } })
  if (!response.ok) throw new Error(response.status)
  const questions = (await response.json()).filter((issue) => !issue.pull_request)
  for (const issue of questions) {
    const link = document.createElement('a'), note = document.createElement('span'), line = document.createElement('li')
    link.href = `https://github.com/Chunwol/labclone/issues/${Number(issue.number)}`
    link.textContent = issue.title
    note.textContent = `${new Date(issue.created_at).toLocaleDateString(en ? 'en' : 'ko')}, ${issue.state === 'closed' ? (en ? 'answered' : '답변 완료') : issue.comments ? (en ? `${issue.comments} replies` : `댓글 ${issue.comments}개`) : (en ? 'waiting for an answer' : '답변 대기')}`
    line.append(link, note)
    list.append(line)
  }
  list.hidden = !questions.length
  if (!questions.length) state.textContent = en ? 'No public questions yet.' : '아직 올라온 질문이 없습니다.'
} catch { /* 목록을 받지 못하면 GitHub 링크를 그대로 둔다. */ }
