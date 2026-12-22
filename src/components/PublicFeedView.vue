<template>
<div v-pre class="fixed inset-0 bg-slate-50 z-[200] hidden flex-col overflow-hidden" id="public-feed-view">

<div class="bg-white border-b border-slate-200/80 shadow-xs sticky top-0 z-10 shrink-0">

<div class="px-4 pt-3.5 pb-2.5 flex items-center justify-between">
<div class="flex items-center gap-3">
<button class="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition active:scale-95 cursor-pointer" onclick="hidePublicFeed()">
<i class="fa-solid fa-arrow-left text-sm"></i>
</button>
<div>
<div class="flex items-center gap-2">
<h2 class="text-base md:text-lg font-black text-slate-800 tracking-tight leading-tight">Live Orders Feed</h2>
<span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-200/60 shadow-2xs">
<span class="relative flex h-2 w-2">
<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
<span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
</span>
                                Live
                            </span>
</div>
<p class="text-[11px] text-slate-400 font-medium">Real purchases • Real people • 100% Verified <i class="fa-solid fa-heart text-emerald-500 text-[10px] ml-0.5"></i></p>
</div>
</div>
<button class="w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-600 flex items-center justify-center transition text-sm cursor-pointer sm:hidden" onclick="hidePublicFeed()">
<i class="fa-solid fa-xmark"></i>
</button>
</div>

<div class="px-4 pb-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
<button class="feed-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 bg-emerald-600 text-white shadow-xs cursor-pointer" id="public-feed-recent-btn" onclick="resetFeedToAllRecent()" type="button">
<i class="fa-solid fa-bolt text-amber-300"></i>
<span>Recent Activity</span>
</button>
<div class="relative shrink-0">
<label class="feed-filter-btn px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-2 shrink-0 bg-slate-100 text-slate-700 hover:bg-slate-200/70 border border-slate-200/60 cursor-pointer" id="public-feed-date-btn">
<i class="fa-regular fa-calendar text-slate-500"></i>
<span id="feed-date-label">Pick Date</span>
<input class="sr-only" id="public-feed-date" onchange="onFeedDateChanged(this.value)" type="date"/>
</label>
</div>
<div class="hidden shrink-0" id="feed-clear-date-wrap">
<button class="h-7 px-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center gap-1 text-[11px] font-bold transition cursor-pointer" onclick="resetFeedToAllRecent()" title="Clear Date Filter" type="button">
<i class="fa-solid fa-xmark text-xs"></i>
<span>Clear</span>
</button>
</div>
</div>
</div>

<div class="flex-1 overflow-y-auto p-3 sm:p-5 md:p-6 bg-slate-50">
<div class="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden mb-8">
<div class="flex flex-col divide-y divide-slate-100" id="public-feed-list">

<div class="p-8 text-center text-slate-400">
<i class="fa-solid fa-circle-notch fa-spin text-2xl mb-2 text-emerald-500"></i>
<p class="text-sm font-medium">Loading live feed...</p>
</div>
</div>
<div class="p-3.5 bg-slate-50 text-center text-[11px] text-slate-400 border-t border-slate-100 flex items-center justify-center gap-2">
<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
<span>Live orders are updating automatically</span>
</div>
</div>
</div>
</div>
</template>
