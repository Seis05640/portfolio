// Hamburger menu toggle
const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");
const menuClose = document.getElementById("menu-close");

if (hamburger && navMenu) {
  const openMenu = () => {
    navMenu.classList.add("open");
    document.body.classList.add("no-scroll");
    hamburger.setAttribute("aria-expanded", "true");
  };
  const closeMenu = () => {
    navMenu.classList.remove("open");
    document.body.classList.remove("no-scroll");
    hamburger.setAttribute("aria-expanded", "false");
  };
  const toggleMenu = () => {
    if (navMenu.classList.contains("open")) closeMenu(); else openMenu();
  };

  hamburger.addEventListener("click", toggleMenu);
  menuClose?.addEventListener("click", closeMenu);

  // Close menu on link click (mobile UX)
  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("open")) {
      closeMenu();
    }
  });
}

// Modern theme switcher
const storageKey = 'theme-preference';

const onClick = () => {
  // flip current value
  theme.value = theme.value === 'light' ? 'dark' : 'light';
  setPreference();
};

const getColorPreference = () => {
  if (localStorage.getItem(storageKey)) {
    return localStorage.getItem(storageKey);
  } else {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
};

const setPreference = () => {
  localStorage.setItem(storageKey, theme.value);
  reflectPreference();
};

const reflectPreference = () => {
  document.firstElementChild.setAttribute('data-theme', theme.value);
  
  // Update body class for existing dark mode styles
  if (theme.value === 'dark') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
  
  document.querySelector('#theme-toggle')?.setAttribute('aria-label', theme.value);
};

const theme = {
  value: getColorPreference(),
};

// set early so no page flashes / CSS is made aware
reflectPreference();

// This script sits after the button in the DOM, so attach now instead of
// waiting for window.onload (which stalls on images and the font CDN).
document.querySelector('#theme-toggle')?.addEventListener('click', onClick);

// sync with system changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ({matches: isDark}) => {
  if (localStorage.getItem(storageKey)) return; // visitor already chose; keep it
  theme.value = isDark ? 'dark' : 'light';
  reflectPreference();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Project category filter (buttons in index.html call this)
function filterProjects(category) {
  document.querySelectorAll('#project-list .skill-category').forEach((card) => {
    card.style.display = category === 'all' || card.dataset.category === category ? '' : 'none';
  });
  document.querySelectorAll('.filter-group .button').forEach((btn) => {
    const active = btn.getAttribute('onclick')?.includes(`'${category}'`);
    btn.classList.toggle('is-active', !!active);
    btn.setAttribute('aria-pressed', String(!!active));
  });
}
