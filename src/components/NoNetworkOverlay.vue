<template>
<div v-pre class="fixed inset-0 bg-slate-50 z-[9999] hidden flex-col items-center justify-center p-6 text-center" id="no-network-overlay">
<div class="w-20 h-20 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-6">
<i class="fa-solid fa-wifi text-3xl opacity-50 relative"><i class="fa-solid fa-slash absolute left-0 top-0 text-red-600 font-bold"></i></i>
</div>
<h2 class="text-2xl font-bold text-slate-800 mb-2">No Internet Connection</h2>
<p class="text-slate-500 mb-8 max-w-xs text-sm">Please check your network connection and try again.</p>
<button class="px-8 py-3.5 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:scale-105 transition-all active:scale-95 flex items-center gap-2" onclick="retryFetchAppData()">
<i class="fa-solid fa-rotate-right"></i> Retry Connection
        </button>
</div>
</template>
