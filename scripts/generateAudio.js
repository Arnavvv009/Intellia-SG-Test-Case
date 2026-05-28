/**
 * Audio Generation Script
 * Generates all audio files using ElevenLabs TTS with Voice ID: Xb7hH8MSUJpSbSDYk0k2
 * 
 * Usage:
 *   node scripts/generateAudio.js
 * 
 * Prerequisites:
 *   - Set VITE_ELEVENLABS_API_KEY environment variable
 *   - Node.js 16+
 *   - fs and path modules (built-in)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ============================================================================
// CONFIGURATION
// ============================================================================

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const API_URL = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`;
const AUDIO_OUTPUT_DIR = path.join(__dirname, '../public/assets/audio');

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
// AUDIO CONTENT TO GENERATE
// ============================================================================

const AUDIO_CONTENT = [
  // Home/Intro Screen
  { text: "Welcome to Comparing Numbers! Get ready for a fun adventure with numbers!", style: "celebration", filename: "welcome.mp3" },
  { text: "Join Alex on a journey to compare numbers 0 to 200 through stories, simulations, and fun games!", style: "encouragement", filename: "intro_journey.mp3" },
  { text: "Ready for a comparing adventure?", style: "question", filename: "ready_adventure.mp3" },
  
  // Wonder Phase
  { text: "Hmm, I wonder...", style: "thinking", filename: "wonder_intro.mp3" },
  { text: "If you had a jar full of stickers, how would you know which jar has more?", style: "question", filename: "wonder_question.mp3" },
  { text: "What if there's a magical trick using place value?", style: "encouragement", filename: "wonder_trick.mp3" },
  
  // Story Phase - Meet the Stickers
  { text: "Alex has one hundred and twenty-six stickers. John has eighty-nine stickers.", style: "statement", filename: "story_stickers_intro.mp3" },
  { text: "Who has more? To find out, we need to compare the numbers!", style: "question", filename: "story_compare_numbers.mp3" },
  
  // Story Phase - Check the Place Value
  { text: "Let us look at the place value chart. We always compare the hundreds first.", style: "instruction", filename: "story_place_value_intro.mp3" },
  { text: "Alex has one hundred. John has zero hundreds.", style: "emphasis", filename: "story_place_value_compare.mp3" },
  { text: "One is more than zero, so one hundred and twenty-six is greater than eighty-nine.", style: "statement", filename: "story_place_value_result.mp3" },
  
  // Story Phase - Greater Than Symbol
  { text: "We write it like this — one hundred and twenty-six, greater than, eighty-nine!", style: "celebration", filename: "story_greater_than.mp3" },
  { text: "See the symbol? It looks like the mouth of a hungry alligator!", style: "statement", filename: "story_alligator_mouth.mp3" },
  { text: "The open side always eats the bigger number. Remember that!", style: "emphasis", filename: "story_alligator_rule.mp3" },
  
  // Story Phase - Less Than Symbol
  { text: "We can also say it the other way. Eighty-nine is less than one hundred and twenty-six.", style: "statement", filename: "story_less_than.mp3" },
  { text: "The pointed tip always points to the smaller number.", style: "instruction", filename: "story_less_than_rule.mp3" },
  
  // Story Phase - Equals
  { text: "When two numbers are exactly the same, we use the equals sign.", style: "statement", filename: "story_equals_intro.mp3" },
  { text: "One hundred equals one hundred. They are the same!", style: "emphasis", filename: "story_equals_example.mp3" },
  
  // Simulation Feedback
  { text: "Correct! Well done!", style: "celebration", filename: "feedback_correct.mp3" },
  { text: "Not quite. Let's try again!", style: "encouragement", filename: "feedback_incorrect.mp3" },
  
  // Reflection/End
  { text: "Amazing work! You're a math champion!", style: "celebration", filename: "reflection_praise.mp3" },
  { text: "You've earned experience points today! Well done!", style: "encouragement", filename: "reflection_xp.mp3" },
  
  // Symbol Introductions
  { text: "In this lesson, you will learn to use three special symbols.", style: "instruction", filename: "symbols_intro.mp3" },
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function getApiKey() {
  // Try environment variable first
  let key = process.env.VITE_ELEVENLABS_API_KEY;
  
  // If not found, try reading from .env file
  if (!key && fs.existsSync(path.join(__dirname, '../.env'))) {
    const envContent = fs.readFileSync(path.join(__dirname, '../.env'), 'utf-8');
    const match = envContent.match(/VITE_ELEVENLABS_API_KEY\s*=\s*(.+)/);
    if (match) {
      key = match[1].trim();
    }
  }
  
  if (!key) {
    console.error('❌ Error: VITE_ELEVENLABS_API_KEY not found');
    console.error('Set it with: export VITE_ELEVENLABS_API_KEY=your_api_key');
    process.exit(1);
  }
  
  // Validate key format
  if (!key.startsWith('sk_')) {
    console.warn('⚠️ Warning: API key should start with "sk_"');
  }
  
  console.log(`✅ API Key loaded: ${key.substring(0, 10)}...${key.substring(key.length - 4)}`);
  return key;
}

async function generateAudio(text, style = 'statement', apiKey) {
  const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;

  try {
    const response = await fetch(API_URL, {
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
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const buffer = await response.arrayBuffer();
    return Buffer.from(buffer);
  } catch (error) {
    console.error(`❌ Failed to generate audio for: "${text.substring(0, 50)}..."`);
    console.error(`   Error: ${error.message}`);
    throw error;
  }
}

async function testApiKey(apiKey) {
  try {
    console.log('\n🔍 Testing API key...');
    const response = await fetch('https://api.elevenlabs.io/v1/voices', {
      method: 'GET',
      headers: {
        'xi-api-key': apiKey,
      },
    });

    if (!response.ok) {
      console.error(`❌ API Key Test Failed: ${response.status} ${response.statusText}`);
      const text = await response.text();
      console.error(`Response: ${text}`);
      return false;
    }

    console.log('✅ API Key is valid!\n');
    return true;
  } catch (error) {
    console.error('❌ API Key Test Error:', error.message);
    return false;
  }
}

function sanitizeFilename(filename) {
  return filename.replace(/[^a-z0-9_\-\.]/gi, '_').toLowerCase();
}

// ============================================================================
// MAIN EXECUTION
// ============================================================================

async function ensureOutputDir() {
  if (!fs.existsSync(AUDIO_OUTPUT_DIR)) {
    fs.mkdirSync(AUDIO_OUTPUT_DIR, { recursive: true });
    console.log(`✅ Created audio output directory: ${AUDIO_OUTPUT_DIR}`);
  }
}

async function main() {
  console.log('🎤 ElevenLabs Audio Generation Script');
  console.log(`Voice ID: ${VOICE_ID}`);
  console.log(`Output Directory: ${AUDIO_OUTPUT_DIR}\n`);

  try {
    // Get API key
    const apiKey = getApiKey();

    // Test API key first
    const isValid = await testApiKey(apiKey);
    if (!isValid) {
      console.error('❌ API key validation failed. Please check your API key.');
      process.exit(1);
    }

    await ensureOutputDir();

    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < AUDIO_CONTENT.length; i++) {
      const { text, style, filename } = AUDIO_CONTENT[i];
      const filePath = path.join(AUDIO_OUTPUT_DIR, filename);

      // Skip if file already exists
      if (fs.existsSync(filePath)) {
        console.log(`⏭️  Skipping (exists): ${filename}`);
        continue;
      }

      try {
        process.stdout.write(`[${i + 1}/${AUDIO_CONTENT.length}] 🎵 Generating: ${filename}... `);
        
        const audioBuffer = await generateAudio(text, style, apiKey);
        fs.writeFileSync(filePath, audioBuffer);
        
        console.log(`✅`);
        successCount++;

        // Add delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
      } catch (error) {
        console.log(`❌ FAILED`);
        failCount++;
      }
    }

    console.log(`\n✅ Generation Complete!`);
    console.log(`   Generated: ${successCount} files`);
    console.log(`   Failed: ${failCount} files`);
    console.log(`   Total: ${AUDIO_CONTENT.length} files\n`);

    if (failCount === 0) {
      console.log('🎉 All audio files generated successfully!');
    }

  } catch (error) {
    console.error('❌ Fatal error:', error.message);
    process.exit(1);
  }
}

// Run the script
main().catch(error => {
  console.error('❌ Unexpected error:', error);
  process.exit(1);
});
