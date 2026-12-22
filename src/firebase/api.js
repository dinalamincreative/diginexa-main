// পুরনো /api/* কলগুলো Firebase (Auth + Firestore) দিয়ে উত্তর দেয়। UI কোড অপরিবর্তিত।
// সতর্কতা: ব্যালেন্স/অর্ডার ক্লায়েন্ট থেকেই লেখা হয় (টেস্ট মোড) — আসল ব্যবসার জন্য Cloud Functions লাগবে।
import {
  collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, addDoc, query, where, orderBy, limit,
  runTransaction, increment, arrayUnion
} from 'firebase/firestore'
import { auth, db, authReady } from './index.js'
import { DEFAULT_SETTINGS, DEFAULT_PRODUCTS } from './defaults.js'

class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status } }
const fail = (status, msg) => { throw new HttpError(status, msg) }
const today = () => new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10)
const genId = p => p + Math.floor(100000 + Math.random() * 900000)
const num = v => Number(v) || 0

async function me() {
  await authReady
  if (!auth.currentUser) fail(401, 'Please login first')
  return auth.currentUser
}
const userRef = uid => doc(db, 'users', uid)

// ---------- ইউজার ডকুমেন্ট ----------
export async function ensureUserDoc(fb) {
  const ref = userRef(fb.uid)
  const snap = await getDoc(ref)
  if (snap.exists()) return snap.data()
  let tgId
  for (let i = 0; i < 5; i++) {
    tgId = String(Math.floor(100000000 + Math.random() * 900000000))
    const dup = await getDocs(query(collection(db, 'profiles'), where('tgId', '==', tgId), limit(1)))
    if (dup.empty) break
  }
  const parts = (fb.displayName || fb.email.split('@')[0]).trim().split(/\s+/)
  const u = {
    uid: fb.uid, tgId, email: fb.email || '', firstName: parts[0] || 'User', lastName: parts.slice(1).join(' '),
    username: (fb.email || 'user' + tgId).split('@')[0].toLowerCase().replace(/[^a-z0-9_]/g, ''),
    photoUrl: fb.photoURL || '', balance: 0, coins: 0, streak: 0, lastCheckinDate: '', pendingScratchCards: 0,
    referralStats: { referralBalance: 0, referralsCount: 0, referralsConversionCount: 0 }, referralEarnings: 0,
    rewardClaimed: false, rewardIgnored: false, discountCoupon: null, discountFixed: 0, couponUsed: false,
    usedCoupons: [], webNotifications: [], createdAt: Date.now()
  }
  await setDoc(ref, u)
  await setDoc(doc(db, 'profiles', fb.uid), {
    uid: fb.uid, tgId, firstName: u.firstName, lastName: u.lastName, username: u.username, photoUrl: u.photoUrl, referralEarnings: 0
  })
  return u
}
async function getUser(uid) {
  const s = await getDoc(userRef(uid)); if (!s.exists()) fail(404, 'User not found'); return s.data()
}

// ---------- ছবি → ছোট dataURL (Storage ছাড়াই) ----------
function fileToDataUrl(file, max, q) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file)
    img.onload = () => {
      const r = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas'); c.width = Math.round(img.width * r); c.height = Math.round(img.height * r)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url)
      res(c.toDataURL('image/jpeg', q))
    }
    img.onerror = () => rej(new Error('Invalid image')); img.src = url
  })
}

const sortDesc = (arr, k) => arr.sort((a, b) => num(b[k]) - num(a[k]))
const pickDocs = snap => snap.docs.map(d => ({ ...d.data(), id: d.data().id || d.id }))

async function loadSettings() {
  const s = await getDoc(doc(db, 'settings', 'app'))
  return s.exists() ? { ...DEFAULT_SETTINGS, ...s.data() } : DEFAULT_SETTINGS
}
async function loadProducts() {
  const snap = await getDocs(collection(db, 'products'))
  if (snap.empty) return DEFAULT_PRODUCTS
  return snap.docs.map(d => ({ ...d.data(), id: d.id, _id: d.id }))
}

// ---------- হ্যান্ডলার ----------
const routes = []
const on = (method, re, fn) => routes.push({ method, re, fn })

