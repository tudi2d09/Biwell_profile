import * as THREE from 'three';

// Dua lingkungan studio. Kaca di atas latar putih butuh bidang gelap di
// belakangnya supaya tepinya terbaca, sedangkan buah butuh cahaya rata.

function card(scene, color, intensity, w, h, azimuth, elevation = 0, dist = 9) {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    }),
  );
  mesh.position.setFromSphericalCoords(dist, Math.PI / 2 - elevation, azimuth);
  mesh.lookAt(0, 0, 0);
  scene.add(mesh);
}

export function makeEnvironments(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);

  const glass = new THREE.Scene();
  glass.background = new THREE.Color(0.34, 0.32, 0.3);
  card(glass, '#7a3400', 0.55, 13, 20, Math.PI); // bidang gelap hangat di belakang
  card(glass, '#ffffff', 16, 1.5, 12, 0.95, 0.12); // jendela utama, kanan
  card(glass, '#ffffff', 5, 0.5, 12, 1.28, 0.12);
  card(glass, '#fff2cf', 7, 0.7, 10, -1.15, 0.05); // isian tipis, kiri
  card(glass, '#ffffff', 5, 8, 3, 0, 1.25);

  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0.62, 0.6, 0.57);
  card(studio, '#ffffff', 5, 6, 8, 0.8, 0.6);
  card(studio, '#ffe7b8', 1.4, 5, 8, -1.4, 0.1);
  card(studio, '#ffe9c4', 1.5, 16, 9, Math.PI, 0.25);
  card(studio, '#ffffff', 2.2, 9, 9, 0, 1.4);
  card(studio, '#b06a2c', 0.5, 14, 8, Math.PI, -0.8);

  const out = {
    glass: pmrem.fromScene(glass, 0.008).texture,
    studio: pmrem.fromScene(studio, 0.03).texture,
  };
  pmrem.dispose();
  return out;
}
