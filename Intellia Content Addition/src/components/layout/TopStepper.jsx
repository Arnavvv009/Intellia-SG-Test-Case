/**
 * Top Stepper Component
 */

import { PHASE_ORDER, PHASE_ICONS, PHASE_LABELS } from '../../data/worldConfig';

const STEPS = PHASE_ORDER.filter((p) => p !== 'intro');

export function TopStepper({ currentPhase, completedPhases = [], onSelectPhase }) {
  const currentIndex = STEPS.indexOf(currentPhase);

  return (
    <nav className="top-stepper" aria-label="Learning phase progress">
      {STEPS.map((step, index) => {
        const isDone = completedPhases.includes(step);
        const isActive = step === currentPhase;

        let statusClass = 'pending';
        if (isDone) statusClass = 'done';
        if (isActive) statusClass = 'active';

        return (
          <div key={step} className="stepper-item">
            <button
              className={`step-circle ${statusClass}`}
              aria-label={`Phase ${index + 1}: ${PHASE_LABELS[step] || step}`}
              aria-current={isActive ? 'step' : undefined}
              onClick={() => onSelectPhase && onSelectPhase(step)}
              style={{ cursor: onSelectPhase ? 'pointer' : 'default' }}
            >
              <span className="step-icon">{PHASE_ICONS[step]}</span>
            </button>
            <span className={`step-label ${statusClass}`}>
              {PHASE_LABELS[step] || step}
            </span>
            {index < STEPS.length - 1 && (
              <div className={`step-connector ${index < currentIndex ? 'done' : ''}`} />
            )}
          </div>
        );
      })}
    </nav>
  );
}
