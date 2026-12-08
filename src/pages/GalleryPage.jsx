import React from 'react';
import { Link } from 'react-router-dom';

function GalleryPage() {
  return (
    <div>
      <h1>Gallery - Three.js Visualization</h1>
      <p>Interactive Three.js rendering of IFC building models</p>
      <div id="gallery-threejs-container"></div>
      <p>Three.js rotating building models rendered in the browser</p>
      <Link to="/" className="btn btn-back">Back to Home</Link>
    </div>
  );
}

export default GalleryPage;