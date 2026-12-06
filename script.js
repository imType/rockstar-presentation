(() => {
  'use strict';

  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  const smooth = (start, end, value) => {
    const t = clamp((value - start) / (end - start));
    return t * t * (3 - 2 * t);
  };

  // Reveal de títulos, textos e cards quando entram na tela.
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('[data-reveal]').forEach(element => revealObserver.observe(element));

  // Zoom discreto no hero, sincronizado com a rolagem.
  const heroArt = document.querySelector('.hero-art');
  const story = document.querySelector('.scroll-story');
  let rafId = 0;

  function updateScrollEffects() {
    rafId = 0;

    if (heroArt) {
      const heroHeight = Math.max(1, window.innerHeight);
      const progress = clamp(window.scrollY / heroHeight);
      heroArt.style.transform = `scale(${1.04 + progress * 0.08}) translateY(${progress * 2}%)`;
    }

    if (story) {
      const rect = story.getBoundingClientRect();
      const travel = Math.max(1, story.offsetHeight - window.innerHeight);
      const progress = clamp(-rect.top / travel);
      const image = story.querySelector('.story-image');
      const first = story.querySelector('.story-panel-a');
      const second = story.querySelector('.story-panel-b');
      const bar = story.querySelector('.progress-track span');

      if (image) image.style.transform = `scale(${1.04 + progress * 0.25}) translateY(${-progress * 4}%)`;

      const firstOpacity = 1 - smooth(0.25, 0.53, progress);
      const secondOpacity = smooth(0.48, 0.78, progress);

      if (first) {
        first.style.opacity = firstOpacity;
        first.style.transform = `translateY(${-progress * 55}px)`;
      }
      if (second) {
        second.style.opacity = secondOpacity;
        second.style.transform = `translateY(${40 * (1 - secondOpacity)}px)`;
      }
      if (bar) bar.style.width = `${progress * 100}%`;
    }
  }

  function requestUpdate() {
    if (!rafId) rafId = requestAnimationFrame(updateScrollEffects);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  requestUpdate();
})();
