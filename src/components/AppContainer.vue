<template>
<div v-pre class="app-container" id="app-container">

<div class="view-section active" id="home-view">

<header class="flex items-center justify-between p-4 bg-white sticky top-0 z-20 shadow-sm">
<div class="flex items-center gap-3">
<div class="flex items-center gap-2">

<img alt="App Logo" class="w-8 h-8 shrink-0 rounded-full object-cover shadow-sm" src="/diginexa-logo.jpg"/>
<div class="min-w-0 flex-1">
<h1 class="text-xl font-bold truncate text-gray-800 leading-tight">DigiNexa</h1>
<p class="text-[10px] text-gray-500 truncate flex items-center gap-1">
                                Digital Access, All in One Place
                                <i class="fa-solid fa-circle-check text-blue-500 text-[10px]"></i>
</p>
</div>
</div>
</div>
<div class="flex items-center gap-2 md:gap-3 shrink-0">

<button class="relative w-8 h-8 md:w-9 md:h-9 bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition shrink-0 shadow-sm" id="reward-bell-btn" onclick="toggleRewardTray()">
<i class="fa-solid fa-bell"></i>
<span class="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white hidden animate-ping" id="reward-bell-badge"></span>
<span class="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white hidden" id="reward-bell-badge-static"></span>
</button>

<div class="flex items-center bg-gray-50 border border-gray-100 rounded-full whitespace-nowrap shrink-0 px-3 py-1.5 shadow-sm" id="home-balance-pill">
<i class="fa-solid fa-wallet text-blue-500 mr-2 text-sm"></i>
<span class="font-bold text-green-600 text-sm user-balance-text">৳ 0.00</span>
<button class="ml-2 w-5 h-5 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs font-bold" onclick="switchTab('add-balance')">
<i class="fa-solid fa-plus"></i>
</button>
</div>

<div class="w-9 h-9 bg-indigo-50 rounded-full flex items-center justify-center border border-indigo-100 shadow-sm cursor-pointer overflow-hidden transition hover:scale-105" id="home-profile-avatar" onclick="switchTab('profile')">
<img class="w-full h-full object-cover" id="home-avatar" src="https://ui-avatars.com/api/?name=Guest&amp;background=E0E7FF&amp;color=3730A3&amp;size=100"/>
</div>

<button class="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full text-xs font-bold shadow-md hover:scale-105 transition" id="home-login-btn" onclick="openFirebaseLogin()" style="display:none;">Login
                        / Signup</button>
</div>
</header>

<div class="fixed top-[70px] right-4 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 transform origin-top-right transition-all duration-300 scale-0 opacity-0" id="reward-tray">
<div class="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 rounded-t-2xl">
<h3 class="font-bold text-slate-800 flex items-center gap-2"><i class="fa-solid fa-gift text-pink-500"></i> My Rewards</h3>
<button class="text-slate-400 hover:text-slate-600" onclick="toggleRewardTray()"><i class="fa-solid fa-xmark"></i></button>
</div>
<div class="p-4" id="reward-tray-content">

</div>
</div>

<section class="px-4 py-3">
<div class="hero-banner-box relative w-full rounded-2xl overflow-hidden shadow-[0_4px_15px_-3px_rgba(0,0,0,0.1)] group" style="aspect-ratio: 16/9;">
<div class="flex transition-transform duration-700 ease-in-out h-full" id="hero-slider" style="width: 300%;">

<div class="w-1/3 h-full relative flex-shrink-0 cursor-pointer overflow-hidden group" onclick="openVPNStore('vpn')">

<img alt="Welcome" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="banner1.jpg"/>
<div class="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#1e1b4b]/80 to-transparent">
</div>

<div class="relative h-full flex flex-col justify-center px-6 md:px-10 z-10 w-2/3">
<div class="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] md:text-xs font-bold text-blue-200 mb-2 border border-white/20 shadow-sm w-max">
<i class="fa-solid fa-crown text-yellow-400"></i> Premium Digital Store
                                </div>
<h2 class="text-xl md:text-3xl font-extrabold text-white mb-1.5 leading-tight drop-shadow-md">
                                    সবচেয়ে কম দামে <br/><span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">অরিজিনাল
                                        সার্ভিস</span>
</h2>
<p class="text-[10px] md:text-xs text-gray-300 font-medium mb-3 drop-shadow-sm max-w-xs">
                                    VPN, Proxy এবং Mail অ্যাকাউন্ট এখন আপনার হাতের মুঠোয়!
                                </p>
<button class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[11px] md:text-sm font-bold py-2 px-4 rounded-xl shadow-[0_4px_12px_rgba(79,70,229,0.4)] hover:shadow-[0_4px_15px_rgba(79,70,229,0.6)] flex items-center gap-2 transition w-max">
                                    Shop Now <i class="fa-solid fa-arrow-right text-[10px]"></i>
</button>
</div>
</div>

<div class="w-1/3 h-full relative flex-shrink-0 cursor-pointer overflow-hidden group" onclick="switchTab('add-balance')">
<img alt="Offers" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="banner3.jpg"/>
<div class="absolute inset-0 bg-gradient-to-r from-[#4c0519] via-[#831843]/80 to-transparent">
</div>
<div class="relative h-full flex flex-col justify-center px-6 md:px-10 z-10 w-2/3">
<div class="inline-flex items-center gap-1.5 bg-rose-500/20 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] md:text-xs font-bold text-rose-200 mb-2 border border-rose-500/30 shadow-sm w-max">
<i class="fa-solid fa-bolt text-yellow-400"></i> Flash Offer
                                </div>
<h2 class="text-xl md:text-3xl font-extrabold text-white mb-1.5 leading-tight drop-shadow-md">
                                    Instant <br/><span class="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">Add
                                        Balance</span>
</h2>
<p class="text-[10px] md:text-xs text-gray-300 font-medium mb-3 drop-shadow-sm max-w-xs">
                                    বিকাশ, নগদ বা রকেট দিয়ে মুহূর্তেই ব্যালেন্স যুক্ত করুন।
                                </p>
<button class="bg-gradient-to-r from-rose-600 to-pink-600 text-white text-[11px] md:text-sm font-bold py-2 px-4 rounded-xl shadow-[0_4px_12px_rgba(225,29,72,0.4)] flex items-center gap-2 transition w-max">
<i class="fa-solid fa-wallet"></i> Top Up Now
                                </button>
</div>
</div>

<div class="w-1/3 h-full relative flex-shrink-0 cursor-pointer overflow-hidden group" onclick="switchTab('support')">
<img alt="Delivery &amp; Support" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="banner2.jpg"/>
<div class="absolute inset-0 bg-gradient-to-r from-[#064e3b] via-[#065f46]/80 to-transparent">
</div>
<div class="relative h-full flex flex-col justify-center px-6 md:px-10 z-10 w-2/3">
<div class="inline-flex items-center gap-1.5 bg-emerald-500/20 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] md:text-xs font-bold text-emerald-200 mb-2 border border-emerald-500/30 shadow-sm w-max">
<i class="fa-solid fa-headset text-emerald-400"></i> 24/7 Support
                                </div>
<h2 class="text-xl md:text-3xl font-extrabold text-white mb-1.5 leading-tight drop-shadow-md">
                                    Lightning Fast <br/><span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Auto
                                        Delivery</span>
</h2>
<p class="text-[10px] md:text-xs text-gray-300 font-medium mb-3 drop-shadow-sm max-w-xs">
                                    অর্ডার করার সাথে সাথেই প্রোডাক্ট পেয়ে যাবেন আপনার ইনবক্সে।
                                </p>
<button class="bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-[11px] md:text-sm font-bold py-2 px-4 rounded-xl shadow-[0_4px_12px_rgba(5,150,105,0.4)] flex items-center gap-2 transition w-max">
                                    Get Support <i class="fa-regular fa-comment-dots"></i>
</button>
</div>
</div>
</div>

<div class="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-10">
<div class="w-2 h-2 rounded-full bg-white opacity-100 transition-opacity duration-300" id="slide-dot-0"></div>
<div class="w-2 h-2 rounded-full bg-white opacity-40 transition-opacity duration-300" id="slide-dot-1"></div>
<div class="w-2 h-2 rounded-full bg-white opacity-40 transition-opacity duration-300" id="slide-dot-2"></div>
</div>

<button class="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 rounded-full bg-black/20 text-white flex justify-center items-center backdrop-blur-sm opacity-0 hover:opacity-100 group-hover:opacity-100 transition z-20" onclick="event.stopPropagation(); window.heroPrevSlide()">
<i class="fa-solid fa-chevron-left text-xs"></i>
</button>
<button class="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 rounded-full bg-black/20 text-white flex justify-center items-center backdrop-blur-sm opacity-0 hover:opacity-100 group-hover:opacity-100 transition z-20" onclick="event.stopPropagation(); window.heroNextSlide()">
<i class="fa-solid fa-chevron-right text-xs"></i>
</button>
</div>
</section>


<div class="px-4 mt-2 mb-1">
<div class="bg-indigo-50/70 border border-indigo-100/50 rounded-xl py-1.5 px-3 overflow-hidden flex items-center relative shadow-sm">
<div class="flex-shrink-0 text-amber-500 mr-2 z-10 flex items-center justify-center" id="ticker-icon-container">
<div class="relative w-4 h-4 flex items-center justify-center">
<i class="fa-solid fa-bolt text-[10px] relative z-10 animate-pulse"></i>
<div class="absolute inset-0 bg-amber-400 rounded-full opacity-30 animate-ping"></div>
</div>
</div>
<div class="overflow-hidden w-full relative h-4">
<div class="absolute whitespace-nowrap text-[10px] md:text-xs text-indigo-600" id="live-activity-ticker">

</div>
</div>

<button class="flex-shrink-0 ml-2 px-2 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded text-[9px] font-bold hover:bg-emerald-100 transition active:scale-95 whitespace-nowrap z-10 cursor-pointer relative shadow-sm" onclick="showPublicFeed()">View All</button>
</div>
</div>


<section class="px-4 py-4">
<div class="grid grid-cols-6 gap-3 sm:gap-4" id="home-categories-grid">

<div class="col-span-3 bg-white border border-gray-100 p-3 sm:p-3.5 rounded-2xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] relative cursor-pointer hover:bg-gray-50 transition flex flex-col h-full min-w-0" id="home-card-vpn" onclick="openVPNStore('vpn')">
<div class="w-10 h-10 sm:w-11 sm:h-11 bg-green-100 rounded-xl flex items-center justify-center mb-2 shrink-0" id="home-vpn-icon-container">
<img alt="VPN" class="w-full h-full object-cover rounded-lg" onerror="this.outerHTML='&lt;i class=\'fa-solid fa-shield-halved text-green-500 text-xl\'&gt;&lt;/i&gt;'" src="vpn_icon.jpg"/>
</div>
<div class="flex-1 min-w-0">
<h3 class="font-bold text-gray-800 text-sm sm:text-base truncate">VPN</h3>
<p class="text-[10px] sm:text-xs text-gray-500 line-clamp-1 mb-2 leading-tight">Fast &amp;
                                Secure VPN</p>
</div>
<div class="flex items-center justify-between mt-auto gap-1">
<span class="text-[9px] sm:text-[10px] md:text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-md from-price whitespace-nowrap" data-price="30" id="home-price-vpn">Starting ৳ 30</span>
<button class="w-6 h-6 sm:w-7 sm:h-7 bg-green-500 text-white rounded-full flex items-center justify-center text-[10px] sm:text-xs shrink-0">
<i class="fa-solid fa-arrow-right"></i>
</button>
</div>
</div>

<div class="col-span-3 bg-white border border-gray-100 p-3 sm:p-3.5 rounded-2xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] relative cursor-pointer hover:bg-gray-50 transition flex flex-col h-full min-w-0" id="home-card-proxy" onclick="openVPNStore('proxy')">
<div class="w-10 h-10 sm:w-11 sm:h-11 bg-purple-100 rounded-xl flex items-center justify-center mb-2 shrink-0 overflow-hidden p-0.5 border border-gray-100 shadow-sm" id="home-proxy-icon-container">
<img alt="Proxy" class="w-full h-full object-cover rounded-lg" onerror="this.outerHTML='&lt;i class=\'fa-solid fa-server text-purple-500 text-xl\'&gt;&lt;/i&gt;'" src="proxy_icon.jpg"/>
</div>
<div class="flex-1 min-w-0">
<h3 class="font-bold text-gray-800 text-sm sm:text-base truncate">Proxy</h3>
<p class="text-[10px] sm:text-xs text-gray-500 line-clamp-1 mb-2 leading-tight">High Quality
                                Proxy</p>
</div>
<div class="flex items-center justify-between mt-auto gap-1">
<span class="text-[9px] sm:text-[10px] md:text-xs font-semibold text-purple-600 bg-purple-50 px-2 py-1 rounded-md from-price whitespace-nowrap" data-price="150" id="home-price-proxy">Starting ৳ 150</span>
<button class="w-6 h-6 sm:w-7 sm:h-7 bg-purple-500 text-white rounded-full flex items-center justify-center text-[10px] sm:text-xs shrink-0">
<i class="fa-solid fa-arrow-right"></i>
</button>
</div>
</div>

<div class="col-span-3 bg-white border border-gray-100 p-3 sm:p-3.5 rounded-2xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] relative cursor-pointer hover:bg-gray-50 transition flex flex-col h-full min-w-0" id="home-card-mail" onclick="openVPNStore('mail')">
<div class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center mb-2 overflow-hidden shadow-sm border border-gray-100 p-0.5 bg-white shrink-0" id="home-mail-icon-container">
<img alt="Mail" class="w-full h-full object-cover rounded-lg" src="mail_icon.jpg"/>
</div>
<div class="flex-1 min-w-0">
<h3 class="font-bold text-gray-800 text-sm sm:text-base truncate">Mail</h3>
<p class="text-[10px] sm:text-xs text-gray-500 line-clamp-1 mb-2 leading-tight">
                                outlook/hotmail/edumail</p>
</div>
<div class="flex items-center justify-between mt-auto gap-1">
<span class="text-[9px] sm:text-[10px] md:text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded-md from-price whitespace-nowrap" data-price="1" id="home-price-mail">Starting ৳ 1</span>
<button class="w-6 h-6 sm:w-7 sm:h-7 bg-orange-500 text-white rounded-full flex items-center justify-center text-[10px] sm:text-xs shrink-0">
<i class="fa-solid fa-arrow-right"></i>
</button>
</div>
</div>

<div class="col-span-3 bg-white border border-gray-100 p-3 sm:p-3.5 rounded-2xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] relative cursor-pointer hover:bg-gray-50 transition flex flex-col h-full min-w-0" id="home-card-app" onclick="openVPNStore('app')">
<div class="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-xl flex items-center justify-center mb-2 overflow-hidden shadow-sm border border-gray-100 p-0.5 shrink-0" id="home-app-icon-container">
</div>
<div class="flex-1 min-w-0">
<h3 class="font-bold text-gray-800 text-sm sm:text-base truncate">App Subscription</h3>
<p class="text-[10px] sm:text-xs text-gray-500 line-clamp-1 mb-2 leading-tight">Premium Apps
                                &amp; Services</p>
</div>
<div class="flex items-center justify-between mt-auto gap-1">
<span class="text-[9px] sm:text-[10px] md:text-xs font-semibold text-purple-600 bg-purple-50 px-2 py-1 rounded-md from-price whitespace-nowrap" data-price="50" id="home-price-app">Starting ৳ 50</span>
<button class="w-6 h-6 sm:w-7 sm:h-7 bg-purple-500 text-white rounded-full flex items-center justify-center text-[10px] sm:text-xs shrink-0">
<i class="fa-solid fa-arrow-right"></i>
</button>
</div>
</div>

<div class="col-span-3 bg-white border border-gray-100 p-3 sm:p-3.5 rounded-2xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] relative cursor-pointer hover:bg-gray-50 transition flex flex-col h-full min-w-0" id="home-card-number" onclick="openVPNStore('number')">
<div class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center mb-2 overflow-hidden shadow-sm border border-gray-100 p-0.5 bg-white shrink-0" id="home-number-icon-container">
<img alt="Number" class="w-full h-full object-cover rounded-lg" src="number_icon.jpg"/>
</div>
<div class="flex-1 min-w-0">
<h3 class="font-bold text-gray-800 text-sm sm:text-base truncate">Number</h3>
<p class="text-[10px] sm:text-xs text-gray-500 line-clamp-1 mb-2 leading-tight">Virtual
                                Phone Number</p>
</div>
<div class="flex items-center justify-between mt-auto gap-1">
<span class="text-[9px] sm:text-[10px] md:text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-md from-price whitespace-nowrap" data-price="8" id="home-price-number">From ৳ 8</span>
<button class="w-6 h-6 sm:w-7 sm:h-7 bg-blue-500 text-white rounded-full flex items-center justify-center text-[10px] sm:text-xs shrink-0">
<i class="fa-solid fa-arrow-right"></i>
</button>
</div>
</div>
</div>
</section>

<section class="px-4 py-2 mb-6">
<div class="flex justify-between items-center mb-3">
<h3 class="font-bold text-gray-800 flex items-center gap-2 md:text-lg">
<img alt="🔥" class="w-5 h-5 md:w-6 md:h-6 object-contain inline-block -mt-0.5" src="/uploads/fire.webp"/> Popular Products
                    </h3>
<a class="text-xs md:text-sm text-blue-600 font-semibold flex items-center gap-1" href="javascript:void(0)" onclick="switchTab('popular-products')">View All <i class="fa-solid fa-chevron-right text-[10px]"></i></a>
</div>
<div class="flex gap-3 md:gap-4 overflow-x-auto hide-scroll pb-4 pt-1 items-stretch" id="home-popular-products-container">

</div>
</section>

<section class="px-4 py-2 mb-6" id="home-automation-tools-section">
<div class="flex justify-between items-center mb-3">
<h3 class="font-bold text-gray-800 flex items-center gap-2 md:text-lg">
<img alt="🤖" class="w-5 h-5 md:w-6 md:h-6 rounded-md object-cover inline-block -mt-0.5" src="/ulfa-logo.png"/> Automation Tools
                    </h3>
<a class="text-xs md:text-sm text-blue-600 font-semibold flex items-center gap-1 cursor-pointer hover:underline" href="javascript:void(0)" onclick="openVPNStore('app')">View All <i class="fa-solid fa-chevron-right text-[10px]"></i></a>
</div>
<div class="flex gap-3 md:gap-4 overflow-x-auto hide-scroll pb-3 pt-1 items-stretch" id="home-automation-tools-container">

