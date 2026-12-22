import { signOut } from 'firebase/auth'
import { auth, authReady } from './index.js'
import { handleApi, ensureUserDoc } from './api.js'

export function installFirebaseApi() {
  const realFetch = window.fetch.bind(window)
  window.fetch = async (input, init = {}) => {
    const raw = typeof input === 'string' ? input : (input && input.url) || ''
    if (!/^\/api\//.test(raw)) return realFetch(input, init)
    const u = new URL(raw, location.origin)
    const method = (init.method || 'GET').toUpperCase()
    let body = init.body
    if (typeof body === 'string') { try { body = JSON.parse(body) } catch (e) { } }
    const q = Object.fromEntries(u.searchParams.entries())
    const send = (status, data) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } })
    try { return send(200, await handleApi(method, u.pathname, q, body || {})) }
    catch (e) {
      if (!e.status) console.error('[firebase-api]', u.pathname, e)
      return send(e.status || 500, { success: false, valid: false, error: e.message || 'Server error' })
    }
  }

  // লগআউট: পুরনো কোড tg_token মুছলে Firebase থেকেও সাইন-আউট
  const rawRemove = Storage.prototype.removeItem
  Storage.prototype.removeItem = function (k) {
    if (this === localStorage && k === 'tg_token' && auth.currentUser) signOut(auth).catch(() => { })
    return rawRemove.call(this, k)
  }
  window.__rawRemove = rawRemove
}

// লেগেসি কোড চলার আগে সেশন টোকেন ঠিক করে দেয়
export async function initSession() {
  await authReady
  const fb = auth.currentUser
  if (fb) {
    try {
      const u = await ensureUserDoc(fb)
      localStorage.setItem('tg_token', 'firebase'); localStorage.setItem('diginexa_token', 'firebase'); localStorage.setItem('diginexa_tgId', u.tgId)
    } catch (e) { console.error(e) }
  } else {
    ['tg_token', 'diginexa_token', 'diginexa_tgId'].forEach(k => window.__rawRemove.call(localStorage, k))
  }
}
