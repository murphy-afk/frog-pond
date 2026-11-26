import * as THREE from 'three';

// The only 9 cubes in the scene:
// 1 body, 2 eye sockets, 2 black eyes, 4 arms & legs.
export const COLORS = {
  body: 0x5cc45f,
  socket: 0x8fde8b,
  limb: 0x46a04b,
  eye: 0x14161a,
};

function cube(name, size, position, color, parent, rotation = [0, 0, 0]) {
  const geometry = new THREE.BoxGeometry(size[0], size[1], size[2]);
  geometry.translate(0, size[1] / 2, 0); // pivot at the cube's base

  const mesh = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0 })
  );
  mesh.name = name;
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function createFrog() {
  const frog = new THREE.Group();
  frog.name = 'frog';

  // 1. body — wide and squat
  const body = cube('body', [3.3, 2.1, 3.1], [0, 0, 0], COLORS.body, frog);

  // 2. two eye sockets, sat wide apart on top of the head
  const socketL = cube('eye socket L', [1.15, 1.15, 1.15], [-0.95, 2.1, 0.7], COLORS.socket, frog);
  const socketR = cube('eye socket R', [1.15, 1.15, 1.15], [0.95, 2.1, 0.7], COLORS.socket, frog);

  // 3. two big black eyes, bulging out the front of the sockets
  const eyeL = cube('eye L', [0.78, 0.78, 0.78], [-0.95, 2.35, 1.05], COLORS.eye, frog);
  const eyeR = cube('eye R', [0.78, 0.78, 0.78], [0.95, 2.35, 1.05], COLORS.eye, frog);

  // 4. four arms & legs — short and stubby
  const armL = cube('arm L', [0.7, 1.15, 0.7], [-1.95, 0.45, 1.0], COLORS.limb, frog, [0.4, 0, 0.5]);
  const armR = cube('arm R', [0.7, 1.15, 0.7], [1.95, 0.45, 1.0], COLORS.limb, frog, [0.4, 0, -0.5]);
  const legL = cube('leg L', [1.15, 0.85, 1.6], [-1.85, 0, -1.15], COLORS.limb, frog, [0, 0.3, 0]);
  const legR = cube('leg R', [1.15, 0.85, 1.6], [1.85, 0, -1.15], COLORS.limb, frog, [0, -0.3, 0]);

  return { frog, body, socketL, socketR, eyeL, eyeR, armL, armR, legL, legR };
}
