/**
 * generate_audio.js — Offline ElevenLabs audio pre-generation script
 *
 * Usage:
 *   node scripts/generate_audio.js
 *
 * Requires VITE_ELEVENLABS_API_KEY in .env.local (or as an env var).
 * Saves .mp3 files to public/assets/audio/ and writes src/utils/audioMap.js.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

// ─── Load API key from .env.local ─────────────────────────────────────────────
function loadEnv() {
  const envPath = path.join(ROOT, '.env.local');
  if (!fs.existsSync(envPath)) {
    console.error('❌  .env.local not found. Create it with VITE_ELEVENLABS_API_KEY=...');
    process.exit(1);
  }
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  for (const line of lines) {
    const [key, ...rest] = line.split('=');
    if (key?.trim() === 'VITE_ELEVENLABS_API_KEY') {
      return rest.join('=').trim();
    }
  }
  console.error('❌  VITE_ELEVENLABS_API_KEY not found in .env.local');
  process.exit(1);
}

const API_KEY  = loadEnv();
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

// Voice settings aligned with AUDIO_SETUP guide
const VOICE_SETTINGS = {
  statement:    { stability: 0.25, similarity_boost: 0.75, style: 0.0  },
  instruction:  { stability: 0.25, similarity_boost: 0.75, style: 0.0  },
  question:     { stability: 0.25, similarity_boost: 0.75, style: 0.0  },
  encouragement:{ stability: 0.22, similarity_boost: 0.80, style: 0.45 },
  emphasis:     { stability: 0.22, similarity_boost: 0.78, style: 0.0  },
  thinking:     { stability: 0.28, similarity_boost: 0.70, style: 0.20 },
  celebration:  { stability: 0.20, similarity_boost: 0.75, style: 0.60 },
};

// ─── All phrases to pre-generate ─────────────────────────────────────────────
const phrases = [
  // Wonder phase
  { text: "Hmm... I wonder...",                                                                    style: 'thinking'     },
  { text: "If Emma had 37 stickers and got 28 more, how would she count them all?",               style: 'question'     },
  { text: "What if some ones become a ten?",                                                        style: 'thinking'     },

  // Story slide 1
  { text: "Emma had 37 stickers in her red box and 28 stickers in her blue box.",                 style: 'statement'    },
  { text: "She wanted to know how many she had altogether!",                                        style: 'statement'    },
  { text: "Let's use Tens and Ones to help!",                                                       style: 'encouragement'},

  // Story slide 2
  { text: "First, Emma added the Ones: 7 ones plus 8 ones equals 15 ones.",                       style: 'statement'    },
  { text: "But 15 is more than 9! She needed to regroup.",                                          style: 'emphasis'     },
  { text: "When ones are 10 or more, bundle them into a ten!",                                      style: 'encouragement'},

  // Story slide 3
  { text: "Emma carried 1 ten over to the Tens column.",                                           style: 'statement'    },
  { text: "Now the Tens column had: 3 tens plus 2 tens plus 1 carried ten equals 6 tens!",          style: 'statement'    },
  { text: "The little 1 above the tens column is the carry!",                                       style: 'encouragement'},

  // Story slide 4
  { text: "6 tens and 5 ones equals 65!",                                                           style: 'celebration'  },
  { text: "Emma has 65 stickers altogether. Regrouping made it easy!",                             style: 'statement'    },
  { text: "You've learned regrouping! Let's try it ourselves!",                                     style: 'celebration'  },

  // Simulate station A
  { text: "Click the unit cubes to count up. Watch what happens at 10!",                            style: 'instruction'  },
  { text: "Can you fill the frame all the way to 10 ones?",                                         style: 'thinking'     },

  // Simulate station B
  { text: "Look at the two numbers. Are they greater than, less than, or equal?",                   style: 'instruction'  },
  { text: "Which symbol fits — greater than, less than, or equal to?",                              style: 'question'     },

  // Simulate station C
  { text: "Watch as we add the ones first, then carry the ten to the tens column.",                 style: 'instruction'  },
  { text: "See how the little 1 floats up to the tens column!",                                     style: 'thinking'     },

  // Simulate station D
  { text: "Check the addition. Is the answer correct or wrong?",                                    style: 'instruction'  },
  { text: "Tap correct or wrong — can you spot the mistake?",                                       style: 'question'     },

  // Play feedback (static)
  { text: "Correct!",                                                                               style: 'celebration'  },
  { text: "Not quite! Let's look again.",                                                            style: 'encouragement'},

  // Reflect phase
  { text: "Amazing work today!",                                                                    style: 'celebration'  },
  { text: "You learned that when ones add up to 10 or more, we regroup them into a ten.",           style: 'statement'    },
  { text: "We write the ones digit in the Ones column and carry the 1 to the Tens column.",         style: 'statement'    },
  { text: "Addition with regrouping helps us add bigger numbers quickly! Well done!",               style: 'celebration'  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 55);
}

async function generateAudio(text, style) {
  const settings = VOICE_SETTINGS[style] ?? VOICE_SETTINGS.statement;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'xi-api-key': API_KEY,
    },
    body: JSON.stringify({
      text,
      model_id: MODEL_ID,
      voice_settings: settings,
    }),
  });

  if (!res.ok) {
    throw new Error(`ElevenLabs ${res.status}: ${res.statusText}`);
  }

  return Buffer.from(await res.arrayBuffer());
}

// ─── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  const audioDir = path.join(ROOT, 'public', 'assets', 'audio');
  fs.mkdirSync(audioDir, { recursive: true });

  console.log('🎤 ElevenLabs Audio Generation Script');
  console.log(`   Voice ID: ${VOICE_ID}`);
  console.log(`   Output:   ${audioDir}\n`);

  const audioMapEntries = [];
  let generated = 0;
  let skipped = 0;
  let failed = 0;

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const filename  = `${slugify(text)}.mp3`;
    const filePath  = path.join(audioDir, filename);
    const publicPath = `/assets/audio/${filename}`;

    if (fs.existsSync(filePath)) {
      console.log(`  ⏭  [${i + 1}/${phrases.length}] Skipping (exists): ${filename}`);
      audioMapEntries.push({ text, path: publicPath });
      skipped++;
      continue;
    }

    try {
      console.log(`  🎵 [${i + 1}/${phrases.length}] Generating: ${filename}...`);
      const buffer = await generateAudio(text, style);
      fs.writeFileSync(filePath, buffer);
      audioMapEntries.push({ text, path: publicPath });
      generated++;
      console.log(`       ✅`);

      // 500ms between requests to respect rate limits
      await new Promise((r) => setTimeout(r, 500));
    } catch (err) {
      console.error(`       ❌ Failed: ${err.message}`);
      failed++;
    }
  }

  // Write audioMap.js
  const mapContent = [
    '/**',
    ' * audioMap.js — Auto-generated by scripts/generate_audio.js',
    ' * DO NOT edit manually. Run `node scripts/generate_audio.js` to regenerate.',
    ' */',
    '',
    'export const audioMap = {',
    ...audioMapEntries.map(
      ({ text, path: p }) => `  ${JSON.stringify(text)}: ${JSON.stringify(p)},`
    ),
    '};',
    '',
  ].join('\n');

  const mapPath = path.join(ROOT, 'src', 'utils', 'audioMap.js');
  fs.writeFileSync(mapPath, mapContent, 'utf8');

  console.log(`\n✅ Generation Complete!`);
  console.log(`   Generated: ${generated} files`);
  console.log(`   Skipped:   ${skipped} files`);
  console.log(`   Failed:    ${failed} files`);
  console.log(`   Total:     ${phrases.length} files`);
  if (generated + skipped === phrases.length) {
    console.log('\n🎉 All audio files generated successfully!');
  }
  console.log(`\n📄 audioMap.js written → src/utils/audioMap.js`);
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