</div>
</section>

<section class="px-4 py-2 mb-6" id="home-duration-plans-section">
<div class="flex justify-between items-center mb-2">
<h3 class="font-bold text-gray-800 flex items-center gap-2 md:text-lg">
<img alt="🛡️" class="w-6 h-6 md:w-7 md:h-7 object-contain inline-block -mt-0.5" src="/uploads/shield_check.gif"/> VPN Subscriptions
                    </h3>
<a class="text-xs md:text-sm text-blue-600 font-semibold flex items-center gap-1 cursor-pointer hover:underline" href="javascript:void(0)" onclick="openVPNStore('vpn')">View All <i class="fa-solid fa-chevron-right text-[10px]"></i></a>
</div>
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
<p class="text-[11px] text-gray-500">মেয়াদ অনুযায়ী প্যাকেজ বেছে নিন (3 Days, 7 Days, 30 Days)</p>

<div class="inline-flex p-1 bg-gray-100 rounded-xl gap-1 self-start sm:self-auto border border-gray-200/60 shadow-inner">
<button class="duration-tab-btn px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer text-gray-600 hover:text-gray-900" id="btn-duration-3" onclick="filterDurationPlans(3)" type="button">
                            3 Days
                        </button>
<button class="duration-tab-btn px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer bg-white text-blue-600 shadow-xs" id="btn-duration-7" onclick="filterDurationPlans(7)" type="button">
                            7 Days
                        </button>
<button class="duration-tab-btn px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer text-gray-600 hover:text-gray-900" id="btn-duration-30" onclick="filterDurationPlans(30)" type="button">
                            30 Days
                        </button>
</div>
</div>

<div class="flex gap-3 md:gap-4 overflow-x-auto hide-scroll pb-3 pt-1 items-stretch" id="duration-packages-container">

</div>
</section>

<section class="px-4 py-2 mb-6" id="home-proxy-section">
<div class="flex justify-between items-center mb-2">
<h3 class="font-bold text-gray-800 flex items-center gap-2 md:text-lg">
<span class="g3d-box" style="width:26px;height:26px;border-radius:8px;background: linear-gradient(145deg, #a855f7, #6366f1); box-shadow: 0 3px 8px -2px rgba(99,102,241,0.45), inset 0 1px 2px rgba(255,255,255,0.45);">
<svg class="w-4 h-4 relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<circle cx="12" cy="12" fill="rgba(255,255,255,0.18)" r="8.5" stroke="#ffffff" stroke-width="1.8"></circle>
<ellipse class="g3d-pulse" cx="12" cy="12" rx="4" ry="8.5" stroke="#ffffff" stroke-width="1.5"></ellipse>
<line stroke="#ffffff" stroke-width="1.5" x1="3.8" x2="20.2" y1="12" y2="12"></line>
</svg>
</span>
                        Proxy Packages
                    </h3>
<a class="text-xs md:text-sm text-blue-600 font-semibold flex items-center gap-1 cursor-pointer hover:underline" href="javascript:void(0)" onclick="openVPNStore('proxy')">View All <i class="fa-solid fa-chevron-right text-[10px]"></i></a>
</div>
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
<p class="text-[11px] text-gray-500">9Proxy, RapidProxy, 711Proxy &amp; H143Proxy (Instant API Delivery)</p>
<div class="inline-flex p-1 bg-gray-100 rounded-xl gap-1 self-start sm:self-auto border border-gray-200/60 shadow-inner">
<button class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer bg-white text-purple-600 shadow-xs" id="btn-proxy-unit-all" onclick="setProxyUnitFilter('all')" type="button">All</button>
<button class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer text-gray-600 hover:text-gray-900" id="btn-proxy-unit-ip" onclick="setProxyUnitFilter('ip')" type="button">IP</button>
<button class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer text-gray-600 hover:text-gray-900" id="btn-proxy-unit-mb" onclick="setProxyUnitFilter('mb')" type="button">MB</button>
</div>
</div>
<div class="flex gap-3 md:gap-4 overflow-x-auto hide-scroll pb-3 pt-1 items-stretch" id="home-proxy-container">

</div>
</section>

<section class="px-4 py-2 mb-4">
<div class="flex gap-3 overflow-x-auto hide-scroll pb-2">

<div class="min-w-[165px] md:min-w-[185px] flex items-center gap-2.5 bg-white border border-emerald-100/80 p-2.5 md:p-3 rounded-2xl shadow-sm hover:-translate-y-0.5 transition-all">
<div class="g3d-box" style="width:36px;height:36px;border-radius:12px;background: linear-gradient(145deg, #34d399, #059669); box-shadow: 0 5px 12px -3px rgba(5,150,105,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-[18px] h-[18px] relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<path d="M12 3l7 3v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6l7-3z" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-linejoin="round" stroke-width="1.8"></path>
<path class="g3d-pulse" d="M9.5 12.2l1.8 1.8 3.5-3.8" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
</svg>
</div>
<div>
<h4 class="text-xs md:text-sm font-bold text-gray-800">100% Secure</h4>
<p class="text-[9px] md:text-[10px] text-gray-500 leading-tight">Your data is always safe
                                with us</p>
</div>
</div>

<div class="min-w-[165px] md:min-w-[185px] flex items-center gap-2.5 bg-white border border-purple-100/80 p-2.5 md:p-3 rounded-2xl shadow-sm hover:-translate-y-0.5 transition-all">
<div class="g3d-box" style="width:36px;height:36px;border-radius:12px;background: linear-gradient(145deg, #a855f7, #6366f1); box-shadow: 0 5px 12px -3px rgba(99,102,241,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-[18px] h-[18px] relative z-10 g3d-pulse" fill="none" viewbox="0 0 24 24">
<path d="M13 2L4.5 13.5h6.5L9.5 22l9-11.5h-6.5L13 2z" fill="rgba(255,255,255,0.28)" stroke="#ffffff" stroke-linejoin="round" stroke-width="1.8"></path>
</svg>
</div>
<div>
<h4 class="text-xs md:text-sm font-bold text-gray-800">Instant Delivery</h4>
<p class="text-[9px] md:text-[10px] text-gray-500 leading-tight">Get your product instantly
                            </p>
</div>
</div>

<div class="min-w-[165px] md:min-w-[185px] flex items-center gap-2.5 bg-white border border-blue-100/80 p-2.5 md:p-3 rounded-2xl shadow-sm hover:-translate-y-0.5 transition-all">
<div class="g3d-box" style="width:36px;height:36px;border-radius:12px;background: linear-gradient(145deg, #60a5fa, #2563eb); box-shadow: 0 5px 12px -3px rgba(37,99,235,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-[18px] h-[18px] relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<path d="M4 13a8 8 0 0 1 16 0" stroke="#ffffff" stroke-linecap="round" stroke-width="2"></path>
<rect class="g3d-wiggle" fill="rgba(255,255,255,0.25)" height="6" rx="1.5" stroke="#ffffff" stroke-width="1.7" width="3.5" x="3" y="12"></rect>
<rect class="g3d-wiggle" fill="rgba(255,255,255,0.25)" height="6" rx="1.5" stroke="#ffffff" stroke-width="1.7" width="3.5" x="17.5" y="12"></rect>
<path d="M18 18c0 2-2.5 3-5 3" stroke="#ffffff" stroke-linecap="round" stroke-width="1.8"></path>
</svg>
</div>
<div>
<h4 class="text-xs md:text-sm font-bold text-gray-800">24/7 Support</h4>
<p class="text-[9px] md:text-[10px] text-gray-500 leading-tight">We're always here to help
                            </p>
</div>
</div>
</div>
</section>

<section aria-label="About DigiNexa Bangladesh" class="mt-6 mb-4 bg-white/80 border border-slate-200/70 rounded-2xl p-4 text-slate-600 shadow-xs">
<details class="group">
<summary class="flex items-center justify-between cursor-pointer list-none text-xs font-bold text-slate-700">
<span><i class="fa-solid fa-shield-halved text-blue-600 mr-1.5"></i> DigiNexa BD — NordVPN Buy from Bangladesh, Proxies &amp; Digital Store</span>
<i class="fa-solid fa-chevron-down text-[10px] text-slate-400 group-open:rotate-180 transition-transform"></i>
</summary>
<div class="mt-3 space-y-2 text-[11px] leading-relaxed text-slate-500">
<h2 class="text-xs font-bold text-slate-700">NordVPN Buy from Bangladesh &amp; Premium VPN Store (bKash / Nagad)</h2>
<p>
                            Looking for <strong>NordVPN buy from Bangladesh</strong> at the best price? <strong>DigiNexa</strong> (YOUR_DOMAIN.com) is Bangladesh's most trusted automated digital marketplace. Buy <strong>NordVPN in Bangladesh</strong> (7 days &amp; 30 days), <strong>ExpressVPN</strong>, <strong>ProtonVPN</strong>, <strong>Surfshark VPN</strong>, <strong>PIA VPN</strong>, <strong>CyberGhost</strong>, and <strong>HMA VPN</strong> using <strong>bKash, Nagad, Rocket, or USDT</strong> with instant 24/7 delivery.
                        </p>
<p>
                            Need high-speed proxies or aged email accounts? Buy <strong>9Proxy (50 IP / 100 IP)</strong>, <strong>Residential SOCKS5 Proxies</strong>, <strong>Hotmail Trusted (12–36 Months)</strong>, and <strong>Outlook Trusted</strong> accounts in BD at wholesale rates. We also provide <strong>Virtual OTP Numbers</strong> for SMS verification, plus premium subscriptions like <strong>ChatGPT Plus</strong>, <strong>Gemini Pro</strong>, and <strong>CapCut Pro</strong> in Bangladesh.
                        </p>
</div>
</details>
</section>


</div>
<nav class="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 flex justify-around items-end px-2 pt-2 pb-1 z-[45] shadow-[0_-5px_15px_-10px_rgba(0,0,0,0.1)]" id="bottom-nav">

<div class="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 w-12 md:w-16 pb-2 cursor-pointer" id="nav-home" onclick="switchTab('home')">
<div class="relative">
<i class="fa-solid fa-house text-xl md:text-2xl"></i>
</div>
<span class="text-[9px] md:text-[10px] font-medium">Home</span>
</div>

<div class="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 w-12 md:w-16 pb-2 cursor-pointer" id="nav-orders" onclick="switchTab('orders')">
<div class="relative">
<i class="fa-regular fa-clipboard text-xl md:text-2xl"></i>
</div>
<span class="text-[9px] md:text-[10px] font-medium">Orders</span>
</div>

<div class="relative flex flex-col items-center cursor-pointer -mt-6" onclick="switchTab('add-balance')">
<div class="absolute -top-2 w-14 h-14 md:w-16 md:h-16 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-500 text-2xl border-4 border-white cursor-pointer hover:bg-indigo-100 transition shadow-sm" id="add-balance-btn">
<i class="fa-solid fa-wallet"></i>
<div class="bg-white text-indigo-600 absolute bottom-2 right-2 md:bottom-3 md:right-3 rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold border border-indigo-100 shadow-sm">
<i class="fa-solid fa-plus text-[8px]"></i>
</div>
</div>
<div class="h-10"></div>
<span class="text-[9px] md:text-[10px] font-medium text-gray-600 mt-2" id="add-balance-text">Add
                    Fund</span>
</div>

<div class="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 w-12 md:w-16 pb-2 cursor-pointer" id="nav-inbox" onclick="switchTab('inbox')">
<div class="relative">
<i class="fa-regular fa-envelope text-xl md:text-2xl"></i>
</div>
<span class="text-[9px] md:text-[10px] font-medium">Inbox</span>
</div>

<div class="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 w-12 md:w-16 pb-2 cursor-pointer" id="nav-profile" onclick="switchTab('profile')">
<div class="relative">
<i class="fa-regular fa-user text-xl md:text-2xl"></i>
</div>
<span class="text-[9px] md:text-[10px] font-medium">Profile</span>
</div>
</nav>

<div class="view-section pb-24" id="withdraw-view">
<header class="flex items-center justify-between p-4 bg-transparent sticky top-0 z-20">
<div class="flex items-center gap-3">
<button class="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-700 shadow-sm border border-slate-100 hover:bg-slate-50 transition active:scale-95" onclick="switchTab('refer')">
<i class="fa-solid fa-arrow-left"></i>
</button>
<h1 class="text-xl font-extrabold text-slate-800 tracking-tight">Withdraw Funds</h1>
</div>
</header>
<div class="px-4 flex flex-col gap-5">

<section class="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[28px] p-6 text-white shadow-md relative overflow-hidden">
<div class="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
<p class="text-indigo-100 text-sm font-medium mb-1 relative z-10">Available Balance</p>
<h2 class="text-4xl font-extrabold relative z-10" id="withdraw-available-balance">৳0</h2>
<div class="mt-4 flex gap-2 relative z-10">
<button class="flex-1 bg-white text-indigo-700 font-bold py-2.5 rounded-xl text-sm transition shadow-sm active:scale-95" id="btn-type-cash" onclick="setWithdrawType('cash')">
<i class="fa-solid fa-money-bill-wave mr-1"></i> Cash
                        </button>
<button class="flex-1 bg-indigo-800/50 hover:bg-indigo-800/70 text-indigo-50 font-bold py-2.5 rounded-xl text-sm transition shadow-sm border border-indigo-500/30 active:scale-95" id="btn-type-wallet" onclick="setWithdrawType('wallet')">
<i class="fa-solid fa-wallet mr-1"></i> Wallet
                        </button>
</div>
</section>

<section class="bg-white rounded-[28px] p-6 shadow-sm border border-slate-100">
<h3 class="font-bold text-slate-800 mb-4" id="withdraw-form-title">Withdraw Cash</h3>
<div id="withdraw-cash-form">

<div class="mb-4">
<label class="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Select
                                Method</label>
<div class="grid grid-cols-3 gap-2" id="withdraw-methods-container">

</div>
</div>
<div class="mb-4">
<label class="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider" id="withdraw-account-label">Account
                                Number</label>
<input class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition font-medium" id="withdraw-account" placeholder="e.g. 017xxxxxxxx" type="tel"/>
</div>
</div>
<div class="hidden mb-4" id="withdraw-wallet-form">
<div class="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3">
<i class="fa-solid fa-circle-info text-blue-500 mt-0.5"></i>
<p class="text-xs text-blue-800 font-medium leading-relaxed">Instantly transfer funds to
                                your main DigiNexa wallet to purchase VPNs and Subscriptions.</p>
</div>
</div>
<div class="mb-5">
<label class="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Amount
                            (৳)</label>
<div class="relative">
<span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">৳</span>
<input class="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-4 py-3 text-lg font-bold focus:outline-none focus:border-indigo-500 focus:bg-white transition" id="withdraw-amount" placeholder="0" type="number"/>
</div>
<p class="text-[10px] text-slate-500 mt-1.5" id="withdraw-min-hint">Minimum withdrawal: ৳50</p>
</div>
<button class="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3.5 rounded-xl shadow-md hover:from-indigo-700 hover:to-purple-700 transition active:scale-95 flex items-center justify-center gap-2" id="withdraw-submit-btn" onclick="submitWithdraw()">
<span>Confirm Request</span>
<i class="fa-solid fa-arrow-right"></i>
</button>
</section>

<section>
<h3 class="font-bold text-slate-800 mb-3 px-2">History</h3>
<div class="bg-white rounded-[24px] shadow-sm border border-slate-100 overflow-hidden" id="withdraw-history-container">

<div class="p-6 text-center text-slate-500 text-sm">No history found.</div>
</div>
</section>
</div>
</div>

<div class="view-section pb-24" id="refer-view">
<header class="flex items-center justify-between p-4 bg-transparent sticky top-0 z-20">
<div class="flex items-center gap-3">
<button class="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-700 shadow-sm border border-slate-100 hover:bg-slate-50 transition active:scale-95" onclick="switchTab('profile')">
<i class="fa-solid fa-arrow-left"></i>
</button>
<h1 class="text-xl font-extrabold text-slate-800 tracking-tight">Refer &amp; Earn</h1>
</div>
</header>
<div class="px-4 flex flex-col gap-5 pb-8">

<section class="rounded-[32px] bg-indigo-50 text-white shadow-sm relative overflow-hidden group">
<img alt="Refer and Earn" class="w-full h-auto object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100" src="refer_hero.jpg?v=1786940866471"/>
<div class="absolute inset-0 bg-gradient-to-t from-indigo-900/90 via-indigo-900/40 to-transparent flex flex-col justify-end p-6 z-10 pointer-events-none">
<h2 class="text-2xl font-extrabold mb-1 tracking-tight text-white drop-shadow-md">Invite &amp; Earn
                            Cash</h2>
<p class="text-indigo-100 text-sm font-medium mb-1 drop-shadow-md">
                            Share DigiNexa with your friends and get rewarded for every VPN or Subscription they
                            purchase!
                        </p>
</div>
</section>

<section class="grid grid-cols-2 gap-4">

<div class="col-span-2 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-[24px] p-5 shadow-sm border border-indigo-100 relative overflow-hidden">
<div class="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-200/40 rounded-full blur-xl"></div>
<div class="flex items-center justify-between mb-3 relative z-10">
<div>
<p class="text-indigo-700 text-xs font-bold mb-0.5 uppercase tracking-wider">Available
                                    Balance</p>
<h3 class="text-3xl font-extrabold text-indigo-600" id="refer-available-balance">৳0</h3>
</div>
<div class="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-indigo-500">
<i class="fa-solid fa-sack-dollar text-xl"></i>
</div>
</div>
<button class="w-full bg-indigo-600 text-white font-bold py-2.5 rounded-xl text-sm shadow-sm hover:bg-indigo-700 transition active:scale-95 relative z-10" onclick="switchTab('withdraw')">
                            Withdraw Funds
                        </button>
</div>

<div class="col-span-2 bg-white rounded-[24px] p-5 shadow-sm border border-slate-100 flex items-center justify-between relative overflow-hidden">
<div>
<p class="text-slate-500 text-xs font-bold mb-1 uppercase tracking-wider relative z-10">
                                Lifetime Earnings</p>
<h3 class="text-2xl font-extrabold text-slate-800 relative z-10" id="refer-total-earnings">
                                ৳0</h3>
</div>
<div class="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-3 py-2 rounded-xl inline-flex items-center gap-2 relative z-10">
<i class="fa-solid fa-chart-line"></i> Total
                        </div>
</div>

