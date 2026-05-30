/**
 * clean_audio.js — Remove orphaned .mp3 files from public/assets/audio/
 *
 * Usage:
 *   node scripts/clean_audio.js
 *
 * Reads audioMap.js to determine which files are still referenced,
 * then deletes any .mp3 in public/assets/audio/ that is no longer in the map.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

async function main() {
  const audioDir = path.join(ROOT, 'public', 'assets', 'audio');
  const mapPath  = path.join(ROOT, 'src', 'utils', 'audioMap.js');

  if (!fs.existsSync(mapPath)) {
    console.error('❌  audioMap.js not found. Run generate_audio.js first.');
    process.exit(1);
  }

  // Dynamically import the map (ES module)
  const { audioMap } = await import(pathToFileURL(mapPath).href);

  // Build a set of referenced filenames
  const referenced = new Set(
    Object.values(audioMap).map((p) => path.basename(p))
  );

  if (!fs.existsSync(audioDir)) {
    console.log('ℹ️  Audio directory does not exist — nothing to clean.');
    return;
  }

  const files = fs.readdirSync(audioDir).filter((f) => f.endsWith('.mp3'));
  let removed = 0;

  for (const file of files) {
    if (!referenced.has(file)) {
      fs.unlinkSync(path.join(audioDir, file));
      console.log(`  🗑  Removed orphan: ${file}`);
      removed++;
    }
  }

  console.log(`\n✅  Cleanup complete. Removed ${removed} orphaned file(s).`);
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
