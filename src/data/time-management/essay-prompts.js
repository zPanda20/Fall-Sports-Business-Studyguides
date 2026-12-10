// Practice prompts for the self-reflection essay (about 10 lines about yourself, using the subjects studied).
// The instructor has not shared the real prompt, so these are written for this app. Marks = self-marking points only.

const note = 'Practice prompt written for this guide. The real exam prompt has not been shared. Aim for about 10 lines.';

export const essayPrompts = [
  {
    id: 'r1',
    kind: 'essay',
    marks: 5,
    note,
    q: 'Write about 10 lines about yourself. Describe your behavioral style and one talent, and explain how they affect the way you work with other people.',
    answer: [
      'Say which style (red, yellow, green or blue) you believe is strongest and why, using the two parameters: how you decide (thought or feelings) and where your energy comes from (extroverted or introverted).',
      'Name one talent and give a short example of when you used it.',
      'Explain the effect on teamwork: how your style helps others and where it can cause friction. Mention the typical problem of your style honestly.',
      'Close with one thing you will do to adapt your style when working with someone different from you.',
    ],
    marking: [
      'Names a behavioral style and links it to thought or feelings and extroverted or introverted.',
      'Names one talent with a real example.',
      'Explains how both affect working with others.',
      'Admits a weakness or typical problem.',
      'Ends with a specific action for adapting to others.',
    ],
  },
  {
    id: 'r2',
    kind: 'essay',
    marks: 4,
    note,
    q: 'Write about 10 lines on a moment when you gave your all and a period when your motivation faded. Use motivational levers to explain the difference.',
    answer: [
      'Describe the high moment in two or three lines and name the lever that was active (theoretical, traditional, aesthetic, social, individual or utilitarian).',
      'Describe the period when motivation faded, and name the lever that was being ignored and who or what did not take it into account.',
      'Conclude with what the contrast tells you: which situations to look for, and what you will tell a team about what you need.',
    ],
    marking: [
      'Describes a specific high moment and names the active lever.',
      'Describes a specific period of faded motivation and names the ignored lever.',
      'Explains the difference using levers, not effort alone.',
      'Draws a practical conclusion.',
    ],
  },
  {
    id: 'r3',
    kind: 'essay',
    marks: 5,
    note,
    q: 'Write about 10 lines about someone you find hard to work with. Describe the situation with facts, explain the difference in styles and say what you could change.',
    answer: [
      'Start with facts only: what the person did and said, with no judgments such as “lazy” or “arrogant”.',
      'Place the person and yourself on the two parameters. Explain how you differ (for example fast and task-focused against slow and relationship-focused).',
      'Acknowledge your own lenses: expectations, past experiences or emotional state that may shape how you see them.',
      'End with something you could change in your own behavior.',
    ],
    marking: [
      'Separates facts from judgments.',
      'Compares both people on the style parameters.',
      'Names at least one of your own lenses of perception.',
      'Describes a change in your own behavior.',
      'Stays specific rather than general.',
    ],
  },
  {
    id: 'r4',
    kind: 'essay',
    marks: 4,
    note,
    q: 'Write about 10 lines on how the outer game and the inner game show up in you, and which one you want to develop most.',
    answer: [
      'Describe your outer game in a few words: the competences, abilities and experience that show WHAT you can do.',
      'Describe your inner game: your values, emotions, beliefs and behaviors that show HOW and WHY you relate to people.',
      'Choose one to develop, say why, and link it to one of the four areas (behavioral styles, mental models, emotional competences or motivational levers).',
    ],
    marking: [
      'Describes the outer game correctly with a personal example.',
      'Describes the inner game correctly with a personal example.',
      'Chooses one to develop and gives a reason.',
      'Links the choice to one of the four areas of the inner game.',
    ],
  },
  {
    id: 'r5',
    kind: 'essay',
    marks: 5,
    note,
    q: 'Write about 10 lines about yourself as a team member. Use your talents, behavioral style and motivational levers together, and say how you would introduce yourself to a new group.',
    answer: [
      'Open with the introduction you would give: two or three talents, not only what you do.',
      'Add your style and your strongest lever, and what they mean for how you like to work.',
      'Say what you need from the group and what you offer, like the engagement rules.',
      'Finish with one sentence on how your communicative signature could be misread, and how you will check.',
    ],
    marking: [
      'Introduces yourself through talents.',
      'Includes your behavioral style.',
      'Includes your strongest motivational lever.',
      'States what you need and what you offer.',
      'Shows awareness of how others may see you.',
    ],
  },
];
