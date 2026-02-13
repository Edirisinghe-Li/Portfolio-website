const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.navbar a');
const sections = Array.from(document.querySelectorAll('main section'));
const themeToggle = document.querySelector('.theme-toggle');
const THEME_KEY = 'portfolio-theme';

const getPreferredTheme = () => {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') {
        return stored;
    }

    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
};

const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
        themeToggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    }
};

const initTheme = () => {
    const theme = getPreferredTheme();
    applyTheme(theme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const nextTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            applyTheme(nextTheme);
            localStorage.setItem(THEME_KEY, nextTheme);
        });
    }
};

const setActiveLink = (hash) => {
    navLinks.forEach((link) => {
        if (link.getAttribute('href') === hash) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
};

navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        const targetSelector = link.getAttribute('href');
        const targetSection = document.querySelector(targetSelector);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActiveLink(targetSelector);
        }
    });
});

const toggleNavbarState = () => {
    if (window.scrollY > 40) {
        navbar.classList.add('navbar--scrolled');
    } else {
        navbar.classList.remove('navbar--scrolled');
    }
};

toggleNavbarState();
window.addEventListener('scroll', toggleNavbarState);

initTheme();

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = `#${entry.target.id}`;
                    setActiveLink(id);
                }
            });
        },
        {
            root: null,
            threshold: 0.4,
        }
    );

    sections.forEach((section) => observer.observe(section));
}
