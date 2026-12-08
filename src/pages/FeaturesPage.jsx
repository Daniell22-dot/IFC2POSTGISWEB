import React from 'react';
import { Link } from 'react-router-dom';

function FeaturesPage() {
  return (
    <div>
      <h1>Features</h1>
      <p>What ifc2postgis can do</p>
      <p>
        <strong>D:\ifc2postgis</strong> - A QGIS plugin and Python package for converting
        IFC building models into PostGIS spatial tables. The project uses official
        QGIS, IfcOpenShell, and PyQT libraries to enable BIM/GIS interoperability.
      </p>
      <ul>
        <li>
          <strong>QPIP Auto-Install:</strong> No manual pip install needed - QPIP
          automatically manages Python dependencies
        </li>
        <li>
          <strong>PostGIS Auto-Creation:</strong> Works on Neon, Supabase, local
          PostgreSQL - automatic extension creation and table setup
        </li>
        <li>
          <strong>Building Footprint Extraction:</strong> Polygons for routing, points
          for detail - extracts site, building, storey, and space data from IFC
        </li>
        <li>
          <strong>Reparse IFC:</strong> Re-convert without QGIS restart - updates
          existing tables with new IFC data
        </li>
        <li>
          <strong>CRS/SRID Change:</strong> Update coordinate system easily - supports
          Neon, Supabase, and local PostgreSQL spatial reference systems
        </li>
        <li>
          <strong>Scrollable Log:</strong> See conversion progress and errors in real-time
        </li>
      </ul>
      <Link to="/" className="btn btn-back">Back to Home</Link>
      <Link to="/download" className="btn btn-primary">Download Plugin</Link>
    </div>
  );
}

export default FeaturesPage;