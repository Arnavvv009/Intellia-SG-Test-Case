import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config({ path: '.env.local' });

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const apiKey = process.env.VITE_ELEVENLABS_API_KEY;
const voiceId = 'Xb7hH8MSUJpSbSDYk0k2'; // Custom voice from voice lab
const audioDir = path.join(__dirname, '../public/assets/audio');

if (!fs.existsSync(audioDir)) {
    fs.mkdirSync(audioDir, { recursive: true });
}

// Map styles to elevenlabs settings
const getElevenLabsSettings = (style) => {
    switch (style) {
        case 'celebration': return { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true };
        case 'encouragement': return { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true };
        case 'question': return { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true };
        case 'emphasis': return { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true };
        case 'thinking': return { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true };
        default: return { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true };
    }
};

const phrases = [
    // Intro Screen
    { text: "Welcome to Comparing Numbers! Get ready for a fun adventure with numbers!", style: 'celebration' },
    { text: "Join Alex on a journey to compare numbers 0 to 200 through stories, simulations, and fun games!", style: 'encouragement' },
    { text: "Ready for a comparing adventure?", style: 'question' },
    
    // Wonder Phase
    { text: "Hmm, I wonder...", style: 'thinking' },
    { text: "If you had a jar full of stickers, how would you know which jar has more?", style: 'question' },
    { text: "What if there's a magical trick using place value?", style: 'encouragement' },
    
    // Story Phase
    { text: "Emma has one hundred and twenty-six stickers. Lucas has eighty-nine stickers.", style: 'statement' },
    { text: "Who has more? To find out, we need to compare the numbers!", style: 'question' },
    { text: "Let us look at the place value chart. We always compare the hundreds first.", style: 'instruction' },
    { text: "Emma has one hundred. Lucas has zero hundreds.", style: 'emphasis' },
    { text: "One is more than zero, so one hundred and twenty-six is greater than eighty-nine.", style: 'statement' },
    { text: "We write it like this — one hundred and twenty-six, greater than, eighty-nine!", style: 'celebration' },
    { text: "See the symbol? It looks like the mouth of a hungry alligator!", style: 'statement' },
    { text: "The open side always eats the bigger number. Remember that!", style: 'emphasis' },
    { text: "We can also say it the other way. Eighty-nine is less than one hundred and twenty-six.", style: 'statement' },
    { text: "The pointed tip always points to the smaller number.", style: 'instruction' },
    { text: "When two numbers are exactly the same, we use the equals sign.", style: 'statement' },
    { text: "One hundred equals one hundred. They are the same!", style: 'emphasis' },
    
    // Simulate Phase
    { text: "Let's simulate comparing numbers!", style: 'statement' },
    { text: "Use the stations to practice different ways to compare.", style: 'instruction' },
    { text: "Are you ready to explore?", style: 'question' },
    { text: "Station One! Let's use place value charts.", style: 'statement' },
    { text: "Compare the hundreds, tens, and ones.", style: 'instruction' },
    { text: "Which number is greater?", style: 'question' },
    { text: "Station Two! Let's use the number line.", style: 'statement' },
    { text: "Place the numbers on the number line.", style: 'instruction' },
    { text: "The number on the right is always greater.", style: 'statement' },
    { text: "Station Three! Write the comparison sentence.", style: 'statement' },
    { text: "Use the symbols: greater than, less than, or equals.", style: 'instruction' },
    { text: "Can you complete the sentence?", style: 'question' },
    { text: "Excellent work at this station!", style: 'celebration' },
    { text: "You're doing great!", style: 'cheer' },
    { text: "Amazing! You completed all stations!", style: 'celebration' },
    { text: "You're a comparing numbers master!", style: 'celebration' },
    { text: "Fantastic job!", style: 'encouragement' },
    
    // Play Phase
    { text: "Now it's time to play!", style: 'statement' },
    { text: "Let's test your comparing skills in fun game worlds!", style: 'encouragement' },
    { text: "Are you ready to play?", style: 'question' },
    { text: "That's correct! Amazing work!", style: 'celebration' },
    { text: "You're doing wonderfully!", style: 'encouragement' },
    { text: "Hmm, let's think about this carefully.", style: 'thinking' },
    { text: "Remember to compare the place values!", style: 'instruction' },
    { text: "Would you like to try again?", style: 'question' },
    { text: "You completed this game world!", style: 'celebration' },
    { text: "You earned points for your amazing work!", style: 'encouragement' },
    { text: "Incredible! You completed all three game worlds!", style: 'celebration' },
    { text: "You are a comparing numbers champion!", style: 'celebration' },
    { text: "You did it!", style: 'cheer' },
    
    // Reflect Phase
    { text: "Amazing work! You're a math champion!", style: 'celebration' },
    { text: "You've earned experience points today!", style: 'encouragement' },
    { text: "Excellent work! You learned so much today!", style: 'encouragement' },
    { text: "What was your favorite way to compare numbers today?", style: 'question' },
    { text: "Can you make up your own comparing problem?", style: 'question' },
    
    // Badge Achievements
    { text: "You earned the Problem Spotter badge!", style: 'celebration' },
    { text: "You know exactly how to compare numbers!", style: 'encouragement' },
    { text: "Model Builder badge unlocked!", style: 'celebration' },
    { text: "You can use place value like a pro!", style: 'encouragement' },
    { text: "Comparing Champion! You are amazing at comparing numbers!", style: 'celebration' },
    { text: "You're incredible!", style: 'celebration' },
    { text: "Perfect Round badge! Ten out of ten! You are a superstar!", style: 'celebration' },
    { text: "Streak Legend! Ten in a row! You are on fire!", style: 'celebration' },
    { text: "Full Champion! You finished the whole lesson! You are a Comparing Master!", style: 'celebration' },
    { text: "Number Ninja Explorer! You explored every world! Amazing work!", style: 'celebration' },
    { text: "Bound and Story Link badge! You solved it all by yourself! Brilliant!", style: 'celebration' },
    
    // Encouragement
    { text: "Wonderful! That's exactly right!", style: 'celebration' },
    { text: "Let's try again! Read the problem carefully.", style: 'thinking' },
    { text: "Almost there! Think about what we need to compare.", style: 'thinking' },
    { text: "Hmm... look at the place value. It will help you!", style: 'thinking' },
];

