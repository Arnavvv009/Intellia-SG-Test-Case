/**
 * World Complete Screen
 * Returns the player to the world selector (not directly to Reflect).
 */

export function WorldCompleteScreen({ worldId, finalScore, onContinue }) {
  const WORLD_META = {
    world1: { name: 'Ones Street',   next: 'Tens Tower 🏙️',   isLast: false },
    world2: { name: 'Tens Tower',    next: 'Carry Castle 🏰',  isLast: false },
    world3: { name: 'Carry Castle',  next: null,               isLast: true  },
  };

  const meta = WORLD_META[worldId] || { name: 'World', next: null, isLast: false };

  return (
    <div className="card card-elevated world-complete" style={{ textAlign: 'center', padding: '40px 24px' }}>
      <div className="wc-stars">⭐⭐⭐</div>
      <h2 className="wc-title">World Complete!</h2>
      <p className="wc-world-name">{meta.name}</p>
      <p className="wc-score">
        You scored <strong>{finalScore} ⭐</strong>
      </p>

      <div style={{ margin: '20px 0', padding: '16px', background: 'rgba(34,197,94,0.1)', borderRadius: '12px' }}>
        {meta.isLast ? (
          <p style={{ color: '#22c55e', fontWeight: 700 }}>
            🏆 You've cleared all 3 worlds! Head back to collect your reward!
          </p>
        ) : (
          <p style={{ color: '#22c55e', fontWeight: 700 }}>
            🎉 Amazing! <strong>{meta.next}</strong> is now unlocked!
          </p>
        )}
      </div>

      <button className="btn-primary" onClick={onContinue}>
        {meta.isLast ? 'Back to Worlds 🗺️' : `Practice ${meta.next} →`}
      </button>
    </div>
  );
}
