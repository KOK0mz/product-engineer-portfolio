(function () {
  'use strict';

  var CONFIG = {
    entranceThreshold: 0.15,
    entranceRootMargin: '0px 0px -40px 0px',
    stageThreshold: 0.3,
    stageRootMargin: '-40% 0px -40% 0px',
    headerThreshold: 0,
    headerRootMargin: '-1px 0px 0px 0px',
  };

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = {
    hero: { progress: 0 },
    casestudy: { stage: 0 },
    activeSection: '',
    reducedMotion: reducedMotion,
  };
  window.__narrativeState = state;

  function publish(name, detail) {
    var event = new CustomEvent(name, { detail: detail });
    document.dispatchEvent(event);
  }

  function updateActiveLink(sectionId) {
    document.querySelectorAll('.nav-link').forEach(function (a) {
      var href = a.getAttribute('href');
      a.classList.toggle('active', href === '#' + sectionId);
    });
  }

  document.addEventListener('click', function (e) {
    var anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    var targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    var target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  var header = document.querySelector('nav.sticky-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 0);
    }, { passive: true });
  }

  if ('IntersectionObserver' in window) {
    if (!reducedMotion) {
      var entranceObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            entranceObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: CONFIG.entranceThreshold,
        rootMargin: CONFIG.entranceRootMargin,
      });

      document.querySelectorAll('[data-animate]').forEach(function (el) {
        entranceObserver.observe(el);
      });
    }

    var heroSection = document.getElementById('hero');
    if (heroSection) {
      var heroRatio = window.innerHeight / 2;
      var heroObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var visible = entry.intersectionRect.height;
          var total = entry.boundingClientRect.height;
          var progress = total > 0 ? Math.min(1, Math.max(0, 1 - visible / total)) : 0;
          if (Math.abs(state.hero.progress - progress) > 0.01) {
            state.hero.progress = progress;
            publish('narrative:hero-progress', { progress: progress });
          }
        });
      }, {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
      });
      heroObserver.observe(heroSection);
    }

    var stageObserver = new IntersectionObserver(function (entries) {
      var maxStage = 0;
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var stage = parseInt(entry.target.getAttribute('data-stage'), 10);
          if (stage > maxStage) maxStage = stage;
        }
      });
      if (state.casestudy.stage !== maxStage) {
        state.casestudy.stage = maxStage;
        publish('narrative:stage-change', { stage: maxStage });
      }
    }, {
      threshold: CONFIG.stageThreshold,
      rootMargin: CONFIG.stageRootMargin,
    });

    document.querySelectorAll('.cs-step[data-stage]').forEach(function (el) {
      stageObserver.observe(el);
    });

    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          if (state.activeSection !== id) {
            state.activeSection = id;
            publish('narrative:section-change', { section: id });
            updateActiveLink(id);
          }
        }
      });
    }, {
      threshold: CONFIG.headerThreshold,
      rootMargin: CONFIG.headerRootMargin,
    });

    document.querySelectorAll('section[id]').forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  if (reducedMotion) {
    document.querySelectorAll('[data-animate]').forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.filter = 'none';
    });
  }
})();
