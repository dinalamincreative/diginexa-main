
        let publicFeedInterval = null;

        function showPublicFeed() {
            document.getElementById('public-feed-view').classList.remove('hidden');
            document.getElementById('public-feed-view').classList.add('flex');
            
            // Default to recent activity
            resetFeedToAllRecent();

            // Auto-update every 8 seconds smoothly
            if (publicFeedInterval) clearInterval(publicFeedInterval);
            publicFeedInterval = setInterval(() => {
                const curDate = document.getElementById('public-feed-date')?.value || '';
                loadPublicFeed(curDate, true);
            }, 8000);
        }

        function hidePublicFeed() {
            document.getElementById('public-feed-view').classList.add('hidden');
            document.getElementById('public-feed-view').classList.remove('flex');
            if (publicFeedInterval) {
                clearInterval(publicFeedInterval);
                publicFeedInterval = null;
            }
        }

        function onFeedDateChanged(dateStr) {
            const recentBtn = document.getElementById('public-feed-recent-btn');
            const dateBtn = document.getElementById('public-feed-date-btn');
            const dateLabel = document.getElementById('feed-date-label');
            const clearWrap = document.getElementById('feed-clear-date-wrap');

            if (dateStr) {
                const parts = dateStr.split('-');
                if (parts.length === 3) {
                    const d = new Date(parts[0], parts[1] - 1, parts[2]);
                    dateLabel.textContent = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                } else {
                    dateLabel.textContent = dateStr;
                }

                if (dateBtn) {
                    dateBtn.className = 'feed-filter-btn px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-2 shrink-0 bg-emerald-600 text-white shadow-xs cursor-pointer';
                    const calIcon = dateBtn.querySelector('i');
                    if (calIcon) calIcon.className = 'fa-regular fa-calendar text-white';
                }
                if (recentBtn) {
                    recentBtn.className = 'feed-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 shrink-0 bg-slate-100 text-slate-700 hover:bg-slate-200/70 border border-slate-200/60 cursor-pointer';
                }
                if (clearWrap) clearWrap.classList.remove('hidden');
            } else {
                if (dateLabel) dateLabel.textContent = 'Pick Date';
                if (dateBtn) {
                    dateBtn.className = 'feed-filter-btn px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-2 shrink-0 bg-slate-100 text-slate-700 hover:bg-slate-200/70 border border-slate-200/60 cursor-pointer';
                    const calIcon = dateBtn.querySelector('i');
                    if (calIcon) calIcon.className = 'fa-regular fa-calendar text-slate-500';
                }
                if (recentBtn) {
                    recentBtn.className = 'feed-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 bg-emerald-600 text-white shadow-xs cursor-pointer';
                }
                if (clearWrap) clearWrap.classList.add('hidden');
            }

            loadPublicFeed(dateStr);
        }

        function resetFeedToAllRecent() {
            const dateInput = document.getElementById('public-feed-date');
            if (dateInput) dateInput.value = '';
            onFeedDateChanged('');
        }

        function formatFeedTime(dateVal) {
            if (!dateVal) return '';
            const d = new Date(dateVal);
            if (isNaN(d.getTime())) return '';
            const now = new Date();
            const diffSec = Math.floor((now - d) / 1000);
            
            if (diffSec < 60 && diffSec >= 0) {
                return '<span class="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Just now</span>';
            }
            if (diffSec < 3600 && diffSec >= 0) {
                return `<span class="text-[10px] text-slate-500 font-semibold">${Math.floor(diffSec / 60)}m ago</span>`;
            }
            
            let hours = d.getHours();
            let minutes = String(d.getMinutes()).padStart(2, '0');
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12 || 12;
            const timeStr = `${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;

            const isToday = d.toDateString() === now.toDateString();
            if (isToday) {
                return `<span class="text-[10px] text-slate-400 font-medium">${timeStr}</span>`;
            }

            return `<span class="text-[10px] text-slate-400 font-medium">${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}, ${timeStr}</span>`;
        }

        function loadPublicFeed(dateStr, silent = false) {
            const listEl = document.getElementById('public-feed-list');
            if (!listEl) return;

            if (!silent) {
                listEl.innerHTML = `
                    <div class="p-8 text-center text-slate-400">
                        <i class="fa-solid fa-circle-notch fa-spin text-2xl mb-2 text-emerald-500"></i>
                        <p class="text-sm font-medium">Loading feed...</p>
                    </div>
                `;
            }
            
            fetch('/api/public-feed?date=' + encodeURIComponent(dateStr || '') + '&t=' + Date.now(), { cache: 'no-store' })
                .then(res => res.json())
                .then(data => {
                    if (data.success && data.feed) {
                        if (data.feed.length === 0) {
                            listEl.innerHTML = `
                                <div class="p-10 text-center text-slate-400">
                                    <div class="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-3 text-slate-400 shadow-inner">
                                        <i class="fa-solid fa-box-open text-2xl"></i>
                                    </div>
                                    <p class="text-sm font-bold text-slate-700 mb-1">No orders found for this date.</p>
                                    <p class="text-xs text-slate-400 mb-4">Switch to recent activity to see the latest orders.</p>
                                    <button type="button" onclick="resetFeedToAllRecent()" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer">
                                        <i class="fa-solid fa-bolt mr-1"></i> View Recent Orders
                                    </button>
                                </div>
                            `;
                            return;
                        }
                        
                        listEl.innerHTML = data.feed.map(tx => {
                            let statusBadge = '<span class="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200/60 rounded-full text-[9px] font-bold tracking-wider uppercase">COMPLETED</span>';
                            if (tx.status === 'Processing') {
                                statusBadge = '<span class="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200/60 rounded-full text-[9px] font-bold tracking-wider uppercase">PROCESSING</span>';
                            } else if (tx.status === 'Pending') {
                                statusBadge = '<span class="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200/60 rounded-full text-[9px] font-bold tracking-wider uppercase">PENDING</span>';
                            }

                            const timeHtml = formatFeedTime(tx.date);

                            const firstLetter = tx.name ? tx.name.charAt(0).toUpperCase() : 'C';
                            const colors = ['bg-indigo-500', 'bg-emerald-500', 'bg-blue-500', 'bg-orange-500', 'bg-purple-500', 'bg-rose-500'];
                            const colorClass = colors[(tx.name || '').length % colors.length] || 'bg-indigo-500';
                            
                            let avatarHtml = '';
                            if (tx.photoUrl) {
                                avatarHtml = `<img src="${tx.photoUrl}" class="w-10 h-10 rounded-full object-cover shadow-2xs ring-2 ring-slate-100 shrink-0" onerror="this.outerHTML='<div class=\\'w-10 h-10 rounded-full ${colorClass} text-white flex items-center justify-center font-bold text-base shadow-2xs shrink-0\\'>${firstLetter}</div>'">`;
                            } else {
                                avatarHtml = `<div class="w-10 h-10 rounded-full ${colorClass} text-white flex items-center justify-center font-bold text-base shadow-2xs shrink-0">${firstLetter}</div>`;
                            }

                            const isDeposit = tx.type === 'deposit' || (tx.item || '').toLowerCase().includes('balance');
                            
                            let depositMethodInfo = null;
                            if (isDeposit) {
                                const rawMethod = (tx.method || '').toLowerCase();
                                if (rawMethod.includes('bkash')) {
                                    depositMethodInfo = {
                                        name: 'bKash',
                                        logo: '/uploads/bkash_logo.png',
                                        badgeBg: 'bg-pink-50 text-[#e2136e] border-pink-200/60',
                                        iconBg: 'bg-pink-50 border-pink-100'
                                    };
                                } else if (rawMethod.includes('nagad')) {
                                    depositMethodInfo = {
                                        name: 'Nagad',
                                        logo: '/uploads/nagad_logo.png',
                                        badgeBg: 'bg-orange-50 text-[#ea580c] border-orange-200/60',
                                        iconBg: 'bg-orange-50 border-orange-100'
                                    };
                                } else if (rawMethod.includes('rocket')) {
                                    depositMethodInfo = {
                                        name: 'Rocket',
                                        logo: '/uploads/rocket_logo.png',
                                        badgeBg: 'bg-purple-50 text-[#8b5cf6] border-purple-200/60',
                                        iconBg: 'bg-purple-50 border-purple-100'
                                    };
                                } else if (rawMethod.includes('binance')) {
                                    depositMethodInfo = {
                                        name: 'Binance',
                                        logo: '/uploads/binance_logo.png',
                                        badgeBg: 'bg-amber-50 text-[#d97706] border-amber-200/60',
                                        iconBg: 'bg-amber-50 border-amber-100'
                                    };
                                } else if (rawMethod.includes('bep20') || rawMethod.includes('usdt')) {
                                    depositMethodInfo = {
                                        name: 'USDT',
                                        logo: '/uploads/usdt_logo.png',
                                        badgeBg: 'bg-emerald-50 text-[#059669] border-emerald-200/60',
                                        iconBg: 'bg-emerald-50 border-emerald-100'
                                    };
                                } else if (rawMethod.includes('wallet')) {
                                    depositMethodInfo = {
                                        name: 'Wallet',
                                        logo: null,
                                        badgeBg: 'bg-slate-50 text-slate-600 border-slate-200',
                                        iconBg: 'bg-slate-50 border-slate-200'
                                    };
                                } else {
                                    depositMethodInfo = {
                                        name: tx.method || 'MFS',
                                        logo: null,
                                        badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
                                        iconBg: 'bg-emerald-50 border-emerald-100'
                                    };
                                }
                            }

                            let typeIcon = '';
                            let typeHeading = '';
                            let typeSubtext = '';

                            if (isDeposit) {
                                if (depositMethodInfo.logo) {
                                    typeIcon = `<div class="w-8 h-8 rounded-xl ${depositMethodInfo.iconBg} flex items-center justify-center shrink-0 border shadow-2xs overflow-hidden p-1.5"><img src="${depositMethodInfo.logo}" class="w-full h-full object-contain" alt="${depositMethodInfo.name}"></div>`;
                                } else {
                                    typeIcon = `<div class="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100 shadow-2xs"><i class="fa-solid fa-wallet text-xs"></i></div>`;
                                }
                                typeHeading = `
                                    <div class="flex items-center gap-1.5">
                                        <span class="text-xs font-bold text-slate-800">Deposit</span>
                                        <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-extrabold border ${depositMethodInfo.badgeBg}">
                                            ${depositMethodInfo.logo ? `<img src="${depositMethodInfo.logo}" class="w-3 h-3 object-contain inline-block rounded-xs">` : ''}
                                            ${depositMethodInfo.name}
                                        </span>
                                    </div>
                                `;
                                typeSubtext = `Add Balance via ${depositMethodInfo.name}`;
                            } else {
                                typeIcon = `<div class="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100 shadow-2xs"><i class="fa-solid fa-cart-shopping text-xs"></i></div>`;
                                typeHeading = `<p class="text-xs font-bold text-slate-800">Purchase</p>`;
                                typeSubtext = tx.item;
                            }

                            return `
                                <div class="p-3.5 sm:p-4 hover:bg-slate-50/70 transition flex items-center justify-between gap-3">
                                    <div class="flex items-center gap-3 flex-1 min-w-0">
                                        ${avatarHtml}
                                        <div class="min-w-0">
                                            <p class="text-xs sm:text-sm font-bold text-slate-800 truncate">${tx.name}</p>
                                            <div class="mt-0.5">${timeHtml}</div>
                                        </div>
                                    </div>
                                    
                                    <div class="hidden sm:flex items-center gap-2.5 flex-[1.4] px-2">
                                        ${typeIcon}
                                        <div class="min-w-0">
                                            ${typeHeading}
                                            <p class="text-[11px] text-slate-500 truncate font-medium mt-0.5">${typeSubtext}</p>
                                        </div>
                                    </div>
                                    
                                    <div class="sm:hidden flex flex-col flex-1 min-w-0 px-2 border-l border-slate-100">
                                        ${isDeposit ? `
                                            <div class="flex items-center gap-1 truncate">
                                                ${depositMethodInfo.logo ? `<img src="${depositMethodInfo.logo}" class="w-3.5 h-3.5 object-contain rounded-xs shrink-0">` : '<i class="fa-solid fa-wallet text-emerald-500 text-[9px]"></i>'}
                                                <span class="text-[10px] font-extrabold text-slate-800 truncate">Deposit</span>
                                                <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-extrabold border ${depositMethodInfo.badgeBg} shrink-0">${depositMethodInfo.name}</span>
                                            </div>
                                            <p class="text-[9px] text-slate-500 truncate mt-0.5 font-medium leading-tight">Add Balance via ${depositMethodInfo.name}</p>
                                        ` : `
                                            <div class="flex items-center gap-1 truncate">
                                                <i class="fa-solid fa-cart-shopping text-blue-500 text-[9px] shrink-0"></i>
                                                <span class="text-[10px] font-bold text-slate-800 truncate">Purchase</span>
                                            </div>
                                            <p class="text-[9px] text-slate-500 truncate mt-0.5 font-medium leading-tight">${tx.item}</p>
                                        `}
                                    </div>

                                    <div class="flex flex-col items-end gap-1 shrink-0 min-w-[70px] sm:min-w-[85px]">
                                        ${statusBadge}
                                        <p class="text-xs sm:text-sm font-black text-slate-900 mt-0.5">৳${tx.price}</p>
                                    </div>
                                </div>
                            `;
                        }).join('');
                    } else {
                        listEl.innerHTML = `
                            <div class="p-8 text-center text-red-400">
                                <i class="fa-solid fa-triangle-exclamation text-2xl mb-2"></i>
                                <p class="text-sm">Failed to load feed.</p>
                            </div>
                        `;
                    }
                }).catch(e => {
                    if (!silent) {
                        listEl.innerHTML = `
                            <div class="p-8 text-center text-red-400">
                                <i class="fa-solid fa-wifi text-2xl mb-2"></i>
                                <p class="text-sm">Network error.</p>
                            </div>
                        `;
                    }
                });
        }
    