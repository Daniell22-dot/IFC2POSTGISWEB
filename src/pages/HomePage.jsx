import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div>
      <h1>ifc2postgis - Home</h1>
      <p>Convert IFC building models to PostGIS spatial tables</p>
      <Link to="/features" className="btn btn-primary">Explore Features</Link>
      <Link to="/download" className="btn btn-secondary">Download Plugin</Link>
    </div>
  );
}

export default HomePage;