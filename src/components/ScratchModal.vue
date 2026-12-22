<template>
<div v-pre class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] hidden items-center justify-center p-4" id="scratch-modal">
<div class="flex flex-col items-center max-w-sm w-full relative">
<button class="absolute -top-10 right-0 w-8 h-8 bg-white/10 rounded-full text-white flex justify-center items-center backdrop-blur-md" onclick="closeScratchModal()">
<i class="fa-solid fa-times"></i>
</button>
<h1 class="text-2xl font-bold text-white mb-2 drop-shadow-md">Lucky Scratch Card!</h1>
<p class="text-sm font-medium text-indigo-100 bg-indigo-900/50 px-3 py-1 rounded-full mb-6 border border-indigo-400/30 backdrop-blur-md" id="scratch-prize-source">Reward for: Premium VPN</p>
<div class="relative w-[300px] h-[300px] rounded-[20px] overflow-hidden shadow-2xl user-select-none touch-none" id="scratch-container">

<div class="absolute inset-0 bg-gradient-to-br from-[#fffbeb] to-[#fff8e1] flex flex-col justify-center items-center z-10" id="scratch-prize-layer">
<i class="fa-solid fa-coins text-[80px] text-yellow-400 drop-shadow-sm mb-2 transform scale-75 opacity-0 transition-all duration-500 delay-100" id="scratch-coin-icon"></i>
<h2 class="text-2xl font-black text-yellow-600 mb-1 opacity-0 transition-opacity duration-500 delay-200" id="scratch-prize-title">You Won!</h2>
<p class="text-lg font-bold text-gray-700 opacity-0 transition-opacity duration-500 delay-300" id="scratch-prize-amount">0 Coins</p>
<button class="mt-4 bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-2 px-6 rounded-full shadow-md transition-all transform scale-0 duration-500 delay-400" id="scratch-claim-btn" onclick="closeScratchModalAndRefresh()">
                        Claim Now
                    </button>
</div>

<canvas class="absolute inset-0 z-20 cursor-pointer transition-opacity duration-500 ease-out" id="scratch-canvas"></canvas>
</div>
<p class="text-sm text-gray-300 mt-6"><i class="fa-solid fa-hand-pointer"></i> Scratch to reveal your bonus
            </p>
</div>
</div>
</template>
