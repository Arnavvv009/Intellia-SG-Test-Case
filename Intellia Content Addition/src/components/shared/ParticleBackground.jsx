/**
 * Particle Background Component
 */

import { useEffect, useState } from 'react';

export function ParticleBackground() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const generatedParticles = Array.from({ length: 25 }, (_, i) => {
      const size = Math.random() * 4 + 2;
      const left = Math.random() * 100;
      const opacity = Math.random() * 0.3 + 0.15;
      const duration = Math.random() * 10 + 8;
      const delay = Math.random() * 6;

      return {
        id: i,
        left,
        size,
        opacity,
        duration,
        delay,
      };
    });

    setParticles(generatedParticles);
  }, []);

  return (
    <div className="particles">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            top: '100vh',
            '--op': p.opacity,
            animation: `floatStar ${p.duration}s linear infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
