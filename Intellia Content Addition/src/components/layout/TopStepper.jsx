/**
 * Top Stepper Component
 */

import { PHASE_ICONS, PHASE_ORDER } from '../../data/worldConfig';

export function TopStepper({ currentPhase, completedPhases }) {
  const phases = PHASE_ORDER.filter(p => p !== 'intro');

  return (
    <div className="stepper">
      {phases.map((phase, idx) => {
        const isCompleted = completedPhases.includes(phase);
        const isActive = currentPhase === phase;
        const icon = PHASE_ICONS[phase] || '•';

        return (
          <div key={phase}>
            <div className="step">
              <div
                className={`step-circle ${isCompleted ? 'done' : isActive ? 'active' : 'pending'}`}
              >
                {isCompleted ? '✓' : isActive ? idx + 1 : idx + 1}
              </div>
              <span
                className={`step-label ${isCompleted ? 'done' : isActive ? 'active' : ''}`}
              >
                {icon}
              </span>
            </div>
            {idx < phases.length - 1 && (
              <div className={`step-connector ${isCompleted ? 'done' : ''}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
