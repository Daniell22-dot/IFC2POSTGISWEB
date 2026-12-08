import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';

function App() {
  const [features] = useState([
    { id: 1, title: 'QPIP Auto-Install', desc: 'No manual pip install needed' },
    { id: 2, title: 'PostGIS Auto-Creation', desc: 'Works on Neon, Supabase, local PostgreSQL' },
    { id: 3, title: 'Building Footprints', desc: 'Polygons for routing, points for detail' },
    { id: 4, title: 'Reparse IFC', desc: 'Re-convert without QGIS restart' },
  ]);

  return (
    <div className="app">
      <header>
        <h1>ifc2postgis</h1>
        <p>IFC to PostGIS Converter for QGIS</p>
      </header>
      
      <section class="features-section">
        {features.map(feature => (
          <div key={feature.id} class="feature-card">
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </section>
      
      <CtaSection />
    </div>
  );
}

function CtaSection() {
  return (
    <section class="cta">
      <h2>Get Started</h2>
      <a href="https://plugins.qgis.org/plugins/ifc2postgis/" target="_blank" class="cta-button">Download Plugin</a>
      <a href="https://github.com/Daniell22-dot/Ifc2postGIS" target="_blank" class="cta-button" style="background: #2c3e50; margin-left: 1rem;">GitHub</a>
    </section>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);