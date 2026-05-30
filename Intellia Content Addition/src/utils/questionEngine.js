/**
 * Question Generation Engine
 * Generates 100 unique questions across 3 worlds
 * Each world has a specific difficulty range
 */

// Seeded PRNG (Mulberry32)
function mulberry32(a) {
  return function() {
    var t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Convert number to word (e.g., 27 => "twenty-seven")
function numberToWords(n) {
  const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  const teens = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  if (n < 10) return ones[n];
  if (n < 20) return teens[n - 10];
  if (n < 100) {
    const t = Math.floor(n / 10);
    const o = n % 10;
    return o === 0 ? tens[t] : tens[t] + '-' + ones[o];
  }
  return n.toString();
}

// Generate distractors based on common mistakes
function generateDistracters(correct) {
  const distractors = new Set();
  
  // Off-by-one
  if (correct > 0) distractors.add(correct - 1);
  distractors.add(correct + 1);
  
  // Random wrong answers in range
  while (distractors.size < 3) {
    const distractor = Math.floor(Math.random() * 100);
    if (distractor !== correct) {
      distractors.add(distractor);
    }
  }
  
  return Array.from(distractors).slice(0, 3);
}

// Generate World 1 pool (2-digit + 1-digit with regrouping)
function generateWorld1Pool() {
  const pool = [];
  for (let a = 10; a <= 90; a += 1) {
    for (let b = 1; b <= 9; b += 1) {
      const ones = (a % 10) + b;
      const sum = a + b;
      // Must have regrouping (ones >= 10) and sum <= 99
      if (ones >= 10 && sum <= 99) {
        const correct = sum;
        const distractors = generateDistracters(correct);
        pool.push({
          id: `w1_${a}_${b}`,
          world: 'world1',
          type: 'mcq',
          operandA: a,
          operandB: b,
          answer: correct,
          distractors: distractors.sort(() => Math.random() - 0.5),
          question: `What is ${a} + ${b}?`,
          question_voice: `What is ${numberToWords(a)} plus ${numberToWords(b)}?`,
          explanation: `${a} + ${b} = ${correct}. When we add the ones (${a % 10} + ${b}), we get ${ones}, so we regroup 1 ten.`,
          carry: true,
        });
      }
    }
  }
  return pool;
}

// Generate World 2 pool (2-digit + 2-digit with regrouping)
function generateWorld2Pool() {
  const pool = [];
  for (let a = 10; a <= 90; a += 2) {
    for (let b = 10; b <= 90; b += 2) {
      const ones = (a % 10) + (b % 10);
      const sum = a + b;
      // Must have regrouping and sum <= 100
      if (ones >= 10 && sum <= 100) {
        const correct = sum;
        const distractors = generateDistracters(correct);
        pool.push({
          id: `w2_${a}_${b}`,
          world: 'world2',
          type: 'mcq',
          operandA: a,
          operandB: b,
          answer: correct,
          distractors: distractors.sort(() => Math.random() - 0.5),
          question: `What is ${a} + ${b}?`,
          question_voice: `What is ${numberToWords(a)} plus ${numberToWords(b)}?`,
          explanation: `${a} + ${b} = ${correct}. We add ones first, then tens with the carry.`,
          carry: true,
        });
      }
    }
  }
  return pool;
}

// Generate World 3 pool (mixed challenges)
function generateWorld3Pool() {
  const pool = [];
  const pairs = [
    { a: 37, b: 28, type: 'mcq' },
    { a: 46, b: 37, type: 'mcq' },
    { a: 58, b: 24, type: 'tf' },
    { a: 67, b: 15, type: 'tf' },
    { a: 39, b: 25, type: 'mcq' },
    { a: 75, b: 18, type: 'mcq' },
    { a: 48, b: 33, type: 'tf' },
    { a: 62, b: 29, type: 'mcq' },
    { a: 56, b: 17, type: 'tf' },
    { a: 84, b: 9, type: 'mcq' },
    { a: 71, b: 14, type: 'tf' },
    { a: 45, b: 38, type: 'mcq' },
    { a: 63, b: 28, type: 'tf' },
    { a: 52, b: 31, type: 'mcq' },
    { a: 77, b: 15, type: 'tf' },
    { a: 38, b: 24, type: 'mcq' },
    { a: 55, b: 27, type: 'tf' },
    { a: 89, b: 8, type: 'mcq' },
    { a: 42, b: 19, type: 'tf' },
  ];

  pairs.forEach((pair, idx) => {
    const correct = pair.a + pair.b;
    if (pair.type === 'mcq') {
      const distractors = generateDistracters(correct);
      pool.push({
        id: `w3_${idx}`,
        world: 'world3',
        type: 'mcq',
        operandA: pair.a,
        operandB: pair.b,
        answer: correct,
        distractors: distractors.sort(() => Math.random() - 0.5),
        question: `What is ${pair.a} + ${pair.b}?`,
        question_voice: `What is ${numberToWords(pair.a)} plus ${numberToWords(pair.b)}?`,
        explanation: `${pair.a} + ${pair.b} = ${correct}.`,
        carry: true,
      });
    } else if (pair.type === 'tf') {
      const wrongAnswer = correct + (Math.random() > 0.5 ? 1 : -1);
      pool.push({
        id: `w3_${idx}`,
        world: 'world3',
        type: 'tf',
        operandA: pair.a,
        operandB: pair.b,
        answer: correct,
        question: `${pair.a} + ${pair.b} = ${correct}. Is this correct?`,
        question_voice: `${numberToWords(pair.a)} plus ${numberToWords(pair.b)} equals ${numberToWords(correct)}. Is this correct?`,
        explanation: correct === (pair.a + pair.b) ? 'Yes, that\'s correct!' : `No, ${pair.a} + ${pair.b} = ${correct}.`,
        carry: true,
      });
    }
  });

  return pool;
}

// Question pools (generated once)
let POOLS = {
  world1: generateWorld1Pool(),
  world2: generateWorld2Pool(),
  world3: generateWorld3Pool(),
};

export function initializeQuestionEngine() {
  console.log(`Question engine initialized: W1=${POOLS.world1.length} W2=${POOLS.world2.length} W3=${POOLS.world3.length}`);
  console.log(`Total unique questions: ${POOLS.world1.length + POOLS.world2.length + POOLS.world3.length}`);
}

export function generateSessionQuestions(worldId, sessionSeed) {
  const pool = POOLS[worldId] || POOLS.world1;
  const rng = mulberry32(hashCode(sessionSeed));
  
  // Fisher-Yates shuffle with seeded RNG
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled.slice(0, 8);
}

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

export function getQuestionPool(worldId) {
  return POOLS[worldId] || [];
}

export function getTotalQuestionCount() {
  return POOLS.world1.length + POOLS.world2.length + POOLS.world3.length;
}
