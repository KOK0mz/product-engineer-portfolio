import * as THREE from 'three';

var COLORS = {
  jade: 0x00856a,
  salmon: 0xf07a5a,
  muted: 0x8a887f,
  light: 0xe5e0d6,
};

var FRAGMENT_COUNT = 30;
var SPREAD_RADIUS = 8;
var CLUSTER_RADIUS = 1.8;

var GEOMETRY_TYPES = [
  THREE.IcosahedronGeometry,
  THREE.TetrahedronGeometry,
  THREE.OctahedronGeometry,
];

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function createFragment(index) {
  var Geo = GEOMETRY_TYPES[index % GEOMETRY_TYPES.length];
  var size = randomBetween(0.15, 0.5);
  var geometry = new Geo(size, 0);

  var color = new THREE.Color(COLORS.muted);
  var material = new THREE.MeshStandardMaterial({
    color: color,
    flatShading: true,
    roughness: 0.6,
    metalness: 0.1,
    transparent: true,
    opacity: 0.4,
  });

  var mesh = new THREE.Mesh(geometry, material);

  var theta = Math.random() * Math.PI * 2;
  var phi = Math.acos(2 * Math.random() - 1);
  var r = randomBetween(2, SPREAD_RADIUS);
  mesh.position.set(
    r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );

  mesh.rotation.set(
    Math.random() * Math.PI * 2,
    Math.random() * Math.PI * 2,
    Math.random() * Math.PI * 2
  );

  return {
    mesh: mesh,
    geometry: geometry,
    material: material,
    baseColor: new THREE.Color(COLORS.muted),
    targetColor: new THREE.Color(
      Math.random() > 0.5 ? COLORS.jade : COLORS.salmon
    ),
    rotSpeed: {
      x: randomBetween(-0.02, 0.02),
      y: randomBetween(-0.02, 0.02),
      z: randomBetween(-0.015, 0.015),
    },
    startPos: mesh.position.clone(),
    endPos: new THREE.Vector3(
      randomBetween(-CLUSTER_RADIUS, CLUSTER_RADIUS),
      randomBetween(-CLUSTER_RADIUS, CLUSTER_RADIUS),
      randomBetween(-CLUSTER_RADIUS, CLUSTER_RADIUS)
    ),
    startRot: mesh.rotation.clone(),
    endRot: new THREE.Euler(
      randomBetween(-0.3, 0.3),
      randomBetween(-0.3, 0.3),
      randomBetween(-0.3, 0.3)
    ),
  };
}

export function createHeroScene() {
  var scene, camera, renderer, fragments, animFrameId;
  var targetProgress = 0;
  var currentProgress = 0;

  var cursorX = 0;
  var cursorY = 0;
  var targetCursorX = 0;
  var targetCursorY = 0;

  function init(container) {
    var width = container.clientWidth;
    var height = container.clientHeight;

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 2, 12);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    var hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.8);
    scene.add(hemiLight);

    var dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);

    fragments = [];
    for (var i = 0; i < FRAGMENT_COUNT; i++) {
      var f = createFragment(i);
      fragments.push(f);
      scene.add(f.mesh);
    }

    animate();
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function update(progress) {
    targetProgress = Math.max(0, Math.min(1, progress));
  }

  function handlePointer(x, y) {
    targetCursorX = x;
    targetCursorY = y;
  }

  function animate() {
    animFrameId = requestAnimationFrame(animate);

    currentProgress = lerp(currentProgress, targetProgress, 0.04);

    cursorX = lerp(cursorX, targetCursorX, 0.05);
    cursorY = lerp(cursorY, targetCursorY, 0.05);

    var cursorRotX = cursorY * 0.06;
    var cursorRotY = cursorX * 0.06;

    for (var i = 0; i < fragments.length; i++) {
      var f = fragments[i];

      f.mesh.position.lerpVectors(f.startPos, f.endPos, currentProgress);

      f.mesh.rotation.x += f.rotSpeed.x * (1 + currentProgress * 0.3);
      f.mesh.rotation.y += f.rotSpeed.y * (1 + currentProgress * 0.3);
      f.mesh.rotation.z += f.rotSpeed.z * (1 + currentProgress * 0.3);

      f.mesh.rotation.x += cursorRotX;
      f.mesh.rotation.y += cursorRotY;

      var color = f.baseColor.clone().lerp(f.targetColor, currentProgress);
      f.material.color.copy(color);

      var opacity = 0.4 + currentProgress * 0.6;
      f.material.opacity = opacity;
    }

    renderer.render(scene, camera);
  }

  function dispose() {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }

    if (fragments) {
      for (var i = 0; i < fragments.length; i++) {
        var f = fragments[i];
        scene.remove(f.mesh);
        f.geometry.dispose();
        f.material.dispose();
      }
      fragments = null;
    }

    if (renderer) {
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer = null;
    }

    scene = null;
    camera = null;
  }

  return {
    init: init,
    update: update,
    handlePointer: handlePointer,
    dispose: dispose,
  };
}
