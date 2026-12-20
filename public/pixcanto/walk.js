const pose = document.querySelector('.pose')
const toggle = document.querySelector('.toggle')
const frames = document.querySelector('.frames')
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
let current = 1
let timer
let playing = !reduceMotion.matches
function show(i) {
  current = i
  pose.style.backgroundPosition = (i * 20) + '% 0'
  Array.from(frames.children).forEach((button, index) => {
    button.setAttribute('aria-pressed', String(index === i))
  })
}
function playback(on) {
  clearInterval(timer)
  playing = on
  if (on && !document.hidden) timer = setInterval(() => show((current + 1) % 6), 125)
  toggle.setAttribute('aria-label', on ? 'Pause walk' : 'Play walk')
  toggle.classList.toggle('playing', on)
}
for (let i = 0; i < 6; i++) {
  const thumb = document.createElement('button')
  thumb.style.backgroundPosition = (i * 20) + '% 0'
  thumb.setAttribute('aria-label', 'Walk frame ' + (i + 1))
  thumb.onclick = () => {
    playback(false)
    show(i)
  }
  frames.append(thumb)
}
toggle.onclick = () => playback(!playing)
document.addEventListener('visibilitychange', () => playback(playing))
reduceMotion.addEventListener('change', () => playback(false))
show(current)
playback(playing)
document.querySelector('.bar').hidden = false

const sample = document.querySelector('.sample img')
const previews = [
  ['puppet.png','Puppet pins on the scarf in PixCanto'],
  ['lattice.png','Lattice grid over the scarf on frame 4'],
  ['effects.png','Layer FX preview with a tinted scarf and one-pixel outline'],
]
document.querySelectorAll('.options details').forEach((item, i) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return
    sample.src = previews[i][0]
    sample.alt = previews[i][1]
  })
})