on('GET', /^\/api\/data$/, async () => {
  await authReady
  const [settings, products] = await Promise.all([loadSettings(), loadProducts()])
  const fb = auth.currentUser
  if (!fb) {
    if (localStorage.getItem('tg_token')) fail(401, 'Session expired')
    return { success: true, products, settings }
  }
  const uid = fb.uid
  const user = await ensureUserDoc(fb)
  const [o, t1, t2, w, st] = await Promise.all([
    getDocs(query(collection(db, 'orders'), where('uid', '==', uid))),
    getDocs(query(collection(db, 'transfers'), where('senderUid', '==', uid))),
    getDocs(query(collection(db, 'transfers'), where('receiverUid', '==', uid))),
    getDocs(query(collection(db, 'withdrawals'), where('uid', '==', uid))),
    getDocs(query(collection(db, 'stocks'), where('uid', '==', uid)))
  ])
  const transfers = [...pickDocs(t1), ...pickDocs(t2)]
  return {
    success: true, products, settings,
    user: { ...user, webNotifications: user.webNotifications || [] },
    orders: sortDesc(pickDocs(o), 'timestamp'), transfers: sortDesc(transfers, 'timestamp'),
    withdrawals: sortDesc(pickDocs(w), 'timestamp'), stocks: pickDocs(st), expiredVpnAlerts: []
  }
})

on('POST', /^\/api\/auth\/telegram$/, async () => {
  await authReady
  if (!auth.currentUser) fail(401, 'Please login with Google or Email')
  return { success: true, token: 'firebase', user: await ensureUserDoc(auth.currentUser) }
})

on('GET', /^\/api\/leaderboard$/, async () => {
  let leaderboard = []
  try {
    const s = await getDocs(query(collection(db, 'profiles'), orderBy('referralEarnings', 'desc'), limit(10)))
    leaderboard = s.docs.map(d => d.data()).filter(u => num(u.referralEarnings) > 0)
  } catch (e) { }
  return { success: true, enabled: true, leaderboard }
})

const mask = n => { n = (n || 'User').trim(); return n.slice(0, 2) + '***' }
async function feedItems(max) {
  try {
    const s = await getDocs(query(collection(db, 'feed'), orderBy('ts', 'desc'), limit(max)))
    return s.docs.map(d => ({ id: d.id, ...d.data() }))
  } catch (e) { return [] }
}
on('GET', /^\/api\/recent-transactions$/, async () => ({ success: true, transactions: await feedItems(20) }))
on('GET', /^\/api\/public-feed$/, async ({ query: q }) => {
  let feed = await feedItems(60)
  if (q.date) feed = feed.filter(f => (f.date || '').slice(0, 10) === q.date)
  return { success: true, feed }
})

on('GET', /^\/api\/users\/search$/, async ({ query: q }) => {
  await me()
  const term = (q.q || '').trim().toLowerCase(); if (!term) return { success: true, users: [] }
  for (const f of ['tgId', 'username']) {
    const s = await getDocs(query(collection(db, 'profiles'), where(f, '==', term), limit(5)))
    if (!s.empty) return { success: true, users: s.docs.map(d => { const u = d.data(); return { tgId: u.tgId, firstName: u.firstName, lastName: u.lastName, username: u.username, photoUrl: u.photoUrl } }) }
  }
  return { success: true, users: [] }
})

on('POST', /^\/api\/transfer$/, async ({ body }) => {
  const fb = await me()
  const amount = num(body.amount); if (amount <= 0) fail(400, 'Invalid amount')
  const rs = await getDocs(query(collection(db, 'profiles'), where('tgId', '==', String(body.receiverTgId)), limit(1)))
  if (rs.empty) fail(404, 'Receiver not found')
  const rUid = rs.docs[0].id; if (rUid === fb.uid) fail(400, 'You cannot send money to yourself')
  await runTransaction(db, async tx => {
    const s = await tx.get(userRef(fb.uid)), r = await tx.get(userRef(rUid))
    if (!s.exists() || !r.exists()) fail(404, 'User not found')
    if (num(s.data().balance) < amount) fail(400, 'Insufficient balance')
    tx.update(userRef(fb.uid), { balance: increment(-amount) })
    tx.update(userRef(rUid), { balance: increment(amount) })
    const su = s.data(), ru = r.data()
    tx.set(doc(collection(db, 'transfers')), {
      senderUid: fb.uid, receiverUid: rUid, senderTgId: su.tgId, receiverTgId: ru.tgId,
      senderName: (su.firstName + ' ' + (su.lastName || '')).trim(), receiverName: (ru.firstName + ' ' + (ru.lastName || '')).trim(),
      senderPhoto: su.photoUrl || '', receiverPhoto: ru.photoUrl || '', amount, timestamp: Date.now(), date: new Date().toISOString()
    })
  })
  return { success: true }
})

