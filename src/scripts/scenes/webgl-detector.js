export function isWebGLAvailable() {
  try {
    var canvas = document.createElement('canvas');
    return !!(
      canvas.getContext('webgl') || canvas.getContext('webgl2')
    );
  } catch (e) {
    return false;
  }
}
