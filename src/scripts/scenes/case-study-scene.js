import * as THREE from 'three';

var COLORS = {
  jade: 0x00856a,
  jadeLight: 0x00a885,
  salmon: 0xf07a5a,
  salmonLight: 0xf59a80,
  muted: 0x8a887f,
  border: 0xe5e0d6,
  white: 0xffffff,
};

var PARTICLE_COUNT = 80;

function createParticles() {
  var geometry = new THREE.BufferGeometry();
  var positions = new Float32Array(PARTICLE_COUNT * 3);
  for (var i = 0; i < PARTICLE_COUNT * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 16;
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  var material = new THREE.PointsMaterial({
    color: COLORS.border,
    size: 0.04,
    transparent: true,
    opacity: 0.5,
  });

  return new THREE.Points(geometry, material);
}

export function createCaseStudyScene() {
  var scene, camera, renderer, currentMesh, currentGeometry, currentMaterial;
  var particles, animFrameId, crossfadeId;

  var stageConfigs = [
    {
      geometry: function () { return new THREE.IcosahedronGeometry(1.4, 1); },
      material: function () {
        return new THREE.MeshStandardMaterial({
          color: COLORS.muted,
          wireframe: true,
          transparent: true,
          opacity: 0.15,
          roughness: 1,
          metalness: 0,
        });
      },
    },
    {
      geometry: function () { return new THREE.IcosahedronGeometry(1.6, 1); },
      material: function () {
        return new THREE.MeshStandardMaterial({
          color: COLORS.border,
          wireframe: true,
          transparent: true,
          opacity: 0.35,
          roughness: 0.8,
          metalness: 0,
          emissive: COLORS.jade,
          emissiveIntensity: 0.05,
        });
      },
    },
    {
      geometry: function () { return new THREE.IcosahedronGeometry(1.7, 1); },
      material: function () {
        return new THREE.MeshStandardMaterial({
          color: COLORS.jade,
          flatShading: true,
          transparent: true,
          opacity: 0.6,
          roughness: 0.5,
          metalness: 0.1,
          emissive: COLORS.jade,
          emissiveIntensity: 0.08,
        });
      },
    },
    {
      geometry: function () { return new THREE.IcosahedronGeometry(1.8, 2); },
      material: function () {
        return new THREE.MeshStandardMaterial({
          color: COLORS.jade,
          flatShading: true,
          transparent: true,
          opacity: 0.8,
          roughness: 0.3,
          metalness: 0.2,
          emissive: COLORS.jadeLight,
          emissiveIntensity: 0.15,
        });
      },
    },
    {
      geometry: function () { return new THREE.IcosahedronGeometry(1.9, 2); },
      material: function () {
        return new THREE.MeshStandardMaterial({
          color: COLORS.jade,
          flatShading: false,
          transparent: true,
          opacity: 1,
          roughness: 0.2,
          metalness: 0.3,
          emissive: COLORS.salmon,
          emissiveIntensity: 0.08,
        });
      },
    },
  ];

  function buildMesh(stageIndex) {
    var config = stageConfigs[stageIndex] || stageConfigs[0];
    var geo = config.geometry();
    var mat = config.material();
    var mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, 0, 0);
    return { mesh: mesh, geometry: geo, material: mat };
  }

  function init(container) {
    var width = container.clientWidth;
    var height = container.clientHeight;

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 6);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    var hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.7);
    scene.add(hemiLight);

    var dirLight = new THREE.DirectionalLight(0xffffff, 0.5);
    dirLight.position.set(4, 8, 6);
    scene.add(dirLight);

    particles = createParticles();
    scene.add(particles);

    var result = buildMesh(0);
    currentMesh = result.mesh;
    currentGeometry = result.geometry;
    currentMaterial = result.material;
    scene.add(currentMesh);

    animate();
  }

  function animate() {
    animFrameId = requestAnimationFrame(animate);

    if (currentMesh) {
      currentMesh.rotation.x += 0.003;
      currentMesh.rotation.y += 0.006;
    }

    if (particles) {
      particles.rotation.y += 0.0008;
    }

    renderer.render(scene, camera);
  }

  function update(stage) {
    var clamped = Math.max(0, Math.min(4, stage));
    if (clamped === targetStage) return;
    targetStage = clamped;

    if (crossfadeId) {
      cancelAnimationFrame(crossfadeId);
      crossfadeId = null;
    }

    var oldMesh = currentMesh;
    var oldGeo = currentGeometry;
    var oldMat = currentMaterial;

    var result = buildMesh(targetStage);
    var newMesh = result.mesh;
    var newGeo = result.geometry;
    var newMat = result.material;

    newMat.opacity = 0;
    scene.add(newMesh);

    var startTime = performance.now();
    var duration = 800;

    function crossfade() {
      var elapsed = performance.now() - startTime;
      var t = Math.min(1, elapsed / duration);

      if (oldMat) oldMat.opacity = 1 - t;
      newMat.opacity = t;

      if (t < 1) {
        crossfadeId = requestAnimationFrame(crossfade);
      } else {
        crossfadeId = null;
        if (oldMesh && oldMesh.parent) scene.remove(oldMesh);
        if (oldGeo && oldGeo !== newGeo) oldGeo.dispose();
        if (oldMat && oldMat !== newMat) oldMat.dispose();
        currentMesh = newMesh;
        currentGeometry = newGeo;
        currentMaterial = newMat;
      }
    }

    crossfadeId = requestAnimationFrame(crossfade);
  }

  function dispose() {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }

    if (currentMesh) {
      scene.remove(currentMesh);
    }
    if (currentGeometry) currentGeometry.dispose();
    if (currentMaterial) currentMaterial.dispose();

    if (particles) {
      scene.remove(particles);
      particles.geometry.dispose();
      particles.material.dispose();
      particles = null;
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
    dispose: dispose,
  };
}