on('POST', /^\/api\/withdraw$/, async ({ body }) => {
  const fb = await me(); const amount = num(body.amount); if (amount <= 0) fail(400, 'Invalid amount')
  const isCash = body.type === 'cash'
  const out = await runTransaction(db, async tx => {
    const s = await tx.get(userRef(fb.uid)); const u = s.data()
    const rb = num(u.referralStats && u.referralStats.referralBalance)
    if (rb < amount) fail(400, 'Insufficient referral balance')
    const upd = { 'referralStats.referralBalance': rb - amount }
    if (!isCash) upd.balance = num(u.balance) + amount
    tx.update(userRef(fb.uid), upd)
    const wd = {
      id: genId('WD'), uid: fb.uid, amount, type: body.type, method: body.method || 'wallet', accountNumber: body.accountNumber || null,
      status: isCash ? 'Pending' : 'Completed', timestamp: Date.now(), date: new Date().toISOString()
    }
    tx.set(doc(db, 'withdrawals', wd.id), wd)
    return { wd, newRef: rb - amount, newBal: isCash ? undefined : num(u.balance) + amount }
  })
  return { success: true, message: isCash ? 'Withdraw request submitted' : 'Added to your wallet', newReferralBalance: out.newRef, newBalance: out.newBal, withdrawal: out.wd }
})

// ---------- অর্ডার ----------
async function allocateStock(item, qty) {
  const s = await getDocs(query(collection(db, 'stocks'), where('item', '==', item), where('status', '==', 'available'), limit(qty + 3)))
  return s.docs.map(d => d.id)
}
on('POST', /^\/api\/orders$/, async ({ body }) => {
  const fb = await me()
  const settings = await loadSettings()
  const price = num(body.price), qty = Math.max(1, num(body.quantity) || 1)
  const pm = (settings.paymentMethods || []).find(m => m.name === body.method)
  const isWallet = !!(pm && pm.isWallet)
  const isDeposit = body.category === 'deposit' || /add\s*money|deposit/i.test(body.item || '')
  const id = genId('DGN')
  const order = {
    id, uid: fb.uid, tgId: body.tgId || null, item: body.item, category: body.category || null, plan: body.plan || null,
    price, quantity: qty, method: body.method, trxId: body.trxId || null, status: 'Pending', timestamp: Date.now(),
    date: new Date().toISOString(), couponCode: body.couponCode || null, deliveryEmail: body.deliveryEmail || null
  }
  let stockIds = []
  if (!isDeposit && isWallet) stockIds = await allocateStock(body.item, qty)
  const allocated = []
  await runTransaction(db, async tx => {
    const reads = []
    for (const sid of stockIds) reads.push(await tx.get(doc(db, 'stocks', sid)))
    let s = null
    if (!isDeposit && isWallet) {
      s = await tx.get(userRef(fb.uid))
      if (num(s.data().balance) < price) fail(400, 'Insufficient balance')
    }
    const free = reads.filter(r => r.exists() && r.data().status === 'available').slice(0, qty)
    if (!isDeposit && isWallet) {
      tx.update(userRef(fb.uid), { balance: increment(-price) })
      if (free.length === qty) {
        order.status = 'Completed'
        free.forEach(r => { tx.update(r.ref, { status: 'sold', uid: fb.uid, orderId: id }); allocated.push({ ...r.data(), id: r.id, status: 'sold', uid: fb.uid, orderId: id }) })
      }
    }
    if (isDeposit) order.amount = price
    tx.set(doc(db, 'orders', id), order)
  })
  if (!isDeposit) {
    const u = await getUser(fb.uid)
    addDoc(collection(db, 'feed'), { item: body.item, category: order.category, price, status: order.status, method: body.method, type: 'order', name: mask(u.firstName), photoUrl: '', date: order.date, ts: order.timestamp }).catch(() => { })
    if (body.couponCode) updateDoc(userRef(fb.uid), { usedCoupons: arrayUnion(body.couponCode), ...(u.discountCoupon === body.couponCode ? { couponUsed: true } : {}) }).catch(() => { })
  }
  return { success: true, order, allocatedStocks: allocated }
})

on('DELETE', /^\/api\/orders\/([^/]+)$/, async ({ m }) => {
  const fb = await me(); const ref = doc(db, 'orders', m[1]); const s = await getDoc(ref)
  if (!s.exists() || s.data().uid !== fb.uid) fail(404, 'Order not found')
  await deleteDoc(ref); return { success: true }
})

on('POST', /^\/api\/verify-screenshot$/, async ({ body }) => {
  const fb = await me()
  const s = await getDocs(query(collection(db, 'orders'), where('uid', '==', fb.uid)))
  const pend = pickDocs(s).filter(o => o.status === 'Pending').sort((a, b) => b.timestamp - a.timestamp)[0]
  const file = body instanceof FormData ? body.get('screenshot') : null
  if (pend && file) {
    try {
      const dataUrl = await fileToDataUrl(file, 900, 0.6)
      await setDoc(doc(db, 'screenshots', pend.id), { uid: fb.uid, orderId: pend.id, dataUrl, createdAt: Date.now() })
      await updateDoc(doc(db, 'orders', pend.id), { hasScreenshot: true, status: 'Pending' })
    } catch (e) { }
  }
  const u = await getUser(fb.uid)
  return { success: true, status: 'Manual_Review', newBalance: num(u.balance) }
})

