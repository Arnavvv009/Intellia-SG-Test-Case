/**
 * Top Stepper Component - Matches exact UI screenshot design
 */

import { AudioButton } from '../shared/AudioButton';

const STEPS = [
  { id: 'wonder',   num: '01', label: 'Wonder',   icon: '🧙' },
  { id: 'story',    num: '02', label: 'Story',    icon: '📖' },
  { id: 'simulate', num: '03', label: 'Simulate', icon: '✏️' },
  { id: 'play',     num: '04', label: 'Practice', icon: '🎮' },
  { id: 'reflect',  num: '05', label: 'Reflect',  icon: '📝' },
];

export function TopStepper({ currentPhase, completedPhases = [], onSelectPhase, audioProps }) {
  return (
    <div className="top-stepper-pill">
      <nav className="top-stepper-nav" aria-label="Learning phase progress">
        {STEPS.map((step, index) => {
          const isDone = completedPhases.includes(step.id);
          const isActive = step.id === currentPhase;

          let statusClass = 'pending';
          if (isDone) statusClass = 'done';
          if (isActive) statusClass = 'active';

          return (
            <div key={step.id} className="stepper-item-group">
              <button
                className={`stepper-btn ${statusClass}`}
                onClick={() => onSelectPhase && onSelectPhase(step.id)}
                title={`Go to ${step.label}`}
              >
                <span className={`stepper-badge ${statusClass}`}>
                  {isDone ? '✓' : step.num}
                </span>
                <span className="stepper-icon">{step.icon}</span>
                <span className={`stepper-label ${statusClass}`}>{step.label}</span>
              </button>

              {index < STEPS.length - 1 && (
                <span className="stepper-dash">—</span>
              )}
            </div>
          );
        })}
      </nav>

      {audioProps && (
        <AudioButton
          onReplay={audioProps.onReplay}
          isPlaying={audioProps.isPlaying}
          isMuted={audioProps.isMuted}
          onToggleMute={audioProps.onToggleMute}
        />
      )}
    </div>
  );
}
