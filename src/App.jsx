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
      {/* Fixed Navbar with badges */}
      <nav style={{ 
        background: '#2c3e50', 
        padding: '1rem 2rem', 
        position: 'fixed', 
        width: '100%', 
        top: 0, 
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>ifc2postgis</span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {/* Badges in navbar */}
          <span style={{ 
            background: '#3498db', color: 'white', padding: '0.3rem 0.6rem', 
            borderRadius: '4px', fontSize: '0.7rem', marginLeft: '0.2rem'
          }}>QPIP</span>
          <span style={{ 
            background: '#2c3e50', color: '#3498db', padding: '0.3rem 0.6rem', 
            borderRadius: '4px', fontSize: '0.7rem', marginLeft: '0.2rem'
          }}>PostGIS</span>
          <span style={{ 
            background: '#6A5ACD', color: 'white', padding: '0.3rem 0.6rem', 
            borderRadius: '4px', fontSize: '0.7rem', marginLeft: '0.2rem'
          }}>IFC</span>
          <span style={{ 
            background: '#3776AB', color: 'white', padding: '0.3rem 0.6rem', 
            borderRadius: '4px', fontSize: '0.7rem', marginLeft: '0.2rem'
          }}>Python</span>
          <span style={{ 
            background: '#1C255E', color: 'white', padding: '0.3rem 0.6rem', 
            borderRadius: '4px', fontSize: '0.7rem', marginLeft: '0.2rem'
          }}>Postgres</span>
          <span style={{ 
            background: '#0E1F3F', color: 'white', padding: '0.3rem 0.6rem', 
            borderRadius: '4px', fontSize: '0.7rem', marginLeft: '0.2rem'
          }}>Neon</span>
          <span style={{ 
            background: '#62CDCD', color: 'white', padding: '0.3rem 0.6rem', 
            borderRadius: '4px', fontSize: '0.7rem', marginLeft: '0.2rem'
          }}>PyQT</span>
        </div>
      </nav>
      
      <main style={{ 
        padding: '4rem 2rem 2rem', 
        maxWidth: '1200px', 
        margin: '0 auto',
        position: 'relative',
        zIndex: '1'
      }}>
        <hr style={{ margin: '2rem 0' }} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/download" element={<DownloadPage />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;