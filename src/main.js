import { createWorld } from './world.js';
import { createFrog } from './frog.js';

const { scene, camera, renderer, controls } = createWorld();
const { frog } = createFrog();
scene.add(frog);

// Static scene: draw once, then redraw only when the camera moves.
function render() {
  renderer.render(scene, camera);
}
render();

controls.addEventListener('change', render);
addEventListener('resize', render);
