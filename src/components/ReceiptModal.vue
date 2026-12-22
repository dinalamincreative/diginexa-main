<template>
<div v-pre class="fixed inset-0 bg-black/70 z-[9999] hidden flex-col items-center justify-center p-4 backdrop-blur-sm" id="receipt-modal">
<div class="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl transition-all transform scale-95 opacity-0 flex flex-col" id="receipt-modal-content">

<div class="bg-gradient-to-br from-indigo-600 to-purple-600 p-6 text-center text-white relative">
<button class="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition" onclick="closeReceiptModal()">
<i class="fa-solid fa-xmark"></i>
</button>
<div class="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
<i class="fa-solid fa-check text-3xl text-emerald-500"></i>
</div>
<h2 class="text-2xl font-black mb-1">Transfer Success</h2>
<p class="text-indigo-100 text-sm font-medium" id="receipt-date-time">Today, 10:30 AM</p>
</div>

<div class="p-6 bg-gray-50">
<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6 relative">

<div class="absolute left-0 right-0 top-1/2 border-t-2 border-dashed border-gray-200 -mt-px z-0">
</div>
<div class="absolute -left-3 top-1/2 w-6 h-6 bg-gray-50 rounded-full -mt-3 z-10"></div>
<div class="absolute -right-3 top-1/2 w-6 h-6 bg-gray-50 rounded-full -mt-3 z-10"></div>
<div class="text-center relative z-20 bg-white pb-3">
<p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1" id="receipt-action-label">Sent to</p>
<p class="text-lg font-bold text-gray-800" id="receipt-name">John Doe</p>
</div>
<div class="text-center relative z-20 bg-white pt-4">
<p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Amount</p>
<p class="text-3xl font-black text-indigo-600" id="receipt-amount">৳50.00</p>
</div>
</div>

<div class="space-y-3 mb-6">
<div class="flex justify-between items-center text-sm">
<span class="text-gray-500 font-medium">Transaction ID</span>
<span class="text-gray-800 font-bold" id="receipt-trx-id">TRX-123456789</span>
</div>
<div class="flex justify-between items-center text-sm">
<span class="text-gray-500 font-medium">Status</span>
<span class="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">Completed</span>
</div>
</div>
<button class="w-full bg-gray-900 hover:bg-black text-white font-bold text-sm py-3.5 rounded-xl transition shadow-md flex justify-center items-center gap-2" onclick="shareReceipt()">
<i class="fa-solid fa-share-nodes"></i> Share Receipt
                </button>
</div>
</div>
</div>
</template>
