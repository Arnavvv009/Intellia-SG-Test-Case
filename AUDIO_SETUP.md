## 🎤 Audio Generation Setup Guide

This document explains how to set up and use the audio generation system with ElevenLabs TTS voice ID: `Xb7hH8MSUJpSbSDYk0k2`

### ✅ Quick Start: Audio Works Now!

**Your app already has working audio!** It uses the browser's built-in Web Speech API as a fallback.

```bash
npm run dev
```

You should hear narration immediately with the browser's native voice.

### Step 1: Set Up Your ElevenLabs API Key

#### Option A: Using Environment Variable (Recommended for Development)

```bash
# On Windows (PowerShell)
$env:VITE_ELEVENLABS_API_KEY = "your_api_key_here"

# On Windows (Command Prompt)
set VITE_ELEVENLABS_API_KEY=your_api_key_here

# On macOS/Linux
export VITE_ELEVENLABS_API_KEY=your_api_key_here
```

#### Option B: Using .env File

Create a `.env` file in the project root:

```bash
VITE_ELEVENLABS_API_KEY=your_api_key_here
```

**Important**: Never commit `.env` to version control. Add it to `.gitignore`:

```bash
echo ".env" >> .gitignore
```

### Step 2: Generate Audio Files

Run the audio generation script:

```bash
node scripts/generateAudio.js
```

This script will:
- ✅ Create the `/public/assets/audio/` directory if it doesn't exist
- 🎤 Generate MP3 files for all narration using voice ID `Xb7hH8MSUJpSbSDYk0k2`
- 📁 Skip files that already exist
- 💾 Apply specific voice settings for each narration style (celebration, encouragement, etc.)

**Expected Output:**
```
🎤 ElevenLabs Audio Generation Script
Voice ID: Xb7hH8MSUJpSbSDYk0k2
Output Directory: /path/to/project/public/assets/audio

[1/24] 🎵 Generating: welcome.mp3... ✅
[2/24] 🎵 Generating: intro_journey.mp3... ✅
...
✅ Generation Complete!
   Generated: 24 files
   Failed: 0 files
   Total: 24 files

🎉 All audio files generated successfully!
```

### Step 3: Running the Application

```bash
npm run dev
```

The application will:
1. 🎵 Load pre-generated audio files from `/public/assets/audio/`
2. 🔊 Play narration using the pre-cached audio
3. 📡 Fall back to on-demand TTS if any text isn't in the pre-generated map
4. 🗣️ Use Web Speech API if all else fails

### Voice Settings

The audio is generated with optimized settings for different narration styles:

| Style | Stability | Similarity | Use Case |
|-------|-----------|-----------|----------|
| **celebration** | 0.20 | 0.75 | Positive feedback, achievements |
| **encouragement** | 0.22 | 0.80 | Motivation, suggestions |
| **question** | 0.25 | 0.75 | Questions, prompts |
| **emphasis** | 0.22 | 0.78 | Important points |
| **thinking** | 0.28 | 0.70 | Thoughtful statements |
| **statement** | 0.25 | 0.75 | Regular narration |
| **instruction** | 0.25 | 0.75 | Directions, guidelines |

### Troubleshooting

#### No Sound at All?

**First, check if Web Speech API fallback is working:**

1. Open your browser console (F12)
2. Run this command:
   ```javascript
   window.testAudioPlayback?.()
   ```
3. You should hear a test audio with "Welcome to Comparing Numbers..."
4. Check console for logs starting with `[Audio]`

**If you still don't hear anything:**

- Check browser volume isn't muted
- Try a different browser (some browsers have restricted audio)
- Check console for error messages

```bash
# Check that the environment variable is set
echo $VITE_ELEVENLABS_API_KEY  # macOS/Linux
echo %VITE_ELEVENLABS_API_KEY%  # Windows Command Prompt
$env:VITE_ELEVENLABS_API_KEY    # Windows PowerShell
```

If empty, set it again (see Step 1).

#### "API error: 401" or "Invalid API Key"

- Verify your API key is correct on https://elevenlabs.io
- Ensure there are no extra spaces in your API key
- Check your account has API credits remaining

#### "Rate limit exceeded"

The script includes a 500ms delay between API calls. If you still hit rate limits:
- Wait a few minutes before retrying
- Contact ElevenLabs support for higher limits

#### Audio Files Not Generating

1. Ensure `/public/assets/audio/` directory is writable
2. Check internet connection
3. Verify API key has available credits
4. Run script with debug output: `node scripts/generateAudio.js 2>&1 | tee debug.log`

### File Structure

After running the script, your audio files will be organized as:

```
public/
├── assets/
│   └── audio/
│       ├── welcome.mp3
│       ├── intro_journey.mp3
│       ├── story_stickers_intro.mp3
│       ├── feedback_correct.mp3
│       ├── feedback_incorrect.mp3
│       └── ... (24 total files)
```

### Adding New Audio

To add more audio files:

1. Add the text and filename to `AUDIO_CONTENT` in `scripts/generateAudio.js`
2. Add mapping to `src/utils/audioMap.js`
3. Run `node scripts/generateAudio.js` again

### Voice ID Information

**Current Voice ID:** `Xb7hH8MSUJpSbSDYk0k2`

To use a different voice:
1. Find your desired voice ID on https://elevenlabs.io/voice-lab
2. Update `VOICE_ID` in `scripts/generateAudio.js`
3. Update `ELEVENLABS_VOICE_ID` in `src/utils/audio.js`
4. Re-generate audio files

### API Costs

- ElevenLabs charges per character generated
- Pre-generated audio files minimize API calls after initial setup
- Use free tier to test, upgrade for production use

For pricing details: https://elevenlabs.io/pricing

### Support

- **ElevenLabs Help:** https://help.elevenlabs.io
- **Project Documentation:** See `src/utils/audio.js` for inline comments
