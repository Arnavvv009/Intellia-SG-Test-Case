/**
 * Simulate Phase Component
 */

import { useState, useEffect } from 'react';
import { MascotBubble } from '../layout/MascotBubble';
import { useNarration } from '../../hooks/useNarration';
import { StationA_Blocks } from './simulate/StationA_Blocks';
import { StationB_PlaceValue } from './simulate/StationB_PlaceValue';
import { StationC_CarryAnim } from './simulate/StationC_CarryAnim';
import { StationD_CheckWork } from './simulate/StationD_CheckWork';
import {
  simulateStationANarration,
  simulateStationBNarration,
  simulateStationCNarration,
  simulateStationDNarration,
} from '../../utils/narration';

const STATIONS = [
  { id: 'A', name: 'Bundle the Ones!',     emoji: '🧮', component: StationA_Blocks,    narration: simulateStationANarration },
  { id: 'B', name: 'Place Value Splitter', emoji: '🔢', component: StationB_PlaceValue, narration: simulateStationBNarration },
  { id: 'C', name: 'Carrying the One',     emoji: '↗️', component: StationC_CarryAnim,  narration: simulateStationCNarration },
  { id: 'D', name: 'Check My Work',        emoji: '✅', component: StationD_CheckWork,  narration: simulateStationDNarration },
];

export function SimulatePhase({ onContinue, onAudioRegister }) {
  const [activeStation, setActiveStation]   = useState('A');
  const [visited, setVisited]               = useState(new Set(['A']));
  const [showNudge, setShowNudge]           = useState(false);

  const currentStation  = STATIONS.find((s) => s.id === activeStation);
  const StationComponent = currentStation.component;
  const currentIdx      = STATIONS.findIndex((s) => s.id === activeStation);
  const nextStation     = STATIONS[currentIdx + 1] || null;
  const allVisited      = STATIONS.every((s) => visited.has(s.id));

  const { replay, isPlaying } = useNarration(currentStation.narration, [activeStation]);

  useEffect(() => {
    if (onAudioRegister) {
      onAudioRegister(replay, isPlaying);
    }
  }, [replay, isPlaying, onAudioRegister]);

  // Mark station visited and show nudge after 3 s
  useEffect(() => {
    setVisited((prev) => new Set([...prev, activeStation]));
    setShowNudge(false);
    const timer = setTimeout(() => setShowNudge(true), 3000);
    return () => clearTimeout(timer);
  }, [activeStation]);

  const handleStationChange = (id) => {
    setActiveStation(id);
  };

  return (
    <div className="phase-wrap">
      <div className="app">
        <MascotBubble message="Let's explore and discover!" />

        <div className="card card-elevated">
          <div className="station-tabs">
            {STATIONS.map((station) => (
              <button
                key={station.id}
                className={`station-tab ${activeStation === station.id ? 'active' : ''} ${visited.has(station.id) ? 'visited' : ''}`}
                onClick={() => handleStationChange(station.id)}
              >
                {visited.has(station.id) && station.id !== activeStation ? '✓ ' : ''}{station.emoji} Station {station.id}
              </button>
            ))}
          </div>

          <h2 className="sim-title">
            {currentStation.emoji} {currentStation.name}
          </h2>

          <div style={{ minHeight: '400px', marginBottom: '24px' }}>
            <StationComponent />
          </div>

          <div style={{ textAlign: 'center', marginTop: '8px' }}>
            {activeStation === 'D' ? (
              <button className="btn-primary" onClick={onContinue}>
                All Done! → Practice 🎮
              </button>
            ) : (
              <p className="station-explore-hint">
                🗺️ Explore all {STATIONS.length} stations to continue &nbsp;
                <span style={{ opacity: 0.5 }}>
                  ({visited.size}/{STATIONS.length} visited)
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
