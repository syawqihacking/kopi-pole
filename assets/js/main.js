(function () {
  'use strict';

  /* ------------------------------------------------------------------
   * Header: subtle elevation once the page is scrolled
   * ------------------------------------------------------------------ */
  const header = document.getElementById('site-header');

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  /* ------------------------------------------------------------------
   * Mobile navigation
   * ------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');

  function setMobileMenuOpen(isOpen) {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.hidden = !isOpen;
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    if (iconMenu) iconMenu.hidden = isOpen;
    if (iconClose) iconClose.hidden = !isOpen;
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function () {
      setMobileMenuOpen(mobileMenu.hidden);
    });

    document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        setMobileMenuOpen(false);
        mobileMenuBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.matchMedia('(min-width: 768px)').matches && !mobileMenu.hidden) {
        setMobileMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------
   * Pill-tab cafe zones (accessible tabs pattern)
   * ------------------------------------------------------------------ */
  const tabs = Array.from(document.querySelectorAll('.m-zone-tab'));
  const panels = Array.from(document.querySelectorAll('.m-zone-panel'));

  const ACTIVE_CLASSES = ['bg-light-primary', 'text-light-on-primary'];
  const INACTIVE_CLASSES = ['text-light-on-surface-variant', 'hover:text-light-on-surface'];

  function activateTab(targetTab, moveFocus) {
    const targetId = targetTab.getAttribute('aria-controls');

    tabs.forEach(function (tab) {
      const isSelected = tab === targetTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      ACTIVE_CLASSES.forEach(function (cls) {
        tab.classList.toggle(cls, isSelected);
      });
      INACTIVE_CLASSES.forEach(function (cls) {
        tab.classList.toggle(cls, !isSelected);
      });
    });

    panels.forEach(function (panel) {
      panel.hidden = panel.id !== targetId;
    });

    if (moveFocus) targetTab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      activateTab(tab, false);
    });

    tab.addEventListener('keydown', function (event) {
      let nextIndex = null;

      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          nextIndex = (index + 1) % tabs.length;
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          nextIndex = (index - 1 + tabs.length) % tabs.length;
          break;
        case 'Home':
          nextIndex = 0;
          break;
        case 'End':
          nextIndex = tabs.length - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      activateTab(tabs[nextIndex], true);
    });
  });

  /* ------------------------------------------------------------------
   * Copy address button
   * ------------------------------------------------------------------ */
  const copyBtn = document.getElementById('m-copy-address-btn');
  const copyLabel = document.getElementById('m-copy-address-label');
  const copyStatus = document.getElementById('m-copy-status');
  const copyIcon = document.getElementById('m-copy-icon');
  const copyCheckIcon = document.getElementById('m-copy-check-icon');
  const ADDRESS = 'Perum Griya Berkat Regency, Aredake, Batuan, Kec. Batuan, Kabupaten Sumenep, Jawa Timur 69451, Indonesia';
  let copyResetTimer = null;

  function legacyCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let succeeded = false;
    try {
      succeeded = document.execCommand('copy');
    } catch (error) {
      succeeded = false;
    }
    document.body.removeChild(textarea);
    return succeeded;
  }

  function showCopyFeedback(succeeded) {
    if (!copyLabel) return;

    copyLabel.textContent = succeeded ? 'Alamat Tersalin' : 'Gagal Menyalin';
    if (copyStatus) {
      copyStatus.textContent = succeeded
        ? 'Alamat Kopi Pole berhasil disalin ke papan klip.'
        : 'Alamat gagal disalin. Silakan salin secara manual.';
    }
    if (copyIcon) copyIcon.hidden = succeeded;
    if (copyCheckIcon) copyCheckIcon.hidden = !succeeded;

    window.clearTimeout(copyResetTimer);
    copyResetTimer = window.setTimeout(function () {
      copyLabel.textContent = 'Salin Alamat';
      if (copyIcon) copyIcon.hidden = false;
      if (copyCheckIcon) copyCheckIcon.hidden = true;
    }, 2200);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ADDRESS).then(
          function () {
            showCopyFeedback(true);
          },
          function () {
            showCopyFeedback(legacyCopy(ADDRESS));
          }
        );
      } else {
        showCopyFeedback(legacyCopy(ADDRESS));
      }
    });
  }

  /* ------------------------------------------------------------------
   * Scroll spy: mark the nav link of the section in view
   * ------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const observedSections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const visibleSections = new Set();

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        navLinks.forEach(function (link) {
          const targetId = link.getAttribute('href').slice(1);
          link.setAttribute('aria-current', visibleSections.has(targetId) ? 'true' : 'false');
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    observedSections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
