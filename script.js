document.addEventListener('DOMContentLoaded', () => {
    // Search form mockup
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = searchForm.querySelector('input').value;
            if (query.trim()) {
                alert(`Searching Research Hub for: "${query}"`);
            }
        });
    }

    // Currency Toggle Logic
    const currencySwitch = document.getElementById('currency-switch');
    const pkrLabel = document.getElementById('pkr-label');
    const usdLabel = document.getElementById('usd-label');
    const priceAmounts = document.querySelectorAll('.price-amount');
    const currencySymbols = document.querySelectorAll('.currency-symbol');

    if (currencySwitch) {
        currencySwitch.addEventListener('change', (e) => {
            const isUsd = e.target.checked;

            if (isUsd) {
                pkrLabel.classList.remove('active');
                usdLabel.classList.add('active');

                priceAmounts.forEach(el => {
                    el.textContent = el.getAttribute('data-usd');
                });
                currencySymbols.forEach(el => {
                    el.textContent = '$';
                });
            } else {
                usdLabel.classList.remove('active');
                pkrLabel.classList.add('active');

                priceAmounts.forEach(el => {
                    el.textContent = el.getAttribute('data-pkr');
                });
                currencySymbols.forEach(el => {
                    el.textContent = 'Rs ';
                });
            }
        });
    }

    // Gated Review Logic
    const submitReviewBtn = document.getElementById('submit-review-btn');
    if (submitReviewBtn) {
        submitReviewBtn.addEventListener('click', () => {
            alert('Please log in to the Student/Scholar Portal to submit your feedback.');
        });
    }

    // --- NEW: Custom Cursor Logic ---
    const cursor = document.getElementById('custom-cursor');
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // Add hover effect for interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, .switch, .image-placeholder, .review-card, .pricing-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
            });
        });
    }

    // --- NEW: Tab Switching Logic ---
    const tabLinks = document.querySelectorAll('.nav-link[data-tab]');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabLinks.length > 0) {
        tabLinks.forEach(link => {
            link.addEventListener('click', () => {
                const targetTabId = link.getAttribute('data-tab');

                // Remove active from all links and contents
                tabLinks.forEach(lnk => lnk.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));

                // Activate corresponding links (including footer links)
                document.querySelectorAll(`.nav-link[data-tab="${targetTabId}"]`).forEach(matchedLink => {
                    matchedLink.classList.add('active');
                });

                // Show target content
                const targetTab = document.getElementById(targetTabId);
                if (targetTab) {
                    targetTab.classList.add('active');
                    // Smoothly scroll to top
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        });
    }
});
