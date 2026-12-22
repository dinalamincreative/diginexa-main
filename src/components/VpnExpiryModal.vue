<template>
<div v-pre class="fixed inset-0 bg-black/60 z-[9999] hidden flex-col items-center justify-center p-4 backdrop-blur-sm transition-all" id="vpn-expiry-popup-modal">
<div class="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl transition-all transform scale-95 opacity-0 text-center border border-amber-100" id="vpn-expiry-popup-content">
<div class="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto mb-3 shadow-inner">
<i class="fa-solid fa-clock-rotate-left text-3xl text-amber-500 animate-pulse"></i>
</div>
<span class="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full mb-2">মেয়াদ
                শেষ</span>
<h3 class="text-xl font-extrabold text-gray-900 mb-2">VPN প্যাকেজের মেয়াদ শেষ!</h3>
<div class="text-sm text-gray-600 font-medium leading-relaxed mb-6 space-y-2" id="vpn-expiry-popup-body">

</div>
<div class="flex flex-col gap-2.5">
<button class="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-sm py-3.5 rounded-xl transition shadow-lg shadow-indigo-200 flex items-center justify-center gap-2" onclick="handleVpnExpiryAction(true)">
<i class="fa-solid fa-cart-shopping"></i> এখনই রিনিউ করুন
                </button>
<button class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm py-3 rounded-xl transition" onclick="handleVpnExpiryAction(false)">
                    ঠিক আছে (OK)
                </button>
</div>
</div>
</div>
</template>
