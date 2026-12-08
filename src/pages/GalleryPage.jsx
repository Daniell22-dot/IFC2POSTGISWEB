import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Link } from 'react-router-dom';

function GalleryPage() {
  const ref = useRef(null);

useEffect(() => {
    if (!ref.current) return;

    const container = ref.current;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1a2e);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(15, 15, 15);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x1a1a2e);

    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(5, 10, 7.5);
    scene.add(dirLight);

    import('three/examples/jsm/controls/OrbitControls.js').then(({ OrbitControls }) => {
      const orbitControls = new OrbitControls(camera, renderer.domElement);
      orbitControls.enableDamping = true;

      function animate() {
        requestAnimationFrame(animate);
        orbitControls.update();
        renderer.render(scene, camera);
      }

      animate();

      import('https://cdn.jsdelivr.net/npm/three@0.158.0/examples/jsm/loaders/IFCLoader.js').then(() => {
        const ifcLoader = new IFCLoader();
        ifcLoader.setCamera(camera);

        const loadingDiv = document.createElement('div');
        loadingDiv.style.position = 'absolute';
        loadingDiv.style.top = '50%';
        loadingDiv.style.left = '50%';
        loadingDiv.style.transform = 'translate(-50%, -50%)';
        loadingDiv.style.color = 'white';
        loadingDiv.style.fontFamily = 'sans-serif';
        loadingDiv.innerHTML = 'Loading IFC model...';
        container.appendChild(loadingDiv);

        ifcLoader.load(
          'https://raw.githubusercontent.com/opengeos/3d-tiles/main/models/campus/scene.ifc',
          (mesh) => {
            scene.add(mesh);
            container.removeChild(loadingDiv);
          },
          (progress) => {
            loadingDiv.innerHTML = `Loading IFC model... ${Math.round(progress * 100)}%`;
          }
        ).catch((error) => {
          console.error('IFC loading error:', error);
          loadingDiv.innerHTML = 'Model loading failed - showing placeholder';
          loadingDiv.style.background = '#e74c3c';
          loadingDiv.style.padding = '2rem';
          loadingDiv.style.color = 'white';

          const geometry = new THREE.BoxGeometry(10, 18, 10);
          const material = new THREE.MeshStandardMaterial({ color: '#3498db' });
          const placeholder = new THREE.Mesh(geometry, material);
          placeholder.position.y = 9;
          scene.add(placeholder);
          container.removeChild(loadingDiv);
        });
      });

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });
    });
  }, []);

  return (
    <div>
      <h1>Gallery - IFC 3D Visualization</h1>
      <p>Interactive Three.js rendering of IFC building models</p>

      <p class="model-info">
        <strong>Model:</strong> IFC architectural model<br />
        <strong>Format:</strong> Industry Foundation Classes<br />
        <strong>Features:</strong> Building extraction, spatial data conversion
      </p>

      <div style="margin: 2rem 0;">
        <a href="https://github.com/Daniell22-dot/Ifc2postGIS" target="_blank" style={styles.linkStyle}>
          GitHub Repository
        </a>
        <a href="https://plugins.qgis.org/plugins/ifc2postgis/" target="_blank" style={styles.linkStyle}>
          QGIS Plugin Repository
        </a>
      </div>

      <div
        ref={ref}
        style={{
          ...styles.threejsContainer,
          position: 'relative',
          height: '400px',
        }}
      ></div>

      <p style={styles.description}>
        Three.js visualization of IFC building model. Interactive orbit controls allow
        navigation around the 3D structure. Extracts site, building, storey, and space
        data for PostGIS conversion. The viewer supports loading IFC files including
        deKUT-3D-Campus-Digital-Twin models for interactive 3D visualization.
      </p>

      <Link to="/" style={styles.backLink}>← Back to Home</Link>
    </div>
  );
}

const styles = {
  linkStyle: {
    display: 'inline-block',
    padding: '0.8rem 1.5rem',
    background: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    textDecoration: 'none',
    marginRight: '0.5rem',
  },
  backLink: {
    display: 'inline-block',
    marginTop: '2rem',
    padding: '0.8rem 1.5rem',
    background: '#2c3e50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    textDecoration: 'none',
  },
  threejsContainer: {
    height: '400px',
    width: '100%',
    margin: '2rem 0',
    background: '#1a1a2e',
    borderRadius: '8px',
    overflow: 'hidden',
    position: 'relative',
  },
  description: {
    margin: '1rem 0',
    color: '#7f8c8d',
    fontSize: '0.9rem',
  },
};

export default GalleryPage;