<div class="bg-white rounded-[24px] p-5 shadow-sm border border-slate-100 flex flex-col justify-center relative overflow-hidden">
<p class="text-slate-500 text-xs font-semibold mb-1 relative z-10">Friends Joined</p>
<h3 class="text-2xl font-extrabold text-slate-800 relative z-10" id="refer-total-joined">0</h3>
<div class="mt-2 text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md inline-block self-start relative z-10">
<i class="fa-solid fa-users mr-1"></i> Signups
                        </div>
</div>

<div class="bg-white rounded-[24px] p-5 shadow-sm border border-slate-100 flex flex-col justify-center relative overflow-hidden">
<p class="text-slate-500 text-xs font-semibold mb-1 relative z-10">Conversions</p>
<h3 class="text-2xl font-extrabold text-indigo-600 relative z-10" id="refer-total-conversions">0
                        </h3>
<div class="mt-2 text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md inline-block self-start relative z-10">
<i class="fa-solid fa-cart-shopping mr-1"></i> Purchased
                        </div>
</div>
</section>

<section class="hidden mt-6" id="referral-leaderboard-section">
<div class="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 rounded-[24px] p-5 shadow-sm border border-orange-100 relative overflow-hidden group cursor-pointer" onclick="openLeaderboardModal()">
<div class="absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-10 group-hover:scale-150 transition duration-500">
</div>
<div class="flex items-center justify-between relative z-10">
<div class="flex items-center gap-4">
<div class="w-12 h-12 bg-white rounded-full flex items-center justify-center text-orange-500 shadow-sm border border-orange-100">
<i class="fa-solid fa-trophy text-xl"></i>
</div>
<div>
<h3 class="text-lg font-extrabold text-slate-800">Top 15 Earners</h3>
<p class="text-[11px] text-slate-600 font-medium">View the highest earning referrers
                                    </p>
</div>
</div>
<div class="w-8 h-8 bg-white/60 rounded-full flex items-center justify-center text-orange-600">
<i class="fa-solid fa-arrow-right"></i>
</div>
</div>
</div>
</section>

<section class="bg-white rounded-[28px] p-6 shadow-sm border border-slate-100 mt-2">
<h3 class="font-bold text-slate-800 mb-4 flex items-center gap-2">
<i class="fa-solid fa-link text-indigo-500"></i> Your Referral Links
                    </h3>
<label class="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Web Invite
                        Link (Best for WhatsApp/FB)</label>
<div class="bg-slate-50 border border-slate-200 rounded-xl p-1 pl-4 flex items-center justify-between mb-4">
<span class="text-sm text-slate-600 font-medium truncate pr-2 select-all" id="refer-link-display-web">YOUR_DOMAIN.com/login?ref=</span>
<button class="bg-emerald-500 hover:bg-emerald-600 text-white w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition shadow-sm" onclick="copyReferLink('web')">
<i class="fa-regular fa-copy"></i>
</button>
</div>
<label class="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Telegram
                        Invite Link</label>
<div class="bg-slate-50 border border-slate-200 rounded-xl p-1 pl-4 flex items-center justify-between mb-5">
<span class="text-sm text-slate-600 font-medium truncate pr-2 select-all" id="refer-link-display-tg">t.me/YOUR_BOT_USERNAME?start=ref_</span>
<button class="bg-[#0088cc] hover:bg-[#0077b5] text-white w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition shadow-sm" onclick="copyReferLink('tg')">
<i class="fa-regular fa-copy"></i>
</button>
</div>
<div class="grid grid-cols-2 gap-3">
<button class="w-full bg-[#0088cc] hover:bg-[#0077b5] text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-sm" onclick="shareReferTelegram()">
<i class="fa-brands fa-telegram text-lg"></i> Telegram
                        </button>
<button class="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-sm" onclick="shareReferWhatsApp()">
<i class="fa-brands fa-whatsapp text-lg"></i> WhatsApp
                        </button>
</div>
</section>

<section class="mt-4 px-2">
<h3 class="font-bold text-slate-800 mb-5 text-center">How it works</h3>
<div class="relative border-l-2 border-indigo-100 ml-4 pb-2">

<div class="mb-8 relative">
<div class="absolute -left-[17px] top-0 w-8 h-8 bg-white border-4 border-indigo-100 rounded-full flex items-center justify-center shadow-sm">
<div class="w-2.5 h-2.5 bg-indigo-500 rounded-full"></div>
</div>
<div class="ml-10">
<h4 class="font-bold text-slate-800 text-sm">Share your link</h4>
<p class="text-xs text-slate-500 mt-1 leading-relaxed">Send your unique link to your
                                    friends via Telegram, WhatsApp, or anywhere.</p>
</div>
</div>

<div class="mb-8 relative">
<div class="absolute -left-[17px] top-0 w-8 h-8 bg-white border-4 border-indigo-100 rounded-full flex items-center justify-center shadow-sm">
<div class="w-2.5 h-2.5 bg-purple-500 rounded-full"></div>
</div>
<div class="ml-10">
<h4 class="font-bold text-slate-800 text-sm">Friend joins &amp; buys</h4>
<p class="text-xs text-slate-500 mt-1 leading-relaxed">When your friend joins using your
                                    link and purchases any VPN or Subscription.</p>
</div>
</div>

<div class="relative">
<div class="absolute -left-[17px] top-0 w-8 h-8 bg-white border-4 border-indigo-100 rounded-full flex items-center justify-center shadow-sm">
<div class="w-2.5 h-2.5 bg-emerald-500 rounded-full"></div>
</div>
<div class="ml-10">
<h4 class="font-bold text-slate-800 text-sm">You earn rewards</h4>
<p class="text-xs text-slate-500 mt-1 leading-relaxed">You instantly receive the
                                    referral bonus directly into your wallet balance!</p>
</div>
</div>
</div>
</section>
</div>
</div>
<div class="view-section" id="vpn-store-view">
<header class="flex items-center p-4 bg-white sticky top-0 z-20 shadow-sm border-b border-gray-100">
<button class="text-gray-600 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100" onclick="switchTab('home')">
<i class="fa-solid fa-arrow-left"></i>
</button>
<h2 class="text-lg font-bold text-gray-800 ml-2" id="store-view-title">VPN Services</h2>
</header>
<div class="p-4 space-y-4" id="vpn-products-container">

</div>
</div>

<div class="view-section bg-gray-50 min-h-screen pb-40" id="vpn-rules-view">
<header class="flex items-center p-4 bg-white sticky top-0 z-20 shadow-sm border-b border-gray-100">
<button class="text-gray-600 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 mr-2" onclick="if(currentPlanToBuy) switchTab('vpn-package'); else switchTab('vpn-store');">
<i class="fa-solid fa-arrow-left"></i>
</button>
<h2 class="text-lg font-bold text-gray-800">VPN Rules &amp; Replacement Policy</h2>
</header>
<div class="p-4 space-y-4">
<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
<div class="flex items-center gap-2 mb-3">
<div class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
<i class="fa-solid fa-shield-halved"></i>
</div>
<h3 class="font-bold text-blue-600 text-base">Account Rules</h3>
</div>
<ul class="space-y-2 text-xs text-gray-600 pl-2">
<li class="flex items-start gap-2">
<div class="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div> Account details
                            (email/password) must not be changed.
                        </li>
<li class="flex items-start gap-2">
<div class="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div> Do not share your
                            account with others.
                        </li>
<li class="flex items-start gap-2">
<div class="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div> Do not use the
                            account on multiple devices at the same time.
                        </li>
<li class="flex items-start gap-2">
<div class="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div> Do not change
                            security settings or enable suspicious activities.
                        </li>
</ul>
</div>
<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
<div class="flex items-center gap-2 mb-3">
<div class="w-8 h-8 rounded-full bg-emerald-100 text-emerald-500 flex items-center justify-center">
<i class="fa-solid fa-arrows-rotate"></i>
</div>
<h3 class="font-bold text-emerald-500 text-base">Replacement Policy</h3>
</div>
<ul class="space-y-2 text-xs text-gray-600 pl-2">
<li class="flex items-start gap-2">
<div class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div> Replacement is
                            available only for valid technical issues.
                        </li>
<li class="flex items-start gap-2">
<div class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div> You must provide
                            Order ID &amp; problem screenshot.
                        </li>
<li class="flex items-start gap-2">
<div class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div> No replacement
                            for changes made by the user.
                        </li>
<li class="flex items-start gap-2">
<div class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div> No replacement
                            after the subscription expires.
                        </li>
</ul>
</div>
<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
<div class="flex items-center gap-2 mb-3">
<div class="w-8 h-8 rounded-full bg-purple-100 text-purple-500 flex items-center justify-center">
<i class="fa-regular fa-clock"></i>
</div>
<h3 class="font-bold text-purple-500 text-base">Replacement Time</h3>
</div>
<ul class="space-y-2 text-xs text-gray-600 pl-2">
<li class="flex items-start gap-2">
<div class="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0"></div> After reporting
                            the issue, our support team will verify it.
                        </li>
<li class="flex items-start gap-2">
<div class="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0"></div> If the issue is
                            valid, replacement will be provided soon.
                        </li>
<li class="flex items-start gap-2">
<div class="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0"></div> Usually
                            replacement is completed within 24 hours.
                        </li>
</ul>
</div>
<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
<div class="flex items-center gap-2 mb-3">
<div class="w-8 h-8 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center">
<i class="fa-solid fa-triangle-exclamation"></i>
</div>
<h3 class="font-bold text-orange-500 text-base">Important</h3>
</div>
<div class="bg-orange-50 rounded-xl p-3 border border-orange-100">
<p class="text-xs text-orange-800 leading-relaxed font-medium">Please read the rules carefully
                            before purchasing.<br/>Breaking the rules may result in no replacement.</p>
</div>
</div>
</div>
<div class="sticky bottom-[80px] bg-white/90 backdrop-blur-md border border-gray-200/60 rounded-2xl p-3 flex gap-3 z-30 shadow-[0_8px_30px_rgb(0,0,0,0.12)] mx-4 mb-4 mt-8">
<button class="flex-1 bg-white border border-gray-200 text-gray-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition shadow-sm" onclick="switchTab('support')">
<i class="fa-solid fa-headset text-blue-500"></i> Contact Support
                </button>
<button class="flex-1 bg-blue-600 disabled:bg-blue-300 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-sm" disabled="" id="vpn-agree-btn-view">
<i class="fa-solid fa-shield-halved"></i> <span id="vpn-agree-text-view">Wait (5s)</span>
</button>
</div>
</div>

<div class="view-section bg-slate-50 min-h-screen" id="vpn-package-view">
<header class="flex items-center p-4 bg-white sticky top-0 z-20 shadow-sm border-b border-gray-100">
<button class="text-gray-600 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100" onclick="switchTab('vpn-store'); renderVPNs();">
<i class="fa-solid fa-arrow-left text-lg"></i>
</button>
<h2 class="text-xl font-black text-slate-800 ml-2" id="selected-vpn-title">Packages</h2>
</header>
<div class="px-4 pt-4" id="dynamic-package-header"></div>
<div class="px-4 pb-6 space-y-4 mt-2" id="vpn-packages-container">

</div>
</div>

<div class="fixed inset-0 bg-black/60 z-[60] hidden flex-col items-center justify-end md:justify-center p-0 md:p-4" id="mail-details-modal">
<div class="bg-white w-full max-w-md rounded-t-3xl md:rounded-3xl shadow-2xl transition-transform transform translate-y-full flex flex-col max-h-[90vh]" id="mail-details-modal-content">

<div class="p-5 border-b border-gray-100 flex justify-between items-start shrink-0">
<div class="flex items-center gap-4 flex-1 pr-4">
<div class="w-14 h-14 shrink-0" id="mail-details-icon"></div>
<div>
<h3 class="font-bold text-xl text-gray-800 leading-tight" id="mail-details-name">Name</h3>
<div class="text-sm font-bold text-blue-600 mt-1" id="mail-details-price">৳ 0.00</div>
</div>
</div>
<button class="text-gray-400 hover:text-red-500 w-8 h-8 shrink-0 rounded-full bg-gray-50 flex items-center justify-center transition" onclick="closeMailDetailsModal()">
<i class="fa-solid fa-xmark"></i>
</button>
</div>

<div class="flex-1 overflow-y-auto p-5 space-y-5">

<div class="hidden" id="mail-variant-selector-wrap">
<div class="flex items-center justify-between mb-2">
<h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider">Select Country / Region</h4>
<span class="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">Instant Delivery</span>
</div>
<div class="grid grid-cols-3 gap-2.5" id="mail-variant-list"></div>
</div>

<div>
<h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Description</h4>
<div class="text-sm text-gray-600 bg-gray-50 p-4 rounded-xl whitespace-pre-wrap leading-relaxed" id="mail-details-notes">
                            No description provided.</div>
</div>

<div class="space-y-3">
<div class="flex items-center justify-between">
<h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider">Quantity / পরিমাণ</h4>
<span class="text-[10px] text-indigo-600 font-bold">Quick suggestions</span>
</div>

<div class="grid grid-cols-5 gap-1.5" id="mail-modal-suggestions">
<button class="mail-sug-chip py-1.5 rounded-xl border font-bold text-xs bg-indigo-600 text-white border-indigo-600 shadow-sm transition" data-preset="1" onclick="setMailQtyPreset(1)" type="button">1</button>
<button class="mail-sug-chip py-1.5 rounded-xl border font-bold text-xs bg-white text-gray-700 border-gray-200 hover:bg-gray-50 transition" data-preset="10" onclick="setMailQtyPreset(10)" type="button">10</button>
<button class="mail-sug-chip py-1.5 rounded-xl border font-bold text-xs bg-white text-gray-700 border-gray-200 hover:bg-gray-50 transition" data-preset="20" onclick="setMailQtyPreset(20)" type="button">20</button>
<button class="mail-sug-chip py-1.5 rounded-xl border font-bold text-xs bg-white text-gray-700 border-gray-200 hover:bg-gray-50 transition" data-preset="50" onclick="setMailQtyPreset(50)" type="button">50</button>
<button class="mail-sug-chip py-1.5 rounded-xl border font-bold text-xs bg-white text-gray-700 border-gray-200 hover:bg-gray-50 transition" data-preset="100" onclick="setMailQtyPreset(100)" type="button">100</button>
</div>

<div class="flex items-center gap-3 bg-gray-50 p-3 rounded-2xl border border-gray-100">
<div class="flex items-center justify-between bg-white border border-gray-200 rounded-xl p-1 w-36 shadow-xs">
<button class="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition active:scale-95 cursor-pointer" onclick="changeMailQty(-1)" type="button">
<i class="fa-solid fa-minus text-xs"></i>
</button>
<input class="w-14 text-center font-black text-gray-800 text-sm focus:outline-none bg-transparent [appearance:textfield] [&amp;::-webkit-outer-spin-button]:appearance-none [&amp;::-webkit-inner-spin-button]:appearance-none" id="mail-qty-input" min="1" oninput="onMailQtyManualInput(this.value)" placeholder="1" type="number" value="1"/>
<button class="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition active:scale-95 cursor-pointer" onclick="changeMailQty(1)" type="button">
<i class="fa-solid fa-plus text-xs"></i>
</button>
</div>
<button class="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/30 transition flex justify-center items-center gap-2 active:scale-95 cursor-pointer" id="mail-buy-now-btn" onclick="buyMailProduct()" type="button">
<i class="fa-solid fa-cart-shopping text-xs"></i> <span>Buy Now (<span id="mail-total-price">৳ 0</span>)</span>
</button>
<div class="hidden flex-1" id="mail-variant-notify-wrap"></div>
</div>

<div class="hidden bg-red-50 border border-red-200 rounded-2xl p-3 flex items-center justify-between gap-2" id="mail-balance-warning">
<div class="flex items-center gap-2 text-red-700">
<i class="fa-solid fa-triangle-exclamation text-sm shrink-0"></i>
<span class="text-xs font-bold leading-snug" id="mail-balance-warning-text">Balance low! Please add balance first.</span>
</div>
<button class="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold rounded-xl shadow-xs shrink-0 transition cursor-pointer" onclick="closeMailDetailsModal(); switchTab('add-balance');" type="button">
                                + Add Balance
                            </button>
</div>
</div>
</div>
</div>
</div>

<div class="fixed inset-0 bg-black/60 z-[60] hidden flex-col items-center justify-end md:justify-center p-0 md:p-4" id="payment-modal">
<div class="bg-white w-full max-w-md rounded-t-3xl md:rounded-3xl p-5 shadow-2xl transition-transform transform translate-y-full" id="payment-modal-content">
<div class="flex justify-between items-center mb-4 pb-3 border-b border-gray-100">
<h3 class="font-bold text-lg text-gray-800">Checkout</h3>
<button class="text-gray-400 hover:text-red-500 w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center" onclick="closePaymentModal()">
<i class="fa-solid fa-xmark"></i>
</button>
</div>
<div class="hidden w-full bg-gradient-to-r from-yellow-50 to-yellow-100/50 text-yellow-700 rounded-2xl p-3 mb-4 text-xs font-bold border border-yellow-200 flex items-center justify-center gap-2 shadow-sm" id="payment-coin-banner">
</div>
<div class="space-y-4" id="pay-step-1">
<p class="text-sm text-gray-500 text-center mb-2">Select Payment Method</p>
<div class="grid grid-cols-2 gap-3" id="payment-methods-container">

</div>
</div>
<div class="space-y-3 hidden flex-col" id="pay-step-2">

<div class="border border-gray-100 rounded-xl p-3 flex items-center justify-center gap-3">
<div class="flex items-center justify-center" id="pay-method-logo-display"></div>
<span class="font-bold text-gray-800">Secure Payment</span>
</div>

<div class="border border-gray-100 rounded-xl p-3">
<div class="flex gap-2">
<input class="w-full border-2 border-gray-100 p-2 rounded-lg uppercase text-sm font-bold focus:border-blue-500 outline-none text-center" id="coupon-input-code" placeholder="Have a coupon code?" type="text"/>
<button class="bg-slate-800 text-white font-bold px-4 rounded-lg text-sm hover:bg-slate-900 transition whitespace-nowrap" onclick="applyCoupon()">Apply</button>
</div>
<div class="text-xs font-bold text-center mt-2 hidden" id="coupon-message"></div>
</div>

<div class="border border-gray-100 rounded-xl p-4 text-center">
<span class="font-bold text-3xl text-gray-800" id="pay-amount">৳ 0</span>
</div>

<div class="rounded-xl p-5 text-white shadow-md relative overflow-hidden" id="pay-instruction-box">