on('POST', /^\/api\/user\/avatar$/, async ({ body }) => {
  const fb = await me(); const file = body instanceof FormData ? body.get('avatar') : null
  if (!file) fail(400, 'No file')
  const photoUrl = await fileToDataUrl(file, 160, 0.8)
  await updateDoc(userRef(fb.uid), { photoUrl }); await updateDoc(doc(db, 'profiles', fb.uid), { photoUrl })
  return { success: true, photoUrl }
})

// ---------- কুপন / রিওয়ার্ড / লয়্যালটি ----------
on('POST', /^\/api\/user\/validate-coupon$/, async ({ body }) => {
  const fb = await me(); const code = String(body.code || '').trim().toUpperCase()
  const u = await getUser(fb.uid)
  if (u.discountCoupon && u.discountCoupon === code && !u.couponUsed)
    return { valid: true, coupon: { code, discountType: 'fixed', discountAmount: num(u.discountFixed) || 5, discountPercent: 0 } }
  const s = await getDoc(doc(db, 'coupons', code)); const c = s.exists() ? s.data() : null
  const bad = !c || c.active === false || (c.expiryDate && new Date(c.expiryDate) < new Date()) ||
    (c.maxUses && num(c.usesCount) >= c.maxUses) || (c.targetProductId && c.targetProductId !== body.productId) ||
    (u.usedCoupons || []).includes(code)
  if (bad) fail(400, 'Invalid or expired coupon')
  return { valid: true, coupon: { code, discountType: c.discountType || 'fixed', discountAmount: num(c.discountAmount), discountPercent: num(c.discountPercent) } }
})
on('POST', /^\/api\/reward\/claim$/, async () => {
  const fb = await me(); const u = await getUser(fb.uid)
  if (u.rewardClaimed) fail(400, 'Already claimed')
  const coupon = 'WELCOME' + Math.floor(1000 + Math.random() * 9000)
  await updateDoc(userRef(fb.uid), { rewardClaimed: true, discountCoupon: coupon, discountFixed: 5, couponUsed: false })
  return { success: true, coupon, discountFixed: 5 }
})
on('POST', /^\/api\/reward\/ignore$/, async () => { const fb = await me(); await updateDoc(userRef(fb.uid), { rewardIgnored: true }); return { success: true } })
on('POST', /^\/api\/user\/notifications\/ack$/, async () => { const fb = await me(); await updateDoc(userRef(fb.uid), { webNotifications: [] }); return { success: true } })
on('POST', /^\/api\/user\/vpn-expiry\/ack$/, async () => ({ success: true }))

on('POST', /^\/api\/loyalty\/checkin$/, async () => {
  const fb = await me()
  return runTransaction(db, async tx => {
    const s = await tx.get(userRef(fb.uid)); const u = s.data(); const t = today()
    if (u.lastCheckinDate === t) fail(400, 'Already claimed today')
    const y = new Date(Date.now() + 6 * 3600e3 - 864e5).toISOString().slice(0, 10)
    const streak = u.lastCheckinDate === y ? num(u.streak) + 1 : 1
    const coinsEarned = Math.min(30, 10 + (streak - 1) * 2)
    tx.update(userRef(fb.uid), { coins: increment(coinsEarned), streak, lastCheckinDate: t, ...(streak % 7 === 0 ? { pendingScratchCards: increment(1) } : {}) })
    return { success: true, coinsEarned, streak }
  })
})
on('POST', /^\/api\/loyalty\/scratch$/, async () => {
  const fb = await me()
  return runTransaction(db, async tx => {
    const s = await tx.get(userRef(fb.uid)); if (num(s.data().pendingScratchCards) < 1) fail(400, 'No scratch card available')
    const reward = 5 + Math.floor(Math.random() * 46)
    tx.update(userRef(fb.uid), { pendingScratchCards: increment(-1), coins: increment(reward) })
    return { success: true, reward }
  })
})
on('POST', /^\/api\/loyalty\/redeem$/, async ({ body }) => {
  const fb = await me(); const points = Math.floor(num(body.points))
  return runTransaction(db, async tx => {
    const s = await tx.get(userRef(fb.uid)); if (points < 1 || num(s.data().coins) < points) fail(400, 'Not enough coins')
    const amountAdded = Math.floor(points / 1000 * 100) / 100
    tx.update(userRef(fb.uid), { coins: increment(-points), balance: increment(amountAdded) })
    return { success: true, amountAdded }
  })
})

// ---------- মূল হ্যান্ডলার ----------
export async function handleApi(method, path, query, body) {
  for (const r of routes) {
    if (r.method !== method) continue
    const m = path.match(r.re); if (m) return r.fn({ m, query, body })
  }
  fail(501, 'This feature is not available yet')
}
