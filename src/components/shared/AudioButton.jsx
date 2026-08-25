/**
 * AudioButton — Mute/Unmute & Replay narration button.
 * Shows 🔇 when muted, animated sound waves when playing, and 🔊 when unmuted/idle.
 */

export function AudioButton({ onReplay, isPlaying = false, isMuted = false, onToggleMute }) {
  const handleClick = (e) => {
    e.stopPropagation();
    if (onToggleMute) {
      onToggleMute();
    } else if (onReplay) {
      onReplay();
    }
  };

  return (
    <button
      className={`audio-btn ${isMuted ? 'audio-btn--muted' : isPlaying ? 'audio-btn--playing' : ''}`}
      onClick={handleClick}
      aria-label={isMuted ? 'Unmute audio' : isPlaying ? 'Mute audio' : 'Replay audio'}
      title={isMuted ? 'Unmute audio' : isPlaying ? 'Mute audio' : 'Replay audio'}
    >
      {isMuted ? (
        <span className="audio-btn__icon" aria-hidden="true">🔇</span>
      ) : isPlaying ? (
        <span className="audio-btn__bars" aria-hidden="true">
          <span /><span /><span /><span />
        </span>
      ) : (
        <span className="audio-btn__icon" aria-hidden="true">🔊</span>
      )}
    </button>
  );
}
