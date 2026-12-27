// 첫 화면의 강의실 그림: 원본 한 대가 40대에 보내고, 한 대가 실패했다가 다시 받는다. 설명용이라 실제 시간과 다르다.
(() => {
  const en = document.documentElement.lang === 'en', lab = document.getElementById('lab'), say = document.getElementById('say'), box = document.getElementById('seats')
  if (!lab || !say || !box) return
  const COUNT = 40, WEAK = 11, still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const keys = Object.fromEntries([...lab.querySelectorAll('[data-do]')].map((b) => [b.dataset.do, b]))
  const text = en ? {
    ready: 'The source PC is ready. The other 40 are waiting on the network.',
    send: 'Sending. PCs that already have a part pass it on to the others.',
    fail: 'PC 12 could not write to its disk. The other 39 go on.',
    again: 'PC 12 is trying again by itself.',
    done: 'All 40 are done. Each has its own name and IP address.',
    cut: (n) => `PC ${n} lost power. The others go on.`, back: (n) => `PC ${n} is on again and starts over.`,
  } : {
    ready: '원본 PC가 준비됐습니다. 나머지 40대는 랜으로 켜져 기다리고 있습니다.',
    send: '보내고 있습니다. 먼저 받은 PC가 다른 PC에 나눠 줍니다.',
    fail: '12번이 디스크에 쓰지 못했습니다. 나머지 39대는 계속 받습니다.',
    again: '12번이 스스로 다시 받습니다.',
    done: '40대가 모두 끝났습니다. PC마다 이름과 IP도 들어갔습니다.',
    cut: (n) => `${n}번의 전원이 꺼졌습니다. 다른 PC는 계속 받습니다.`, back: (n) => `${n}번을 다시 켰습니다. 처음부터 받습니다.`,
  }
  const seats = Array.from({ length: COUNT }, (_, i) => { const node = document.createElement('i'); node.textContent = i + 1; box.append(node); return { node, i } })
  let timer = 0, failed = false, cut = false
  const paint = (seat) => { seat.node.dataset.s = seat.state; seat.node.style.setProperty('--p', `${seat.p}%`) }
  const setActive = (active) => {
    for (const name in keys) keys[name].setAttribute('aria-selected', name === active ? 'true' : 'false')
  }
  const enable = (...names) => { for (const name in keys) keys[name].disabled = !names.includes(name) }
  const reset = () => {
    clearInterval(timer); timer = 0; failed = false; cut = false
    for (const seat of seats) { Object.assign(seat, { state: 'wait', p: 0, hold: 0, speed: 1.5 + ((seat.i * 7) % 11) * .09 }); paint(seat) }
    enable('start'); setActive('start'); say.textContent = text.ready
  }
  const victim = () => seats.filter((one) => one.state === 'get' && one.i !== WEAK && one.p < 80)[7]
  const step = () => {
    for (const seat of seats) {
      if (seat.hold > 0) {
        if (--seat.hold === 0) { seat.state = 'get'; say.textContent = seat.off ? text.back(seat.i + 1) : text.again; seat.off = false; paint(seat) }
        continue
      }
      if (seat.state !== 'get') continue
      seat.p = Math.min(100, seat.p + seat.speed)
      if (seat.i === WEAK && !failed && seat.p > 46) { failed = true; Object.assign(seat, { state: 'fault', p: 0, hold: 26 }); say.textContent = text.fail }
      if (seat.p === 100) seat.state = 'on'
      paint(seat)
    }
    if (seats.every((seat) => seat.state === 'on')) { clearInterval(timer); timer = 0; enable('reset'); setActive('reset'); say.textContent = text.done }
    else keys.cut.disabled = cut || !victim()
  }
  const acts = {
    start() {
      enable('cut', 'reset'); setActive('start'); say.textContent = text.send
      if (still) { for (const seat of seats) { seat.state = 'on'; seat.p = 100; paint(seat) } enable('reset'); setActive('reset'); say.textContent = text.done; return }
      for (const seat of seats) { seat.state = 'get'; paint(seat) }
      timer = setInterval(step, 90)
    },
    cut() {
      const seat = victim()
      if (!seat) return
      Object.assign(seat, { state: 'fault', p: 0, hold: 22, off: true, speed: seat.speed * 1.5 }); paint(seat); cut = true
      keys.cut.disabled = true; setActive('cut'); say.textContent = text.cut(seat.i + 1)
    },
    reset,
  }
  for (const name in keys) keys[name].addEventListener('click', acts[name])
  reset()
  // 들어오면 한 번 저절로 시작한다. 먼저 누른 사람이 있으면 건너뛴다.
  setTimeout(() => timer || seats.some((seat) => seat.state !== 'wait') || acts.start(), 1200)
})()
