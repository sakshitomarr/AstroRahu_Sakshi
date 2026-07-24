import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';
import { numerologyData, servicesData } from './data/numerologyData';

const Header = () => (
  <header style={{ 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    padding: '25px 6%', 
    background: 'rgba(3, 5, 10, 0.75)', 
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid var(--glass-border)',
    position: 'sticky',
    top: 0,
    zIndex: 100
  }}>
    <div className="logo"><h1 style={{ margin: 0, fontSize: '1.8rem' }}>AstroRahu</h1></div>
    <nav>
      <ul style={{ display: 'flex', gap: '30px', listStyle: 'none', margin: 0, padding: 0 }}>
        <li><Link to="/" style={{ color: 'var(--text-bright)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.95rem' }}>Home</Link></li>
        <li><Link to="/explore" style={{ color: 'var(--text-bright)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.95rem' }}>Services</Link></li>
        <li><Link to="/planets" style={{ color: 'var(--text-bright)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.95rem' }}>Planets</Link></li>
        <li><Link to="/remedies" style={{ color: 'var(--text-bright)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.95rem' }}>Remedies</Link></li>
      </ul>
    </nav>
  </header>
);

const Footer = () => (
  <footer style={{ textAlign: 'center', padding: '30px', background: '#020307', borderTop: '1px solid var(--glass-border)', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '60px' }}>
    <p>&copy; 2026 AstroRahu. Built for Higher Cosmic Consciousness.</p>
  </footer>
);

