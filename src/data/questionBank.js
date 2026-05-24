/**
 * Question Bank for Lesson 1.4: Comparing Numbers (>, <, =)
 * Includes 100 randomized questions across 10 types as per TRD.
 */

const characterNames = ["Wei Ming", "Priya", "Ahmad", "Siti", "Raju", "Jun", "Xiao Ling", "Ryan", "Nadia", "Arjun"];
const objects = ["stickers", "stamps", "marbles", "pages", "points", "steps", "bookmarks", "erasers"];

// Helper to get random item
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Helper to generate a question object
const createQ = (id, type, world, diff, numA, numB, text, visual, extra = {}) => {
  const correctSymbol = numA > numB ? ">" : numA < numB ? "<" : "=";
  return {
    id,
    type,
    world,
    difficulty: diff,
    numA,
    numB,
    correctSymbol,
    questionText: text,
    visual,
    options: [">", "<", "="],
    ...extra,
    correctAnswer: correctSymbol,
  };
};

const questions = [];

// Q1: Symbol selection (2-digit vs 2-digit) - 10 questions
for (let i = 0; i < 10; i++) {
  const a = Math.floor(Math.random() * 90) + 10;
  const b = Math.floor(Math.random() * 90) + 10;
  questions.push(createQ(`Q1_${i}`, 'symbol_2digit_2digit', 0, i < 5 ? 1 : i < 8 ? 2 : 3, a, b, `Which symbol goes between ${a} and ${b}?`, 'sentence'));
}

// Q2: Symbol selection (2-digit vs 3-digit) - 10 questions
for (let i = 0; i < 10; i++) {
  const a = Math.floor(Math.random() * 90) + 10;
  const b = Math.floor(Math.random() * 101) + 100;
  questions.push(createQ(`Q2_${i}`, 'symbol_2digit_3digit', 2, i < 4 ? 1 : i < 8 ? 2 : 3, a, b, `Which symbol goes between ${a} and ${b}?`, 'chart'));
}

// Q3: Symbol selection (3-digit vs 3-digit) - 10 questions
for (let i = 0; i < 10; i++) {
  const a = Math.floor(Math.random() * 101) + 100;
  const b = Math.floor(Math.random() * 101) + 100;
  questions.push(createQ(`Q3_${i}`, 'symbol_3digit_3digit', 4, i < 3 ? 1 : i < 7 ? 2 : 3, a, b, `Which symbol goes between ${a} and ${b}?`, 'blocks'));
}

// Q4: Equal numbers identification - 10 questions
for (let i = 0; i < 10; i++) {
  const a = Math.floor(Math.random() * 191) + 10;
  questions.push(createQ(`Q4_${i}`, 'equal_numbers', 0, 1, a, a, `Are these numbers the same? ${a} ___ ${a}`, 'sentence'));
}

// Q5: Missing number (fill the blank) - 10 questions
for (let i = 0; i < 10; i++) {
  const a = Math.floor(Math.random() * 191) + 10;
  const symbol = Math.random() > 0.5 ? ">" : "<";
  const text = symbol === ">" ? `Pick a number that is GREATER than ${a}.` : `Pick a number that is LESS than ${a}.`;
  const correct = symbol === ">" ? a + 5 : a - 5;
  const distractors = [a, symbol === ">" ? a - 3 : a + 3, symbol === ">" ? a - 10 : a + 10];
  questions.push({
    id: `Q5_${i}`,
    type: 'missing_number',
    world: 7,
    difficulty: 2,
    numA: a,
    correctSymbol: symbol,
    questionText: text,
    visual: 'sentence',
    options: [correct, ...distractors].sort(() => Math.random() - 0.5),
    correctAnswer: correct
  });
}

// Q6: Word problem - 10 questions
for (let i = 0; i < 10; i++) {
  const charA = randomItem(characterNames);
  const charB = randomItem(characterNames.filter(n => n !== charA));
  const obj = randomItem(objects);
  const a = Math.floor(Math.random() * 101) + 100;
  const b = Math.floor(Math.random() * 91) + 10;
  const text = `${charA} has ${a} ${obj}. ${charB} has ${b} ${obj}. Who has more?`;
  questions.push(createQ(`Q6_${i}`, 'word_problem', 8, 2, a, b, text, 'picture', { characterA: charA, characterB: charB, objectName: obj, verb: 'has' }));
}

// Q7: True/False - 10 questions
for (let i = 0; i < 10; i++) {
  const a = Math.floor(Math.random() * 200) + 1;
  const b = Math.floor(Math.random() * 200) + 1;
  const randSym = Math.random() > 0.5 ? ">" : "<";
  const isCorrect = (randSym === ">" && a > b) || (randSym === "<" && a < b);
  questions.push({
    id: `Q7_${i}`,
    type: 'true_false',
    world: 0,
    difficulty: 1,
    numA: a,
    numB: b,
    correctSymbol: randSym,
    questionText: `True or False? ${a} ${randSym} ${b}`,
    visual: 'trueFalse',
    options: ["True", "False"],
    correctAnswer: isCorrect ? "True" : "False"
  });
}

// Q8: Greatest/Smallest from a set - 10 questions
for (let i = 0; i < 10; i++) {
  const set = Array.from({length: 4}, () => Math.floor(Math.random() * 191) + 10);
  const findGreatest = Math.random() > 0.5;
  const target = findGreatest ? Math.max(...set) : Math.min(...set);
  questions.push({
    id: `Q8_${i}`,
    type: 'greatest_smallest',
    world: 5,
    difficulty: 3,
    set: set,
    targetType: findGreatest ? 'greatest' : 'smallest',
    questionText: `Which is the ${findGreatest ? 'GREATEST' : 'SMALLEST'} number?`,
    visual: 'sentence',
    options: set,
    correctAnswer: target
  });
}

// Q9: Place value reasoning - 10 questions
for (let i = 0; i < 10; i++) {
  const a = 145 + i;
  const b = 150 + i;
  questions.push(createQ(`Q9_${i}`, 'place_value_reason', 6, 2, a, b, `Both have 1 hundred. Compare the tens: ${a} ___ ${b}`, 'chart'));
}

// Q10: Comparison chain - 10 questions
for (let i = 0; i < 10; i++) {
  const a = 50 + i;
  const b = 100 + i;
  const c = 150 + i;
  questions.push({
    id: `Q10_${i}`,
    type: 'comparison_chain',
    world: 9,
    difficulty: 3,
    nums: [a, b, c],
    questionText: `Put these in order: ${a} < ${b} < ${c}. Is this correct?`,
    visual: 'sentence',
    options: ["Yes", "No"],
    correctAnswer: "Yes"
  });
}

export const questionBank = questions;
