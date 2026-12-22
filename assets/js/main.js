// Main JavaScript for Dafne Tapia's Bilingual (EN/FR) CV, Portfolio & Blog

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  const refreshIcons = () => {
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  };
  refreshIcons();

  // 2. Bilingual Language System (EN / FR)
  const htmlElement = document.documentElement;
  const langButtons = document.querySelectorAll('[data-lang-btn]');
  let currentLang = localStorage.getItem('lang') || 'en';
  if (!['en', 'fr'].includes(currentLang)) currentLang = 'en';

  const getDict = () => (window.SITE_TRANSLATIONS && window.SITE_TRANSLATIONS[currentLang]) || {};

  const applyLanguage = (lang) => {
    currentLang = ['en', 'fr'].includes(lang) ? lang : 'en';
    localStorage.setItem('lang', currentLang);
    htmlElement.setAttribute('lang', currentLang);

    const dict = getDict();

    // Update page <title> if configured via data-title-key on <body>
    const titleKey = document.body.getAttribute('data-title-key');
    if (titleKey && dict[titleKey]) {
      document.title = dict[titleKey];
    }

    // Plain text translations
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // HTML-enabled translations (for inline highlights / bolding)
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    // Update toggle pill states
    langButtons.forEach((btn) => {
      const btnLang = btn.getAttribute('data-lang-btn');
      if (btnLang === currentLang) {
        btn.classList.add('bg-brand-600', 'text-white', 'shadow-sm');
        btn.classList.remove('text-slate-600', 'dark:text-slate-300', 'hover:text-slate-900', 'dark:hover:text-white');
      } else {
        btn.classList.remove('bg-brand-600', 'text-white', 'shadow-sm');
        btn.classList.add('text-slate-600', 'dark:text-slate-300', 'hover:text-slate-900', 'dark:hover:text-white');
      }
    });

    refreshIcons();
  };

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang-btn'));
    });
  });

  applyLanguage(currentLang);

  // 3. Dark / Light Mode Toggle
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    htmlElement.classList.add('dark');
  } else {
    htmlElement.classList.remove('dark');
  }
  refreshIcons();

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      htmlElement.classList.toggle('dark');
      const isDark = htmlElement.classList.contains('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      setTimeout(refreshIcons, 50);
    });
  }

  // 4. Mobile Navigation Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 5. Dynamic Year in Footer
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 6. Generic Copy-to-Clipboard Helper (Email & Phone)
  const wireCopyButton = (btnId, sourceId) => {
    const btn = document.getElementById(btnId);
    const source = document.getElementById(sourceId);
    if (!btn || !source) return;

    btn.addEventListener('click', async () => {
      const value = source.textContent.trim();
      try {
        await navigator.clipboard.writeText(value);
        const originalHTML = btn.innerHTML;
        const copiedLabel = getDict()['common.copied'] || 'Copied!';
        btn.innerHTML = `<span class="text-[11px] font-bold text-brand-600 dark:text-brand-400">${copiedLabel}</span>`;
        setTimeout(() => {
          btn.innerHTML = originalHTML;
          refreshIcons();
        }, 2000);
      } catch (err) {
        console.error('Copy error:', err);
      }
    });
  };

  wireCopyButton('copy-email-btn', 'contact-email');
  wireCopyButton('copy-phone-btn', 'contact-phone');

  // 7. Blog Category Filter (for blog.html)
  const categoryButtons = document.querySelectorAll('.category-filter');
  const postItems = document.querySelectorAll('.post-item');

  if (categoryButtons.length > 0 && postItems.length > 0) {
    categoryButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category');

        categoryButtons.forEach((b) => {
          b.classList.remove('bg-brand-600', 'text-white', 'shadow-sm');
          b.classList.add('bg-white', 'dark:bg-slate-900', 'text-slate-600', 'dark:text-slate-300');
        });

        btn.classList.add('bg-brand-600', 'text-white', 'shadow-sm');
        btn.classList.remove('bg-white', 'dark:bg-slate-900', 'text-slate-600', 'dark:text-slate-300');

        postItems.forEach((post) => {
          const postCategory = post.getAttribute('data-category');
          post.style.display = (category === 'all' || postCategory === category) ? 'block' : 'none';
        });
      });
    });
  }
});
