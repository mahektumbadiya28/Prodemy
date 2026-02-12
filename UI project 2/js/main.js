document.addEventListener('DOMContentLoaded', () => {
    loadComponents();
    handleActiveNav();
    updateUserDisplay();
});

/**
 * Loads common components into the DOM
 */
async function loadComponents() {
    // Determine path prefix (for pages in /pages/ directory)
    const isSubPage = window.location.pathname.includes('/pages/');
    const prefix = isSubPage ? '../' : './';

    const components = [
        { id: 'header-placeholder', file: prefix + 'components/header.html' },
        { id: 'navbar-placeholder', file: prefix + 'components/navbar.html' },
        { id: 'footer-placeholder', file: prefix + 'components/footer.html' }
    ];

    for (const comp of components) {
        const element = document.getElementById(comp.id);
        if (element) {
            try {
                const response = await fetch(comp.file);
                if (response.ok) {
                    const html = await response.text();
                    element.innerHTML = html;

                    // Re-run active nav check after loading navbar
                    if (comp.id === 'navbar-placeholder') {
                        handleActiveNav();
                    }
                }
            } catch (error) {
                console.error(`Error loading component: ${comp.file}`, error);
            }
        }
    }
}

/**
 * Highlights the active navigation link based on current path
 */
function handleActiveNav() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Check if current path ends with href or if it's index.html/root
        if (currentPath.endsWith(href) || (currentPath === '/' && href === '/index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Updates UI with user data if logged in
 */
function updateUserDisplay() {
    if (typeof AuthService !== 'undefined') {
        const user = AuthService.getCurrentUser();
        if (user) {
            const nameElements = document.querySelectorAll('.user-name');
            nameElements.forEach(el => el.textContent = user.name);

            const avatarElements = document.querySelectorAll('.avatar');
            avatarElements.forEach(el => {
                el.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`;
            });
        }
    }
}
