document.addEventListener('DOMContentLoaded', function() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    function activateTab(tabId) {
        const targetTab = tabId || 'papers';

        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        const activeBtn = document.querySelector(`.tab-btn[data-tab="${targetTab}"]`);
        const activeTab = document.getElementById(targetTab);

        if (activeBtn && activeTab) {
            activeBtn.classList.add('active');
            activeTab.classList.add('active');
        }
    }

    const yearButtons = document.querySelectorAll('.year-btn');
    const yearGroups = document.querySelectorAll('.year-group');

    yearButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetYear = btn.dataset.year;

            yearButtons.forEach(item => item.classList.toggle('active', item === btn));
            yearGroups.forEach(group => {
                const shouldShow = group.dataset.year === targetYear;
                group.classList.toggle('active', shouldShow);
            });
        });
    });

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            activateTab(btn.dataset.tab);
            if (history.replaceState) {
                history.replaceState(null, '', `#${btn.dataset.tab}`);
            }
        });
    });

    const hashTab = window.location.hash.replace('#', '');
    activateTab(hashTab);
});