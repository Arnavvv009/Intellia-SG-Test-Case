/**
 * ElevenLabs TTS Audio Engine
 * Voice ID: Xb7hH8MSUJpSbSDYk0k2
 * 
 * Setup: Add your ElevenLabs API key to .env as VITE_ELEVENLABS_API_KEY
 */

// ============================================================================
// CONFIGURATION
// ============================================================================

const ELEVENLABS_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const ELEVENLABS_API_URL = `https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_VOICE_ID}`;

// Voice settings for different narration styles
const VOICE_SETTINGS = {
  celebration:   { stability: 0.20, similarity_boost: 0.75, style: 0.50, use_speaker_boost: false },
  encouragement: { stability: 0.22, similarity_boost: 0.80, style: 0.55, use_speaker_boost: false },
  question:      { stability: 0.25, similarity_boost: 0.75, style: 0.45, use_speaker_boost: false },
  emphasis:      { stability: 0.22, similarity_boost: 0.78, style: 0.50, use_speaker_boost: false },
  thinking:      { stability: 0.28, similarity_boost: 0.70, style: 0.35, use_speaker_boost: false },
  statement:     { stability: 0.25, similarity_boost: 0.75, style: 0.45, use_speaker_boost: false },
  instruction:   { stability: 0.25, similarity_boost: 0.75, style: 0.45, use_speaker_boost: false },
};

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const audioCache = new Map();
let currentQueue = Symbol();
let currentAudioElement = null;

// ============================================================================
// CORE FUNCTIONS
// ============================================================================

/**
 * Get the ElevenLabs API key
 */
function getApiKey() {
  const key = import.meta.env.VITE_ELEVENLABS_API_KEY;
  if (!key) {
    console.error('❌ VITE_ELEVENLABS_API_KEY not set in .env file');
  }
  return key;
}

/**
 * Fetch audio from ElevenLabs API
 */
async function elevenLabsSpeak(text, style = 'statement') {
  const apiKey = getApiKey();
  if (!apiKey) return null;

  const cacheKey = `${text}__${style}`;
  
  // Return cached audio if available
//if (audioCache.has(cacheKey)) {
  //return audioCache.get(cacheKey);
//}

  const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;

  try {
    console.log(`🎤 Calling ElevenLabs... Voice: ${ELEVENLABS_VOICE_ID}, Style: ${style}`);
    
    const response = await fetch(ELEVENLABS_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'xi-api-key': apiKey,
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: settings,
      }),
    });

    if (!response.ok) {
      console.error(`❌ ElevenLabs API error: ${response.status} ${response.statusText}`);
      return null;
    }

    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);

    // Cache for future use
   //adioCache.set(cacheKey, blobUrl);
    console.log(`✅ Audio cached successfully`);
    
    return blobUrl;
  } catch (error) {
    console.error('❌ ElevenLabs fetch failed:', error.message);
    return null;
  }
}

/**
 * Play audio from URL
 */
async function playAudio(url) {
  return new Promise((resolve, reject) => {
    const audio = new Audio(url);
    currentAudioElement = audio;

    audio.onended = () => {
      currentAudioElement = null;
      resolve();
    };

    audio.onerror = (error) => {
      currentAudioElement = null;
      console.error('❌ Audio playback error:', error);
      reject(error);
    };

    audio.play().catch((error) => {
      currentAudioElement = null;
      console.error('❌ Audio play() failed:', error);
      reject(error);
    });
  });
}

/**
 * Web Speech API fallback (for offline or backup)
 */
async function speakFallback(text) {
  return new Promise((resolve) => {
    if (!window.speechSynthesis) {
      console.warn('⚠️ Web Speech API not available');
      resolve();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onend = () => resolve();
    utterance.onerror = (error) => {
      console.error('❌ Web Speech error:', error.error);
      resolve();
    };

    window.speechSynthesis.speak(utterance);
  });
}

// ============================================================================
// PUBLIC API
// ============================================================================

/**
 * Main narration function
 * @param {Array<{text: string, style?: string}>} segments - Array of text segments to narrate
 * @param {boolean} resetQueue - Cancel any in-progress narration
 */
export async function narrate(segments, resetQueue = false) {
  if (!segments || segments.length === 0) {
    console.warn('⚠️ No segments provided to narrate');
    return;
  }

  if (resetQueue) {
    stopNarration();
    currentQueue = Symbol();
  }

  const myQueue = currentQueue;
  console.log(`📢 Starting narration with ${segments.length} segment(s)`);

  for (const segment of segments) {
    // Check if queue was reset (new narration started)
    if (myQueue !== currentQueue) {
      console.log('⚠️ Narration interrupted');
      return;
    }

    const { text, style = 'statement' } = segment;

    if (!text) {
      console.warn('⚠️ Empty text in segment, skipping');
      continue;
    }

    try {
      // Try to get audio from ElevenLabs
      const blobUrl = await elevenLabsSpeak(text, style);

      if (blobUrl && myQueue === currentQueue) {
        console.log(`▶️ Playing: "${text.substring(0, 50)}..."`);
        await playAudio(blobUrl);
      } else if (myQueue === currentQueue && !blobUrl) {
        // Fallback to Web Speech API if ElevenLabs failed
        console.log(`📢 Fallback to Web Speech: "${text.substring(0, 50)}..."`);
        await speakFallback(text);
      }
    } catch (error) {
      console.error('❌ Narration error:', error);
      // Continue with next segment instead of failing completely
    }
  }
  
  console.log('✅ Narration finished');
}

/**
 * Stop all narration immediately
 */
export function stopNarration() {
  currentQueue = Symbol();
  
  if (currentAudioElement) {
    currentAudioElement.pause();
    currentAudioElement.currentTime = 0;
    currentAudioElement = null;
  }

  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  
  console.log('⏹️ Narration stopped');
}

/**
 * Clear the audio cache
 */
export function clearAudioCache() {
  const size = audioCache.size;
  audioCache.clear();
  console.log(`🗑️ Cleared audio cache (${size} items)`);
}

/**
 * Get cache statistics
 */
export function getAudioCacheStats() {
  return {
    size: audioCache.size,
    voiceId: ELEVENLABS_VOICE_ID,
  };
}
