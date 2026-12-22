import { createApp } from 'vue'
import Swal from 'sweetalert2'
import confetti from 'canvas-confetti'
import App from './App.vue'
import css from './app.css?inline'
import head from './head.json'
import legacy from './legacy.generated.js'
import { installFirebaseApi, initSession } from './firebase/boot.js'

const d = document

// ---------- <head> (সবকিছু JS থেকে) ----------
d.documentElement.lang = 'en'
const meta0 = d.createElement('meta'); meta0.setAttribute('charset', 'utf-8'); d.head.appendChild(meta0)
head.meta.forEach(([tag, attrs]) => {
  const el = d.createElement(tag)
  for (const k in attrs) el.setAttribute(k, attrs[k])
  d.head.appendChild(el)
})
d.title = head.title
if (head.ld) {
  const s = d.createElement('script'); s.type = 'application/ld+json'; s.textContent = head.ld; d.head.appendChild(s)
}
const style = d.createElement('style'); style.textContent = css; d.head.appendChild(style)

// ---------- বাইরের স্ক্রিপ্ট লোডার ----------
const loadScript = (src, wait = 6000) => new Promise(res => {
  const s = d.createElement('script')
  s.src = src; s.async = false
  const done = () => res()
  s.onload = done; s.onerror = done
  d.head.appendChild(s)
  setTimeout(done, wait)
})

async function boot() {
  // Tailwind CDN, Lordicon, Telegram WebApp (আগের মতোই head স্ক্রিপ্ট)
  await Promise.all(head.headScripts
    .filter(src => !src.includes('sweetalert2'))
    .map(src => loadScript(src)))
  installFirebaseApi()
  window.Swal = Swal
  window.confetti = confetti

  // ---------- Vue মাউন্ট ----------
  const mount = d.createElement('div')
  mount.id = 'app'
  mount.style.display = 'contents'
  d.body.appendChild(mount)
  createApp(App).mount(mount)

  await initSession()

  // ---------- লেগেসি লজিক (আগের ক্রমেই চলবে) ----------
  const queued = []
  const docAdd = d.addEventListener
  const winAdd = window.addEventListener
  d.addEventListener = function (type, fn, opts) {
    if (type === 'DOMContentLoaded' && d.readyState !== 'loading') { queued.push([d, type, fn]); return }
    return docAdd.call(this, type, fn, opts)
  }
  window.addEventListener = function (type, fn, opts) {
    if (type === 'load' && d.readyState === 'complete') { queued.push([window, type, fn]); return }
    return winAdd.call(this, type, fn, opts)
  }

  for (const item of head.seq) {
    if (item.t === 'js') {
      const s = d.createElement('script')
      s.textContent = legacy[item.v]
      d.head.appendChild(s)
      s.remove()
    } else if (item.v.includes('translate.google.com')) {
      const s = d.createElement('script'); s.src = item.v; s.async = false; d.head.appendChild(s)
    }
    // canvas-confetti এখন বান্ডেলের ভেতরেই আছে
  }

  d.addEventListener = docAdd
  window.addEventListener = winAdd
  queued.forEach(([t, type, fn]) => {
    try { fn.call(t, new Event(type)) } catch (e) { console.error(e) }
  })
}
boot()
