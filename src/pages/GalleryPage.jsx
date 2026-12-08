import React from 'react';
import { Link } from 'react-router-dom';

function GalleryPage() {
  return (
    <div>
      <h1>Gallery - IFC 3D Visualization</h1>
      <p>Interactive Three.js rendering of IFC building models</p>
      
      <p class="model-info">
        <strong>Model:</strong> IFC architectural model<br/>
        <strong>Format:</strong> Industry Foundation Classes<br/>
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
      
      <div id="gallery-threejs-container" style={styles.threejsContainer}></div>
      
      <p style={styles.description}>
        Three.js visualization of IFC building model. Interactive orbit controls allow
        navigation around the 3D structure. Extracts site, building, storey, and space
        data for PostGIS conversion.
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
    marginRight: '0.5rem'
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
    textDecoration: 'none'
  },
  threejsContainer: {
    height: '400px',
    width: '100%',
    margin: '2rem 0',
    background: '#1a1a2e',
    borderRadius: '8px',
    overflow: 'hidden'
  },
  description: {
    margin: '1rem 0',
    color: '#7f8c8d',
    fontSize: '0.9rem'
  }
};

export default GalleryPage;