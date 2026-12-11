import * as THREE from 'three';
import { TilesRenderer } from '3d-tiles-renderer';

const canvas = document.getElementById('soe-model-canvas');
const status = document.getElementById('model-status');

if (canvas && status) {
  try {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xe4eee7, 0x293336, 2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(-70, 90, 100);
    scene.add(keyLight);

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 10000);
    camera.position.set(100, 75, 120);
    camera.lookAt(0, 0, 0);

    const tilesUrl = new URL('models/soe/tileset.json', document.baseURI).toString();
    const tiles = new TilesRenderer(tilesUrl);
    tiles.setCamera(camera);
    tiles.setResolutionFromRenderer(camera, renderer);
    scene.add(tiles.group);

    tiles.addEventListener('load-root-tileset', () => {
      const bounds = new THREE.Sphere();
      if (!tiles.getBoundingSphere(bounds) || !Number.isFinite(bounds.radius) || bounds.radius <= 0) {
        status.textContent = 'The SOE campus model could not be framed.';
        return;
      }

      tiles.group.position.copy(bounds.center).multiplyScalar(-1);
      camera.position.set(bounds.radius * 2.1, bounds.radius * 1.35, bounds.radius * 2.4);
      camera.near = Math.max(bounds.radius / 1000, 0.1);
      camera.far = bounds.radius * 20;
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      status.textContent = 'Loading SOE building geometry…';
    });

    tiles.addEventListener('load-model', () => {
      status.textContent = 'SOE campus model loaded';
    });

    tiles.manager.onError = (url) => {
      console.error(`Unable to load 3D model asset: ${url}`);
      status.textContent = 'The 3D model could not be loaded.';
    };

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      tiles.setResolutionFromRenderer(camera, renderer);
    };

    window.addEventListener('resize', resize);
    resize();

    const renderFrame = () => {
      camera.updateMatrixWorld();
      tiles.update();
      renderer.render(scene, camera);
      requestAnimationFrame(renderFrame);
    };
    renderFrame();

    window.addEventListener('pagehide', () => {
      window.removeEventListener('resize', resize);
      tiles.dispose();
      renderer.dispose();
    }, { once: true });
  } catch (error) {
    console.error('Unable to initialize the SOE 3D preview.', error);
    status.textContent = 'The 3D preview is unavailable in this browser.';
  }
}
