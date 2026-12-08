import React from 'react';
import { Link } from 'react-router-dom';

function FeaturesPage() {
  return (
    <div>
      <h1>Features</h1>
      <p>What ifc2postgis can do</p>
      <ul>
        <li>QPIP Auto-Install: No manual pip install needed</li>
        <li>PostGIS Auto-Creation: Works on Neon, Supabase, local PostgreSQL</li>
        <li>Building Footprint Extraction: Polygons for routing, points for detail</li>
        <li>Reparse IFC: Re-convert without QGIS restart</li>
        <li>CRS/SRID Change: Update coordinate system easily</li>
        <li>Scrollable Log: See conversion progress and errors</li>
      </ul>
      <Link to="/" className="btn btn-back">Back to Home</Link>
      <Link to="/download" className="btn btn-primary">Download Plugin</Link>
    </div>
  );
}

export default FeaturesPage;