<div class="hidden text-center mb-3" id="payment-timer-container">
<div class="inline-flex items-center gap-2 bg-white/20 border border-white/30 px-3 py-1.5 rounded-full text-white font-bold text-sm shadow-sm">
<i class="fa-solid fa-stopwatch animate-pulse"></i>
<span>Session Expires in: </span>
<span id="payment-timer-text">15:00</span>
</div>
</div>
<div class="absolute top-3 right-3 bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold"><i class="fa-solid fa-globe"></i> BN</div>
<ul class="space-y-3 text-xs md:text-sm font-medium opacity-90 leading-relaxed list-none" id="pay-instruction-list">

</ul>

<div class="mt-5 pt-4 border-t border-white/20">

<div id="trx-input-container">
<h4 class="text-center font-bold text-sm mb-2 opacity-90">ট্রানজ্যাকশন আইডি দিন</h4>
<input class="w-full bg-white text-gray-800 border-0 p-3 rounded-xl text-center font-bold focus:ring-2 focus:ring-white/50 outline-none shadow-inner" id="trx-id-input" placeholder="ট্রানজ্যাকশন আইডি দিন" type="text"/>
</div>

<div class="hidden mt-3 pt-3 border-t border-white/20" id="screenshot-upload-container">
<h4 class="text-center font-bold text-sm mb-2 opacity-90 text-white"><i class="fa-solid fa-cloud-arrow-up"></i> Upload Payment Screenshot</h4>
<label class="cursor-pointer block w-full border-2 border-dashed border-white/40 bg-white/10 hover:bg-white/20 transition rounded-xl p-4 text-center" for="screenshot-input">
<i class="fa-regular fa-image text-3xl mb-2 text-white/80"></i>
<p class="text-xs font-semibold text-white/90" id="screenshot-filename">Click to
                                        select receipt</p>
</label>
<input accept="image/*" class="hidden" id="screenshot-input" onchange="document.getElementById('screenshot-filename').innerText = this.files[0] ? this.files[0].name : 'Click to select receipt'" type="file"/>
</div>
</div>
</div>

<div class="flex gap-2 mt-2">
<button class="px-4 py-3 border border-gray-200 text-gray-600 rounded-xl font-bold hover:bg-gray-50" onclick="goPayStep(1)"><i class="fa-solid fa-arrow-left"></i></button>
<button class="flex-1 bg-red-700 text-white rounded-xl font-bold hover:bg-red-800 transition shadow-sm text-lg tracking-wide uppercase" onclick="submitPayment()">VERIFY</button>
</div>
</div>
<div class="hidden text-center py-6" id="pay-step-success">
<div class="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
<i class="fa-solid fa-check text-4xl"></i>
</div>
<h3 class="text-xl font-bold text-gray-800 mb-1">Order Submitted!</h3>
<p class="text-xs text-gray-500 mb-6">Your account details will be delivered soon.</p>
<button class="w-full bg-blue-600 text-white py-3 rounded-xl font-bold" onclick="finishOrder()">Go
                        to Orders</button>
</div>
</div>
</div>

<div class="view-section" id="popular-products-view">
<header class="flex items-center p-4 bg-white sticky top-0 z-20 shadow-sm border-b border-gray-100">
<button class="text-gray-600 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100" onclick="switchTab('home')">
<i class="fa-solid fa-arrow-left"></i>
</button>
<h2 class="text-lg font-bold text-gray-800 ml-2 flex items-center gap-2">
<img alt="🔥" class="w-5 h-5 object-contain inline-block -mt-0.5" src="/uploads/fire.webp"/> Popular Products</h2>
</header>
<div class="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" id="all-popular-products-container">

</div>
</div>

<div class="view-section hidden" id="checkout-view" style="min-height: 100vh; background: #f8fafc; padding-bottom: 90px;">

<header class="flex items-center justify-between p-4 bg-white sticky top-0 z-20 shadow-sm rounded-b-3xl">
<div class="flex items-center gap-3">
<button class="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors" onclick="switchTab('home')">
<i class="fa-solid fa-arrow-left"></i>
</button>
<div>
<h2 class="text-xl font-bold text-slate-800 leading-tight" id="checkout-header-title">Checkout</h2>
<p class="text-[10px] text-slate-500 font-medium uppercase tracking-wide" id="checkout-header-subtitle">Complete your transaction</p>
</div>
</div>
<div class="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-emerald-100">
<i class="fa-solid fa-shield-halved text-sm"></i>
<div class="text-[10px] font-bold leading-tight">Trusted Store<br/><span class="font-normal opacity-80">Safe &amp; Secure</span></div>
</div>
</header>
<div class="p-4 space-y-4 mt-2">

<div class="bg-white rounded-3xl p-5 shadow-sm border border-slate-100/60 relative overflow-hidden" id="checkout-product-card">

<div class="absolute -right-6 -top-6 w-32 h-32 bg-blue-50/80 rounded-full blur-2xl"></div>
<div class="absolute -left-6 -bottom-6 w-32 h-32 bg-indigo-50/80 rounded-full blur-2xl"></div>
<div class="flex gap-4 relative z-10">

<div class="w-20 h-20 shrink-0 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm relative p-2" id="checkout-product-logo-container">
<i class="fa-solid fa-box-open text-slate-400 text-3xl hidden" id="checkout-product-logo-fallback"></i>
<img class="w-full h-full object-contain drop-shadow-md" id="checkout-product-logo" onerror="this.style.display='none'; document.getElementById('checkout-product-logo-fallback').style.display='block';" src=""/>
<div class="absolute -bottom-2 -right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm">
<i class="fa-solid fa-crown text-yellow-500 text-xs"></i>
</div>
</div>
<div class="flex-1 py-0.5">
<div class="flex justify-between items-start">
<div>
<div class="inline-flex items-center gap-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 px-2.5 py-0.5 rounded-full text-[10px] font-bold mb-1.5 border border-blue-100/50 shadow-sm">
<i class="fa-solid fa-crown text-[8px] text-yellow-500"></i> Premium
                                    </div>
<h3 class="font-black text-lg text-slate-800 leading-tight tracking-tight" id="checkout-product-name">HMA</h3>
<p class="text-[11px] text-slate-500 mt-0.5 font-medium">Premium Digital
                                        Subscription</p>
</div>
<div class="text-right">
<div class="bg-blue-600 text-white px-3 py-1 rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 mb-1 inline-flex items-center gap-1.5 whitespace-nowrap">
<i class="fa-regular fa-calendar-days text-[10px]"></i> <span id="checkout-plan-name">7 Days</span>
</div>
<div class="font-black text-2xl text-slate-800 tracking-tight flex items-baseline gap-2">
<span id="checkout-plan-price">৳ 30</span>
<span class="hidden text-emerald-600" id="checkout-plan-discounted-price"></span>
</div>
</div>
</div>
<div class="flex items-center justify-between mt-3 pt-3 border-t border-slate-50">
<div class="flex gap-2">
<span class="inline-flex items-center gap-1.5 bg-slate-50 text-slate-600 px-2 py-1 rounded-lg text-[9px] font-bold border border-slate-100">
<i class="fa-solid fa-check-circle text-blue-500"></i> Premium Access
                                    </span>
<span class="inline-flex items-center gap-1.5 bg-slate-50 text-slate-600 px-2 py-1 rounded-lg text-[9px] font-bold border border-slate-100">
<i class="fa-solid fa-headset text-blue-500"></i> 24/7 Support
                                    </span>
</div>
<div class="hidden bg-emerald-500 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold shadow-sm shadow-emerald-500/20" id="checkout-save-badge">
                                    Save 50%
                                </div>
</div>
</div>
</div>
</div>

<div class="hidden mt-4 bg-blue-50 border-2 border-blue-400 rounded-2xl p-4 shadow-md" id="checkout-ulfa-device-box">
<div class="flex items-start gap-2.5 mb-2.5">
<div class="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
<i class="fa-solid fa-mobile-screen-button"></i>
</div>
<div class="flex-1">
<h4 class="font-extrabold text-slate-900 text-sm">ULFA App Device ID দিন (Required)</h4>
<p class="text-[11px] text-slate-600 leading-relaxed mt-0.5">
                                অ্যাপ ইন্সটল না থাকলে নিচে থেকে Download / Bot-এ নিয়ে ইন্সটল করে অ্যাপ ওপেন করুন, তারপর <b>Your Device ID (ULFA-...)</b> কপি করে এখানে দিন। আগে থেকেই ইন্সটল করা থাকলে সরাসরি Device ID দিন।
                            </p>
</div>
</div>
<input class="w-full bg-white border border-blue-300 rounded-xl px-3.5 py-2.5 text-sm font-mono font-bold uppercase text-slate-800 outline-none focus:border-blue-600 placeholder:normal-case placeholder:font-sans placeholder:text-slate-400" id="checkout-ulfa-device-id" placeholder="e.g., ULFA-A1B2C3D4" type="text"/>
<div class="grid grid-cols-2 gap-2 mt-2.5">
<button class="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5" onclick="downloadUlfaApk()" type="button">
<i class="fa-solid fa-download text-blue-600"></i> Download APK
                        </button>
<button class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5" onclick="sendUlfaApkToBot()" type="button">
<i class="fa-brands fa-telegram"></i> Send Me in Bot
                        </button>
</div>
</div>

<div class="bg-white rounded-2xl p-2 pl-3 shadow-sm border border-slate-100 flex items-center gap-2 mt-4">
<div class="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center shrink-0">
<i class="fa-solid fa-ticket"></i>
</div>
<input class="flex-1 bg-transparent border-none text-sm font-bold uppercase focus:ring-0 px-1 outline-none text-slate-700 placeholder:text-slate-400 placeholder:normal-case placeholder:font-medium" id="checkout-coupon-input" placeholder="Have a coupon code?"/>
<button class="bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all active:scale-95 shrink-0" onclick="applyCheckoutCoupon()">Apply</button>
</div>
<div class="text-[11px] font-bold text-center hidden mt-2" id="checkout-coupon-message"></div>

<div class="mt-6">
<div class="flex items-center gap-3 mb-4 px-1">
<div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 shadow-sm shadow-blue-500/5">
<i class="fa-solid fa-credit-card"></i>
</div>
<div class="flex-1">
<h3 class="font-black text-slate-800 text-base leading-tight">Select Payment Method</h3>
<p class="text-[11px] text-slate-500 font-medium">Choose your preferred payment method</p>
</div>
<div class="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl text-[10px] font-bold border border-emerald-100 flex items-center gap-1.5">
<i class="fa-solid fa-shield-halved"></i> 100% Secure
                        </div>
</div>
<div class="grid grid-cols-2 gap-3" id="checkout-methods-grid">

</div>
</div>
</div>

<div class="mt-6 px-4 pb-8">
<button class="w-full py-4 rounded-2xl text-white font-black text-lg shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 transform active:scale-[0.98] transition-all bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700" onclick="proceedToPaymentStep2()">
<i class="fa-solid fa-credit-card"></i> Proceed to Pay <i class="fa-solid fa-arrow-right-long text-sm opacity-80 ml-1"></i>
</button>
</div>
</div>

<div class="view-section hidden" id="checkout-step2-view" style="min-height: 100vh; background: #f8fafc; padding-bottom: 90px;">
<header class="flex items-center p-4 bg-white sticky top-0 z-20 shadow-sm rounded-b-3xl">
<button class="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors mr-3" onclick="switchTab('checkout')">
<i class="fa-solid fa-arrow-left"></i>
</button>
<div class="flex items-center gap-2">
<img alt="App Logo" class="w-8 h-8 rounded-lg object-cover shadow-sm" src="/diginexa-logo.jpg"/>
<div class="min-w-0">
<h1 class="text-lg font-bold text-emerald-600 leading-tight flex items-center gap-1">DigiNexa
                            <i class="fa-solid fa-cart-shopping text-slate-700"></i></h1>
<p class="text-[9px] text-slate-500 truncate">Fast • Secure • Trusted</p>
</div>
</div>
<div class="ml-auto flex items-center gap-1 bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full border border-emerald-100">
<i class="fa-solid fa-shield-halved text-xs"></i>
<div class="flex flex-col">
<span class="text-[8px] font-bold leading-none">100% Safe</span>
<span class="text-[7px] leading-none">Trusted Platform</span>
</div>
</div>
</header>
<div class="p-4 space-y-4 mt-2">

<div class="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-slate-100 relative overflow-hidden">
<div class="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-emerald-50 to-transparent pointer-events-none">
</div>
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center text-xl">
<i class="fa-solid fa-wallet"></i>
</div>
<span class="text-slate-500 font-bold text-sm">Total Amount</span>
</div>
<div class="text-3xl font-black text-slate-800 tracking-tight z-10" id="checkout-step2-amount">৳ 180
                    </div>
</div>

<div class="rounded-3xl p-5 shadow-xl relative overflow-hidden transition-colors duration-300 border" id="checkout-step2-card">

<div class="flex items-center justify-between mb-6">
<div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 px-3 py-1.5 rounded-full text-white font-bold text-xs shadow-sm">
<i class="fa-regular fa-clock text-white"></i>
<span>Session Expires in: </span>
<span class="font-mono tracking-wider" id="checkout-timer-text">15:00</span>
</div>
<div class="bg-white/90 px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5 border border-white" id="checkout-step2-method-badge">

</div>
</div>

<ul class="space-y-4 text-sm font-medium leading-relaxed list-none relative z-10 text-white" id="checkout-instruction-list">

</ul>

<div class="mt-5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl p-3 flex items-center gap-3 shadow-inner">
<div class="w-8 h-8 rounded-full bg-white/90 text-slate-700 flex items-center justify-center shrink-0 shadow-sm">
<i class="fa-solid fa-shield-halved text-lg"></i>
</div>
<p class="text-[10px] text-white/95 font-bold leading-snug tracking-wide">টাকা পাঠানোর পর নিচের
                            বাটনে ক্লিক করুন এবং পেমেন্ট ভেরিফাই করুন।</p>
</div>
<div class="mt-4 relative z-10">
<div class="relative bg-white rounded-xl shadow-sm border border-white overflow-hidden flex items-center" id="checkout-trx-input-container">
<div class="w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-400 shrink-0 border-r border-slate-100">
<i class="fa-solid fa-check-double text-slate-500"></i>
</div>
<input class="w-full bg-transparent text-slate-800 placeholder-slate-400 px-3 py-3 font-bold text-sm focus:outline-none focus:bg-slate-50 transition-colors" id="checkout-trx-id-input" placeholder="ট্রানজ্যাকশন আইডি দিন" type="text"/>
<div class="w-10 h-10 flex items-center justify-center text-slate-400 shrink-0 cursor-pointer border-l border-slate-100 bg-slate-50">
<i class="fa-solid fa-chevron-right text-xs"></i>
</div>
</div>
<div class="hidden mt-4 bg-white/10 backdrop-blur-sm border-2 border-dashed border-white/40 rounded-xl p-4 text-center cursor-pointer hover:bg-white/20 transition-colors" id="checkout-screenshot-upload-container">
<label class="cursor-pointer flex flex-col items-center justify-center w-full" for="checkout-screenshot-input">
<i class="fa-regular fa-image text-2xl text-white mb-2"></i>
<p class="text-sm font-bold text-white" id="checkout-screenshot-filename">Click to
                                    upload receipt</p>
</label>
<input accept="image/*" class="hidden" id="checkout-screenshot-input" onchange="document.getElementById('checkout-screenshot-filename').innerText = this.files[0] ? this.files[0].name : 'Click to upload receipt'" type="file"/>
</div>
</div>
</div>
</div>
<div class="mt-6 px-4 pb-8 flex gap-3">
<button class="flex-[1] py-4 rounded-2xl text-slate-700 font-bold text-base bg-white border-2 border-slate-200 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2" onclick="switchTab('checkout')">
<i class="fa-solid fa-arrow-left"></i> Back
                </button>
<button class="flex-[2] py-4 rounded-2xl text-white font-black text-lg shadow-xl shadow-red-500/20 flex items-center justify-center gap-2 transform active:scale-[0.98] transition-all bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700" onclick="submitCheckoutPayment()">
<i class="fa-solid fa-circle-check"></i> VERIFY
                </button>
</div>
</div>

<div class="fixed inset-0 bg-black/60 z-[60] hidden flex-col items-center justify-end md:justify-center p-0 md:p-4" id="order-details-modal">
<div class="bg-white w-full max-w-md max-h-[90vh] rounded-t-3xl md:rounded-3xl p-5 shadow-2xl transition-transform transform translate-y-full flex flex-col" id="order-details-content">
<div class="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100 shrink-0">
<button class="w-8 h-8 flex justify-center items-center rounded-full bg-gray-50 hover:bg-gray-100 transition text-gray-600 shadow-sm border border-gray-200 shrink-0" onclick="closeOrderDetails()">
<i class="fa-solid fa-arrow-left"></i>
</button>
<h3 class="font-bold text-lg text-gray-800 truncate">Order Details</h3>
</div>
<div class="space-y-4 overflow-y-auto custom-scrollbar pr-1" id="order-details-body">

</div>
</div>
</div>


<div class="view-section" id="add-balance-view">

<header class="flex items-center justify-between p-4 bg-transparent sticky top-0 z-20">
<div class="flex items-center gap-2">

<img alt="App Logo" class="w-10 h-10 shrink-0 rounded-xl object-cover shadow-md" src="/diginexa-logo.jpg"/>
<div class="min-w-0 flex-1">
<h1 class="text-xl font-bold truncate text-gray-800 leading-tight">DigiNexa</h1>
<p class="text-[10px] md:text-xs text-gray-500 truncate flex items-center gap-1">
                            Digital Access, All in One Place
                        </p>
</div>
</div>
<div class="flex items-center gap-2 md:gap-3 shrink-0">

<div class="flex items-center bg-white border border-gray-100 rounded-full whitespace-nowrap shrink-0 px-3 py-1.5 shadow-sm">
<i class="fa-solid fa-wallet text-blue-500 mr-2 text-sm"></i>
<span class="font-bold text-green-600 text-sm user-balance-text">৳ 0.00</span>
</div>

<div class="w-9 h-9 bg-white text-gray-500 rounded-full flex items-center justify-center border border-gray-100 shadow-sm relative">
<div class="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></div>
<i class="fa-regular fa-bell text-lg"></i>
</div>
</div>
</header>

<section class="px-4 pt-3 pb-1">

<div class="rounded-3xl p-5 relative overflow-hidden shadow-2xl border border-white/5" style="background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);">

<div class="shimmer-line pointer-events-none"></div>

