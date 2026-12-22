// Firestore এ settings/products না থাকলে এই ডেমো ডেটা দেখানো হয়।
// আসল ডেটা Firebase Console এ বসান: settings/app (ডকুমেন্ট) এবং products (কালেকশন)।
export const DEFAULT_SETTINGS = {
  paymentMethods: [
    { id: 'wallet', name: 'Wallet Balance', isWallet: true, enabled: true },
    { id: 'bkash', name: 'bKash', number: '01XXXXXXXXX', enabled: true, requireScreenshot: true, logoUrl: '' },
    { id: 'nagad', name: 'Nagad', number: '01XXXXXXXXX', enabled: true, requireScreenshot: true, logoUrl: '' }
  ],
  minAddBalance: 10,
  coinSystemEnabled: true, coinRateVpn: 1, coinRateProxy: 1, coinRateMail: 1,
  rewardEnabled: true,
  telegramLink: 'https://t.me/YOUR_TELEGRAM_CHANNEL',
  botUsername: 'YOUR_BOT_USERNAME',
  supportEmail: 'support@YOUR_DOMAIN.com',
  showLeaderboard: true,
  catVpnVisible: true, catProxyVisible: true, catMailVisible: true, catAppVisible: true, catNumberVisible: true,
  mailExpiryDays: 30
}

const p = (id, name, category, iconClass, plans) => ({
  id, _id: id, name, category, iconClass, bgClass: 'bg-indigo-50', logoUrl: '',
  isAvailable: true, isHidden: false, soldCount: 0, detailsNotes: '',
  plans: plans.map(([n, price, days], i) => ({ id: id + '-' + i, name: n, price, originalPrice: price, days }))
})
export const DEFAULT_PRODUCTS = [
  p('demo-vpn', 'Demo VPN', 'vpn', 'fa-solid fa-shield-halved', [['1 Month', 150, 30], ['3 Months', 400, 90]]),
  p('demo-proxy', 'Demo Proxy', 'proxy', 'fa-solid fa-globe', [['1 GB', 100, 30]]),
  p('demo-mail', 'Demo Mail', 'mail', 'fa-solid fa-envelope', [['1 Account', 20, 30]])
]
