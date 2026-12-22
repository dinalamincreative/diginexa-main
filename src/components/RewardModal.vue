<template>
<div v-pre class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70] hidden items-center justify-center p-4" id="reward-modal">
<div class="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl transform transition-all scale-95 opacity-0" id="reward-modal-content">
<div class="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-8 text-center relative overflow-hidden">
<div class="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
<div class="absolute -bottom-10 -left-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
<div class="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl mx-auto mb-4 flex items-center justify-center border border-white/30 shadow-lg relative z-10">
<i class="fa-solid fa-gift text-4xl text-white"></i>
</div>
<h2 class="text-2xl font-black text-white relative z-10 text-shadow-sm">Claim Your Gift!</h2>
<p class="text-white/90 text-sm mt-2 relative z-10 font-medium">Get a <span class="font-bold text-yellow-300">৳5 DISCOUNT</span> on your first Premium VPN purchase!</p>
</div>
<div class="p-6">
<div class="flex items-start gap-3 bg-blue-50 p-4 rounded-xl mb-6 border border-blue-100">
<div class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
<i class="fa-brands fa-telegram text-lg"></i>
</div>
<div>
<h4 class="font-bold text-slate-800 text-sm">Join Our Channel</h4>
<p class="text-xs text-slate-500 mt-1">To claim your discount code, you must join our official
                            Telegram channel.</p>
</div>
</div>
<div class="hidden bg-red-100 text-red-600 text-xs font-bold p-3 rounded-lg text-center mb-3 border border-red-200" id="reward-error-msg">
                    আপনি এখনো চ্যানেলে জয়েন করেননি! অফারটি নিতে আগে জয়েন করুন।
                </div>
<div class="space-y-3">
<button class="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition shadow-md shadow-blue-600/20" onclick="window.open(window.appData?.settings?.rewardChannelId ? (window.appData.settings.rewardChannelId.startsWith('@') ? 'https://t.me/' + window.appData.settings.rewardChannelId.substring(1) : window.appData.settings.rewardChannelId) : 'https://t.me/YOUR_TELEGRAM_CHANNEL', '_blank')">
<i class="fa-brands fa-telegram mr-2"></i> Join Channel Now
                    </button>
<button class="w-full bg-emerald-500 text-white font-bold py-3.5 rounded-xl hover:bg-emerald-600 transition shadow-md shadow-emerald-500/20" id="btn-claim-reward" onclick="claimWelcomeReward()">
<i class="fa-solid fa-wand-magic-sparkles mr-2"></i> Verify &amp; Claim
                    </button>
<button class="w-full text-slate-400 font-bold py-2 text-sm hover:text-slate-600 transition mt-2" onclick="ignoreWelcomeReward()">
                        No thanks, maybe later
                    </button>
</div>
</div>
</div>
</div>
</template>