<div class="glow-orb absolute -top-8 -right-8 w-40 h-40 rounded-full pointer-events-none" style="background: radial-gradient(circle, rgba(139,92,246,0.35) 0%, transparent 70%);"></div>
<div class="glow-orb absolute -bottom-10 -left-6 w-36 h-36 rounded-full pointer-events-none" style="background: radial-gradient(circle, rgba(59,130,246,0.28) 0%, transparent 70%); animation-delay:2s;">
</div>

<div class="absolute inset-0 pointer-events-none opacity-[0.04]" style="background-image: repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 32px), repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 32px);">
</div>

<div class="relative z-10 flex items-start justify-between mb-3">
<div>
<div class="flex items-center gap-2 mb-1">
<div class="w-7 h-7 rounded-lg flex items-center justify-center" style="background: linear-gradient(135deg, #7c3aed, #4f46e5);">
<i class="fa-solid fa-wallet text-white text-xs"></i>
</div>
<span class="text-xs font-bold tracking-widest uppercase" style="color: rgba(167,139,250,0.9); letter-spacing: 0.15em;">Top Up</span>
</div>
<h2 class="text-[26px] font-black text-white leading-tight tracking-tight">
                                Add Balance
                            </h2>
<p class="text-xs mt-0.5" style="color: rgba(196,181,253,0.7);">
                                Instant • 100% Secure • Multiple Methods
                            </p>
</div>

<div class="flex flex-col items-end gap-1 shrink-0">
<div class="rounded-2xl px-3 py-2 text-right" style="background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(8px);">
<p class="text-[9px] font-semibold uppercase tracking-wider" style="color:rgba(167,139,250,0.8);">Your Balance</p>
<p class="text-base font-black text-white user-balance-text leading-tight">৳ 0.00</p>
</div>
</div>
</div>

<div class="relative z-10 h-px mb-3" style="background: linear-gradient(90deg, rgba(139,92,246,0.4), rgba(99,102,241,0.2), transparent);">
</div>

<div class="relative z-10 flex items-center gap-2 flex-wrap">
<span class="text-[9px] font-bold tracking-wider uppercase mr-1" style="color: rgba(148,163,184,0.7);">Pay via</span>

<div class="hero-badge flex items-center gap-1.5 rounded-full px-2 py-1" style="background: rgba(231,19,109,0.13); border: 1px solid rgba(231,19,109,0.35);">
<img class="w-4 h-4 rounded-full object-cover" src="https://www.bing.com/th/id/OIP.oSeS4AHCyKsCimpax6Ee8AHaHa?w=193&amp;h=193&amp;c=8&amp;rs=1&amp;qlt=90&amp;o=6&amp;pid=ImgAns&amp;rm=2" style="background:#e7136d;"/>
<span class="text-[10px] font-bold text-[#f472b6]">bKash</span>
</div>

<div class="hero-badge flex items-center gap-1.5 rounded-full px-2 py-1" style="background: rgba(239,68,68,0.13); border: 1px solid rgba(239,68,68,0.35);">
<img class="w-4 h-4 rounded-full object-cover" src="https://freelogopng.com/images/all_img/1679248787Nagad-Logo.png" style="background:#fff;"/>
<span class="text-[10px] font-bold text-[#fca5a5]">Nagad</span>
</div>

<div class="hero-badge flex items-center gap-1.5 rounded-full px-2 py-1" style="background: rgba(124,58,237,0.13); border: 1px solid rgba(124,58,237,0.35);">
<img class="w-4 h-4 rounded-full object-cover" src="https://vectorseek.com/wp-content/uploads/2024/01/dutch-bangla-rocket-Logo-Vector.svg-.png" style="background:#fff;"/>
<span class="text-[10px] font-bold text-[#c4b5fd]">Rocket</span>
</div>

<div class="hero-badge flex items-center gap-1.5 rounded-full px-2 py-1" style="background: rgba(243,186,47,0.13); border: 1px solid rgba(243,186,47,0.4);">
<img class="w-4 h-4 rounded-full object-cover" src="https://crystalpng.com/wp-content/uploads/2025/03/binance_logo.png" style="background:#F0B90B;"/>
<span class="text-[10px] font-bold text-[#fde68a]">Binance</span>
</div>

<div class="hero-badge flex items-center gap-1.5 rounded-full px-2 py-1" style="background: rgba(38,161,123,0.13); border: 1px solid rgba(38,161,123,0.4);">
<img class="w-4 h-4 rounded-full object-cover" src="https://fxmeta5ai.com/public/web/img/usdt-bep20.png" style="background:#26a17b;"/>
<span class="text-[10px] font-bold text-[#6ee7b7]">BEP20</span>
</div>
</div>

<div class="relative z-10 flex items-center gap-4 mt-3 pt-3" style="border-top: 1px solid rgba(255,255,255,0.06);">
<div class="flex items-center gap-1.5">
<i class="fa-solid fa-shield-halved text-emerald-400 text-xs"></i>
<span class="text-[10px] font-semibold text-emerald-300">SSL Secured</span>
</div>
<div class="flex items-center gap-1.5">
<i class="fa-solid fa-bolt text-amber-400 text-xs"></i>
<span class="text-[10px] font-semibold text-amber-200">Instant Credit</span>
</div>
<div class="flex items-center gap-1.5">
<i class="fa-solid fa-clock-rotate-left text-blue-400 text-xs"></i>
<span class="text-[10px] font-semibold text-blue-200">24/7 Support</span>
</div>
</div>
</div>
</section>

<section class="px-4 py-3 flex flex-col md:flex-row gap-4">

<div class="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-4 md:p-5 flex items-center gap-4 shadow-md shadow-indigo-200">
<div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white text-2xl">
<i class="fa-solid fa-wallet"></i>
</div>
<div class="text-white flex-1">
<p class="text-xs text-indigo-100 mb-1">Current Balance</p>
<div class="flex items-center justify-between">
<h3 class="text-2xl font-bold user-balance-text" id="current-balance-display">৳ 0.00</h3>
<i class="fa-regular fa-eye text-indigo-200 cursor-pointer text-lg" id="current-balance-icon" onclick="toggleBalanceVisibility()"></i>
</div>
</div>
</div>

<div class="flex-1 bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-gray-100 flex flex-col justify-center">
<label class="text-sm font-bold text-gray-800 mb-1">Add any amount to continue</label>
<p class="text-[10px] text-gray-500 truncate mb-2" id="min-add-balance-text"></p>
<div class="relative">
<span class="currency-symbol absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 font-medium">৳</span>
<input class="w-full pl-8 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" id="add-balance-input" oninput="checkAddBalance()" placeholder="0.00" type="number"/>
</div>
</div>
</section>

<section class="px-4 py-2">
<h3 class="font-bold text-gray-800 text-sm mb-3">Quick Amount</h3>
<div class="flex gap-3 overflow-x-auto hide-scroll pb-2" id="quick-amount-container">
<button class="quick-amt-btn flex-shrink-0 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 shadow-sm" onclick="setAddBalance(50, this)">৳ 50</button>
<button class="quick-amt-btn flex-shrink-0 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 shadow-sm" onclick="setAddBalance(100, this)">৳ 100</button>
<button class="quick-amt-btn flex-shrink-0 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 shadow-sm" onclick="setAddBalance(200, this)">৳ 200</button>
<button class="quick-amt-btn flex-shrink-0 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 shadow-sm" onclick="setAddBalance(500, this)">৳ 500</button>
<button class="quick-amt-btn flex-shrink-0 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 shadow-sm" onclick="setAddBalance(1000, this)">৳ 1,000</button>
<button class="quick-amt-btn flex-shrink-0 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 shadow-sm" onclick="setAddBalance(2000, this)">৳ 2,000</button>
</div>
</section>

<section class="px-4 py-4 hidden" id="add-balance-methods-section">
<h3 class="font-bold text-gray-800 text-sm mb-3">Select Payment Method to Proceed</h3>
<div class="grid grid-cols-2 md:grid-cols-4 gap-3" id="add-balance-methods-container">
</div>
</section>
</div>




<div class="view-section" id="orders-view">
<header class="flex items-center justify-between p-4 bg-transparent sticky top-0 z-20">
<div class="flex items-center gap-2">

<img alt="App Logo" class="w-10 h-10 shrink-0 rounded-xl object-cover shadow-md" src="/diginexa-logo.jpg"/>
<div class="min-w-0 flex-1">
<h1 class="text-xl font-bold truncate text-gray-800 leading-tight">DigiNexa</h1>
<p class="text-[10px] md:text-xs text-gray-500 truncate flex items-center gap-1">
                            Digital Access, All in One Place
                        </p>
</div>
</div>
<div class="flex items-center gap-2 md:gap-3 shrink-0">

<div class="flex items-center bg-white border border-gray-100 rounded-full whitespace-nowrap shrink-0 px-3 py-1.5 shadow-sm">
<i class="fa-solid fa-wallet text-blue-500 mr-2 text-sm"></i>
<span class="font-bold text-green-600 text-sm user-balance-text">৳ 0.00</span>
</div>

<div class="w-9 h-9 bg-white text-gray-500 rounded-full flex items-center justify-center border border-gray-100 shadow-sm relative">
<i class="fa-regular fa-bell text-lg"></i>
</div>
</div>
</header>
<div class="px-4 pt-2 pb-4">
<h2 class="text-2xl font-bold text-gray-800">My Orders</h2>
</div>
<section class="px-4 mb-5">
<div class="flex gap-2 overflow-x-auto hide-scroll pb-1">

<button class="flex-shrink-0 flex items-center gap-2 bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md shadow-indigo-200" onclick="filterOrders('All', this)">
<i class="fa-solid fa-list-ul"></i> All Orders
                    </button>

<button class="flex-shrink-0 flex items-center gap-2 bg-white text-gray-600 border border-gray-100 px-4 py-2 rounded-xl text-sm font-medium shadow-sm hover:bg-gray-50" onclick="filterOrders('Completed', this)">
<i class="fa-solid fa-circle-check text-green-500"></i> Completed
                        <span class="bg-gray-100 text-gray-600 text-[10px] px-1.5 py-0.5 rounded-md font-bold">10</span>
</button>

<button class="flex-shrink-0 flex items-center gap-2 bg-white text-gray-600 border border-gray-100 px-4 py-2 rounded-xl text-sm font-medium shadow-sm hover:bg-gray-50" onclick="filterOrders('Pending', this)">
<i class="fa-solid fa-clock text-orange-500"></i> Pending
                        <span class="bg-gray-100 text-gray-600 text-[10px] px-1.5 py-0.5 rounded-md font-bold">2</span>
</button>

<button class="flex-shrink-0 flex items-center gap-2 bg-white text-gray-600 border border-gray-100 px-4 py-2 rounded-xl text-sm font-medium shadow-sm hover:bg-gray-50" onclick="filterOrders('Processing', this)">
<i class="fa-solid fa-arrows-rotate text-blue-500"></i> Processing
                        <span class="bg-gray-100 text-gray-600 text-[10px] px-1.5 py-0.5 rounded-md font-bold">0</span>
</button>

<button class="flex-shrink-0 flex items-center gap-2 bg-white text-gray-600 border border-gray-100 px-4 py-2 rounded-xl text-sm font-medium shadow-sm hover:bg-gray-50" onclick="filterOrders('Cancelled', this)">
<i class="fa-solid fa-circle-xmark text-red-500"></i> Cancelled
                        <span class="bg-gray-100 text-gray-600 text-[10px] px-1.5 py-0.5 rounded-md font-bold">0</span>
</button>
</div>
</section>
<section class="px-4 mb-6">

<div class="flex justify-between items-center mb-4">
<h3 class="font-bold text-gray-800 text-base">Recent Orders</h3>
<div class="flex items-center gap-2 relative" id="orders-sort-wrapper">
<span class="text-[11px] text-gray-500 flex items-center gap-1 cursor-pointer select-none" onclick="toggleOrderSortMenu(event)">Sort by: <span class="font-semibold text-gray-700" id="orders-sort-label">Latest</span> <i class="fa-solid fa-chevron-down text-[9px]"></i></span>
<button class="w-7 h-7 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 shadow-sm hover:bg-gray-50 transition cursor-pointer" onclick="toggleOrderSortMenu(event)">
<i class="fa-solid fa-filter text-xs"></i>
</button>
<div class="hidden absolute right-0 top-9 w-44 bg-white rounded-2xl shadow-xl border border-gray-100 py-1.5 z-30 text-xs font-medium text-gray-700" id="orders-sort-menu">
<button class="w-full text-left px-3.5 py-2 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-between transition" onclick="setOrderSort('latest', 'Latest')">
<span>Latest First</span><i class="fa-solid fa-clock text-[10px] text-gray-400"></i>
</button>
<button class="w-full text-left px-3.5 py-2 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-between transition" onclick="setOrderSort('oldest', 'Oldest')">
<span>Oldest First</span><i class="fa-solid fa-clock-rotate-left text-[10px] text-gray-400"></i>
</button>
<button class="w-full text-left px-3.5 py-2 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-between transition" onclick="setOrderSort('highest', 'High Price')">
<span>Price: High to Low</span><i class="fa-solid fa-arrow-down-wide-short text-[10px] text-gray-400"></i>
</button>
<button class="w-full text-left px-3.5 py-2 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-between transition" onclick="setOrderSort('lowest', 'Low Price')">
<span>Price: Low to High</span><i class="fa-solid fa-arrow-up-short-wide text-[10px] text-gray-400"></i>
</button>
</div>
</div>
</div>

<div class="bg-white rounded-3xl p-2 shadow-sm border border-gray-100 flex flex-col" id="orders-list-container">

<div class="order-card flex items-center justify-between p-3 border-b border-gray-50 last:border-0 cursor-pointer hover:bg-gray-50 rounded-2xl">
<div class="flex items-center gap-3">
<div class="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-sm flex-shrink-0">
                                EV
                            </div>
<div>
<h4 class="text-sm font-bold text-gray-800">ExpressVPN - 1 Month</h4>
<p class="text-[10px] text-gray-500 truncate mt-0.5">Order ID: #AYN123456 <i class="fa-regular fa-copy text-gray-400 ml-1"></i></p>
<p class="text-[10px] text-gray-400 mt-1 flex items-center gap-1"><i class="fa-regular fa-calendar"></i> 14 May 2024 • 10:30 AM</p>
</div>
</div>
<div class="flex flex-col items-end gap-2">
<span class="bg-green-50 text-green-600 px-2 py-1 rounded-full text-[9px] font-bold flex items-center gap-1 border border-green-100">
<i class="fa-regular fa-circle-check"></i> Completed
                            </span>
<div class="flex items-center gap-2 mt-1">
<span class="font-bold text-gray-800 text-sm">৳ 150.00</span>
<i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
</div>
</div>
</div>

<div class="order-card flex items-center justify-between p-3 border-b border-gray-50 last:border-0 cursor-pointer hover:bg-gray-50 rounded-2xl">
<div class="flex items-center gap-3">
<div class="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl shadow-sm flex-shrink-0">
<i class="fa-solid fa-mountain"></i>
</div>
<div>
<h4 class="text-sm font-bold text-gray-800">NordVPN - 1 Month</h4>
<p class="text-[10px] text-gray-500 truncate mt-0.5">Order ID: #AYN123455 <i class="fa-regular fa-copy text-gray-400 ml-1"></i></p>
<p class="text-[10px] text-gray-400 mt-1 flex items-center gap-1"><i class="fa-regular fa-calendar"></i> 14 May 2024 • 09:15 AM</p>
</div>
</div>
<div class="flex flex-col items-end gap-2">
<span class="bg-green-50 text-green-600 px-2 py-1 rounded-full text-[9px] font-bold flex items-center gap-1 border border-green-100">
<i class="fa-regular fa-circle-check"></i> Completed
                            </span>
<div class="flex items-center gap-2 mt-1">
<span class="font-bold text-gray-800 text-sm">৳ 140.00</span>
<i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
</div>
</div>
</div>

<div class="order-card flex items-center justify-between p-3 border-b border-gray-50 last:border-0 cursor-pointer hover:bg-gray-50 rounded-2xl">
<div class="flex items-center gap-3">
<div class="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl shadow-sm flex-shrink-0">
<i class="fa-solid fa-globe"></i>
</div>
<div>
<h4 class="text-sm font-bold text-gray-800">Premium Proxy - 10 Proxies</h4>
<p class="text-[10px] text-gray-500 truncate mt-0.5">Order ID: #AYN123454 <i class="fa-regular fa-copy text-gray-400 ml-1"></i></p>
<p class="text-[10px] text-gray-400 mt-1 flex items-center gap-1"><i class="fa-regular fa-calendar"></i> 14 May 2024 • 08:45 PM</p>
</div>
</div>
<div class="flex flex-col items-end gap-2">
<span class="bg-orange-50 text-orange-500 px-2 py-1 rounded-full text-[9px] font-bold flex items-center gap-1 border border-orange-100">
<i class="fa-regular fa-clock"></i> Pending
                            </span>
<div class="flex items-center gap-2 mt-1">
<span class="font-bold text-gray-800 text-sm">৳ 120.00</span>
<i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
</div>
</div>
</div>

<div class="order-card flex items-center justify-between p-3 border-b border-gray-50 last:border-0 cursor-pointer hover:bg-gray-50 rounded-2xl">
<div class="flex items-center gap-3">
<div class="w-12 h-12 bg-orange-400 text-white rounded-full flex items-center justify-center text-xl shadow-sm flex-shrink-0">
<i class="fa-solid fa-envelope"></i>
</div>
<div>
<h4 class="text-sm font-bold text-gray-800">Premium Mail - 1 Month</h4>
<p class="text-[10px] text-gray-500 truncate mt-0.5">Order ID: #AYN123453 <i class="fa-regular fa-copy text-gray-400 ml-1"></i></p>
<p class="text-[10px] text-gray-400 mt-1 flex items-center gap-1"><i class="fa-regular fa-calendar"></i> 14 May 2024 • 07:20 PM</p>
</div>
</div>
<div class="flex flex-col items-end gap-2">
<span class="bg-green-50 text-green-600 px-2 py-1 rounded-full text-[9px] font-bold flex items-center gap-1 border border-green-100">
<i class="fa-regular fa-circle-check"></i> Completed
                            </span>
<div class="flex items-center gap-2 mt-1">
<span class="font-bold text-gray-800 text-sm">৳ 10.00</span>
<i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
</div>
</div>
</div>

