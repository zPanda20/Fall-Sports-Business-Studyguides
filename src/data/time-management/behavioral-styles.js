// Time Management & Collaborative Work, Session 3 (Day 2): behavioral styles.
// Built from the Day 2 slides, the behavioral styles self-evaluation test and the syllabus. Real example facts: reference
// pages on the four temperaments and on Marston's 1928 theory (see the sources slide).

export const behavioralStylesTopic = {
  id: 'behavioral-styles',
  course: 'time-management',
  title: 'Behavioral styles: the four colors',
  sessions: 'Session 3 (Day 2)',
  reading: 'Day 2 slides and the behavioral styles self-evaluation test',
  minutes: 30,
  summary:
    'The four behavioral styles (red, yellow, green, blue), the two questions that decide yours, where the ideas come from, and how to recognize each style in a decision.',

  // ------------------------------------------------------------------ plain words
  plain: [
    {
      kicker: 'Start here',
      title: 'Collaboration begins with an accurate picture',
      blocks: [
        {
          type: 'big',
          text: 'Collaborative work begins with an **accurate perception of yourself and of others**.',
        },
        {
          type: 'p',
          text: 'Three questions frame the day: **How do we see ourselves? How do others see us? Who are we?** Three individual exercises make them concrete:',
        },
        {
          type: 'steps',
          items: [
            'Think about your best friend and imagine how they would describe you to someone who does not know you.',
            'Think about the person you get along with best, someone you can talk to, listen to and easily convince. Describe their characteristics.',
            'Think about the person you get along with worst, someone you cannot talk to or convince. Describe their characteristics.',
          ],
        },
      ],
    },
    {
      kicker: 'The map',
      title: 'Task or relationship, slow or fast',
      blocks: [
        {
          type: 'p',
          text: 'The slide offers a map with four poles. In pairs, place yourself, the person you get along with best and the person you get along with worst on it.',
        },
        {
          type: 'table',
          head: ['Pole', 'What people there tend to be like'],
          rows: [
            ['Top: task and data', 'Focused on task and data, love logic and rationality, cool-headed, meticulous about deadlines'],
            ['Bottom: relationship', 'Focused on relationship, show consideration for feelings and emotions, understanding, do not always meet deadlines'],
            ['Right: fast', 'Act quickly, risk-taking, outgoing, express themselves directly'],
            ['Left: slow', 'Act slowly, risk-averse, introverted, find it hard to be direct'],
          ],
        },
        {
          type: 'callout',
          title: 'Notice the pattern',
          text: 'Often the person you get along with worst sits on the opposite side of the map from you. That is the starting point for understanding why some conversations are harder.',
        },
      ],
    },
    {
      kicker: 'Why we differ',
      title: 'Temperament and character',
      blocks: [
        {
          type: 'p',
          text: 'Our **behavior is the manifestation of our personality**. Personality is shaped in two ways:',
        },
        {
          type: 'columns',
          items: [
            { title: 'Temperament', text: 'Natural, innate predispositions. The slide calls them genetic.' },
            { title: 'Character', text: 'Acquired predispositions from education and life experience. The slide calls them epigenetic.' },
          ],
        },
      ],
    },
    {
      kicker: 'Old ideas',
      title: 'The same four types, again and again',
      blocks: [
        {
          type: 'p',
          text: 'Thinkers across history have described people in **four types**. The slide lines them up with the four colors.',
        },
        {
          type: 'table',
          head: ['Model', 'Red', 'Yellow', 'Green', 'Blue'],
          rows: [
            ['Four elements (Empedocles)', 'Fire', 'Air', 'Water', 'Earth'],
            ['Four humors (Hippocrates)', 'Choleric (irritable)', 'Sanguine (sociable)', 'Phlegmatic (calm)', 'Melancholic (sad)'],
            ['Happiness (Aristotle)', 'In material possessions', 'In the pleasure of the senses', 'In moral virtues', 'In logic and rationality'],
            ['Psychological types (Jung)', 'Thought and intuition', 'Feelings and intuition', 'Feelings and sensation', 'Thought and sensation'],
            ['Colors model (Marston)', 'Dominance', 'Influence', 'Submission', 'Compliance'],
          ],
        },
      ],
    },
    {
      kicker: 'At work',
      title: 'Managerial qualities and typical problems',
      blocks: [
        {
          type: 'table',
          head: ['', 'Red', 'Yellow', 'Green', 'Blue'],
          rows: [
            ['Managerial qualities', 'Pioneer, motivator, crisis manager', 'Communicator, innovator, change manager', 'Moderator, cooperator, coach', 'Planner, strategic thinker, organizer'],
            ['Typical problem', 'Impatient', 'Incoherent', 'Afraid of conflicts', 'Rigid'],
          ],
        },
        {
          type: 'p',
          text: 'Each style has strengths a team needs and a weakness it can cause. The style is not good or bad. Knowing yours tells you where to watch yourself.',
        },
      ],
    },
    {
      kicker: 'The key idea',
      title: 'Two questions decide your style',
      blocks: [
        {
          type: 'p',
          text: 'Behavioral style comes from two parameters.',
        },
        {
          type: 'columns',
          items: [
            { title: 'Thought or feelings?', text: 'How you decide. Thought: logic and rationality, using facts, data, studies, theories, systems, procedures, objectives and numbers. Feelings: intuition and gut feeling, the sense of pleasure or pain, value judgments (right and wrong).' },
            { title: 'Extroverted or introverted?', text: 'Where your energy comes from. Extroverted: action, movement, speed, risk and change. Introverted: reflection, calm, silence, solitude and no change.' },
          ],
        },
        {
          type: 'columns',
          items: [
            { title: 'Thought: task and processes', text: 'Focus on task and processes. The environment is seen as hostile, so people are formal and trust only after careful evaluation.' },
            { title: 'Feelings: people and relationships', text: 'Focus on people and relationships. The environment is seen as favorable, so people are informal, open and trusting.' },
          ],
        },
      ],
    },
    {
      kicker: 'Put it together',
      title: 'The four styles',
      blocks: [
        {
          type: 'table',
          head: ['Color', 'Decides with', 'Energy comes from', 'Marston’s label'],
          rows: [
            ['Red', 'Thought', 'Extroverted: action, speed, risk, change', 'Dominance'],
            ['Yellow', 'Feelings', 'Extroverted: action, speed, risk, change', 'Influence'],
            ['Green', 'Feelings', 'Introverted: reflection, calm, silence', 'Submission'],
            ['Blue', 'Thought', 'Introverted: reflection, calm, silence', 'Compliance'],
          ],
        },
        {
          type: 'callout',
          title: 'A quick way to remember it',
          text: 'Top half of the map (thought) is the task side: red and blue. Bottom half (feelings) is the people side: yellow and green. Right side (extroverted) is fast: red and yellow. Left side (introverted) is slow: blue and green.',
        },
      ],
    },
    {
      kicker: 'Self-check',
      title: 'Extroverted or introverted?',
      blocks: [
        {
          type: 'p',
          text: 'The pairs exercise asks fourteen questions. Where you answer yes shows where your energy comes from.',
        },
        {
          type: 'columns',
          items: [
            {
              title: 'Yes answers that point to extroverted',
              text: 'You enjoy working as part of a team. After a meeting you sometimes feel you monopolized it. You easily meet new people and make friends. You enjoy settings with lots of people. You speak your mind and share private things easily. You sometimes speak without thinking, or think out loud. You enjoy taking risks or dangerous sports. You like surprises and new activities.',
            },
            {
              title: 'Yes answers that point to introverted',
              text: 'You have been told you are too serious and quiet. You perform best behind closed doors, in silence, working alone. After a meeting you feel you could have contributed more. You are reserved and need time to get to know people. You keep your private life and opinions to yourself. You need time to think carefully before you speak.',
            },
          ],
        },
      ],
    },
    {
      kicker: 'Recognize the styles',
      title: 'The same situation, four reactions',
      blocks: [
        {
          type: 'p',
          text: 'Two exercises show each style in action. Each color appears twice in each scenario.',
        },
        {
          type: 'table',
          head: ['Style', 'Vacation with friends who disagree', 'A company in crisis: sell or not?'],
          rows: [
            ['Red', 'Decides for everyone, with no alternatives. Or proves beyond doubt that the chosen plan is the cheapest and best.', 'Sells and tells people afterward. Or takes the offer that is best for them and keeps a management role.'],
            ['Yellow', 'Suggests something unexpected, such as camping in Iceland. Or brings in an enthusiastic outsider who wins everyone over.', 'Buys an innovative start-up to relaunch production. Or proposes that employees buy shares and turn the firm into a cooperative.'],
            ['Green', 'Listens to everyone and looks for a shared solution. Or uses the emotional bond to get everyone to compromise.', 'Listens to everyone and makes a collective decision. Or relies on a trusted external advisor.'],
            ['Blue', 'Studies every itinerary and lists the advantages until people agree. Or organizes a stage-by-stage trip.', 'Studies the situation, sells only part and calls meetings to justify it. Or decides purely on the economic data.'],
          ],
        },
      ],
    },
    {
      kicker: 'The test',
      title: 'The self-evaluation test',
      blocks: [
        {
          type: 'p',
          text: 'The handout lists adjectives in four columns (A, B, C and D), such as “likes challenges,” “friendly,” “analytical” and “likes socializing.” You circle the ones that best describe you and see which column you circled most.',
        },
        {
          type: 'callout',
          title: 'Check with your notes',
          text: 'The handout does not say which column is which color. If you need it, take it from your class notes or ask your instructor. This guide does not guess it.',
        },
      ],
    },
  ],

  // ------------------------------------------------------------------ terms
  terms: [
    { term: 'Behavioral style', def: 'A person’s typical way of deciding and acting, set by two parameters: thought or feelings, and extroverted or introverted.' },
    { term: 'Temperament', def: 'The natural, innate part of personality. The slide calls it genetic.' },
    { term: 'Character', def: 'The part of personality acquired through education and life experience. The slide calls it epigenetic.' },
    { term: 'Thought (content, logic, rationality)', def: 'Deciding with facts, data, studies, theories, procedures, objectives and numbers.' },
    { term: 'Feelings (people, relationships)', def: 'Deciding with intuition and gut feeling, pleasure or pain, and value judgments of right and wrong.' },
    { term: 'Extroverted', def: 'Energy comes from action, movement, speed, risk and change.' },
    { term: 'Introverted', def: 'Energy comes from reflection, calm, silence, solitude and no change.' },
    { term: 'Red', def: 'Thought and extroverted. Marston’s Dominance. Pioneer, motivator, crisis manager. Typical problem: impatient.' },
    { term: 'Yellow', def: 'Feelings and extroverted. Marston’s Influence. Communicator, innovator, change manager. Typical problem: incoherent.' },
    { term: 'Green', def: 'Feelings and introverted. Marston’s Submission. Moderator, cooperator, coach. Typical problem: afraid of conflicts.' },
    { term: 'Blue', def: 'Thought and introverted. Marston’s Compliance. Planner, strategic thinker, organizer. Typical problem: rigid.' },
    { term: 'Four humors', def: 'Hippocrates’ idea of four types: choleric, sanguine, phlegmatic and melancholic. The slide lines them up with red, yellow, green and blue.' },
    { term: 'Marston’s colors model', def: 'A twentieth-century model of four types: Dominance, Influence, Submission and Compliance.' },
  ],
  cards: [
    { front: 'What two parameters decide your behavioral style?', back: 'Thought or feelings (how you decide), and extroverted or introverted (where your energy comes from).' },
    { front: 'Red', back: 'Thought and extroverted. Dominance. Pioneer, motivator, crisis manager. Problem: impatient.' },
    { front: 'Yellow', back: 'Feelings and extroverted. Influence. Communicator, innovator, change manager. Problem: incoherent.' },
    { front: 'Green', back: 'Feelings and introverted. Submission. Moderator, cooperator, coach. Problem: afraid of conflicts.' },
    { front: 'Blue', back: 'Thought and introverted. Compliance. Planner, strategic thinker, organizer. Problem: rigid.' },
    { front: 'Temperament vs character', back: 'Temperament is innate (genetic). Character is acquired through education and life experience.' },
    { front: 'What do extroverted people get their energy from?', back: 'Action, movement, speed, risk and change.' },
    { front: 'What do introverted people get their energy from?', back: 'Reflection, calm, silence, solitude and no change.' },
    { front: 'How do thought types see the environment?', back: 'As hostile. They are formal and trust only after careful evaluation.' },
    { front: 'How do feelings types see the environment?', back: 'As favorable. They are informal, open and trusting.' },
    { front: 'The four elements and the four colors', back: 'Red is fire, yellow is air, green is water, blue is earth.' },
    { front: 'The four humors and the four colors', back: 'Red is choleric, yellow is sanguine, green is phlegmatic, blue is melancholic.' },
  ],

  // ------------------------------------------------------------------ real example
  real: {
    title: 'Where the four types come from',
    note: 'The history behind the colors, from reference pages on the four temperaments and on Marston’s 1928 theory. As of December 2026.',
    slides: [
      {
        kicker: 'Real example',
        title: 'From four fluids to four colors',
        blocks: [
          {
            type: 'bullets',
            items: [
              '**The four temperaments** (sanguine, choleric, melancholic and phlegmatic) are linked to the Greek physician Hippocrates, who lived from about 460 to 370 BC, and to the idea that four bodily fluids affect personality.',
              'Each was tied to a fluid: **blood** for sanguine, **yellow bile** for choleric, **black bile** for melancholic and **phlegm** for phlegmatic.',
              'In **1928** the psychologist **William Moulton Marston** published *Emotions of Normal People*. He proposed four primary types of emotional response, **Dominance, Inducement, Submission and Compliance**.',
              'Later versions of the model renamed Inducement as **Influence** and Submission as **Steadiness**. The class slide uses Influence and Submission.',
            ],
          },
          {
            type: 'p',
            text: 'The sources say Marston viewed people along two axes, passive or active, depending on whether they see their environment as favorable or antagonistic. That is the same logic as the “hostile or favorable” lines on Day 2.',
          },
        ],
      },
      {
        kicker: 'Real example',
        title: 'Use it as a tool, not a verdict',
        blocks: [
          {
            type: 'p',
            text: 'The reference pages are clear about limits:',
          },
          {
            type: 'bullets',
            items: [
              'Modern medical science has rejected the four-temperament theory. It survives as a metaphor in some areas of psychology.',
              'DISC assessments, built on Marston’s theory, are described as pseudoscientific by some, and their scientific validity is debated.',
            ],
          },
          {
            type: 'callout',
            title: 'What that means for you',
            text: 'The colors are useful for reflecting on your behavior and talking about differences in a team. They are not a scientific measurement and they do not tell you who you are. Treat your style as a tendency you can understand, not a label.',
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
                title: 'Four temperaments',
                url: 'https://en.wikipedia.org/wiki/Four_temperaments',
                note: 'Wikipedia. The four types, Hippocrates, the four bodily fluids and the statement that modern medical science rejects the theory.',
              },
              {
                title: 'History of DiSC (excerpt)',
                url: 'https://www.discprofile.com/media/doc/ed/manual/History-of-DiSC-Excerpt.pdf',
                note: 'DiSC, the publisher of the DiSC profiles. Marston’s 1928 book and the four types, Dominance, Inducement, Submission and Compliance.',
              },
              {
                title: 'DISC assessment',
                url: 'https://en.wikipedia.org/wiki/DISC_assessment',
                note: 'Wikipedia. The 1928 publication and the debate about scientific validity.',
              },
              {
                title: 'William Moulton Marston',
                url: 'https://www.wikiwand.com/en/articles/William_Moulton_Marston',
                note: 'Wikiwand copy of the Wikipedia article. Marston’s two axes of passive or active attention and a favorable or antagonistic environment.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ sports example (fictional)
  sports: {
    title: 'Crestline’s staff meeting: four people, one decision',
    universe: 'crestline',
    slides: [
      {
        kicker: 'The decision',
        title: 'How to prepare for the final',
        blocks: [
          {
            type: 'p',
            text: 'Crestline Volleyball Club reaches the league final. Four staff members must agree how to prepare. Each reacts in a different way.',
          },
          {
            type: 'table',
            head: ['Who', 'What they propose', 'Style'],
            rows: [
              ['Marta, head coach', 'Announces the plan and the schedule. “We train twice a day. That’s decided.”', 'Red'],
              ['Dev, assistant coach', 'Suggests a surprise training week at a beach town to change the mood', 'Yellow'],
              ['Lena, physiotherapist', 'Talks to every player first and looks for a plan everyone can live with', 'Green'],
              ['Omar, video analyst', 'Builds a detailed day-by-day schedule from match data and asks everyone to follow it', 'Blue'],
            ],
          },
        ],
      },
      {
        kicker: 'Where it can go wrong',
        title: 'The typical problems appear',
        blocks: [
          {
            type: 'table',
            head: ['Who', 'Typical problem', 'What it looks like'],
            rows: [
              ['Marta (red)', 'Impatient', 'She cuts Dev off and decides before hearing the players’ views'],
              ['Dev (yellow)', 'Incoherent', 'His beach week plan changes three times in a day'],
              ['Lena (green)', 'Afraid of conflicts', 'She avoids telling Marta that the players are exhausted'],
              ['Omar (blue)', 'Rigid', 'He will not change the schedule when two players are injured'],
            ],
          },
          {
            type: 'p',
            text: 'The staff do not need to become the same. They need to know where each one tends to go wrong, so the others can help.',
          },
        ],
      },
      {
        kicker: 'The map',
        title: 'Placing the staff on the two parameters',
        blocks: [
          {
            type: 'table',
            head: ['Person', 'Thought or feelings', 'Extroverted or introverted'],
            rows: [
              ['Marta', 'Thought: she decides on the task and the results', 'Extroverted: fast, direct, takes risks'],
              ['Dev', 'Feelings: he thinks about mood and energy', 'Extroverted: loves change and new ideas'],
              ['Lena', 'Feelings: she cares about how people feel', 'Introverted: calm, listens, avoids confrontation'],
              ['Omar', 'Thought: data and procedures', 'Introverted: works quietly and carefully'],
            ],
          },
          {
            type: 'callout',
            title: 'Think about your own team',
            text: 'Who in your group sits where? Which of them do you find easiest to talk to, and which hardest? Compare their position with yours on the map.',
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
      q: 'Which statement best describes how collaborative work begins?',
      options: [
        'With an accurate perception of oneself and of others',
        'With a written contract between team members',
        'With choosing a leader who decides for everyone',
        'With finding the people who think the same way',
      ],
      answer: 0,
      explanation: 'Collaborative work begins with an accurate perception of yourself and of others: how you see yourself, how others see you, and who you are.',
      review: { section: 'plain', slide: 0 },
    },
    {
      id: 'q2',
      type: 'mcq',
      q: 'Which pair correctly describes temperament and character?',
      options: [
        'Temperament is innate. Character is acquired through education and life experience.',
        'Temperament is acquired through life experience. Character is innate.',
        'Both are learned entirely at work.',
        'Both are fixed at birth and cannot be influenced by experience.',
      ],
      answer: 0,
      explanation: 'Temperament is the natural, innate part of personality (described as genetic). Character comes from education and life experience (described as epigenetic).',
      review: { section: 'plain', slide: 2 },
    },
    {
      id: 'q3',
      type: 'mcq',
      q: 'Which two parameters decide a person’s behavioral style?',
      options: [
        'Thought or feelings, and extroverted or introverted',
        'Age and experience',
        'Rank in the team and length of service',
        'Fast or slow learner, and strong or weak memory',
      ],
      answer: 0,
      explanation: 'Style comes from how you decide (thought or feelings) and where your energy comes from (extroverted or introverted).',
      review: { section: 'plain', slide: 5 },
    },
    {
      id: 'q4',
      type: 'mcq',
      q: 'A person decides mostly with facts, data and procedures, and gets energy from action, speed and risk. Which style is this?',
      options: [
        'Red',
        'Yellow',
        'Green',
        'Blue',
      ],
      answer: 0,
      explanation: 'Thought plus extroverted is red, which Marston labeled Dominance.',
      review: { section: 'plain', slide: 6 },
    },
    {
      id: 'q5',
      type: 'mcq',
      q: 'A person decides mostly by gut feeling and values, and gets energy from reflection, calm and silence. Which style is this?',
      options: [
        'Green',
        'Red',
        'Yellow',
        'Blue',
      ],
      answer: 0,
      explanation: 'Feelings plus introverted is green, which Marston labeled Submission.',
      review: { section: 'plain', slide: 6 },
    },
    {
      id: 'q6',
      type: 'mcq',
      q: 'During a crisis meeting, one member suggests an unexpected idea: buy a start-up to relaunch production. Which style does this reaction most likely show?',
      options: [
        'Yellow',
        'Blue',
        'Green',
        'Red',
      ],
      answer: 0,
      explanation: 'Yellow combines feelings and extroverted energy, and is linked to innovating and managing change. In the exercise, buying the start-up is the yellow reaction.',
      review: { section: 'plain', slide: 8 },
    },
    {
      id: 'q7',
      type: 'mcq',
      q: 'A manager studies the whole situation, sells only part of the company and calls several meetings to justify the decision with data. Which style is this?',
      options: [
        'Blue',
        'Red',
        'Yellow',
        'Green',
      ],
      answer: 0,
      explanation: 'Blue combines thought and introverted energy: planning, studying and organizing. In the exercise this is a blue reaction.',
      review: { section: 'plain', slide: 8 },
    },
    {
      id: 'q8',
      type: 'mcq',
      q: 'Which typical problem is linked with each of the four colors, in the order red, yellow, green, blue?',
      options: [
        'Impatient, incoherent, afraid of conflicts, rigid',
        'Rigid, impatient, incoherent, afraid of conflicts',
        'Afraid of conflicts, rigid, impatient, incoherent',
        'Incoherent, afraid of conflicts, rigid, impatient',
      ],
      answer: 0,
      explanation: 'Red is impatient, yellow incoherent, green afraid of conflicts and blue rigid.',
      review: { section: 'plain', slide: 4 },
    },
    {
      id: 'q9',
      type: 'mcq',
      q: 'Which managerial qualities are linked with the green style?',
      options: [
        'Moderator, cooperator, coach',
        'Pioneer, motivator, crisis manager',
        'Communicator, innovator, change manager',
        'Planner, strategic thinker, organizer',
      ],
      answer: 0,
      explanation: 'Green is moderator, cooperator and coach. Red is pioneer, motivator and crisis manager. Yellow is communicator, innovator and change manager. Blue is planner, strategic thinker and organizer.',
      review: { section: 'plain', slide: 4 },
    },
    {
      id: 'q10',
      type: 'mcq',
      q: 'Which description fits an extroverted person?',
      options: [
        'Gets energy from action, movement, speed, risk and change',
        'Gets energy from reflection, calm and solitude',
        'Prefers to keep private ideas and opinions to themselves',
        'Needs time to think carefully before speaking',
      ],
      answer: 0,
      explanation: 'Extroverted energy comes from action, movement, speed, risk and change. The other options describe introverted tendencies.',
      review: { section: 'plain', slide: 5 },
    },
    {
      id: 'q11',
      type: 'mcq',
      q: 'How do thought-oriented people tend to see their environment, and how do they build trust?',
      options: [
        'As hostile, so they are formal and trust only after careful evaluation',
        'As favorable, so they are informal and open',
        'As irrelevant, so they ignore other people',
        'As uncertain, so they ask everyone to decide for them',
      ],
      answer: 0,
      explanation: 'Thought types focus on task and processes, see the environment as hostile, and trust after careful evaluation. Feelings types see it as favorable, and are informal, open and trusting.',
      review: { section: 'plain', slide: 5 },
    },
    {
      id: 'q12',
      type: 'mcq',
      q: 'In the colors version of Marston’s model, which label matches blue?',
      options: [
        'Compliance',
        'Dominance',
        'Influence',
        'Submission',
      ],
      answer: 0,
      explanation: 'The slide lines up red with Dominance, yellow with Influence, green with Submission and blue with Compliance.',
      review: { section: 'plain', slide: 3 },
    },
    {
      id: 'q13',
      type: 'mcq',
      q: 'In the four-color model, which element and which humor match red?',
      options: [
        'Fire and choleric',
        'Air and sanguine',
        'Water and phlegmatic',
        'Earth and melancholic',
      ],
      answer: 0,
      explanation: 'Red is fire and choleric, yellow is air and sanguine, green is water and phlegmatic, blue is earth and melancholic.',
      review: { section: 'plain', slide: 3 },
    },
    {
      id: 'q14',
      type: 'mcq',
      q: 'The head coach announces a plan without hearing the players’ views. Which typical problem does this show?',
      options: [
        'Impatience, typical of red',
        'Rigidity, typical of blue',
        'Fear of conflicts, typical of green',
        'Incoherence, typical of yellow',
      ],
      answer: 0,
      explanation: 'Red acts quickly and decides, so its typical problem is impatience. Blue is rigid, green avoids conflict and yellow can be incoherent.',
      review: { section: 'sports', slide: 1 },
    },
  ],

  exam: [
    {
      id: 'e1',
      marks: 5,
      q: 'Explain how the two parameters of behavioral style produce the four colors. Give the typical problem of one color.',
      answer: [
        'Style is decided by two parameters. The first is how you decide: thought (facts, data, logic) or feelings (intuition, gut feeling, values). The second is where your energy comes from: extroverted (action, speed, risk, change) or introverted (reflection, calm, silence).',
        'Combining them gives four styles: thought and extroverted is red, feelings and extroverted is yellow, feelings and introverted is green, and thought and introverted is blue.',
        'Example: red is typically impatient, because it acts quickly and decides fast.',
      ],
      marking: [
        'Names thought versus feelings as one parameter.',
        'Names extroverted versus introverted as the other.',
        'Combines them correctly into at least two of the four colors.',
        'Describes the energy or decision pattern behind each color you mention.',
        'Gives the typical problem of one color correctly.',
      ],
    },
    {
      id: 'e2',
      marks: 4,
      q: 'Using the map of task, relationship, slow and fast, explain why you might communicate easily with one person and with difficulty with another.',
      answer: [
        'People differ in whether they focus on task and data or on relationships, and in whether they act quickly and directly or slowly and carefully. Someone close to my own position on the map shares my pace and priorities, so we understand each other. Someone on the opposite side values different things.',
        'For example, if I am task-focused and fast, I may find a slow, relationship-focused person hard to convince, and they may find me too direct.',
        'Knowing this helps me adjust my own way of expressing myself. (Use your own example.)',
      ],
      marking: [
        'Refers to both axes of the map.',
        'Explains that similar positions make communication easier and opposite ones harder.',
        'Gives a specific example from your own experience.',
        'Says what you could adjust in your own behavior.',
      ],
    },
  ],

  videos: [],
};
