import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const SKY = 0xdff5e6;

// Scene: where everything lives
const scene = new THREE.Scene();
scene.background = new THREE.Color(SKY);
scene.fog = new THREE.Fog(SKY, 24, 40);

// Camera: the viewpoint
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
camera.position.set(8, 5.5, 14);

// Renderer: draws the scene to the screen
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// Controls: drag to orbit, scroll to zoom
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1, -1);
controls.enableDamping = false;
controls.minDistance = 5;
controls.maxDistance = 30;
controls.maxPolarAngle = Math.PI * 0.495;

// One frog: 9 cubes — 1 body, 2 eye sockets, 2 eyes, 4 arms & legs.
// Each geometry is shifted up by half its height so the cube pivots at its base.
function createFrog(colors) {
  const frog = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({ color: colors.body, roughness: 0.5, metalness: 0 });
  const socketMat = new THREE.MeshStandardMaterial({ color: colors.socket, roughness: 0.5, metalness: 0 });
  const limbMat = new THREE.MeshStandardMaterial({ color: colors.limb, roughness: 0.5, metalness: 0 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x14161a, roughness: 0.5, metalness: 0 });

  // Body — wide and squat
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(3.3, 2.1, 3.1).translate(0, 1.05, 0),
    bodyMat
  );
  body.position.set(0, 0, 0);
  frog.add(body);

  // Two eye sockets, sat wide apart on top of the head
  const socketL = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 1.15, 1.15).translate(0, 0.575, 0),
    socketMat
  );
  socketL.position.set(-0.95, 2.1, 0.7);
  frog.add(socketL);

  const socketR = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 1.15, 1.15).translate(0, 0.575, 0),
    socketMat
  );
  socketR.position.set(0.95, 2.1, 0.7);
  frog.add(socketR);

  // Two big black eyes, bulging out the front of the sockets
  const eyeL = new THREE.Mesh(
    new THREE.BoxGeometry(0.78, 0.78, 0.78).translate(0, 0.39, 0),
    eyeMat
  );
  eyeL.position.set(-0.95, 2.35, 1.05);
  frog.add(eyeL);

  const eyeR = new THREE.Mesh(
    new THREE.BoxGeometry(0.78, 0.78, 0.78).translate(0, 0.39, 0),
    eyeMat
  );
  eyeR.position.set(0.95, 2.35, 1.05);
  frog.add(eyeR);

  // Four arms & legs — short and stubby
  const armL = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 1.15, 0.7).translate(0, 0.575, 0),
    limbMat
  );
  armL.position.set(-1.95, 0.45, 1.0);
  armL.rotation.set(0.4, 0, 0.5);
  frog.add(armL);

  const armR = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 1.15, 0.7).translate(0, 0.575, 0),
    limbMat
  );
  armR.position.set(1.95, 0.45, 1.0);
  armR.rotation.set(0.4, 0, -0.5);
  frog.add(armR);

  const legL = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.85, 1.6).translate(0, 0.425, 0),
    limbMat
  );
  legL.position.set(-1.85, 0, -1.15);
  legL.rotation.set(0, 0.3, 0);
  frog.add(legL);

  const legR = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.85, 1.6).translate(0, 0.425, 0),
    limbMat
  );
  legR.position.set(1.85, 0, -1.15);
  legR.rotation.set(0, -0.3, 0);
  frog.add(legR);

  // Every cube casts and receives shadows
  frog.traverse((part) => {
    if (part.isMesh) {
      part.castShadow = true;
      part.receiveShadow = true;
    }
  });

  return frog;
}

// Five frogs: the same build, slightly different sizes and shades of green
const roster = [
  { at: [0, 0, 0], scale: 1.0, body: 0x5cc45f, socket: 0x8fde8b, limb: 0x46a04b },
  { at: [-6, 0, 1.5], scale: 0.9, body: 0x7bc455, socket: 0xa8de7f, limb: 0x5da344 },
  { at: [6, 0, 1.5], scale: 1.08, body: 0x4cc47e, socket: 0x7dde9d, limb: 0x3fa765 },
  { at: [-3.5, 0, -6], scale: 1.05, body: 0x45a84c, socket: 0x74c772, limb: 0x368a3d },
  { at: [3.5, 0, -6], scale: 0.95, body: 0x83d17c, socket: 0xb0e8ac, limb: 0x66b45f },
];

for (const { at, scale, ...colors } of roster) {
  const frog = createFrog(colors);
  frog.position.set(...at);
  frog.scale.setScalar(scale);
  scene.add(frog);
}

// Ground
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(80, 80),
  new THREE.MeshStandardMaterial({ color: 0xbfe6c4, roughness: 1 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Lights
scene.add(new THREE.HemisphereLight(0xffffff, 0x9fc9a4, 0.85));

const sun = new THREE.DirectionalLight(0xffffff, 1.6);
sun.position.set(6, 10, 6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -12;
sun.shadow.camera.right = 12;
sun.shadow.camera.top = 12;
sun.shadow.camera.bottom = -12;
sun.shadow.camera.updateProjectionMatrix();
scene.add(sun);

// Keep the canvas full-window
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// Render loop
renderer.setAnimationLoop(() => {
  renderer.render(scene, camera);
});
