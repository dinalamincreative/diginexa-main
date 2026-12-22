// Cloudflare Pages Function  →  GET /firebase-config
// Firebase কনফিগ কোডে নেই; Cloudflare Pages এর Secrets থেকে রানটাইমে পড়া হয়।
const KEYS = {
  apiKey: 'FIREBASE_API_KEY',
  authDomain: 'FIREBASE_AUTH_DOMAIN',
  projectId: 'FIREBASE_PROJECT_ID',
  storageBucket: 'FIREBASE_STORAGE_BUCKET',
  messagingSenderId: 'FIREBASE_MESSAGING_SENDER_ID',
  appId: 'FIREBASE_APP_ID'
}

export async function onRequestGet({ env }) {
  const cfg = {}, missing = []
  for (const [field, secret] of Object.entries(KEYS)) {
    const v = env[secret]
    if (v) cfg[field] = String(v).trim(); else missing.push(secret)
  }
  const headers = { 'Cache-Control': 'no-store', 'Content-Type': 'application/json' }
  if (missing.length) return new Response(JSON.stringify({ error: 'Missing secrets', missing }), { status: 500, headers })
  return new Response(JSON.stringify(cfg), { headers })
}
