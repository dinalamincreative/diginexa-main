
        window.showLiveOrderPopup = function () {
            try {
                if (localStorage.getItem('live_order_joined') === '1') return;
                if (sessionStorage.getItem('live_order_popup_shown')) return;
                sessionStorage.setItem('live_order_popup_shown', '1');
                const pop = document.getElementById('live-order-popup');
                if (!pop) return;
                pop.classList.remove('hidden');
                pop.classList.add('flex');
                requestAnimationFrame(() => {
                    pop.classList.remove('opacity-0');
                    pop.classList.add('opacity-100');
                });
            } catch (e) { }
        };

        window.closeLiveOrderPopup = function () {
            const pop = document.getElementById('live-order-popup');
            if (!pop) return;
            pop.classList.remove('opacity-100');
            pop.classList.add('opacity-0');
            setTimeout(() => {
                pop.classList.add('hidden');
                pop.classList.remove('flex');
            }, 300);
        };

        window.joinLiveOrderHistoryGroup = function () {
            try { localStorage.setItem('live_order_joined', '1'); } catch (e) { }
            const url = 'https://t.me/LiveOrderHistory';
            if (window.Telegram && window.Telegram.WebApp && typeof window.Telegram.WebApp.openTelegramLink === 'function') {
                window.Telegram.WebApp.openTelegramLink(url);
            } else {
                window.open(url, '_blank');
            }
            window.closeLiveOrderPopup();
        };
    