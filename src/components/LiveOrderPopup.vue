<template>
<div v-pre class="fixed inset-0 z-[9990] hidden items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 sm:p-6 transition-opacity duration-300 opacity-0" id="live-order-popup">
<div class="relative w-full h-full sm:h-auto sm:max-w-md bg-gradient-to-br from-slate-900 via-[#131b3a] to-indigo-950 text-white rounded-3xl sm:rounded-[2rem] border border-white/15 shadow-2xl p-6 sm:p-8 flex flex-col justify-between sm:justify-center overflow-hidden">

<div class="absolute -top-20 -right-20 w-56 h-56 bg-blue-500/25 rounded-full blur-3xl pointer-events-none"></div>
<div class="absolute -bottom-20 -left-20 w-56 h-56 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>

<button aria-label="Close popup" class="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white/90 hover:text-white transition active:scale-95 cursor-pointer" onclick="closeLiveOrderPopup()" type="button">
<i class="fa-solid fa-xmark text-lg"></i>
</button>
<div class="relative z-10 flex flex-col items-center text-center my-auto py-4">
<div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold tracking-wide mb-5">
<span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    LIVE ORDER HISTORY
                </div>
<div class="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30 mb-5 border border-white/20">
<i class="fa-brands fa-telegram text-4xl text-white"></i>
</div>
<h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2.5 leading-snug">
                    Live Order History <br/><span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-emerald-300">Group-এ জয়েন করুন!</span>
</h2>
<p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xs mb-6">
                    আমাদের স্টোরে প্রতিদিনের রিয়েল-টাইম VPN, Proxy এবং Mail অর্ডার ও অটো ডেলিভারি প্রুফ সরাসরি দেখুন!
                </p>
<div class="w-full space-y-2.5 text-left mb-7">
<div class="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3">
<i class="fa-solid fa-bolt text-amber-400 text-sm"></i>
<span class="text-xs text-slate-200 font-medium">২৪/৭ লাইভ অর্ডার ও অটো ডেলিভারি আপডেট</span>
</div>
<div class="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3">
<i class="fa-solid fa-shield-check text-emerald-400 text-sm"></i>
<span class="text-xs text-slate-200 font-medium">১০০% ভেরিফায়েড ও ট্রাস্টেড কমিউনিটি</span>
</div>
</div>
<button class="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500 hover:opacity-95 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2.5 transition active:scale-[0.98] cursor-pointer" onclick="joinLiveOrderHistoryGroup()" type="button">
<i class="fa-brands fa-telegram text-lg"></i>
                    Join Live Order History
                    <i class="fa-solid fa-arrow-right text-xs"></i>
</button>
<button class="mt-3 text-xs text-slate-400 hover:text-slate-200 font-semibold py-2 px-4 transition cursor-pointer" onclick="closeLiveOrderPopup()" type="button">
                    Skip / Close
                </button>
</div>
</div>
</div>
</template>
