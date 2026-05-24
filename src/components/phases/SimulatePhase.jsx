import React, { useState } from 'react';
import { Base10Station, PlaceValueStation, SentenceStation } from '../simulations/Stations';

export const SimulatePhase = ({ onComplete }) => {
  const [station, setStation] = useState(0);

  const handleStationComplete = () => {
    if (station < 2) {
      setStation(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="phase-container simulate-phase">
      <div className="simulate-header" style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: '#FFC107' }}>🧪 Simulate</h2>
        <p style={{ opacity: 0.7 }}>Explore and discover — no wrong answers!</p>
        <div className="station-icons" style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '10px' }}>
          <div className={`station-icon ${station === 0 ? 'active' : ''}`} style={{ opacity: station === 0 ? 1 : 0.3 }}>🔢</div>
          <div className={`station-icon ${station === 1 ? 'active' : ''}`} style={{ opacity: station === 1 ? 1 : 0.3 }}>🏢</div>
          <div className={`station-icon ${station === 2 ? 'active' : ''}`} style={{ opacity: station === 2 ? 1 : 0.3 }}>📏</div>
        </div>
      </div>
      
      <div className="station-wrapper" style={{ width: '100%', minHeight: '400px' }}>
        {station === 0 && <Base10Station onComplete={handleStationComplete} />}
        {station === 1 && <PlaceValueStation onComplete={handleStationComplete} />}
        {station === 2 && <SentenceStation onComplete={handleStationComplete} />}
      </div>
    </div>
  );
};
