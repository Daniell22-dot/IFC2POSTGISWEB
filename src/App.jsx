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
      <nav style={{ background: '#2c3e50', padding: '1rem 2rem', position: 'fixed', width: '100%', top: 0, zIndex: 1000 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>ifc2postgis</span>
          <div style={{ display: 'gap', margin: 0 }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none', marginRight: '1rem' }}>Home</Link>
            <Link to="/features" style={{ color: 'white', textDecoration: 'none', marginRight: '1rem' }}>Features</Link>
            <Link to="/gallery" style={{ color: 'white', textDecoration: 'none', marginRight: '1rem' }}>Gallery</Link>
            <Link to="/download" style={{ color: 'white', textDecoration: 'none' }}>Download</Link>
          </div>
        </div>
      </nav>
      
      <main style={{ padding: '4rem 2rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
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