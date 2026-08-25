/**
 * Simulate Problems Data
 * Pre-set problems for simulation stations
 */

export const SIMULATION_PROBLEMS = {
  stationA: [
    { total: 10, description: 'Fill all 10 ones to make a ten' },
  ],
  stationB: [
    { num1: 45, num2: 23 },
    { num1: 78, num2: 87 },
    { num1: 52, num2: 52 },
  ],
  stationC: [
    { a: 46, b: 37 },
    { a: 58, b: 24 },
    { a: 67, b: 15 },
  ],
  stationD: [
    { a: 27, b: 35, answer: 62, correct: true },
    { a: 46, b: 37, answer: 82, correct: true },
    { a: 58, b: 24, answer: 81, correct: false },
  ],
};
