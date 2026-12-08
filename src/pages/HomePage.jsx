import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div>
      <h1>ifc2postgis</h1>
      <p>Convert IFC building models to PostGIS spatial tables</p>

      <div style={styles.card}>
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
        <p>
          Converted data includes building footprints (polygons for routing and points
          for detail), spatial coordinates with configurable CRS/SRID, and reparse
          capability allowing re-conversion without restarting QGIS.
        </p>
      </div>

      <Link to="/features" className="btn btn-primary">Explore Features</Link>
      <Link to="/download" className="btn btn-secondary">Download Plugin</Link>
    </div>
  );
}

const styles = {
  card: {
    background: 'white',
    borderRadius: '12px',
    padding: '2rem',
    margin: '2rem 0',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    maxWidth: '800px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
};

export default HomePage;