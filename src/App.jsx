import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import GalleryPage from './pages/GalleryPage';
import DownloadPage from './pages/DownloadPage';
import './styles.css';

function App() {
  return (
    <Router>
      {/* Navigation */}
      <nav style={styles.navbar}>
        <div style={styles.navbarLeft}>
          <img
            src="https://cdn.jsdelivr.net/gh/qgis/QGIS-Website@master/src/images/qgis-logo.svg"
            alt="QGIS Logo"
            style={{ height: '32px', marginRight: '0.5rem' }}
          />
          <span style={styles.navbarLogo}>ifc2postgis</span>
        </div>
        <div style={styles.navbarLinks}>
          <Link to="/" style={styles.navLink} className="active">Home</Link>
          <Link to="/components" style={styles.navLink}>Components</a>
          <Link to="/gallery" style={styles.navLink}>Gallery</a>
          <Link to="/download" style={styles.navLink}>Download</a>
        </div>
      </nav>
      
      <main style={styles.main}>
        <hr style={styles.hr} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/components" element={<ComponentsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/download" element={<DownloadPage />} />
        </Routes>
      </main>
      
      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerTop}>
          <div style={styles.footerLogo}>
            <img
              src="https://cdn.jsdelivr.net/gh/qgis/QGIS-Website@master/src/images/qgis-logo.svg"
              alt="QGIS Logo"
              style={{ height: '28px', verticalAlign: 'middle' }}
            />
            ifc2postgis
          </div>
          <p style={styles.footerTagline}>
            Building made usable as spatial data without leaving QGIS. Uses official QGIS,
            IfcOpenShell, and PyQT libraries for IFC to PostGIS conversion.
          </p>
        </div>
        <div style={styles.footerSocial}>
          <a
            href="https://github.com/Daniell22-dot/Ifc2postGIS"
            target="_blank"
            style={styles.socialLink}
          >
            GitHub
          </a>
          <a
            href="https://plugins.qgis.org/plugins/ifc2postgis_qgis/"
            target="_blank"
            style={styles.socialLink}
          >
            QGIS Plugins
          </a>
        </div>
        <div style={styles.footerTech}>
          <span style={styles.techText}>Technologies:</span>
          <img
            src="https://www.riverbankcomputing.com/static/img/pyqt5-logo.png"
            alt="PyQT Logo"
            style={{
              height: '20px',
              verticalAlign: 'middle',
              marginRight: '0.3rem',
            }}
          />
          <span style={styles.pythonBadge}>Python</span>
          <img
            src="https://raw.githubusercontent.com/IfcOpenShell/ifcopenshell/master/doc/images/ifcopshell-logo.svg"
            alt="IfcOpenShell Logo"
            style={{
              height: '20px',
              verticalAlign: 'middle',
              marginRight: '0.3rem',
            }}
          />
          <span style={styles.ifcBadge}>IFC</span>
          <span style={styles.qpipBadge}>QPIP</span>
          <span style={styles.postgresBadge}>PostGIS</span>
          <span style={styles.neonBadge}>Neon</span>
        </div>
        <div style={styles.footerBottom}>
          &copy; 2026 ifc2postgis. All rights reserved.
        </div>
      </footer>
    </Router>
  );
}

const styles = {
  navbar: {
    background: '#2c3e50',
    padding: '0.75rem 1rem',
    position: 'fixed',
    width: '100%',
    top: 0,
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  navbarLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  navbarLogo: {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: 'white',
  },
  navbarLinks: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
  },
  navLink: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '0.8rem',
    padding: '0.5rem 0.8rem',
    borderRadius: '4px',
    transition: 'all 0.3s',
  },
  navLinkActive: {
    background: '#3498db',
    color: '#2c3e50',
  },
  main: {
    padding: '8rem 1rem 4rem',
    maxWidth: '1200px',
    margin: '0 auto',
    position: 'relative',
    zIndex: '1',
  },
  hr: {
    margin: '2rem 0',
  },
  footer: {
    position: 'fixed',
    bottom: 0,
    width: '100%',
    background: '#2c3e50',
    color: '#e0e0e0',
    padding: '3rem 1rem 1rem',
  },
  footerTop: {
    maxWidth: '1200px',
    margin: '0 auto 2rem',
    textAlign: 'center',
  },
  footerLogo: {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '1rem',
  },
  footerTagline: {
    fontSize: '0.9rem',
    color: '#889896',
    marginBottom: '2rem',
  },
  footerSocial: {
    marginBottom: '1rem',
    justifyContent: 'center',
  },
  socialLink: {
    display: 'inline-block',
    width: '40px',
    height: '40px',
    background: '#3498db',
    borderRadius: '50%',
    color: 'white',
    fontSize: '1.2rem',
    lineHeight: '40px',
    margin: '0 0.5rem',
  },
  footerTech: {
    margin: '1rem 0',
    justifyContent: 'center',
  },
  techText: {
    color: '#7f8c8d',
    fontSize: '0.8rem',
    marginRight: '0.3rem',
  },
  qpipBadge: {
    background: '#3498db',
    color: 'white',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.2rem',
  },
  postgresBadge: {
    background: '#2c3e50',
    color: '#3498db',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.2rem',
  },
  ifcBadge: {
    background: '#6A5ACD',
    color: 'white',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.2rem',
  },
  pythonBadge: {
    background: '#3776AB',
    color: 'white',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.2rem',
  },
  postgresBadge2: {
    background: '#1C255E',
    color: 'white',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.2rem',
  },
  neonBadge: {
    background: '#0E1F3F',
    color: 'white',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.2rem',
  },
  footerBottom: {
    marginTop: '1rem',
    textAlign: 'center',
    fontSize: '0.85rem',
    color: '#6c7c8e',
  },
};
