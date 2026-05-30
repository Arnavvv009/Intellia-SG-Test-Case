/**
 * Mascot Bubble Component
 */

export function MascotBubble({ mascot = '🦉', message = '' }) {
  if (!message) return null;
  return (
    <div className="mascot-wrap">
      <div className="mascot-circle">{mascot}</div>
      <div className="mascot-bubble">{message}</div>
    </div>
  );
}
