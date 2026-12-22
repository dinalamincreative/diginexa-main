import { initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// Firebase কনফিগ কোডে বসানো নেই।
//  • প্রোডাকশন: Cloudflare Pages Secret → functions/firebase-config.js → GET /firebase-config
//  • লোকাল dev: .env.local এর VITE_FIREBASE_* (গিটে যাবে না)
async function loadConfig() {
  if (import.meta.env.DEV && import.meta.env.VITE_FIREBASE_API_KEY) {
    const e = import.meta.env
    return {
      apiKey: e.VITE_FIREBASE_API_KEY, authDomain: e.VITE_FIREBASE_AUTH_DOMAIN, projectId: e.VITE_FIREBASE_PROJECT_ID,
      storageBucket: e.VITE_FIREBASE_STORAGE_BUCKET, messagingSenderId: e.VITE_FIREBASE_MESSAGING_SENDER_ID, appId: e.VITE_FIREBASE_APP_ID
    }
  }
  const r = await fetch('/firebase-config', { cache: 'no-store' })
  const data = await r.json().catch(() => ({}))
  if (!r.ok || !data.apiKey) {
    const err = new Error(data.missing ? 'Cloudflare Secret সেট করা নেই: ' + data.missing.join(', ') : 'Firebase config লোড হয়নি (' + r.status + ')')
    throw err
  }
  return data
}

let cfg
try { cfg = await loadConfig() } catch (e) {
  document.body.innerHTML = '<div style="font-family:sans-serif;padding:24px;text-align:center;color:#b91c1c">⚠️ ' + e.message + '</div>'
  throw e
}

export const firebaseConfig = cfg
export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const authReady = new Promise(res => {
  const off = onAuthStateChanged(auth, () => { off(); res() })
})
