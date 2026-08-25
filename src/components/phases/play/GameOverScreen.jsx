/**
 * Game Over Screen Component
 */

export function GameOverScreen({ worldId, finalScore, onRetry }) {
  return (
    <div className="card card-elevated" style={{ textAlign: 'center', padding: '48px 32px' }}>
      <div style={{ fontSize: '3rem', marginBottom: '16px' }}>😢</div>
      <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '12px', color: 'var(--amber)' }}>
        Out of Lives!
      </h2>
      <p style={{ fontSize: '1.1rem', marginBottom: '24px', color: 'var(--muted)' }}>
        You earned <strong style={{ color: '#fff' }}>{finalScore} stars</strong>, but ran out of hearts.
      </p>
      <p style={{ marginBottom: '32px', color: 'var(--muted)' }}>
        Don't worry! Let's practice more to unlock more worlds.
      </p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        <button className="btn-green" onClick={onRetry}>
          Try Again 🔄
        </button>
      </div>
    </div>
  );
}
