(function () {
    var STORAGE_KEY = 'ch3_revamp_notice_shown';

    function isContactPage() {
        var path = window.location.pathname || '';
        return /(?:^|\/|\\)contact\.html$/i.test(path);
    }

    function showRevampNotice() {
        if (document.querySelector('.revamp-overlay')) {
            return;
        }

        var overlay = document.createElement('div');
        overlay.className = 'revamp-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-labelledby', 'revamp-title');

        var popup = document.createElement('div');
        popup.className = 'revamp-popup';

        var closeBtn = document.createElement('button');
        closeBtn.className = 'revamp-close';
        closeBtn.type = 'button';
        closeBtn.setAttribute('aria-label', 'Close notification');
        closeBtn.innerHTML = '&times;';

        var badge = document.createElement('div');
        badge.className = 'revamp-badge';
        badge.textContent = '★ NEW UPDATE ★';

        var title = document.createElement('h2');
        title.id = 'revamp-title';
        title.textContent = 'Website Revamp Notice';

        var message = document.createElement('p');
        message.textContent = 'This website has got a new design revamp!';

        var actionBtn = document.createElement('a');
        actionBtn.className = 'revamp-btn';
        actionBtn.href = 'https://chandrayaan3r.vercel.app/';
        actionBtn.target = '_blank';
        actionBtn.rel = 'noopener noreferrer';
        actionBtn.textContent = 'Chandrayaan-3 Mission (New Website)';

        function closePopup() {
            if (overlay.parentNode) {
                overlay.parentNode.removeChild(overlay);
            }
            document.removeEventListener('keydown', onKeyDown);
        }

        function onKeyDown(e) {
            if (e.key === 'Escape') {
                closePopup();
            }
        }

        closeBtn.addEventListener('click', closePopup);
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) {
                closePopup();
            }
        });
        document.addEventListener('keydown', onKeyDown);

        popup.appendChild(closeBtn);
        popup.appendChild(badge);
        popup.appendChild(title);
        popup.appendChild(message);
        popup.appendChild(actionBtn);
        overlay.appendChild(popup);
        document.body.appendChild(overlay);
    }

    function initRevampNotice() {
        var footerButtons = document.querySelectorAll('.footer-revamp-btn');
        for (var i = 0; i < footerButtons.length; i++) {
            footerButtons[i].addEventListener('click', function (e) {
                e.preventDefault();
                showRevampNotice();
            });
        }

        var hasShownOnLaunch = false;
        try {
            hasShownOnLaunch = sessionStorage.getItem(STORAGE_KEY) === '1';
        } catch (err) {
            hasShownOnLaunch = false;
        }

        if (isContactPage() || !hasShownOnLaunch) {
            try {
                sessionStorage.setItem(STORAGE_KEY, '1');
            } catch (err) {
                // Ignore storage errors in restricted contexts
            }
            showRevampNotice();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initRevampNotice);
    } else {
        initRevampNotice();
    }
})();
