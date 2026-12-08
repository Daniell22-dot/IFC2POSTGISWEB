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
        <span style={styles.navbarLogo}>ifc2postgis</span>
        <div style={styles.navbarLinks}>
          <Link to="/" style={styles.navLink}>Home</Link>
          <Link to="/features" style={styles.navLink}>Features</Link>
          <Link to="/gallery" style={styles.navLink}>Gallery</Link>
          <Link to="/download" style={styles.navLink}>Download</Link>
        </div>
      </nav>
      
      <main style={styles.main}>
        <hr style={styles.hr} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/download" element={<DownloadPage />} />
        </Routes>
      </main>
      
      {/* Footer - fixed at bottom */
      <footer style={styles.footer}>
        <div style={styles.footerTop}>
          <div style={styles.footerLogo}>ifc2postgis</div>
          <p style={styles.footerTagline}>Building made usable as spatial data without leaving QGIS</p>
        </div>
        <div style={styles.footerSocial}>
          <a href="https://github.com/Daniell22-dot/Ifc2postGIS" target="_blank" style={styles.socialLink}>GitHub</a>
          <a href="https://plugins.qgis.org/plugins/ifc2postgis/" target="_blank" style={styles.socialLink}>QGIS Plugins</a>
        </div>
        <div style={styles.footerTech}>
          <span style={styles.techText}>Technologies:</span>
          <span style={styles.qpipBadge}>QPIP</span>
          <span style={styles.postgresBadge}>PostGIS</span>
          <span style={styles.ifcBadge}>IFC</span>
          <span style={styles.pythonBadge}>Python</span>
          <span style={styles.postgresBadge2}>Postgres</span>
          <span style={styles.neonBadge}>Neon</span>
          <span style={styles.pyqtBadge}>PyQT</span>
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
    padding: '1rem 2rem',
    position: 'fixed',
    width: '100%',
    top: 0,
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navbarLogo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white',
  },
  navbarLinks: {
    display: 'flex',
    gap: '1.5rem',
  },
  navLink: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '0.9rem',
  },
  main: {
    padding: '8rem 2rem 4rem',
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
    padding: '2rem 1rem',
  },
  footerTop: {
    maxWidth: '1200px',
    margin: '0 auto 2rem',
    textAlign: 'center',
  },
  footerLogo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '1rem',
  },
  footerTagline: {
    fontSize: '0.9rem',
    color: '#7f8c8d',
    marginBottom: '2rem',
  },
  footerSocial: {
    marginBottom: '2rem',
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
    marginRight: '0.5rem',
  },
  qpipBadge: {
    background: '#3498db',
    color: 'white',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.3rem',
  },
  postgresBadge: {
    background: '#2c3e50',
    color: '#3498db',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.3rem',
  },
  ifcBadge: {
    background: '#6A5ACD',
    color: 'white',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.3rem',
  },
  pythonBadge: {
    background: '#3776AB',
    color: 'white',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.3rem',
  },
  postgresBadge2: {
    background: '#1C255E',
    color: 'white',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.3rem',
  },
  neonBadge: {
    background: '#0E1F3F',
    color: 'white',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.3rem',
  },
  pyqtBadge: {
    background: '#62CDCD',
    color: 'white',
    padding: '0.2rem 0.5rem',
    borderRadius: '3px',
    fontSize: '0.7rem',
    marginRight: '0.3rem',
  },
  footerBottom: {
    marginTop: '1rem',
    textAlign: 'center',
    fontSize: '0.85rem',
    color: '#6c7c8e',
  },
};