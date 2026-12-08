import React from 'react';
import { Link } from 'react-router-dom';

function DownloadPage() {
  return (
    <div>
      <h1>Download</h1>
      <p>Get the ifc2postgis QGIS plugin</p>
      <div style="margin: 2rem 0;">
        <a href="https://plugins.qgis.org/plugins/ifc2postgis/" target="_blank" style="display: inline-block; padding: 0.8rem 1.5rem; background: #3498db; color: white; border: none; border-radius: 4px; font-size: 1rem; text-decoration: none;">
          QGIS Plugin Repository
        </a>
        <a href="https://github.com/Daniell22-dot/Ifc2postGIS/releases" target="_blank" style="display: inline-block; padding: 0.8rem 1.5rem; background: #2c3e50; color: white; border: none; border-radius: 4px; font-size: 1rem; text-decoration: margin-left: 1rem; margin-left: 1rem;">
          GitHub Releases
        </a>
      </div>
      <p>Requires QGIS 3.x and PostgreSQL with PostGIS enabled</p>
      <Link to="/" className="btn btn-back">Back to Home</Link>
    </div>
  );
}

export default DownloadPage;