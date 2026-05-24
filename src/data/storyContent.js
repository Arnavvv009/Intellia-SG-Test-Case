/**
 * Story Content for Lesson 1.4: Comparing Numbers
 * Defines panels and narration scripts for Phase 2.
 */

export const storyContent = {
  panels: [
    {
      id: 1,
      title: "Meet the Stickers!",
      text: "Wei Ming has 126 stickers. Priya has 89 stickers. Who has more? To find out, we need to COMPARE the numbers!",
      visual: "characters_stickers",
      narration: [
        { text: "Wei Ming has one hundred and twenty-six stickers. Priya has eighty-nine stickers.", style: 'statement' },
        { text: "Who has more? To find out, we need to compare the numbers!", style: 'question' }
      ]
    },
    {
      id: 2,
      title: "Check the Place Value",
      text: "Let us look at the place value chart. We always compare the hundreds first. Wei Ming has 1 hundred. Priya has 0 hundreds.",
      visual: "place_value_chart_compare",
      narration: [
        { text: "Let us look at the place value chart. We always compare the hundreds first.", style: 'instruction' },
        { text: "Wei Ming has one hundred. Priya has zero hundreds.", style: 'emphasis' },
        { text: "One is more than zero, so one hundred and twenty-six is greater than eighty-nine.", style: 'statement' }
      ]
    },
    {
      id: 3,
      title: "The Greater Than Symbol",
      text: "We write it like this: 126 > 89. The big open side of the symbol always points to the bigger number—just like a hungry alligator!",
      visual: "alligator_greater",
      narration: [
        { text: "We write it like this — one hundred and twenty-six, greater than, eighty-nine!", style: 'celebration' },
        { text: "See the symbol? It looks like the mouth of a hungry alligator!", style: 'statement' },
        { text: "The open side always eats the bigger number. Remember that!", style: 'emphasis' }
      ]
    },
    {
      id: 4,
      title: "The Less Than Symbol",
      text: "We can also say it the other way: 89 < 126. The pointed side always points to the smaller number.",
      visual: "alligator_less",
      narration: [
        { text: "We can also say it the other way. Eighty-nine is less than one hundred and twenty-six.", style: 'statement' },
        { text: "The pointed tip always points to the smaller number.", style: 'instruction' }
      ]
    },
    {
      id: 5,
      title: "Equal Numbers",
      text: "When two numbers are exactly the same, we use the equals sign. 100 = 100. They are the same!",
      visual: "equals_sign",
      narration: [
        { text: "When two numbers are exactly the same, we use the equals sign.", style: 'statement' },
        { text: "One hundred equals one hundred. They are the same!", style: 'emphasis' }
      ]
    }
  ]
};
