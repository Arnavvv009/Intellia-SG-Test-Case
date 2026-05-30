/**
 * Home Button Component
 */

export function HomeButton({ onHome }) {
  return (
    <button className="home-btn" onClick={onHome} title="Back to Grade 2 Math">
      🏠 Home
    </button>
  );
}
