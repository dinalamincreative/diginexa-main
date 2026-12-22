<template>
<div v-pre class="fixed inset-0 bg-black/60 z-[300] hidden items-center justify-center backdrop-blur-sm p-4" id="proxy-checker-modal">
<div class="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden transform transition-all relative">
<div class="bg-gradient-to-r from-cyan-500 to-blue-500 p-5 flex justify-between items-center text-white relative overflow-hidden">
<div class="absolute -right-4 -bottom-4 text-white/20 text-6xl"><i class="fa-solid fa-network-wired"></i></div>
<h3 class="font-bold flex items-center gap-2 relative z-10 text-lg"><i class="fa-solid fa-server"></i>
                    Proxy Checker</h3>
<button class="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition relative z-10" onclick="closeProxyCheckerModal()">
<i class="fa-solid fa-xmark"></i>
</button>
</div>
<div class="p-6">
<p class="text-xs text-gray-500 mb-4">Enter your Rapid proxy port or details below to check the
                    remaining MB.</p>
<div class="mb-4">
<label class="block text-xs font-bold text-gray-700 mb-1">Proxy Port / Service ID</label>
<input class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition" id="proxy-checker-input" placeholder="e.g. 10245" type="text"/>
</div>
<button class="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2" id="proxy-check-btn" onclick="checkProxyMb()">
<i class="fa-solid fa-magnifying-glass"></i> Check MB
                </button>

<div class="hidden mt-5 bg-cyan-50 border border-cyan-100 rounded-xl p-4 text-center" id="proxy-checker-result">
<h4 class="text-xs font-semibold text-cyan-700 uppercase tracking-wider mb-1">Remaining Data</h4>
<div class="text-3xl font-black text-cyan-600 mb-1" id="proxy-checker-mb">-- MB</div>
<p class="text-[10px] text-gray-500" id="proxy-checker-desc">Valid for Port: ----</p>
</div>
</div>
</div>
</div>
</template>
