/* Navigation shortcuts adapted for lqecho. */
(function () {
  'use strict';
  document.addEventListener('keydown', function (event) {
    const target = event.target;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (target && (/INPUT|TEXTAREA|SELECT/.test(target.tagName) || target.isContentEditable)) return;
    const link = document.querySelector('[data-shortcut="' + event.key.toLowerCase() + '"]');
    if (link) {
      event.preventDefault();
      window.location.href = link.href;
    }
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const bot = document.querySelector('.reading-bot');

  function showSparks(event) {
    if (reducedMotion.matches || !event.isPrimary || event.button !== 0) return;
    if (document.body.classList.contains('toc-drawer-open')) return;
    if (event.target.closest('dialog, .article-toc, .article-toc-trigger, .article-toc-overlay, .reading-bot')) return;

    const burst = document.createElement('span');
    burst.className = 'ink-burst';
    burst.setAttribute('aria-hidden', 'true');
    burst.style.left = event.clientX + 'px';
    burst.style.top = event.clientY + 'px';
    const start = Math.random() * Math.PI;
    for (let i = 0; i < 6; i++) {
      const spark = document.createElement('span');
      const angle = start + i * Math.PI / 3;
      const distance = 24 + Math.random() * 15;
      spark.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
      spark.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
      burst.append(spark);
    }
    document.body.append(burst);
    window.setTimeout(() => burst.remove(), 620);
  }
  document.addEventListener('pointerdown', showSparks, { passive: true });

  const returnLink = document.querySelector('.return-link');
  if (returnLink) {
    returnLink.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      document.querySelector('.article-brand').focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    });
    if (window.IntersectionObserver && !reducedMotion.matches) {
      const observer = new IntersectionObserver(([entry]) => {
        returnLink.classList.toggle('is-arriving', entry.isIntersecting && !reducedMotion.matches);
      });
      observer.observe(returnLink);
    }
  }

  if (!bot) return;
  let greetingTimer;
  bot.addEventListener('click', () => {
    window.clearTimeout(greetingTimer);
    bot.classList.remove('is-greeting');
    // Restart the wave after a second tap, even if the first is still playing.
    void bot.offsetWidth;
    bot.classList.add('is-greeting');
    greetingTimer = window.setTimeout(() => bot.classList.remove('is-greeting'), 1000);
  });

  function resetGaze() {
    bot.style.removeProperty('--look-x');
    bot.style.removeProperty('--look-y');
    bot.style.removeProperty('--tilt');
  }
  function followPointer(event) {
    if (reducedMotion.matches || event.pointerType !== 'mouse') return;
    const rect = bot.getBoundingClientRect();
    if (rect.bottom < 0) return;
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height * .4;
    const distance = Math.max(65, Math.hypot(x, y));
    bot.style.setProperty('--look-x', 4 * x / distance + 'em');
    bot.style.setProperty('--look-y', 3 * y / distance + 'em');
    bot.style.setProperty('--tilt', 6 * x / distance + 'deg');
  }
  document.addEventListener('pointermove', followPointer, { passive: true });
  document.documentElement.addEventListener('pointerleave', resetGaze);
  reducedMotion.addEventListener('change', resetGaze);
})();
