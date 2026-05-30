/**
 * Game HUD Component
 */

export function GameHUD({ stars, hearts, streak, multiplier, currentIndex, totalQuestions }) {
  const percentage = Math.floor((currentIndex / totalQuestions) * 100);

  return (
    <>
      <div className="hud">
        <div className="hud-stars">⭐ {stars}</div>
        <div className="hud-hearts">{'❤️'.repeat(hearts)}{'🖤'.repeat(3 - hearts)}</div>
        {streak >= 3 && <div className="hud-streak">🔥 {streak}x</div>}
      </div>

      <div className="q-progress">
        <div className="q-progress-label">
          <span>Question {currentIndex + 1} of {totalQuestions}</span>
          <span>{percentage}%</span>
        </div>
        <div className="q-bar-track">
          <div className="q-bar-fill" style={{ width: `${percentage}%` }} />
        </div>
      </div>
    </>
  );
}
