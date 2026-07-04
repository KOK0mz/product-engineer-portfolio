import * as THREE from 'three';

export function createFooterScene() {
  var scene, camera, renderer, mesh, geometry, material, animFrameId;
  var startTime = 0;

  function init(container) {
    var width = container.clientWidth;
    var height = container.clientHeight;

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 4.5);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    var hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.6);
    scene.add(hemiLight);

    geometry = new THREE.TorusKnotGeometry(0.9, 0.3, 64, 8);
    material = new THREE.MeshStandardMaterial({
      color: 0x00856a,
      roughness: 0.3,
      metalness: 0.1,
      transparent: true,
      opacity: 0.85,
    });
    mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    startTime = performance.now();
    animate();
  }

  function animate() {
    animFrameId = requestAnimationFrame(animate);

    var elapsed = (performance.now() - startTime) / 1000;

    var breathe = Math.sin(elapsed * Math.PI * 0.25) * 0.03;
    mesh.scale.setScalar(1 + breathe);

    var colorT = Math.sin(elapsed * Math.PI * 0.25) * 0.5 + 0.5;
    var color = new THREE.Color(0x00856a);
    var salmon = new THREE.Color(0xf07a5a);
    color.lerp(salmon, colorT * 0.15);
    material.color.copy(color);
    material.opacity = 0.6 + breathe * 0.3;

    mesh.rotation.x += 0.003;
    mesh.rotation.y += 0.005;

    renderer.render(scene, camera);
  }

  function dispose() {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }

    if (mesh) scene.remove(mesh);
    if (geometry) geometry.dispose();
    if (material) material.dispose();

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
    dispose: dispose,
  };
}
