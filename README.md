# DigiNexa User Panel (Vue 3 + Vite) — Cloudflare Pages

Firebase কনফিগ কোডে নেই। এটি Cloudflare Pages এর **Secret** থেকে `functions/firebase-config.js` (`GET /firebase-config`) দিয়ে লোড হয়।

## Cloudflare এ সিক্রেট বসানো
Dashboard → Workers & Pages → আপনার Pages প্রজেক্ট → Settings → Variables and Secrets → **Add → Type: Secret**
(Production এবং চাইলে Preview — দুটোতেই দিন):

| Secret নাম | মান (Firebase Console → Project settings → Your apps) |
|---|---|
| FIREBASE_API_KEY | apiKey |
| FIREBASE_AUTH_DOMAIN | authDomain |
| FIREBASE_PROJECT_ID | projectId |
| FIREBASE_STORAGE_BUCKET | storageBucket |
| FIREBASE_MESSAGING_SENDER_ID | messagingSenderId |
| FIREBASE_APP_ID | appId |

অ্যাডমিন প্যানেলের সাথে একই Firebase প্রজেক্টের মান দিন (admin: `sabbir-zenix-481dc`)।
CLI দিয়ে: `npx wrangler pages secret put FIREBASE_API_KEY --project-name <নাম>`

সিক্রেট যোগ/বদলানোর পর **নতুন করে Deploy** করুন (পুরনো ডিপ্লয়মেন্টে নতুন মান আসে না)।

## বিল্ড ও ডিপ্লয়
    npm install
    npm run build                           # dist/
    npx wrangler pages deploy dist --project-name <নাম>   # প্রজেক্ট রুট থেকে চালান — functions/ ফোল্ডার সাথে যাবে
GitHub যুক্ত থাকলে: Build command `npm run build`, Output `dist`, root = এই ফোল্ডার।

## লোকাল টেস্ট
- `.dev.vars.example` কপি করে `.dev.vars` বানান, তারপর `npm run build && npx wrangler pages dev dist`
- অথবা `npm run dev` + `.env.local` এ `VITE_FIREBASE_API_KEY=…` ইত্যাদি (`VITE_FIREBASE_AUTH_DOMAIN`, `_PROJECT_ID`, `_STORAGE_BUCKET`, `_MESSAGING_SENDER_ID`, `_APP_ID`)

## Firestore
`firestore.rules` Firebase Console → Firestore → Rules এ বসান। অ্যাডমিন = `admins/{uid}` ডকুমেন্ট আছে এমন ইউজার।
