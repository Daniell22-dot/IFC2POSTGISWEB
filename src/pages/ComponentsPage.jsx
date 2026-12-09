import React from 'react';
import { Link } from 'react-router-dom';

function ComponentsPage() {
  return (
    <div>
      <h1>Components</h1>
      <p>The ifc2postgis project consists of three main parts</p>
      
      <div style={styles.componentsGrid}>
        <div style={styles.componentCard}>
          <img
            src="/Assets/QPIP wizard to ensure all dependancies are installed.jpg"
            alt="QPIP wizard"
            style={{
              width: '100%',
              borderRadius: '8px',
              marginBottom: '1rem',
              height: '200px',
              objectFit: 'cover',
            }}
          />
          <h3>Python Package</h3>
          <p>ifc2postgis - Python package with parsing, geometry extraction and database modules for scripted conversions</p>
        </div>
        
        <div style={styles.componentCard}>
          <img
            src="/Assets/Story tabe..this a neon database storey table shows Ground floor fisrt and second floor.jpg"
            alt="Neon database story table"
            style={{
              width: '100%',
              borderRadius: '8px',
              marginBottom: '1rem',
              height: '200px',
              objectFit: 'cover',
            }}
          />
          <h3>Command Line Interface</h3>
          <p>ifc2postgis CLI - Scripted conversion tool for automated IFC to PostGIS workflows</p>
        </div>
        
        <div style={styles.componentCard}>
          <img
            src="/Assets/Point Cloeds labelled with long names(long_name).jpg"
            alt="Point clouds with long names"
            style={{
              width: '100%',
              borderRadius: '8px',
              marginBottom: '1rem',
              height: '200px',
              objectFit: 'cover',
            }}
          />
          <h3>QGIS Plugin</h3>
          <p>ifc2postgis-qgis - GUI plugin that exposes conversion through QGIS interface and loads tables into the map canvas</p>
        </div>
      </div>
      
      <div style={styles.backLink}>
        <Link to="/" style={styles.backLinkStyle}>← Back to Home</Link>
      </div>
    </div>
  );
}

const styles = {
  componentsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
  },
  componentCard: {
    background: 'white',
    borderRadius: '12px',
    padding: '2rem',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s, box-shadow 0.3s',
    borderTop: '4px solid #3498db',
  },
  componentCardHover: {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
  },
  componentIcon: {
    width: '60px',
    height: '60px',
    background: '#ecf0f1',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1rem',
    fontSize: '1.5rem',
  },
  backLink: {
    marginTop: '2rem',
  },
  backLinkStyle: {
    display: 'inline-block',
    padding: '0.5rem 1rem',
    background: '#2c3e50',
    color: 'white',
    borderRadius: '4px',
    textDecoration: 'none',
    fontSize: '0.9rem',
  },
};