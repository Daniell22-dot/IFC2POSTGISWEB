import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div>
      <h1>ifc2postgis</h1>
      <p>Convert IFC building models to PostGIS spatial tables</p>

      <div style={styles.hero}>
        <div style={styles.logo}>
          <img
            src="/Assets/ifc2postgis dialog of the plugin in QGIS.jpg"
            alt="ifc2postgis QGIS Plugin"
            style={{ width: '100%', borderRadius: '8px', marginBottom: '1rem' }}
          />
        </div>
        <div style={styles.text}>
          <h2>About D:\ifc2postgis</h2>
          <p>
            ifc2postgis is a QGIS plugin and Python package that converts IFC (Industry
            Foundation Classes) building models into PostGIS spatial tables. It enables
            BIM/GIS interoperability by extracting the IFC spatial hierarchy — including
            site, building, storey, and space — and writing each level into related
            database tables within QGIS.
          </p>
          <p>
            The project leverages official tools including QGIS for the GUI interface,
            IfcOpenShell for IFC geometry parsing and extraction, and PyQT for the
            plugin's graphical components. Conversions can be performed via the QGIS
            plugin interface, the command-line interface, or the Python package API.
          </p>
        </div>
      </div>

      <div style={styles.features}>
        <h3>Key Features</h3>
        <ul>
          <li>QPIP Auto-Install: No manual pip install needed</li>
          <li>PostGIS Auto-Creation: Works on Neon, Supabase, local PostgreSQL</li>
          <li>Building Footprint Extraction: Polygons for routing, points for detail</li>
          <li>Reparse IFC: Re-convert without QGIS restart</li>
        </ul>
      </div>

      <div style={styles.images}>
        <img
          src="/Assets/Point Clod loaded to QGIS after Conversion.jpg"
          alt="Point cloud in QGIS after conversion"
          style={{ width: '48%', margin: '0.5rem', borderRadius: '4px' }}
        />
        <img
          src="/Assets/Database Schema of a converted ifc model using ifc2postgis qgis plugin.jpg"
          alt="Database schema"
          style={{ width: '48%', margin: '0.5rem', borderRadius: '4px' }}
        />
      </div>

      <div style={styles.downloads}>
        <Link to="/features" className="btn btn-primary">Explore Features</Link>
        <Link to="/download" className="btn btn-secondary">Download Plugin</Link>
      </div>
    </div>
  );
}

const styles = {
  hero: {
    background: 'white',
    borderRadius: '12px',
    padding: '2rem',
    margin: '2rem 0',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
  },
  logo: {
    flex: '0 0 300px',
  },
  text: {
    flex: 1,
  },
  features: {
    margin: '2rem 0',
  },
  images: {
    margin: '2rem 0',
    display: 'flex',
    gap: '1rem',
  },
  downloads: {
    margin: '2rem 0',
    display: 'flex',
    gap: '1rem',
  },
};

export default HomePage;