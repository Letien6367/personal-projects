const mainFile = document.getElementById('main');
const navItems = document.querySelectorAll('.nav-item .nav-item-text');
const showMoreBtn = document.getElementById('show-more-btn');
const showMoreMenu = document.getElementById('show-more-menu') as HTMLElement | null;

const setShowMoreOpen = (isOpen: boolean) => {
    if (!showMoreBtn || !showMoreMenu) return;
    showMoreBtn.setAttribute('aria-expanded', String(isOpen));
    showMoreMenu.classList.toggle('is-open', isOpen);
    showMoreMenu.setAttribute('aria-hidden', String(!isOpen));
};
// let NameTab = '';
window.onload = async () => {
    let defaultTab = 'personal-info';
    if (location.hash.length > 1) {
        defaultTab = location.hash.replace('#', '');
    }
    // NameTab = defaultTab;
    // navItems.forEach((navItem) => {
    //     if (navItem.getAttribute('href')?.replace('#', '') != NameTab) {
    //         navItem.classList.remove('active')
    //     } else {
    //         navItem.classList.add('active')
    //     }
    // });
    const currentTab = document.querySelector(`.nav-item-text[href='#${defaultTab}']`)
    if(currentTab){
        currentTab.classList.add('active')
    }
    setShowMoreOpen(false);
    await loadTab(defaultTab)
};

navItems.forEach((navItem) => {
    (navItem as HTMLElement).onclick = async () => {
        if (navItem.id === 'show-more-btn') {
            const isOpen = showMoreMenu?.classList.contains('is-open') ?? false;
            setShowMoreOpen(!isOpen);
            return;
        }
        let tabId = navItem.getAttribute('href')?.replace('#', '');
         if (tabId) {
           navItems.forEach((navItem) => {
            navItem.classList.remove('active')
        });
        navItem.classList.add('active')
        }
        // if (tabId) {
        //     NameTab = tabId
        // }
        await loadTab(tabId || '')
    };
});

const tabData: any = {
    'personal-info': '',
    'skills': '',
    'projects': '',
    'hobby': '',
};

async function loadTab(tabId: string) {
    if (!tabId) return;
    if(!tabData[tabId]){
        const response = await fetch(`tabs/${tabId}.html`);
        const html = await response.text();
        tabData[tabId] = html;
    }
    if (mainFile) {
        mainFile.innerHTML = tabData[tabId];
    }
}

document.addEventListener('click', (event) => {
    if (!showMoreMenu || !showMoreBtn) return;
    const target = event.target as Node | null;
    if (target && !showMoreMenu.contains(target) && !showMoreBtn.contains(target)) {
        setShowMoreOpen(false);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        setShowMoreOpen(false);
    }
});