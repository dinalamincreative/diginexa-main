<template>
<div v-pre class="fixed inset-0 bg-black/60 z-[9999] hidden flex-col items-center justify-center p-4" id="global-notification-modal">
<div class="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl transition-all transform scale-95 opacity-0" id="global-notification-content">
<div class="text-center">
<div class="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-4 shadow-inner" id="global-notif-icon-container">
<i class="fa-solid fa-bell text-3xl" id="global-notif-icon"></i>
</div>
<h3 class="text-xl font-black text-gray-800 mb-2" id="global-notif-title">Notification</h3>
<p class="text-sm text-gray-500 font-medium leading-relaxed mb-6" id="global-notif-msg">You have a new
                    update.</p>
<button class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-3.5 rounded-xl transition shadow-md" onclick="closeGlobalNotification()">
                    OK, Got it!
                </button>
</div>
</div>
</div>
</template>