<div class="order-card flex items-center justify-between p-3 border-b border-gray-50 last:border-0 cursor-pointer hover:bg-gray-50 rounded-2xl">
<div class="flex items-center gap-3">
<div class="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center text-xl shadow-sm flex-shrink-0">
<i class="fa-solid fa-phone"></i>
</div>
<div>
<h4 class="text-sm font-bold text-gray-800">Virtual Number - USA</h4>
<p class="text-[10px] text-gray-500 truncate mt-0.5">Order ID: #AYN123452 <i class="fa-regular fa-copy text-gray-400 ml-1"></i></p>
<p class="text-[10px] text-gray-400 mt-1 flex items-center gap-1"><i class="fa-regular fa-calendar"></i> 12 May 2024 • 06:10 PM</p>
</div>
</div>
<div class="flex flex-col items-end gap-2">
<span class="bg-blue-50 text-blue-500 px-2 py-1 rounded-full text-[9px] font-bold flex items-center gap-1 border border-blue-100">
<i class="fa-solid fa-arrows-rotate"></i> Processing
                            </span>
<div class="flex items-center gap-2 mt-1">
<span class="font-bold text-gray-800 text-sm">৳ 8.00</span>
<i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
</div>
</div>
</div>

<div class="order-card flex items-center justify-between p-3 border-b border-gray-50 last:border-0 cursor-pointer hover:bg-gray-50 rounded-2xl">
<div class="flex items-center gap-3">
<div class="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center text-xl shadow-sm flex-shrink-0">
<i class="fa-solid fa-shield-halved"></i>
</div>
<div>
<h4 class="text-sm font-bold text-gray-800">HMA VPN - 1 Month</h4>
<p class="text-[10px] text-gray-500 truncate mt-0.5">Order ID: #AYN123451 <i class="fa-regular fa-copy text-gray-400 ml-1"></i></p>
<p class="text-[10px] text-gray-400 mt-1 flex items-center gap-1"><i class="fa-regular fa-calendar"></i> 12 May 2024 • 05:00 PM</p>
</div>
</div>
<div class="flex flex-col items-end gap-2">
<span class="bg-green-50 text-green-600 px-2 py-1 rounded-full text-[9px] font-bold flex items-center gap-1 border border-green-100">
<i class="fa-regular fa-circle-check"></i> Completed
                            </span>
<div class="flex items-center gap-2 mt-1">
<span class="font-bold text-gray-800 text-sm">৳ 110.00</span>
<i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
</div>
</div>
</div>
</div>

<div class="absolute left-0 bottom-0 w-24 h-24 bg-blue-200 rounded-full blur-2xl opacity-20"></div>
</section>
</div>

<div class="view-section hidden bg-gray-50 min-h-screen pb-24 relative" id="inbox-view">
<header class="flex items-center justify-between p-4 bg-transparent sticky top-0 z-20">
<h2 class="text-xl font-black text-gray-800 tracking-tight">Mailbox</h2>
<button class="w-8 h-8 flex justify-center items-center rounded-full bg-gray-50 hover:bg-gray-100 transition text-gray-600 shadow-sm border border-gray-200" onclick="switchTab('home')">
<i class="fa-solid fa-arrow-left"></i>
</button>
</header>
<section class="px-4 mt-2 mb-6">
<div class="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-5 shadow-lg mb-4 text-white relative" id="mail-inbox-header-card">

<div class="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
<div class="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
</div>

<div class="flex items-center justify-between mb-4 relative z-10">
<span class="text-xs font-bold text-indigo-100 uppercase tracking-wider flex items-center gap-1.5"><i class="fa-brands fa-microsoft text-[14px]"></i> Mailbox</span>
<div class="flex items-center gap-2">
<button class="h-8 px-3 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition backdrop-blur-sm gap-1.5" onclick="refreshInbox()" title="Refresh">
<i class="fa-solid fa-rotate-right text-white"></i>
<span class="text-xs font-mono font-bold text-indigo-100 w-3 text-center tracking-tighter" id="inbox-refresh-timer">3s</span>
</button>
<button class="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition backdrop-blur-sm" onclick="showManualLoginModal()" title="Add Account">
<i class="fa-solid fa-plus text-white"></i>
</button>
</div>
</div>

<div class="relative z-10 flex items-center gap-2">
<div class="flex-1 relative">
<select class="hidden" id="inbox-account-select" onchange="onInboxAccountChange()">
<option value="">Select an account...</option>
</select>
<button class="w-full bg-white/10 border border-white/20 text-white text-sm rounded-xl px-4 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-white/50 transition backdrop-blur-md cursor-pointer flex justify-between items-center text-left hover:bg-white/20 shadow-sm" onclick="openAccountSelector()">
<span class="truncate pr-2" id="account-selector-text">Select an account...</span>
<i class="fa-solid fa-chevron-down text-[10px] text-white/70 shrink-0"></i>
</button>
</div>
<button class="w-10 h-10 shrink-0 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 flex items-center justify-center transition backdrop-blur-md" onclick="copyInboxEmail()" title="Copy Email">
<i class="fa-regular fa-copy"></i>
</button>
<button class="w-10 h-10 shrink-0 rounded-xl bg-white/10 border border-white/20 hover:bg-red-500/30 flex items-center justify-center transition backdrop-blur-md text-red-100 hover:text-white" onclick="deleteInboxAccount()" title="Remove Account">
<i class="fa-solid fa-trash text-sm"></i>
</button>
</div>
</div>

<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-4 flex flex-col gap-3 relative overflow-hidden group">
<div class="absolute -right-10 -top-10 w-32 h-32 bg-indigo-50 rounded-full blur-2xl opacity-50 pointer-events-none">
</div>
<div class="flex justify-between items-center z-10">
<div class="flex items-center gap-2">
<div class="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-500 shrink-0">
<i class="fa-solid fa-shield-halved"></i>
</div>
<span class="text-sm font-bold text-gray-800">2FA Authenticator</span>
</div>

<div class="hidden flex items-center gap-2" id="totp-timer-container">
<span class="text-xs font-mono font-bold text-indigo-500" id="totp-timer-text">30s</span>
<div class="relative w-5 h-5 flex items-center justify-center">
<svg class="w-5 h-5 transform -rotate-90">
<circle cx="10" cy="10" fill="none" r="8" stroke="#EEF2FF" stroke-width="2">
</circle>
<circle class="transition-all duration-1000 ease-linear" cx="10" cy="10" fill="none" id="totp-timer-circle" r="8" stroke="#6366F1" stroke-dasharray="50.2" stroke-dashoffset="0" stroke-width="2"></circle>
</svg>
</div>
</div>
</div>
<div class="flex gap-2 z-10">
<div class="relative flex-1">
<input class="w-full bg-gray-50 border border-gray-200 rounded-xl pl-3 pr-10 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition font-mono uppercase" id="totp-secret-input" placeholder="Paste 2FA Secret Key..." type="text"/>
<button class="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-gray-400 hover:text-red-500 transition rounded-full hover:bg-red-50" onclick="window.clearTOTP()" title="Clear">
<i class="fa-solid fa-xmark"></i>
</button>
</div>
<button class="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold transition shadow-sm whitespace-nowrap flex items-center gap-2" onclick="window.generateTOTPUI()">
<i class="fa-solid fa-bolt"></i> Generate
                        </button>
</div>
<div class="hidden flex flex-col items-center justify-center py-3 bg-gray-50/50 rounded-xl border border-gray-100 mt-1 z-10 relative" id="totp-result-container">
<div class="text-xs font-bold text-gray-400 mb-1 uppercase tracking-widest">Your Code</div>
<div class="text-3xl font-mono font-black text-gray-800 tracking-[0.2em] cursor-pointer hover:text-indigo-600 transition flex items-center justify-center w-full" id="totp-code-display" onclick="window.copyTOTP()">
                            ------
                        </div>
<div class="absolute right-3 top-1/2 -translate-y-1/2">
<button class="w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-indigo-500 flex items-center justify-center shadow-sm transition" onclick="window.generateTOTPUI()" title="Refresh Code">
<i class="fa-solid fa-rotate-right"></i>
</button>
</div>
</div>
</div>

<div class="hidden text-center py-8" id="inbox-status">
<div class="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center mx-auto mb-3 text-indigo-500">
<i class="fa-solid fa-circle-notch fa-spin text-xl"></i>
</div>
<p class="text-sm font-semibold text-gray-700">Fetching emails...</p>
</div>


<div class="mb-4 bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-3 shadow-sm" id="inbox-expiry-warning">
<i class="fa-solid fa-clock-rotate-left text-amber-500 mt-0.5 animate-pulse"></i>
<div>
<h4 class="text-[11px] font-bold text-amber-800 uppercase tracking-wide">Auto-Delete Timer</h4>
<p class="text-[11px] text-amber-700 mt-0.5 leading-relaxed">Purchased accounts are
                            automatically removed from this inbox <span class="font-bold" id="expiry-days-text">3
                                days</span> after purchase. Please save them.</p>
</div>
</div>
<div class="space-y-3" id="inbox-emails-container">
<div class="text-center py-10">
<div class="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-300 text-2xl">
<i class="fa-solid fa-envelope-open"></i>
</div>
<p class="text-sm font-semibold text-gray-700">No Account Selected</p>
<p class="text-[11px] text-gray-500 mt-1">Select or add an account to read emails.</p>
</div>
</div>
</section>

<div class="fixed inset-0 bg-black/60 z-[100] hidden items-end sm:items-center justify-center backdrop-blur-sm transition-opacity opacity-0" id="account-selector-modal" onclick="if(event.target===this) closeAccountSelector()">
<div class="bg-white w-full sm:w-[400px] rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl transform translate-y-full transition-transform duration-300" id="account-selector-panel">
<div class="flex justify-between items-center mb-4">
<h3 class="text-lg font-black text-gray-800">Select Mailbox</h3>
<button class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition" onclick="closeAccountSelector()">
<i class="fa-solid fa-xmark"></i>
</button>
</div>
<div class="space-y-2 max-h-[60vh] overflow-y-auto pb-4" id="account-selector-list">

</div>
</div>
</div>
</div>

<div class="fixed inset-0 bg-black/60 z-[100] hidden items-end sm:items-center justify-center backdrop-blur-sm transition-opacity opacity-0" id="settings-modal">
<div class="bg-white w-full sm:w-[90%] md:max-w-md rounded-t-3xl sm:rounded-3xl p-6 transform translate-y-full sm:translate-y-8 transition-transform duration-300 relative shadow-2xl overflow-hidden">
<button class="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:text-gray-700 transition" onclick="hideSettingsModal()">
<i class="fa-solid fa-times"></i>
</button>
<h3 class="text-xl font-bold text-gray-800 mb-4 mt-2">App Settings</h3>
<div class="space-y-4">

<div class="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center">
<i class="fa-solid fa-language"></i>
</div>
<div>
<h4 class="text-sm font-semibold text-gray-800">Language</h4>
<p class="text-xs text-gray-500">Auto translate app</p>
</div>
</div>
<select class="bg-white border border-gray-200 text-gray-700 text-xs font-semibold rounded-lg px-2 py-1.5 outline-none cursor-pointer" id="custom-lang-select" onchange="changeLanguage(this.value)">
<option value="">Select</option>
<option value="en">English</option>
<option value="bn">বাংলা</option>
</select>
<div id="google_translate_element"></div>
</div>

<div class="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-purple-100 text-purple-500 flex items-center justify-center">
<i class="fa-solid fa-moon"></i>
</div>
<div>
<h4 class="text-sm font-semibold text-gray-800">Theme</h4>
<p class="text-xs text-gray-500">Dark or Light mode</p>
</div>
</div>
<div class="flex items-center gap-1 bg-gray-200 p-1 rounded-lg">
<button class="bg-white shadow text-gray-800 px-3 py-1 rounded text-xs font-semibold transition-all" id="btn-theme-light" onclick="setTheme('light')">Light</button>
<button class="text-gray-500 hover:text-gray-700 px-3 py-1 rounded text-xs font-semibold transition-all" id="btn-theme-dark" onclick="setTheme('dark')">Dark</button>
</div>
</div>
</div>
<button class="w-full mt-6 bg-gray-900 text-white font-bold py-3.5 rounded-2xl hover:bg-black transition-colors" onclick="hideSettingsModal()">Done</button>
</div>
</div>
<div class="fixed inset-0 bg-black/60 z-[110] hidden items-end sm:items-center justify-center backdrop-blur-sm transition-opacity opacity-0" id="logout-confirm-modal">
<div class="bg-white w-full sm:w-[90%] md:max-w-md rounded-t-3xl sm:rounded-3xl p-6 transform translate-y-full sm:translate-y-8 transition-transform duration-300 relative shadow-2xl overflow-hidden">
<div class="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
<i class="fa-solid fa-arrow-right-from-bracket"></i>
</div>
<h3 class="text-xl font-bold text-gray-800 text-center mb-2">Logout Confirmation</h3>
<p class="text-sm text-gray-600 text-center mb-6">
                    Have you collected your <span class="font-bold text-indigo-600">Backup Key</span> from Settings?
                    <br/><span class="text-xs text-gray-500 mt-1 block">It's highly recommended to save your backup key
                        in case you lose access to this account.</span>
</p>
<div class="flex gap-3">
<button class="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition" onclick="hideLogoutModal()">Cancel</button>
<button class="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition shadow-md shadow-red-200" onclick="executeLogout()">Yes,
                        Logout</button>
</div>
</div>
</div>

<div class="fixed inset-0 bg-black/60 z-[120] hidden items-end sm:items-center justify-center backdrop-blur-sm transition-opacity opacity-0" id="backup-key-modal">
<div class="bg-white w-full sm:w-[90%] md:max-w-md rounded-t-3xl sm:rounded-3xl p-6 transform translate-y-full sm:translate-y-8 transition-transform duration-300 relative shadow-2xl overflow-hidden">
<button class="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:text-gray-700 transition" onclick="hideBackupKeyModal()">
<i class="fa-solid fa-times"></i>
</button>
<div class="w-16 h-16 bg-indigo-100 text-indigo-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
<i class="fa-solid fa-key"></i>
</div>
<h3 class="text-xl font-bold text-gray-800 text-center mb-2">Your Backup Key</h3>
<p class="text-xs text-gray-500 text-center mb-6">This 40-character key allows you to log in if you lose
                    access to your account.</p>
<div class="p-3 bg-indigo-50 border border-indigo-100 rounded-xl relative mb-4">
<div class="flex items-center gap-2">
<input class="w-full bg-white border border-indigo-200 rounded-lg p-3 text-xs font-mono text-gray-700 outline-none" id="modal-backup-key-input" readonly="" type="text"/>
<button class="w-10 h-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center justify-center flex-shrink-0 transition" onclick="copyModalBackupKey()">
<i class="fa-regular fa-copy"></i>
</button>
</div>
</div>
<p class="text-[10px] text-red-500 font-bold text-center"><i class="fa-solid fa-triangle-exclamation mr-1"></i>Never share this key with anyone!</p>
</div>
</div>
<div class="fixed inset-0 bg-black/60 z-[100] hidden items-end sm:items-center justify-center backdrop-blur-sm transition-opacity opacity-0" id="manual-login-modal">
<div class="bg-white w-full sm:w-[90%] md:max-w-md rounded-t-3xl sm:rounded-3xl p-6 transform translate-y-full sm:translate-y-8 transition-transform duration-300 relative shadow-2xl overflow-hidden">
<button class="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:text-gray-700 transition" onclick="hideManualLoginModal()">
<i class="fa-solid fa-times"></i>
</button>
<h3 class="text-xl font-bold text-gray-800 mb-2 mt-2">Add Mail Account</h3>
<p class="text-xs text-gray-500 mb-5">Paste your raw token string (supports <b>|</b> or <b>:</b>
                    separator)<br/><span class="opacity-70 mt-1 inline-block">e.g. email:pass:token:clientId</span></p>
<textarea class="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm text-gray-800 font-mono focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition mb-4" id="manual-token-input" placeholder="email:pass:token:clientId..." rows="4"></textarea>
<button class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition shadow-md shadow-indigo-200" onclick="saveManualAccount()">
                    Add Account
                </button>
</div>
</div>

<div class="fixed inset-0 bg-black/60 z-[100] hidden flex-col justify-end sm:justify-center items-center backdrop-blur-sm transition-opacity opacity-0" id="email-read-modal">
<div class="bg-white w-full sm:w-[90%] md:max-w-2xl sm:rounded-3xl rounded-t-3xl h-[85vh] sm:h-[80vh] flex flex-col transform translate-y-full sm:translate-y-8 transition-transform duration-300 relative shadow-2xl overflow-hidden">
<div class="p-4 border-b border-gray-100 flex items-center gap-3 bg-gray-50 shrink-0">
<button class="w-8 h-8 shrink-0 flex justify-center items-center rounded-full bg-gray-200 hover:bg-gray-300 transition text-gray-600 shadow-sm" onclick="closeEmailModal()">
<i class="fa-solid fa-arrow-left"></i>
</button>
<div class="min-w-0">
<h3 class="text-base font-bold text-gray-800 line-clamp-1" id="email-read-subject">Subject</h3>
<p class="text-xs text-gray-500 truncate" id="email-read-sender">Sender</p>
</div>
</div>
<div class="p-0 flex-1 overflow-hidden bg-white">
<iframe class="w-full h-full border-none" id="email-read-iframe" sandbox="allow-same-origin"></iframe>
</div>
</div>
</div>
<div class="view-section" id="profile-view">
<header class="flex items-center justify-between px-2.5 py-3 md:p-4 bg-transparent sticky top-0 z-20">
<div class="flex items-center gap-2">
<img alt="App Logo" class="w-10 h-10 shrink-0 rounded-xl object-cover shadow-md" src="/diginexa-logo.jpg"/>
<div class="min-w-0 flex-1">
<h1 class="text-xl font-bold truncate text-gray-800 leading-tight">DigiNexa</h1>
<p class="text-[10px] md:text-xs text-gray-500 truncate flex items-center gap-1">
                            Digital Access, All in One Place
                        </p>
