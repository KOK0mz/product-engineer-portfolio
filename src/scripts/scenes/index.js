import { isWebGLAvailable } from './webgl-detector.js';
import { createHeroScene } from './hero-scene.js';
import { createCaseStudyScene } from './case-study-scene.js';
import { createFooterScene } from './footer-scene.js';

var SCENE_CONTAINERS = '#hero-scene, #case-study-scene, #footer-scene';

function getContainerIds() {
  return ['hero-scene', 'case-study-scene', 'footer-scene'];
}

function injectFallback(container) {
  var p = document.createElement('p');
  p.textContent = 'Escena 3D no disponible en este navegador';
  p.style.cssText =
    'font-family:var(--font-heading);font-size:0.75rem;letter-spacing:0.14em;color:var(--color-text-muted);text-align:center;padding:1rem;';
  container.appendChild(p);
}

function init() {
  if (!isWebGLAvailable()) {
    var allContainers = document.querySelectorAll(SCENE_CONTAINERS);
    for (var i = 0; i < allContainers.length; i++) {
      injectFallback(allContainers[i]);
    }
    return;
  }

  var heroEl = document.getElementById('hero-scene');
  var caseStudyEl = document.getElementById('case-study-scene');
  var footerEl = document.getElementById('footer-scene');

  var heroScene = heroEl ? createHeroScene() : null;
  var caseStudyScene = caseStudyEl ? createCaseStudyScene() : null;
  var footerScene = footerEl ? createFooterScene() : null;

  var reducedMotion =
    window.__narrativeState && window.__narrativeState.reducedMotion;

  if (heroScene) {
    heroScene.init(heroEl);
    if (!reducedMotion) {
      document.addEventListener('narrative:hero-progress', function (e) {
        heroScene.update(e.detail.progress);
      });
    }
    document.addEventListener('mousemove', function (e) {
      var rect = heroEl.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      var y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      heroScene.handlePointer(x, y);
    });
  }

  if (caseStudyScene) {
    caseStudyScene.init(caseStudyEl);
    if (!reducedMotion) {
      document.addEventListener('narrative:stage-change', function (e) {
        caseStudyScene.update(e.detail.stage);
      });
    }
  }

  if (footerScene) {
    footerScene.init(footerEl);
  }

  if (heroScene && reducedMotion) {
    heroScene.update(1);
  }

  if (caseStudyScene && reducedMotion) {
    caseStudyScene.update(4);
  }

  window.addEventListener('beforeunload', function () {
    if (heroScene) heroScene.dispose();
    if (caseStudyScene) caseStudyScene.dispose();
    if (footerScene) footerScene.dispose();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
