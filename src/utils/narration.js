// ──────────────────────────────────────────────────
// Narration Scripts — Exact Screen Text Match
// ──────────────────────────────────────────────────

import { say, ask, cheer, emphasize, think, celebrate, instruct, pause } from './audio';

// ─── INTRO SCREEN ────────────────────────────────
export function introNarration() {
  return [
    celebrate("Welcome to Comparing Numbers! Get ready for a fun adventure with numbers!"),
    cheer("Join Alex on a journey to compare numbers 0 to 200 through stories, simulations, and fun games!"),
    ask("Ready for a comparing adventure?"),
  ];
}

// ─── WONDER PHASE ────────────────────────────────
export function wonderNarration() {
  return [
    think("Hmm, I wonder..."),
    ask("If you had a jar full of stickers, how would you know which jar has more?"),
    cheer("What if there's a magical trick using place value?"),
  ];
}

// ─── STORY PHASE ─────────────────────────────────

export function getStoryNarration(slideIndex) {
  switch (slideIndex) {
    case 0:
      return [
        say("Alex has one hundred and twenty-six stickers. John has eighty-nine stickers."),
        ask("Who has more? To find out, we need to compare the numbers!"),
      ];
    case 1:
      return [
        instruct("Let us look at the place value chart. We always compare the hundreds first."),
        emphasize("Alex has one hundred. John has zero hundreds."),
        say("One is more than zero, so one hundred and twenty-six is greater than eighty-nine."),
      ];
    case 2:
      return [
        celebrate("We write it like this — one hundred and twenty-six, greater than, eighty-nine!"),
        say("See the symbol? It looks like the mouth of a hungry alligator!"),
        emphasize("The open side always eats the bigger number. Remember that!"),
      ];
    case 3:
      return [
        say("We can also say it the other way. Eighty-nine is less than one hundred and twenty-six."),
        instruct("The pointed tip always points to the smaller number."),
      ];
    case 4:
      return [
        say("When two numbers are exactly the same, we use the equals sign."),
        emphasize("One hundred equals one hundred. They are the same!"),
      ];
    default:
      return [];
  }
}

// ─── SIMULATE PHASE ──────────────────────────────

export function simulateIntro() {
  return [
    say("Let's simulate comparing numbers!"),
    instruct("Use the stations to practice different ways to compare."),
    ask("Are you ready to explore?"),
  ];
}

export function simulateStation1Intro() {
  return [
    say("Station One! Let's use place value charts."),
    instruct("Compare the hundreds, tens, and ones."),
    ask("Which number is greater?"),
  ];
}

export function simulateStation2Intro() {
  return [
    say("Station Two! Let's use the number line."),
    instruct("Place the numbers on the number line."),
    say("The number on the right is always greater."),
  ];
}

export function simulateStation3Intro() {
  return [
    say("Station Three! Write the comparison sentence."),
    instruct("Use the symbols: greater than, less than, or equals."),
    ask("Can you complete the sentence?"),
  ];
}

export function simulateStationComplete() {
  return [
    celebrate("Excellent work at this station!"),
    cheer("You're doing great!"),
  ];
}

export function simulateAllComplete() {
  return [
    celebrate("Amazing! You completed all stations!"),
    celebrate("You're a comparing numbers master!"),
    cheer("Fantastic job!"),
  ];
}

// ─── PLAY PHASE ──────────────────────────────────

export function playIntro() {
  return [
    say("Now it's time to play!"),
    cheer("Let's test your comparing skills in fun game worlds!"),
    ask("Are you ready to play?"),
  ];
}

export function playQuestionNarration(questionText) {
  return [
    ask(questionText),
  ];
}

export function playCorrectAnswer() {
  return [
    celebrate("That's correct! Amazing work!"),
    cheer("You're doing wonderfully!"),
  ];
}

export function playIncorrectAnswer() {
  return [
    think("Hmm, let's think about this carefully."),
    instruct("Remember to compare the place values!"),
    ask("Would you like to try again?"),
  ];
}

export function playStreakMilestone(streakCount) {
  return [
    celebrate(`You have a ${streakCount} question streak!`),
    cheer("Keep up the amazing work!"),
  ];
}

export function playWorldComplete() {
  return [
    celebrate("You completed this game world!"),
    cheer("You earned points for your amazing work!"),
  ];
}

export function playAllWorlds() {
  return [
    celebrate("Incredible! You completed all three game worlds!"),
    celebrate("You are a comparing numbers champion!"),
    cheer("You did it!"),
  ];
}

// ─── REFLECT PHASE ───────────────────────────────

export function reflectNarration(xp) {
  return [
    celebrate("Amazing work! You're a math champion!"),
    say(`You've earned ${xp} experience points today!`),
    cheer("Excellent work! You learned so much today!"),
  ];
}

export function reflectQuestion1() {
  return [
    ask("What was your favorite way to compare numbers today?"),
  ];
}

export function reflectQuestion2() {
  return [
    ask("Can you make up your own comparing problem?"),
  ];
}

// ─── BADGE ACHIEVEMENTS ──────────────────────────

export function badgeUnlocked(badgeName, description) {
  return [
    celebrate(`You earned the ${badgeName} badge!`),
    cheer(description),
  ];
}

export function problemSpotterBadge() {
  return [
    celebrate("You earned the Problem Spotter badge!"),
    cheer("You know exactly how to compare numbers!"),
  ];
}

export function modelBuilderBadge() {
  return [
    celebrate("Model Builder badge unlocked!"),
    cheer("You can use place value like a pro!"),
  ];
}

export function comparingChampionBadge() {
  return [
    celebrate("Comparing Champion! You are amazing at comparing numbers!"),
    cheer("You're incredible!"),
  ];
}

export function perfectRoundBadge() {
  return [
    celebrate("Perfect Round badge! Ten out of ten! You are a superstar!"),
    cheer("You did it!"),
  ];
}

export function streakLegendBadge() {
  return [
    celebrate("Streak Legend! Ten in a row! You are on fire!"),
    cheer("Unstoppable!"),
  ];
}

export function fullChampionBadge() {
  return [
    celebrate("Full Champion! You finished the whole lesson! You are a Comparing Master!"),
    cheer("You achieved it all!"),
  ];
}

export function numberNinjaExplorerBadge() {
  return [
    celebrate("Number Ninja Explorer! You explored every world! Amazing work!"),
    cheer("Fantastic job!"),
  ];
}

export function boundAndStoryLinkBadge() {
  return [
    celebrate("Bound and Story Link badge! You solved it all by yourself! Brilliant!"),
    cheer("You did amazing!"),
  ];
}

// ─── ENCOURAGEMENT & FEEDBACK ────────────────────

export function encouragementWonderful() {
  return [
    celebrate("Wonderful! That's exactly right!"),
  ];
}

export function encouragementTryAgain() {
  return [
    think("Let's try again! Read the problem carefully."),
  ];
}

export function encouragementAlmostThere() {
  return [
    think("Almost there! Think about what we need to compare."),
  ];
}

export function encouragementThinkAbout() {
  return [
    think("Hmm... look at the place value. It will help you!"),
  ];
}
