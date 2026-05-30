/**
 * AudioButton — replay narration button.
 * Always visible; shows a pulsing ring while audio is playing.
 *
 * Props:
 *   onReplay   {Function}  called when the button is clicked
 *   isPlaying  {Boolean}   whether narration is currently active
 */

export function AudioButton({ onReplay, isPlaying = false }) {
  return (
    <button
      className={`audio-btn ${isPlaying ? 'audio-btn--playing' : ''}`}
      onClick={onReplay}
      aria-label={isPlaying ? 'Narration playing — click to replay' : 'Replay narration'}
      title="Replay narration"
    >
      {isPlaying ? (
        /* Animated sound-wave bars */
        <span className="audio-btn__bars" aria-hidden="true">
          <span /><span /><span /><span />
        </span>
      ) : (
        <span className="audio-btn__icon" aria-hidden="true">🔊</span>
      )}
    </button>
  );
}