</div>
</div>
<div class="flex items-center gap-2 md:gap-3 shrink-0">
<div class="flex items-center bg-white border border-gray-100 rounded-full whitespace-nowrap shrink-0 px-3 py-1.5 shadow-sm">
<i class="fa-solid fa-wallet text-blue-500 mr-2 text-sm"></i>
<span class="font-bold text-green-600 text-sm user-balance-text">৳ 0.00</span>
</div>
<div class="hidden w-9 h-9 bg-indigo-600 text-white rounded-full flex items-center justify-center border border-indigo-700 shadow-sm cursor-pointer hover:bg-indigo-700 transition" id="admin-gear-btn" onclick="window.location.href='admin.html'">
<i class="fa-solid fa-gear text-lg"></i>
</div>
</div>
</header>
<section class="px-2 py-2 md:px-4">
<div class="bg-gradient-to-br from-[#f0f4ff] to-[#f8f5ff] rounded-3xl p-3.5 md:p-6 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] border border-white flex flex-col md:flex-row gap-4 justify-between items-center relative overflow-hidden">
<div class="flex items-center gap-4 w-full md:w-auto">
<div class="relative">
<div class="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full p-[2px]">
<img alt="Avatar" class="w-full h-full rounded-full border-2 border-white object-cover" id="profile-avatar" src="https://ui-avatars.com/api/?name=Guest&amp;background=E0E7FF&amp;color=3730A3&amp;size=100"/>
</div>
<button class="absolute bottom-0 right-0 w-6 h-6 bg-indigo-500 text-white rounded-full flex items-center justify-center text-[10px] border-2 border-white shadow-sm hover:bg-indigo-600 transition-colors" onclick="document.getElementById('avatar-upload-input').click()">
<i class="fa-solid fa-pen"></i>
</button>
<input accept="image/*" class="hidden" id="avatar-upload-input" onchange="handleAvatarUpload(event)" type="file"/>
</div>
<div>
<h2 class="text-lg md:text-xl font-bold text-gray-800 flex items-center gap-1" id="profile-name-display">
                                Guest User <i class="fa-solid fa-circle-check text-blue-600 text-sm"></i>
</h2>
<div class="flex items-center gap-2 mt-1">
<span class="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md font-medium cursor-pointer" id="profile-username-display" onclick="copyToClipboard('@guest')" title="Click to copy username">@guest <i class="fa-regular fa-copy ml-1 cursor-pointer"></i></span>
</div>
<div class="flex items-center gap-2 mt-2">
<span class="text-[10px] md:text-xs font-semibold text-indigo-700 bg-indigo-100 px-2 py-1 rounded-md flex items-center gap-1">
<i class="fa-solid fa-crown text-indigo-600"></i> Premium Member
                                </span>
</div>
<p class="text-[10px] text-gray-500 truncate mt-2 flex items-center gap-1">
<span id="profile-member-since"><i class="fa-regular fa-calendar"></i> Member Since ...
                                </span>
</p>

</div>
</div>
<div class="w-full md:w-auto bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl px-3 py-2.5 md:p-4 text-white shadow-lg shadow-indigo-200 min-w-[180px]">
<p class="text-[11px] text-indigo-100 font-medium mb-0.5">Total Balance</p>
<div class="flex items-center justify-between mb-2">
<h3 class="text-xl md:text-2xl font-bold user-balance-text" id="profile-balance-display">৳ 0.00</h3>
<i class="fa-regular fa-eye text-indigo-200 cursor-pointer text-base md:text-lg" id="profile-balance-eye" onclick="toggleProfileBalance()"></i>
</div>
<button class="w-full bg-white text-indigo-600 text-xs font-bold py-1.5 md:py-2 rounded-xl shadow-sm flex items-center justify-center gap-1 hover:bg-gray-50" onclick="switchTab('add-balance')">
<i class="fa-solid fa-plus"></i> Add Balance
                        </button>
</div>
</div>
</section>

<section class="px-2 py-2 md:px-4" id="profile-coins-section" style="display: none;">

<div class="bg-gradient-to-r from-[#fdfbf6] to-[#fff6e0] rounded-3xl p-4 shadow-sm border border-[#fde8b9] flex justify-between items-center relative overflow-hidden">
<div class="flex items-center gap-3 z-10">
<div class="w-14 h-14 bg-gradient-to-tr from-yellow-300 via-yellow-400 to-yellow-500 rounded-full p-1 shadow-md flex justify-center items-center relative">
<div class="absolute -top-1 -left-1 text-yellow-400 text-xs">✨</div>
<div class="absolute bottom-1 -right-1 text-yellow-400 text-[10px]">✨</div>
<div class="bg-gradient-to-b from-yellow-400 to-yellow-500 rounded-full w-full h-full flex justify-center items-center shadow-inner border border-yellow-300">
<i class="fa-solid fa-crown text-yellow-100 text-xl drop-shadow-md"></i>
</div>
</div>
<div>
<p class="text-[12px] font-bold text-gray-800 tracking-wide">Loyalty Coins</p>
<h3 class="text-3xl font-black text-[#e89912] tracking-tight leading-none mt-1">
<span id="profile-coins-display">0</span>
</h3>
</div>
</div>
<div class="z-10 flex flex-col gap-2 items-end">
<button class="bg-[#fcecc5] hover:bg-[#fadd9e] text-[#a46816] text-xs font-bold py-1.5 px-3 rounded-full shadow-sm transition-all flex items-center gap-1 active:scale-95 border border-[#fadd9e]" onclick="claimDailyReward()">
<i class="fa-solid fa-gift text-[#a46816]"></i> Daily Bonus <i class="fa-solid fa-chevron-right text-[9px] ml-1"></i>
</button>
<button class="bg-gradient-to-r from-[#e8a312] to-[#d68a0a] hover:from-[#d68a0a] hover:to-[#c47c08] text-white text-xs font-bold py-1.5 px-3 rounded-full shadow-sm transition-all flex items-center gap-1 active:scale-95 border border-[#c47c08]" onclick="redeemCoins()">
<i class="fa-solid fa-exchange-alt"></i> Redeem <i class="fa-solid fa-chevron-right text-[9px] ml-1"></i>
</button>
</div>

<div class="absolute -right-10 -bottom-10 w-40 h-40 bg-gradient-to-tl from-[#fae8b4] to-transparent rounded-full opacity-50">
</div>
</div>

<div class="mt-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-3 shadow-md flex justify-between items-center hidden cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-0.5" id="scratch-notification-banner" onclick="openScratchModal()">
<div class="flex items-center gap-3">
<div class="w-10 h-10 bg-white/20 rounded-full flex justify-center items-center text-xl shadow-inner border border-white/30 backdrop-blur-sm animate-pulse">
                            🎟️</div>
<div>
<p class="text-white font-bold text-sm leading-tight">Lucky Scratch Card!</p>
<p class="text-indigo-100 text-[10px]" id="scratch-notification-text">You have 1 unscratched
                                card</p>
</div>
</div>
<i class="fa-solid fa-chevron-right text-white/70"></i>
</div>

<div class="mt-3 bg-white rounded-3xl p-4 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] border border-gray-100" id="checkin-calendar-box" style="display: none;">
<div class="flex justify-between items-center mb-4">
<p class="text-[14px] font-bold text-gray-800 flex items-center gap-2">
<i class="fa-regular fa-calendar text-yellow-500 text-lg"></i> 7-Day Daily Bonus
                        </p>
<p class="text-[11px] font-bold text-[#d47814] bg-[#fff5e6] px-3 py-1 rounded-full border border-[#fde8cc]" id="checkin-streak-text">
<i class="fa-solid fa-fire text-[#ff9800]"></i> Streak: 0 Days
                        </p>
</div>
<div class="flex gap-2 overflow-x-auto pb-4 scrollbar-hide snap-x relative" id="checkin-calendar-container">

</div>

<div class="flex items-center gap-2 mt-1">
<i class="fa-solid fa-caret-left text-gray-300 text-[10px]"></i>
<div class="w-full h-1.5 bg-gray-100 rounded-full relative overflow-hidden">
<div class="absolute top-0 left-0 h-full bg-[#fdc94b] rounded-full transition-all duration-500" id="checkin-progress-bar" style="width: 0%"></div>
</div>
<i class="fa-solid fa-caret-right text-gray-300 text-[10px]"></i>
</div>
</div>
</section>
<section class="px-2 py-2.5 md:px-4">
<div class="bg-white rounded-3xl px-1.5 py-3 md:p-4 flex justify-between items-center shadow-sm border border-gray-100">
<div class="flex flex-col items-center justify-center px-1 py-1.5 md:p-2 border-r border-gray-100 flex-1">
<div class="g3d-box mb-1.5" style="width:36px;height:36px;border-radius:12px;background: linear-gradient(145deg, #a855f7, #6366f1); box-shadow: 0 5px 12px -3px rgba(99,102,241,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-[18px] h-[18px] relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<path class="g3d-slide" d="M3.5 5h2.2l1.8 8.5a1.5 1.5 0 0 0 1.5 1.2h7.6a1.5 1.5 0 0 0 1.4-1.1L19.5 8H7" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"></path>
<circle cx="9.5" cy="18.2" fill="#ffffff" r="1.3"></circle>
<circle cx="16.5" cy="18.2" fill="#ffffff" r="1.3"></circle>
</svg>
</div>
<h4 class="font-bold text-gray-800 text-sm md:text-base" id="profile-total-orders">0</h4>
<p class="text-[9px] md:text-[10px] text-gray-500">Total Orders</p>
</div>
<div class="flex flex-col items-center justify-center px-1 py-1.5 md:p-2 border-r border-gray-100 flex-1">
<div class="g3d-box mb-1.5" style="width:36px;height:36px;border-radius:12px;background: linear-gradient(145deg, #34d399, #059669); box-shadow: 0 5px 12px -3px rgba(5,150,105,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-[18px] h-[18px] relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<circle cx="12" cy="12" fill="rgba(255,255,255,0.22)" r="8.5" stroke="#ffffff" stroke-width="1.8"></circle>
<path class="g3d-pulse" d="M8.5 12.3l2.3 2.3 4.7-5" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1"></path>
</svg>
</div>
<h4 class="font-bold text-gray-800 text-sm md:text-base" id="profile-completed-orders">0</h4>
<p class="text-[9px] md:text-[10px] text-gray-500">Completed</p>
</div>
<div class="flex flex-col items-center justify-center px-1 py-1.5 md:p-2 border-r border-gray-100 flex-1">
<div class="g3d-box mb-1.5" style="width:36px;height:36px;border-radius:12px;background: linear-gradient(145deg, #fbbf24, #d97706); box-shadow: 0 5px 12px -3px rgba(217,119,6,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-[18px] h-[18px] relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<circle cx="12" cy="12" fill="rgba(255,255,255,0.22)" r="8.5" stroke="#ffffff" stroke-width="1.8"></circle>
<path class="g3d-wiggle" d="M12 7.8v4.5l2.8 1.6" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
</svg>
</div>
<h4 class="font-bold text-gray-800 text-sm md:text-base" id="profile-pending-orders">0</h4>
<p class="text-[9px] md:text-[10px] text-gray-500">Pending</p>
</div>
<div class="flex flex-col items-center justify-center px-1 py-1.5 md:p-2 border-r border-gray-100 flex-1">
<div class="g3d-box mb-1.5" style="width:36px;height:36px;border-radius:12px;background: linear-gradient(145deg, #fb7185, #e11d48); box-shadow: 0 5px 12px -3px rgba(225,29,72,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-[18px] h-[18px] relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<rect fill="rgba(255,255,255,0.22)" height="12" rx="2.5" stroke="#ffffff" stroke-width="1.8" width="16" x="4" y="6"></rect>
<path d="M4 10h16" stroke="#ffffff" stroke-width="1.6"></path>
<path class="g3d-slide" d="M14.5 14h2.5" stroke="#ffffff" stroke-linecap="round" stroke-width="2"></path>
</svg>
</div>
<h4 class="font-bold text-gray-800 text-sm md:text-base" id="profile-total-spent">৳ 0</h4>
<p class="text-[9px] md:text-[10px] text-gray-500">Total Spent</p>
</div>
<div class="flex flex-col items-center justify-center px-1 py-1.5 md:p-2 flex-1">
<div class="g3d-box mb-1.5" style="width:36px;height:36px;border-radius:12px;background: linear-gradient(145deg, #22d3ee, #0284c7); box-shadow: 0 5px 12px -3px rgba(2,132,199,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-[18px] h-[18px] relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<rect fill="rgba(255,255,255,0.22)" height="11" rx="2.5" stroke="#ffffff" stroke-width="1.8" width="16" x="4" y="9"></rect>
<path class="g3d-float" d="M12 3.5v6M9.5 7l2.5 2.5L14.5 7" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
<circle cx="16" cy="14.5" fill="#ffffff" r="1.1"></circle>
</svg>
</div>
<h4 class="font-bold text-gray-800 text-sm md:text-base" id="profile-total-deposit">৳ 0</h4>
<p class="text-[9px] md:text-[10px] text-gray-500">Total Deposit</p>
</div>
</div>
</section>

<section class="px-4 py-2 hidden" id="profile-provider-section">
<div class="bg-indigo-50 border border-indigo-100 rounded-3xl p-5 shadow-sm">
<h3 class="font-bold text-indigo-900 text-sm md:text-base mb-3 flex items-center gap-2">
<i class="fa-solid fa-briefcase"></i> Provider Dashboard
                    </h3>
<div class="grid grid-cols-3 gap-2 mb-4">
<div class="bg-white rounded-xl p-3 text-center border border-indigo-50 shadow-sm">
<h4 class="font-bold text-indigo-600 text-lg" id="prov-added-today">0</h4>
<p class="text-[9px] md:text-[10px] text-indigo-400 font-semibold uppercase">Added Today</p>
</div>
<div class="bg-white rounded-xl p-3 text-center border border-indigo-50 shadow-sm">
<h4 class="font-bold text-indigo-600 text-lg" id="prov-added-week">0</h4>
<p class="text-[9px] md:text-[10px] text-indigo-400 font-semibold uppercase">Added Week</p>
</div>
<div class="bg-white rounded-xl p-3 text-center border border-indigo-50 shadow-sm">
<h4 class="font-bold text-rose-500 text-lg" id="prov-unpaid-total">0</h4>
<p class="text-[9px] md:text-[10px] text-rose-400 font-semibold uppercase">Total Unpaid</p>
</div>
</div>

<div class="hidden bg-red-50 border border-red-200 rounded-2xl p-4 mb-4" id="prov-pending-request-banner">
<div class="flex items-center gap-2 mb-2 text-red-600 font-bold">
<i class="fa-solid fa-triangle-exclamation animate-pulse"></i>
<span>Urgent Stock Needed!</span>
</div>
<p class="text-xs text-red-500 mb-3" id="prov-pending-details">Product: N/A</p>
<textarea class="w-full rounded-xl border-gray-200 text-xs p-3 focus:ring-red-500 focus:border-red-500 transition shadow-inner bg-white mb-2" id="prov-stock-input" oninput="parseProviderStockInput(this.value)" placeholder="Paste Email:Password or Raw text here..." rows="2"></textarea>

<div class="bg-white border border-gray-200 rounded-lg p-2 text-xs mb-3">
<div class="flex gap-2">
<div class="flex-1">
<span class="text-gray-400">Email/User:</span>
<input class="w-full border-none p-0 text-xs font-semibold focus:ring-0" id="prov-stock-email" placeholder="-" readonly="" type="text"/>
</div>
<div class="flex-1">
<span class="text-gray-400">Password:</span>
<input class="w-full border-none p-0 text-xs font-semibold focus:ring-0" id="prov-stock-pass" placeholder="-" readonly="" type="text"/>
</div>
</div>
<div class="mt-1">
<span class="text-gray-400">Security Key (Opt):</span>
<input class="w-full border-none p-0 text-xs focus:ring-0" id="prov-stock-key" placeholder="-" readonly="" type="text"/>
</div>
</div>
<button class="w-full bg-red-600 text-white font-bold rounded-xl py-2.5 hover:bg-red-700 transition active:scale-95 text-sm shadow-md" onclick="submitProviderStock()">
<i class="fa-solid fa-paper-plane mr-1"></i> Submit Stock
                        </button>
</div>

<div class="bg-white rounded-2xl border border-indigo-100 p-3">
<h4 class="font-bold text-indigo-800 text-xs mb-2">Unpaid Breakdown</h4>
<div class="flex flex-col gap-2" id="prov-unpaid-list">
<div class="text-center text-gray-400 text-xs py-2">No unpaid items</div>
</div>
</div>
</div>
</section>
<section class="px-2 py-2 md:px-4">
<div class="bg-white rounded-3xl p-3.5 md:p-5 shadow-sm border border-gray-100">
<h3 class="font-bold text-gray-800 text-sm md:text-base mb-4">Account &amp; Settings</h3>
<div class="flex flex-col gap-1">

<div class="flex items-center justify-between py-2.5 cursor-pointer hover:bg-gray-50 rounded-xl px-2 transition-colors relative" onclick="switchTab('refer')">
<div class="flex items-center gap-3">
<div class="g3d-box" style="background: linear-gradient(145deg, #a855f7, #6366f1); box-shadow: 0 6px 14px -3px rgba(99,102,241,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-5 h-5 relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<rect fill="rgba(255,255,255,0.22)" height="10" rx="2" stroke="#ffffff" stroke-width="1.8" width="16" x="4" y="10"></rect>
<path d="M3 10h18v-2.5a1.5 1.5 0 0 0-1.5-1.5h-15A1.5 1.5 0 0 0 3 7.5V10z" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-width="1.8"></path>
<path class="g3d-wiggle" d="M12 6c-1.5-3-5-2.5-4.5 0h9C17 3.5 13.5 3 12 6z" fill="#ffffff" opacity="0.9"></path>
<line stroke="#ffffff" stroke-width="1.8" x1="12" x2="12" y1="6" y2="20"></line>
</svg>
</div>
<div>
<p class="font-bold text-gray-800 text-sm md:text-base flex items-center gap-2">
                                        Refer &amp; Earn
                                        <span class="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full animate-pulse">HOT</span>