async function generate() {
    const mapData = {};

    for (let i = 0; i < phrases.length; i++) {
        const { text, style } = phrases[i];
        const safeName = text.toLowerCase().replace(/[^a-z0-9]/g, '_').substring(0, 50);
        const filename = `audio_${safeName}_${i}.mp3`;
        const filepath = path.join(audioDir, filename);

        mapData[text] = `/assets/audio/${filename}`;

        if (fs.existsSync(filepath)) {
            console.log(`Skipping (already exists): ${filename}`);
            continue;
        }

        console.log(`Generating: ${filename}`);

        const settings = getElevenLabsSettings(style);

        try {
            const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'xi-api-key': apiKey
                },
                body: JSON.stringify({
                    text,
                    model_id: 'eleven_multilingual_v2',
                    voice_settings: settings
                })
            });

            if (!res.ok) {
                console.error(`Error generating ${filename}:`, res.status, res.statusText);
                continue;
            }

            const audioBuffer = await res.arrayBuffer();
            fs.writeFileSync(filepath, Buffer.from(audioBuffer));
            console.log(`✓ Generated: ${filename}`);

        } catch (error) {
            console.error(`Failed to generate ${filename}:`, error.message);
        }
    }

    // Write the audioMap file
    const mapContent = `export const audioMap = ${JSON.stringify(mapData, null, 2)};`;
    fs.writeFileSync(path.join(__dirname, '../src/utils/audioMap.js'), mapContent);
    console.log(`✓ Updated audioMap.js with ${Object.keys(mapData).length} entries`);
}

generate().catch(console.error);