const AstroCalculator = () => {
  const [birthDate, setBirthDate] = useState('');
  const [moolank, setMoolank] = useState(0);
  const [bhagyank, setBhagyank] = useState(0);

  function reduceToSingleDigit(numberString) {
    let sum = 0;
    for (let i = 0; i < numberString.length; i++) {
      if (numberString[i] !== '-') {
        sum = sum + parseInt(numberString[i]);
      }
    }
    while (sum > 9) {
      let tempSum = 0;
      let sumString = sum.toString();
      for (let j = 0; j < sumString.length; j++) {
        tempSum = tempSum + parseInt(sumString[j]);
      }
      sum = tempSum;
    }
    return sum;
  }

  const handleCalculate = (e) => {
    e.preventDefault();
    if (!birthDate) return;

    const datePieces = birthDate.split('-');
    const year = datePieces[0];
    const month = datePieces[1];
    const day = datePieces[2];

    setMoolank(reduceToSingleDigit(day));
    setBhagyank(reduceToSingleDigit(day + month + year));
  };

  const moolankProfile = numerologyData.find((item) => item.number === moolank);
  const bhagyankProfile = numerologyData.find((item) => item.number === bhagyank);

  return (
    <div style={{ padding: '20px' }}>
      <div className="hero">
        <h1>AstroRahu</h1>
        <p>Deciphering the celestial alignments of destiny</p>
      </div>

      <div className="calculator-card" style={{ margin: '20px auto' }}>
        <h3 style={{ marginBottom: '10px' }}>🔮 Cosmic Matrix Calculator</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '25px' }}>Input your exact birth metrics to isolate your life path signatures.</p>
        
        <form onSubmit={handleCalculate} style={{ margin: '20px 0' }}>
          <input 
            type="date" 
            value={birthDate} 
            onChange={(e) => setBirthDate(e.target.value)} 
            className="cosmic-input"
          />
          <button type="submit" className="cosmic-btn">Compute Alignment</button>
        </form>

        {moolank > 0 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '30px', borderTop: '1px solid var(--glass-border)', paddingTop: '30px' }}>
            <div style={{ flex: 1, maxWidth: '240px' }}>
              <h3 style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>MOOLANK ROOT</h3>
              <h2 style={{ fontSize: '60px', color: 'var(--gold-primary)', margin: '10px 0' }}>{moolank}</h2>
              {moolankProfile && (
                <div>
                  <p style={{ color: 'var(--gold-primary)', fontWeight: '600', fontSize: '0.9rem' }}>Planet: {moolankProfile.planet}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.4' }}>{moolankProfile.traits}</p>
                </div>
              )}
            </div>
            <div style={{ flex: 1, maxWidth: '240px' }}>
              <h3 style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>BHAGYANK DESTINY</h3>
              <h2 style={{ fontSize: '60px', color: 'var(--gold-primary)', margin: '10px 0' }}>{bhagyank}</h2>
              {bhagyankProfile && (
                <div>
                  <p style={{ color: 'var(--gold-primary)', fontWeight: '600', fontSize: '0.9rem' }}>Planet: {bhagyankProfile.planet}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.4' }}>{bhagyankProfile.traits}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const ExploreServices = () => (
  <div style={{ padding: '20px' }}>
    <div className="hero">
      <h1>Numerology Portals</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Isolate your character grids and behavioral milestones</p>
    </div>
    
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
      gap: '25px', 
      maxWidth: '1200px', 
      margin: '0 auto 40px auto', 
      padding: '10px' 
    }}>
      {servicesData.map((s) => (
        <div key={s.id} className="op" style={{ background: 'var(--glass-surface)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '0', display: 'flex' }}>
          <Link to={`/explore/${s.id}`} style={{ textDecoration: 'none', width: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ borderBottom: '1px solid rgba(255, 236, 139, 0.08)', padding: '20px', textAlign: 'left' }}>
              <h3 style={{ margin: 0, color: 'var(--gold-primary)', fontSize: '1.25rem' }}>{s.title} ➔</h3>
            </div>
            <div style={{ padding: '20px', textAlign: 'left' }}>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.5', fontFamily: 'Poppins, sans-serif' }}>
                {s.subtitle}
              </p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  </div>
);

const ServiceDetailView = () => {
  const { serviceId } = useParams(); 
  const service = servicesData.find((s) => s.id === serviceId); 

  if (!service) {
    return <h2 style={{ padding: '40px', color: 'red', textAlign: 'center' }}>Portal Grid Coordinates Not Found</h2>;
  }

  return (
    <div style={{ padding: '30px', color: '#fff', textAlign: 'center' }}>
      <div style={{ textAlign: 'left', marginBottom: '20px' }}>
        <Link to="/explore" className="cosmic-btn" style={{ textDecoration: 'none' }}>← Back to Portals</Link>
      </div>
      
      <h1 style={{ color: 'var(--gold-primary)', fontSize: '2.5rem', fontFamily: 'Cinzel, serif' }}>{service.title}</h1>
      <h3 style={{ color: 'var(--text-muted)', fontStyle: 'italic', margin: '10px 0 30px 0' }}>{service.subtitle}</h3>
      
      <div style={{ background: 'var(--glass-surface)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '30px', maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.7', color: 'var(--text-bright)', marginBottom: '30px', fontFamily: 'Poppins, sans-serif' }}>
          {service.description}
        </p>
        
        <h2 style={{ color: 'var(--gold-primary)', fontSize: '1.4rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px', marginBottom: '20px' }}>
          Core Integration Metrics
        </h2>
        
        <ul style={{ paddingLeft: '20px', lineHeight: '2', color: 'var(--text-muted)', fontFamily: 'Poppins, sans-serif' }}>
          {service.keys.map((keyPoint, index) => (
            <li key={index} style={{ marginBottom: '12px' }}>{keyPoint}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const StudyPlanetsDashboard = () => (
  <div style={{ padding: '20px' }}>
    <div className="hero">
      <h1>Planetary Intelligence</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Click an orbital profile below to study deep alignments</p>
    </div>

    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
      gap: '25px', 
      maxWidth: '1200px', 
      margin: '0 auto 40px auto', 
      padding: '10px' 
    }}>
      {numerologyData.map((p) => (
        <div key={p.number} className="op" style={{ 
          background: 'var(--glass-surface)', 
          border: '1px solid var(--glass-border)', 
          borderRadius: '8px',
          padding: '0', 
          transition: 'all 0.3s ease',
          display: 'flex'
        }}>
          <Link to={`/planets/${p.id}`} style={{ 
            textDecoration: 'none', 
            width: '100%', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'between' 
          }}>
            <div style={{ 
              borderBottom: '1px solid rgba(255, 236, 139, 0.08)', 
              padding: '20px', 
              textAlign: 'left' 
            }}>
              <h3 style={{ 
                margin: 0, 
                color: 'var(--gold-primary)', 
                fontSize: '1.25rem',
                fontFamily: 'Cinzel, serif'
              }}>{p.planet} ➔</h3>
            </div>

            <div style={{ padding: '20px', textAlign: 'left' }}>
              <p style={{ 
                margin: 0, 
                color: 'var(--text-muted)', 
                fontSize: '0.95rem', 
                lineHeight: '1.5',
                fontFamily: 'Poppins, sans-serif'
              }}>
                Rules configurations including: {p.traits}
              </p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  </div>
);

const PlanetStudyDetail = () => {
  const { planetId } = useParams(); 
  const planet = numerologyData.find((p) => p.id === planetId); 

  if (!planet) {
    return <h2 style={{ padding: '40px', color: 'red', textAlign: 'center' }}>Planet Profile Coordinates Not Found</h2>;
  }

  return (
    <div style={{ padding: '30px', textAlign: 'center' }}>
      <div style={{ textAlign: 'left', marginBottom: '20px' }}>
        <Link to="/planets" className="cosmic-btn" style={{ textDecoration: 'none' }}>← Back to Dashboard</Link>
      </div>
      
      <h1 style={{ color: 'var(--gold-primary)', fontSize: '2.5rem' }}>Characteristics of {planet.planet}</h1>
      
      <ul className="Notes" style={{ maxWidth: '700px', margin: '30px auto', textAlign: 'left' }}>
        {planet.characteristics.map((char, index) => (
          <li key={index}>{char}</li>
        ))}
      </ul>

      <h2 style={{ marginTop: '50px', color: 'var(--gold-primary)' }}>🔮 Core Alignment Balance Impacts</h2>
      
      <div className="impacts" style={{ marginTop: '20px' }}>
        <table>
          <thead>
            <tr>
              <th>Positive Resonance Impacts</th>
              <th>Negative Frictional Impacts</th>
            </tr>
          </thead>
          <tbody>
            {planet.impacts.map((imp, idx) => (
              <tr key={idx}>
                <td style={{ color: 'var(--text-bright)' }}>{imp.pos}</td>
                <td style={{ color: 'var(--text-muted)' }}>{imp.neg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const RemediesDashboard = () => (
  <div style={{ padding: '20px' }}>
    <div className="hero">
      <h1>Neutralization Protocols</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Access specific daily adjustments to stabilize dynamic energy tracks</p>
    </div>
    
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
      gap: '25px', 
      maxWidth: '1200px', 
      margin: '0 auto 40px auto', 
      padding: '10px' 
    }}>
      {numerologyData.map((p) => (
        <div className="op" key={p.number} style={{ background: 'var(--glass-surface)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '0', display: 'flex', flexDirection: 'column' }}>
          <div style={{ borderBottom: '1px solid rgba(255, 236, 139, 0.08)', padding: '20px', textAlign: 'left' }}>
            <h3 style={{ margin: 0, color: 'var(--gold-primary)', fontSize: '1.25rem' }}>{p.planet} Alignments</h3>
          </div>
          <div style={{ padding: '20px', textAlign: 'left' }}>
            <p style={{ margin: '0 0 10px 0', fontStyle: 'italic', color: 'var(--gold-primary)', fontSize: '0.9rem' }}>
              Optimal Balancing Signature Matrix
            </p>
            <p style={{ margin: 0, color: 'var(--text-bright)', fontSize: '0.95rem', lineHeight: '1.6', fontFamily: 'Poppins, sans-serif' }}>
              {p.remedy}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', width: '100%' }}>
        <Header />
        
        <main style={{ flexGrow: 1, width: '100%', padding: '20px 0' }}>
          <Routes>
            <Route path="/" element={<AstroCalculator />} />
            <Route path="/explore" element={<ExploreServices />} />
            <Route path="/explore/:serviceId" element={<ServiceDetailView />} />
            <Route path="/planets" element={<StudyPlanetsDashboard />} />
            <Route path="/planets/:planetId" element={<PlanetStudyDetail />} />
            <Route path="/remedies" element={<RemediesDashboard />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;