</p>
<p class="text-[10px] text-gray-500">Invite friends and get rewards</p>
</div>
</div>
<div class="flex items-center gap-2">
<i class="fa-solid fa-chevron-right text-gray-400 text-sm"></i>
</div>
</div>
<div class="flex items-center justify-between py-2.5 cursor-pointer hover:bg-gray-50 rounded-xl px-2 transition-colors" onclick="toggleUserCurrency()">
<div class="flex items-center gap-3">
<div class="g3d-box" style="background: linear-gradient(145deg, #34d399, #059669); box-shadow: 0 6px 14px -3px rgba(5,150,105,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-5 h-5 relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<circle cx="12" cy="12" fill="rgba(255,255,255,0.22)" r="8.5" stroke="#ffffff" stroke-width="1.8"></circle>
<circle class="g3d-dash" cx="12" cy="12" r="5.5" stroke="#ffffff" stroke-width="1.3"></circle>
<path class="g3d-pulse" d="M12 7.5v9M9.8 10c0-1 1-1.5 2.2-1.5s2.2.5 2.2 1.5-1 1.5-2.2 1.5-2.2.5-2.2 1.5 1 1.5 2.2 1.5 2.2-.5 2.2-1.5" stroke="#ffffff" stroke-linecap="round" stroke-width="1.6"></path>
</svg>
</div>
<div>
<p class="font-bold text-gray-800 text-sm md:text-base">Currency Preference</p>
<p class="text-[10px] text-gray-500">Switch between BDT and USDT</p>
</div>
</div>
<div class="flex items-center gap-2">
<span class="text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1 rounded-md" id="profile-currency-label">BDT</span>
<i class="fa-solid fa-chevron-right text-gray-400 text-sm"></i>
</div>
</div>
<div class="flex items-center justify-between py-2.5 cursor-pointer hover:bg-gray-50 rounded-xl px-2 transition-colors" onclick="switchTab('transfer-balance')">
<div class="flex items-center gap-3">
<div class="g3d-box" style="background: linear-gradient(145deg, #60a5fa, #2563eb); box-shadow: 0 6px 14px -3px rgba(37,99,235,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-5 h-5 relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<path class="g3d-slide" d="M4 9h14l-3.5-3.5" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
<path class="g3d-slide" d="M20 15H6l3.5 3.5" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" style="animation-direction:reverse"></path>
<circle cx="12" cy="12" fill="rgba(255,255,255,0.3)" r="2.2" stroke="#ffffff" stroke-width="1.5"></circle>
</svg>
</div>
<div>
<h4 class="text-sm font-semibold text-gray-800">Balance Transfer</h4>
<p class="text-[10px] text-gray-500 truncate">Send money to your friends</p>
</div>
</div>
<i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
</div>
<div class="flex items-center justify-between py-2.5 cursor-pointer hover:bg-gray-50 rounded-xl px-2 transition-colors" onclick="switchTab('orders')">
<div class="flex items-center gap-3">
<div class="g3d-box" style="background: linear-gradient(145deg, #fb923c, #ea580c); box-shadow: 0 6px 14px -3px rgba(234,88,12,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-5 h-5 relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<rect fill="rgba(255,255,255,0.22)" height="16" rx="2.5" stroke="#ffffff" stroke-width="1.8" width="14" x="5" y="4"></rect>
<path d="M9 4.5h6v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2z" fill="#ffffff"></path>
<line class="g3d-slide" stroke="#ffffff" stroke-linecap="round" stroke-width="1.8" x1="8.5" x2="15.5" y1="11" y2="11"></line>
<line class="g3d-slide" stroke="#ffffff" stroke-linecap="round" stroke-width="1.8" style="animation-delay:.3s" x1="8.5" x2="13.5" y1="15" y2="15"></line>
</svg>
</div>
<div>
<h4 class="text-sm font-semibold text-gray-800">My Orders</h4>
<p class="text-[10px] text-gray-500 truncate">View your all orders and statuses</p>
</div>
</div>
<i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
</div>
<div class="flex items-center justify-between py-2.5 cursor-pointer hover:bg-gray-50 rounded-xl px-2 transition-colors" onclick="switchTab('support')">
<div class="flex items-center gap-3">
<div class="g3d-box" style="background: linear-gradient(145deg, #c084fc, #7c3aed); box-shadow: 0 6px 14px -3px rgba(124,58,237,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-5 h-5 relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<path d="M4 13a8 8 0 0 1 16 0" stroke="#ffffff" stroke-linecap="round" stroke-width="2"></path>
<rect class="g3d-float" fill="rgba(255,255,255,0.25)" height="6" rx="1.5" stroke="#ffffff" stroke-width="1.7" width="3.5" x="3" y="12"></rect>
<rect class="g3d-float" fill="rgba(255,255,255,0.25)" height="6" rx="1.5" stroke="#ffffff" stroke-width="1.7" width="3.5" x="17.5" y="12"></rect>
<path d="M18 18c0 2-2.5 3-5 3" stroke="#ffffff" stroke-linecap="round" stroke-width="1.8"></path>
</svg>
</div>
<div>
<h4 class="text-sm font-semibold text-gray-800">Support Center</h4>
<p class="text-[10px] text-gray-500 truncate">Get help and contact support</p>
</div>
</div>
<i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
</div>

<div class="flex items-center justify-between py-2.5 cursor-pointer hover:bg-gray-50 rounded-xl px-2 transition-colors" onclick="window.Telegram?.WebApp?.openLink ? window.Telegram.WebApp.openLink('https://ayfetch.com') : window.open('https://ayfetch.com', '_blank')">
<div class="flex items-center gap-3">
<div class="g3d-box" style="background: linear-gradient(145deg, #2dd4bf, #059669); box-shadow: 0 6px 14px -3px rgba(5,150,105,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-5 h-5 relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<path class="g3d-wiggle" d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"></path>
</svg>
</div>
<div>
<h4 class="text-sm font-semibold text-gray-800 flex items-center gap-2">
                                        Free Tools
                                        <span class="bg-emerald-50 text-emerald-600 text-[9px] font-bold px-1.5 py-0.5 rounded-full border border-emerald-200/70">FREE</span>
</h4>
<p class="text-[10px] text-gray-500 truncate">Use AyFetch web tools for free</p>
</div>
</div>
<i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
</div>
<div class="flex items-center justify-between py-2.5 cursor-pointer hover:bg-gray-50 rounded-xl px-2 transition-colors" onclick="window.Telegram?.WebApp?.openLink ? window.Telegram.WebApp.openLink(window.location.origin + '/privacy.html') : window.open('/privacy.html', '_blank')">
<div class="flex items-center gap-3">
<div class="g3d-box" style="background: linear-gradient(145deg, #2dd4bf, #0d9488); box-shadow: 0 6px 14px -3px rgba(13,148,136,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-5 h-5 relative z-10 g3d-float" fill="none" viewbox="0 0 24 24">
<path d="M12 3l7 3v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6l7-3z" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-linejoin="round" stroke-width="1.8"></path>
<path class="g3d-pulse" d="M9.5 12.2l1.8 1.8 3.5-3.8" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
</svg>
</div>
<div>
<h4 class="text-sm font-semibold text-gray-800">Privacy Policy</h4>
<p class="text-[10px] text-gray-500 truncate">Read our terms &amp; privacy policy</p>
</div>
</div>
<i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
</div>
<div class="flex items-center justify-between py-2.5 cursor-pointer hover:bg-gray-50 rounded-xl px-2 transition-colors" onclick="showSettingsModal()">
<div class="flex items-center gap-3">
<div class="g3d-box" style="background: linear-gradient(145deg, #94a3b8, #475569); box-shadow: 0 6px 14px -3px rgba(71,85,105,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-5 h-5 relative z-10" fill="none" viewbox="0 0 24 24">
<g class="g3d-spin">
<path d="M12 3.5l1.5 2 2.4-.5.8 2.3 2.3.8-.5 2.4 2 1.5-2 1.5.5 2.4-2.3.8-.8 2.3-2.4-.5-1.5 2-1.5-2-2.4.5-.8-2.3-2.3-.8.5-2.4-2-1.5 2-1.5-.5-2.4 2.3-.8.8-2.3 2.4.5z" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-linejoin="round" stroke-width="1.6"></path>
<circle cx="12" cy="12" r="3" stroke="#ffffff" stroke-width="1.8"></circle>
</g>
</svg>
</div>
<div>
<h4 class="text-sm font-semibold text-gray-800">Settings</h4>
<p class="text-[10px] text-gray-500 truncate">App preferences and other settings</p>
</div>
</div>
<i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
</div>

<div class="flex items-center justify-between py-2.5 cursor-pointer hover:bg-indigo-50 rounded-xl px-2 transition-colors group" onclick="fetchBackupKey()">
<div class="flex items-center gap-3">
<div class="g3d-box" style="background: linear-gradient(145deg, #818cf8, #4f46e5); box-shadow: 0 6px 14px -3px rgba(79,70,229,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-5 h-5 relative z-10" fill="none" viewbox="0 0 24 24">
<g class="g3d-wiggle">
<circle cx="8.5" cy="12" fill="rgba(255,255,255,0.25)" r="4" stroke="#ffffff" stroke-width="1.8"></circle>
<path d="M12.5 12H21M17.5 12v3M20 12v2.2" stroke="#ffffff" stroke-linecap="round" stroke-width="2"></path>
</g>
</svg>
</div>
<div>
<p class="font-bold text-indigo-600 text-sm md:text-base">Login Backup</p>
<p class="text-[10px] text-indigo-400">Save key for alternative login</p>
</div>
</div>
<div class="flex items-center gap-2">
<i class="fa-solid fa-chevron-right text-indigo-300 text-sm"></i>
</div>
</div>

<div class="flex items-center justify-between py-2.5 cursor-pointer hover:bg-red-50 rounded-xl px-2 transition-colors group" onclick="showLogoutModal()">
<div class="flex items-center gap-3">
<div class="g3d-box" style="background: linear-gradient(145deg, #f87171, #dc2626); box-shadow: 0 6px 14px -3px rgba(220,38,38,0.45), inset 0 2px 3px rgba(255,255,255,0.45);">
<svg class="w-5 h-5 relative z-10" fill="none" viewbox="0 0 24 24">
<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" stroke="#ffffff" stroke-linecap="round" stroke-width="1.9"></path>
<path class="g3d-slide" d="M14 8l4 4-4 4M9 12h9" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
</svg>
</div>
<div>
<p class="font-bold text-red-600 text-sm md:text-base">Logout</p>
<p class="text-[10px] text-red-400">Sign out of your account</p>
</div>
</div>
<div class="flex items-center gap-2">
<i class="fa-solid fa-chevron-right text-red-300 text-sm"></i>
</div>
</div>
</div>
</div>
</section>
</div>

<div class="view-section bg-gray-50 min-h-screen pb-20" id="diginexa-tools-view">
<header class="flex items-center p-4 bg-white sticky top-0 z-20 shadow-sm border-b border-gray-100">
<button class="w-8 h-8 flex justify-center items-center rounded-full bg-gray-50 hover:bg-gray-100 transition text-gray-600 mr-3 shadow-sm border border-gray-200" onclick="switchTab('profile')">
<i class="fa-solid fa-arrow-left"></i>
</button>
<h1 class="text-lg font-bold text-gray-800">DigiNexa Free Tools</h1>
</header>
<div class="p-4">
<div class="grid grid-cols-1 md:grid-cols-2 gap-4">

<div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden group">
<div class="absolute -right-6 -top-6 text-cyan-50 opacity-50 text-8xl transition-transform group-hover:scale-110">
<i class="fa-solid fa-network-wired"></i>
</div>
<div class="relative z-10">
<div class="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-xl flex items-center justify-center text-2xl mb-4">
<i class="fa-solid fa-network-wired"></i>
</div>
<h2 class="text-lg font-bold text-gray-800 mb-1">Proxy MB Checker</h2>
<p class="text-xs text-gray-500 mb-4">Check remaining data/MB for Rapid proxies.</p>
<button class="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-medium py-2.5 rounded-xl transition shadow-sm" onclick="openProxyCheckerModal()">
                                Open Tool
                            </button>
</div>
</div>

<div class="bg-gray-100 rounded-2xl p-5 border border-dashed border-gray-300 flex flex-col items-center justify-center text-center opacity-60 min-h-[180px]">
<div class="w-12 h-12 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center text-xl mb-3">
<i class="fa-solid fa-plus"></i>
</div>
<h3 class="text-sm font-bold text-gray-600">More Tools Coming Soon</h3>
<p class="text-[10px] text-gray-400 mt-1">We are building more useful tools for you.</p>
</div>
</div>
</div>
</div>

<div class="view-section bg-gray-50 min-h-screen pb-20" id="transfer-balance-view">
<header class="flex items-center p-4 bg-white sticky top-0 z-20 shadow-sm border-b border-gray-100">
<button class="w-8 h-8 flex justify-center items-center rounded-full bg-gray-50 hover:bg-gray-100 transition text-gray-600 mr-3 shadow-sm border border-gray-200" onclick="switchTab('profile')">
<i class="fa-solid fa-arrow-left"></i>
</button>
<h1 class="text-lg font-bold text-gray-800">Balance Transfer</h1>
</header>
<div class="p-4">
<div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4 relative overflow-hidden">
<div class="absolute -right-4 -top-4 text-indigo-50 opacity-50 text-6xl"><i class="fa-solid fa-users"></i></div>
<h2 class="text-sm font-semibold text-gray-700 mb-3 relative z-10">Find User</h2>
<div class="flex gap-2 relative z-10">
<input class="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition" id="transfer-search-input" placeholder="Telegram ID or Username" type="text"/>
<button class="bg-indigo-600 hover:bg-indigo-700 text-white px-5 rounded-xl font-medium transition shadow-md whitespace-nowrap" onclick="searchTransferUser()">
                            Search
                        </button>
</div>
<div class="hidden mt-4 bg-indigo-50 rounded-xl p-3 border border-indigo-100 relative z-10" id="transfer-search-result">
</div>

<div class="mt-5 relative z-10">
<h3 class="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">Recent Contacts
                        </h3>
<div class="flex overflow-x-auto gap-4 pb-2 hide-scrollbar" id="quick-contacts-list">

</div>
</div>
</div>
<div class="hidden bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4 relative overflow-hidden" id="transfer-action-section">
<div class="absolute -right-4 -bottom-4 text-emerald-50 opacity-50 text-7xl"><i class="fa-solid fa-money-bill-wave"></i></div>
<h2 class="text-sm font-semibold text-gray-700 mb-3 relative z-10">Amount to Transfer (৳)</h2>
<input class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-2xl font-bold text-gray-800 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition mb-4 text-center relative z-10" id="transfer-amount-input" placeholder="e.g. 50" type="number"/>
<button class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-3.5 rounded-xl transition shadow-md flex items-center justify-center gap-2 relative z-10" onclick="submitTransfer()">
                        Send Money <i class="fa-solid fa-paper-plane"></i>
</button>
</div>
<div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
<h2 class="text-sm font-semibold text-gray-700 mb-3">Recent Transfers</h2>
<div class="flex flex-col gap-2" id="transfer-history-list">
</div>
</div>
</div>
</div>
<div class="view-section bg-slate-50" id="support-view">
<div class="h-screen flex flex-col">

<header class="flex items-center justify-between p-4 bg-white shadow-sm sticky top-0 z-30">
<div class="flex items-center gap-3">
<div class="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-full flex items-center justify-center text-xl shadow-md">
<i class="fa-solid fa-robot"></i>
</div>
<div>
<h1 class="text-lg font-bold text-gray-900">Support Center</h1>
<p class="text-[10px] text-green-500 font-bold flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-green-500 inline-block animate-pulse"></span> AI
                                Online 24/7</p>
</div>
</div>
</header>

<div class="flex-1 p-4 overflow-y-auto pb-24" id="support-menu">
<h3 class="font-bold text-gray-800 mb-3 text-sm">How can we help you today?</h3>
<div class="grid grid-cols-1 gap-2 mb-6">
<div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition" onclick="startAutomatedChat('How to buy products?')">
<div class="flex items-center gap-3">
<i class="fa-solid fa-cart-shopping text-indigo-500 w-5"></i>
<span class="text-sm font-semibold text-slate-700">How to buy products?</span>
</div>
<i class="fa-solid fa-chevron-right text-slate-300 text-xs"></i>
</div>
<div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition" onclick="startAutomatedChat('Payment is not added')">
<div class="flex items-center gap-3">
<i class="fa-solid fa-wallet text-indigo-500 w-5"></i>
<span class="text-sm font-semibold text-slate-700">Payment is not added</span>
</div>
<i class="fa-solid fa-chevron-right text-slate-300 text-xs"></i>
</div>
<div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition" onclick="startAutomatedChat('Order is pending')">
<div class="flex items-center gap-3">
<i class="fa-solid fa-clock text-indigo-500 w-5"></i>
<span class="text-sm font-semibold text-slate-700">Order is pending</span>
</div>
<i class="fa-solid fa-chevron-right text-slate-300 text-xs"></i>
<p class="text-[10px] text-indigo-200">Instant smart answers</p>
</div>
<div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex flex-col relative cursor-pointer hover:bg-slate-50" onclick="openTelegramSupport()">
<div class="flex items-start justify-between mb-2">
<div class="w-8 h-8 bg-blue-50 text-blue-500 rounded-lg flex items-center justify-center text-lg">
<i class="fa-brands fa-telegram"></i>
</div>
</div>
<h4 class="text-sm font-bold text-slate-800 mb-1">Telegram</h4>
<p class="text-[10px] text-slate-500">Fastest response</p>
</div>
</div>
</div>

<div class="hidden flex-1 flex flex-col relative bg-slate-50" id="live-chat-window" style="padding-bottom: 60px;">

<div class="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
<div class="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
<i class="fa-solid fa-robot text-sm"></i>
</div>
<div class="flex-1">
<p class="text-sm font-bold">DigiNexa AI Assistant</p>
<p class="text-[10px] text-indigo-200 flex items-center gap-1"><span class="w-1.5 h-1.5 bg-green-400 rounded-full inline-block animate-pulse"></span>
                                Online • Powered by Groq AI</p>
</div>
<button class="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded-full transition" onclick="closeLiveChat()">
<i class="fa-solid fa-arrow-left text-sm"></i>
</button>
</div>

<div class="flex-1 p-4 overflow-y-auto space-y-3" id="chat-messages" style="padding-bottom: 80px;">

</div>

<div class="absolute bottom-0 left-0 w-full p-3 bg-white border-t border-slate-100 flex items-center gap-2 shadow-[0_-5px_15px_-10px_rgba(0,0,0,0.1)]" style="bottom: 60px;">
<input class="flex-1 bg-slate-100 rounded-full px-4 py-2.5 outline-none text-sm border border-transparent focus:border-indigo-300 focus:bg-white transition" id="chat-input" onkeydown="if(event.key === 'Enter') sendChatMessage()" placeholder="Ask me anything about DigiNexa..." type="text"/>
<button class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white w-10 h-10 rounded-full flex justify-center items-center hover:from-indigo-700 hover:to-purple-700 shadow-sm shrink-0 transition" id="ai-send-btn" onclick="sendChatMessage()">
<i class="fa-solid fa-paper-plane text-sm"></i>
</button>
</div>
</div>
</div>
</div>

</div>
</template>
