// Time Management & Collaborative Work, Session 7: motivational levers.
// Built from the class worksheet "Which are my motivational levers?" and the lever names given in class
// (Theoretical, Traditional, Aesthetic, Social, Individual, Utilitarian). The slides for this session were not shared.
// Real example facts: reference pages on Eduard Spranger (see the sources slide).

export const motivationalLeversTopic = {
  id: 'motivational-levers',
  course: 'time-management',
  title: 'Motivational levers',
  sessions: 'Session 7',
  reading: 'Class worksheet and the lever names given in class',
  minutes: 20,
  summary:
    'The six motivational levers (theoretical, traditional, aesthetic, social, individual, utilitarian), how to rank them for yourself, and how to read a moment when motivation was high or faded.',

  // ------------------------------------------------------------------ plain words
  plain: [
    {
      kicker: 'Start here',
      title: 'What a motivational lever is',
      blocks: [
        {
          type: 'p',
          text: 'A motivational lever is **something that moves you to commit and give your best**. Different people respond to different levers. The same person can respond to different ones at different times.',
        },
        {
          type: 'p',
          text: 'The class worksheet is a **self-reflection tool**. It is inspired by the work of Eduard Spranger and later models, and it is **not a validated test**. There are no right or wrong answers. Your answers describe your preferences **today**, and they may change.',
        },
        {
          type: 'callout',
          title: 'Where it fits in the course',
          text: 'Motivational levers are one of the four areas that train the inner game, next to behavioral styles, mental models and emotional competences. It is also a subject of the final assessment.',
        },
      ],
    },
    {
      kicker: 'The six levers',
      title: 'The six descriptions',
      blocks: [
        {
          type: 'p',
          text: 'The worksheet lists six descriptions, A to F. The names below are the ones given in class.',
        },
        {
          type: 'table',
          head: ['Letter', 'Lever', 'What drives you'],
          rows: [
            ['A', 'Theoretical', 'Understanding and improving myself. I want to know why, explore in depth and learn. I struggle to commit if I do not understand the point.'],
            ['B', 'Traditional', 'Belonging to something with a history: rules, rituals and values handed down. I am at ease knowing the principles and what is and is not done.'],
            ['C', 'Aesthetic', 'Beauty and harmony: balance, elegance and a fluid way of working. I need room to express myself.'],
            ['D', 'Social', 'Being useful to others. I commit for classmates, teachers or supporters. My studies matter because of the good they can do.'],
            ['E', 'Individual', 'Being recognized and standing out. I value prestige and success, being among the best or one of a kind. It weighs on me to go unnoticed.'],
            ['F', 'Utilitarian', 'Achieving goals and proving something to myself. The result I have chosen matters more than other people’s judgment. I am energized by challenging my limits.'],
          ],
        },
        {
          type: 'callout',
          title: 'A note on the names',
          text: 'The six names were given in class in the same order as the letters. Descriptions A to D clearly match their names. For E and F, check the pairing in your own notes, because both descriptions are about the individual.',
        },
      ],
    },
    {
      kicker: 'Exercise 1',
      title: 'Rank the six',
      blocks: [
        {
          type: 'p',
          text: 'Read the six descriptions and rank the letters **from the one most like you to the one least like you**.',
        },
        {
          type: 'bullets',
          items: [
            'If two seem equally true, **choose an order anyway** and note the doubt.',
            'Do not rank what you think you should be like. Rank what is true for you now.',
            'Your top one or two are your strongest levers today. Your bottom ones are the things that move you least.',
          ],
        },
      ],
    },
    {
      kicker: 'Exercise 2',
      title: 'Two real moments',
      blocks: [
        {
          type: 'p',
          text: 'The second exercise tests the ranking against real experience. Write about two moments.',
        },
        {
          type: 'columns',
          items: [
            {
              title: 'A moment you gave your all and felt good',
              text: 'What made it special? Which descriptions were present? Which letter was particularly active?',
            },
            {
              title: 'A period when motivation faded, though you did everything right',
              text: 'What was missing? Which description was ignored? Who or what did not take into account what matters to you?',
            },
          ],
        },
        {
          type: 'p',
          text: 'The pair shows how levers work: **when the situation feeds your top levers, motivation is high. When it ignores them, motivation fades**, even if you are doing everything correctly.',
        },
      ],
    },
    {
      kicker: 'Values',
      title: 'The list of values',
      blocks: [
        {
          type: 'p',
          text: 'A second handout lists around two hundred values, such as authenticity, balance, community, creativity, curiosity, discipline, family, freedom, growth, integrity and learning.',
        },
        {
          type: 'steps',
          items: [
            'Circle the **10 values** that resonate most with you.',
            'From those ten, pick your **top 3** and put them in order.',
          ],
        },
        {
          type: 'p',
          text: 'Values and levers support each other. Your values say what matters to you. Your levers say what moves you to act.',
        },
      ],
    },
    {
      kicker: 'Put it together',
      title: 'Using levers with other people',
      blocks: [
        {
          type: 'p',
          text: 'Collaboration needs **awareness of yourself and of others**. Levers extend this to motivation.',
        },
        {
          type: 'bullets',
          items: [
            '**For yourself:** know which levers fuel you, and look for roles and tasks that feed them.',
            '**For others:** do not assume people are moved by what moves you. A colleague whose strongest lever is social may care less about a prize than about who benefits.',
            '**For a team:** when someone’s motivation fades, ask which lever is being ignored before assuming a lack of effort.',
          ],
        },
        {
          type: 'callout',
          title: 'Link to the exam',
          text: 'The final assessment includes a 10-line self-reflection. Your ranking and your two moments are good material for it, together with your behavioral style and your talents.',
        },
      ],
    },
  ],

  // ------------------------------------------------------------------ terms
  terms: [
    { term: 'Motivational lever', def: 'Something that moves a person to commit and give their best. Different people respond to different levers.' },
    { term: 'Theoretical lever', def: 'Motivated by understanding and improving oneself: knowing why, exploring in depth and learning.' },
    { term: 'Traditional lever', def: 'Motivated by belonging to something with a history, with rules, rituals and values handed down.' },
    { term: 'Aesthetic lever', def: 'Motivated by beauty and harmony: balance, elegance, a fluid way of working and room to express oneself.' },
    { term: 'Social lever', def: 'Motivated by being useful to others and by the good one’s work can do.' },
    { term: 'Individual lever', def: 'Motivated by being recognized and standing out: prestige, success and being among the best.' },
    { term: 'Utilitarian lever', def: 'Motivated by achieving chosen goals and proving something to oneself, more than by other people’s judgment.' },
    { term: 'Self-reflection tool', def: 'A worksheet for thinking about yourself. The levers worksheet is not a validated test and has no right or wrong answers.' },
    { term: 'List of values', def: 'A handout of about two hundred values. You circle ten, then choose and order your top three.' },
    { term: 'Eduard Spranger', def: 'German philosopher and psychologist whose 1914 work on types of people inspired the levers worksheet.' },
  ],
  cards: [
    { front: 'What is a motivational lever?', back: 'Something that moves a person to commit and give their best.' },
    { front: 'Theoretical lever', back: 'Understanding and improving myself. I want to know why, explore in depth and learn.' },
    { front: 'Traditional lever', back: 'Belonging to something with a history: rules, rituals and values handed down.' },
    { front: 'Aesthetic lever', back: 'Beauty and harmony: balance, elegance, a fluid way of working and room to express myself.' },
    { front: 'Social lever', back: 'Being useful to others. Work matters because of the good it can do.' },
    { front: 'Individual lever', back: 'Being recognized and standing out: prestige, success, being among the best or one of a kind.' },
    { front: 'Utilitarian lever', back: 'Achieving the goals I chose and proving something to myself. The result matters more than other people’s judgment.' },
    { front: 'Is the levers worksheet a validated test?', back: 'No. It is a self-reflection tool with no right or wrong answers. It shows preferences today, which may change.' },
    { front: 'Exercise 1 of the levers worksheet', back: 'Rank the six descriptions from most to least like you. If two seem equal, choose an order anyway and note the doubt.' },
    { front: 'Exercise 2 of the levers worksheet', back: 'Describe a moment you gave your all and felt good, and a period when motivation faded though you did everything right.' },
    { front: 'List of values exercise', back: 'Circle the 10 values that resonate most, then pick your top 3 in order.' },
    { front: 'When does motivation fade, even if you do everything right?', back: 'When the situation ignores the lever or levers that matter most to you.' },
  ],

  // ------------------------------------------------------------------ real example
  real: {
    title: 'Eduard Spranger and the six life forms',
    note: 'The thinker behind the worksheet, from reference pages on Spranger. As of December 2026.',
    slides: [
      {
        kicker: 'Real example',
        title: 'Where the levers come from',
        blocks: [
          {
            type: 'bullets',
            items: [
              '**Eduard Spranger** (1882–1963) was a German philosopher and psychologist.',
              'In **1914** he published *Lebensformen* (“Forms of Life”), which was translated into English in **1928** as *Types of Men*.',
              'He described **six value orientations**: theoretical (truth), economic (the useful), aesthetic (form and harmony), social (love of people), political (power) and religious (unity).',
              'Later versions of his typology use other names. The reference page mentions **individualistic** and **traditional** among them.',
            ],
          },
          {
            type: 'p',
            text: 'The class worksheet says it is inspired by Spranger and later models. Its six levers are not the same as his original six, but several names overlap: theoretical, aesthetic and social.',
          },
        ],
      },
      {
        kicker: 'Real example',
        title: 'What to take from it',
        blocks: [
          {
            type: 'p',
            text: 'The key idea carried over from Spranger is that people are driven by **different kinds of values**, and that knowing which ones drive you explains why some tasks energize you and others drain you.',
          },
          {
            type: 'callout',
            title: 'Keep it in proportion',
            text: 'The reference pages describe Spranger’s work as a historical typology. The class worksheet is explicitly a self-reflection tool, not a validated test. Use it as a conversation starter about yourself, not as a measurement.',
          },
        ],
      },
      {
        kicker: 'Sources',
        title: 'Where these facts come from',
        blocks: [
          {
            type: 'sources',
            items: [
              {
                title: 'Eduard Spranger',
                url: 'https://en.wikipedia.org/wiki/Eduard_Spranger',
                note: 'Wikipedia. The 1914 work, the six value orientations and later versions of the types.',
              },
              {
                title: 'Spranger, Franz Ernst Eduard (1882–1963)',
                url: 'https://encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/spranger-franz-ernst-eduard-1882-1963',
                note: 'Encyclopedia.com. Die Lebensformen (1914) and its 1928 English translation, Types of Men.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ sports example (fictional)
  sports: {
    title: 'Crestline: why four players are moved by different things',
    universe: 'crestline',
    slides: [
      {
        kicker: 'The players',
        title: 'Four players, four top levers',
        blocks: [
          {
            type: 'table',
            head: ['Player', 'What energizes her', 'Lever'],
            rows: [
              ['Nadia, middle blocker', 'Stays late to study opponent videos and asks why a block pattern works', 'Theoretical'],
              ['Ines, libero', 'Proud of the club’s history, loves the pre-match rituals and wearing the same number as a former captain', 'Traditional'],
              ['Mara, setter', 'Lives for a perfectly timed, smooth rally and is unhappy when the team’s rhythm is ragged', 'Aesthetic'],
              ['Tess, outside hitter', 'Plays hardest when she knows the youth academy is in the stands', 'Social'],
            ],
          },
        ],
      },
      {
        kicker: 'The coach’s mistake',
        title: 'One speech for everyone',
        blocks: [
          {
            type: 'p',
            text: 'Before the final the coach gives one speech: “Win this and you will be famous.” It lands with nobody on this list. Nadia wants to understand the opponent’s plan, Ines wants to honor the club’s history, Mara wants a clean rhythm and Tess wants to play for the youth academy.',
          },
          {
            type: 'p',
            text: 'The coach had assumed that what moves the coach moves everyone. That is the opposite of awareness of others.',
          },
        ],
      },
      {
        kicker: 'The better approach',
        title: 'Speak to each lever',
        blocks: [
          {
            type: 'table',
            head: ['Player', 'What the coach could say or do'],
            rows: [
              ['Nadia', 'Share the opponent analysis and explain why each tactical choice was made'],
              ['Ines', 'Mention the club’s past finals and keep the pre-match ritual unchanged'],
              ['Mara', 'Plan the warm-up to build the team’s rhythm and agree on the signals'],
              ['Tess', 'Invite two academy players to watch the warm-up and tell her they will be there'],
            ],
          },
          {
            type: 'callout',
            title: 'The lesson',
            text: 'When motivation fades, the cause is often a lever being ignored, not a lack of effort. Ask what matters to the person before deciding what is wrong.',
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ practice
  questions: [
    {
      id: 'q1',
      type: 'mcq',
      q: 'Which statement correctly describes the motivational levers worksheet?',
      options: [
        'A self-reflection tool with no right or wrong answers, which is not a validated test',
        'A validated test that gives a score for each lever',
        'A selection test used to decide which students pass',
        'A permanent description of your personality that cannot change',
      ],
      answer: 0,
      explanation: 'The worksheet is a self-reflection tool inspired by Spranger and later models. It is not a validated test, has no right or wrong answers and describes preferences today, which may change.',
      review: { section: 'plain', slide: 0 },
    },
    {
      id: 'q2',
      type: 'mcq',
      q: 'A student says: “I struggle to commit to a task if I do not understand the point of it. I want to know why.” Which lever is this?',
      options: [
        'Theoretical',
        'Traditional',
        'Aesthetic',
        'Social',
      ],
      answer: 0,
      explanation: 'The theoretical lever is about understanding and improving oneself: knowing why, exploring in depth and learning.',
      review: { section: 'plain', slide: 1 },
    },
    {
      id: 'q3',
      type: 'mcq',
      q: 'A player is most motivated by the club’s history, its rules, its rituals and the values handed down to her. Which lever is this?',
      options: [
        'Traditional',
        'Theoretical',
        'Aesthetic',
        'Social',
      ],
      answer: 0,
      explanation: 'The traditional lever is about belonging to something with a history, with rules, rituals and values handed down.',
      review: { section: 'plain', slide: 1 },
    },
    {
      id: 'q4',
      type: 'mcq',
      q: 'Someone works best with balance, elegance and a fluid way of working, and needs room to express themselves. Which lever is this?',
      options: [
        'Aesthetic',
        'Traditional',
        'Theoretical',
        'Social',
      ],
      answer: 0,
      explanation: 'The aesthetic lever is about beauty and harmony: balance, elegance, a fluid way of working and room for self-expression.',
      review: { section: 'plain', slide: 1 },
    },
    {
      id: 'q5',
      type: 'mcq',
      q: 'A student commits fully when the work will help classmates, teachers or supporters. Which lever is this?',
      options: [
        'Social',
        'Aesthetic',
        'Theoretical',
        'Traditional',
      ],
      answer: 0,
      explanation: 'The social lever is about being useful to others and the good that one’s work can do.',
      review: { section: 'plain', slide: 1 },
    },
    {
      id: 'q6',
      type: 'mcq',
      q: 'Which of these lists contains the six motivational levers?',
      options: [
        'Theoretical, traditional, aesthetic, social, individual, utilitarian',
        'Theoretical, practical, emotional, social, political, religious',
        'Red, yellow, green, blue, orange, purple',
        'Technical, cognitive, relational, human, cultural, personal',
      ],
      answer: 0,
      explanation: 'The six levers given in class were theoretical, traditional, aesthetic, social, individual and utilitarian.',
      review: { section: 'plain', slide: 1 },
    },
    {
      id: 'q7',
      type: 'mcq',
      q: 'In exercise 1, two descriptions seem equally true of you. What should you do?',
      options: [
        'Choose an order anyway and note the doubt',
        'Leave both out of the ranking',
        'Give them the same rank',
        'Ask a classmate which one fits you better',
      ],
      answer: 0,
      explanation: 'The worksheet asks you to rank all six from most to least like you. If two seem equal, choose an order anyway and note the doubt.',
      review: { section: 'plain', slide: 2 },
    },
    {
      id: 'q8',
      type: 'mcq',
      q: 'A person worked on a project, did everything right, and still lost motivation. According to the logic of the levers exercise, what is the most useful question?',
      options: [
        'Which of my levers was being ignored?',
        'Why did I not try harder?',
        'Which lever should I give up?',
        'Who else is to blame for the project?',
      ],
      answer: 0,
      explanation: 'The exercise asks what was missing and which description was ignored. Motivation can fade when the situation does not take into account what matters to you.',
      review: { section: 'plain', slide: 3 },
    },
    {
      id: 'q9',
      type: 'mcq',
      q: 'How does the list-of-values exercise work?',
      options: [
        'Circle the 10 values that resonate most, then choose and order your top 3',
        'Circle every value you have, then count them',
        'Choose one value and defend it to the class',
        'Rank all 200 values from first to last',
      ],
      answer: 0,
      explanation: 'You circle the 10 values that resonate most with you, then pick your top 3 in order.',
      review: { section: 'plain', slide: 4 },
    },
    {
      id: 'q10',
      type: 'mcq',
      q: 'A coach gives one speech about fame to a team in which each player is driven by different levers. What principle does this break?',
      options: [
        'Awareness of others: people are not necessarily moved by what moves you',
        'Performance equals potential minus interference',
        'Facts must be separated from judgments',
        'A team must always have a single behavioral style',
      ],
      answer: 0,
      explanation: 'Different people are moved by different levers. Collaboration needs awareness of others, so one message built on one lever will miss most of the team.',
      review: { section: 'sports', slide: 1 },
    },
    {
      id: 'q11',
      type: 'mcq',
      q: 'Which description matches a person whose strongest lever is being recognized and standing out?',
      options: [
        'Values prestige and success, wants to be among the best, and finds it hard to go unnoticed',
        'Feels at ease knowing the rules and rituals handed down',
        'Is energized by learning why something works',
        'Commits mainly for the benefit of classmates and supporters',
      ],
      answer: 0,
      explanation: 'Being recognized and standing out is about prestige, success and being among the best or one of a kind. It weighs on this person to go unnoticed.',
      review: { section: 'plain', slide: 1 },
    },
    {
      id: 'q12',
      type: 'mcq',
      q: 'Which statement about Eduard Spranger is supported by the sources in this guide?',
      options: [
        'He published a typology of six value orientations in 1914',
        'He published the four-color behavioral model in 1928',
        'He invented the list of values handout',
        'He proved that levers cannot change over time',
      ],
      answer: 0,
      explanation: 'Spranger published Lebensformen in 1914, describing six value orientations. The four-color model is linked to Marston. The class worksheet is only inspired by Spranger.',
      review: { section: 'real', slide: 0 },
    },
  ],

  exam: [
    {
      id: 'e1',
      marks: 4,
      q: 'In about 8 lines, describe your own strongest motivational lever and a moment when it was active. Explain what that moment tells you about how to get the best out of yourself.',
      answer: [
        'Open by naming your top lever from your ranking, and describe it in your own words (for example theoretical: I need to know why before I commit).',
        'Describe one real moment: where you were, what you did and why it felt good. Link it to the lever (for example, a project where I was allowed to research a question in depth).',
        'Draw a conclusion: I do my best work when the situation feeds this lever, so I should look for tasks that let me do this, and tell teammates what I need. (Use your own example.)',
      ],
      marking: [
        'Names a lever and describes it accurately.',
        'Gives a specific, real moment.',
        'Links the moment to the lever.',
        'Draws a practical conclusion about how to get the best from yourself.',
      ],
    },
    {
      id: 'e2',
      marks: 4,
      q: 'A teammate who always works hard has recently lost motivation. Explain how you would use the idea of motivational levers to understand what is happening.',
      answer: [
        'I would not assume a lack of effort. Motivation can fade when the situation ignores what matters most to the person, even if they do everything right.',
        'I would ask what has changed and which of their levers is not being fed. For example, someone with a strong social lever may lose energy if they no longer see who benefits from their work.',
        'Then I would adjust what I can, such as the task, the feedback or the way it is explained, and check again. I would also remember that my own levers may be different from theirs.',
      ],
      marking: [
        'Does not assume lack of effort and explains that ignored levers can reduce motivation.',
        'Refers to at least one specific lever with a plausible example.',
        'Proposes a concrete action.',
        'Shows awareness that the teammate’s levers may differ from your own.',
      ],
    },
  ],

  videos: [],
};
