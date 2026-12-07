// Foundations of Sport Management, Lecture 11 (18 November): sources of athlete income and the male and female gap.
// Built from the "Athletes Income Sources" slides: the six ways athletes are paid, prize money (with the equal pay debate and the Taylor and Serrano
// case), team contracts, incentives, government funding, and the Forbes 2026 list of the highest-paid athletes.
// The slides end with "Data Analytics" and "Review of Semester" for Lecture 12, which are not in the slides received so far.
// All figures are as shown on the slides (several are marked approximate there). The Summit story has no new numbers.

export const athleteIncomeTopic = {
  id: 'athlete-income',
  course: 'sport-management',
  title: 'Sources of athlete income and the male and female gap',
  sessions: 'Session 11',
  reading: 'Lecture 11 slides (athlete income sources, prize money, the highest-paid athletes of 2026)',
  minutes: 40,
  summary:
    'How athletes are paid (endorsements, prize money, contracts, incentives, government funding, family), how prize money differs between men and women, the arguments for and against equal pay, and who the top earners are.',

  // ------------------------------------------------------------------ plain words
  plain: [
    {
      kicker: 'The big idea',
      title: 'Athletes are the product, but they are not paid the same',
      blocks: [
        {
          type: 'big',
          text: 'Athletes drive the ecosystem: they **entertain, attract fans, generate engagement and create commercial value**. So they should be fairly paid, yet pay varies enormously.',
        },
        {
          type: 'flow',
          items: [
            { title: 'Endorsements and sponsorship', text: 'Brands pay for an athlete’s reach and image' },
            { title: 'Prize money and appearance fees', text: 'Paid by events, leagues and federations' },
            { title: 'Team contracts', text: 'A base salary, sometimes with incentives' },
            { title: 'Incentives and funding', text: 'Medal bonuses and government support, plus family' },
          ],
        },
        { type: 'p', text: 'Six sources in all: **endorsements and corporate sponsorship, prize money and appearance fees, contracts with a team, incentives (medal bonuses), government funding, and friends and family**.' },
      ],
    },
    {
      kicker: 'Prize money',
      title: 'Prize money: who relies on it and who pays it',
      blocks: [
        {
          type: 'bullets',
          items: [
            'Many athletes in **individual sports** rely on it, because they have **no fixed contract** to compete. Income varies with the sport and with results.',
            'Athletes in **team sports** have a fixed player contract, so **more short-term stability**.',
            'Prize money is paid **mainly thanks to media rights deals and sponsorship** earned by the federation, league or event.',
            'There is **no prize money at the Olympic Games**. Athletes still go for medals, recognition, sponsorship and national bonuses or funding.',
            'Prize money is **not always equal** between male and female sport.',
          ],
        },
      ],
    },
    {
      kicker: 'Examples',
      title: 'Prize money examples to recognize',
      blocks: [
        {
          type: 'table',
          head: ['Event', 'What the slides say'],
          rows: [
            ['World Aquatics and World Athletics', 'Prize money is equal for men and women ($2.4M and $7.4M totals)'],
            ['FIFA World Cup 2022 (men)', '$440M total, $42M to the winner, each team guaranteed $9M'],
            ['FIFA Women’s World Cup 2023', '$110M total, $10.5M to the winners'],
            ['The four Grand Slams', 'All pay men’s and women’s singles winners more than $2M, and equally'],
            ['Canadian Open tennis', 'Men’s winner about $1.124M, women’s winner about $752,000'],
            ['Six Nations rugby', 'Men €7.78M, women €0. The tournament says prize money for the women’s event would increase inequality in female rugby'],
            ['Super Bowl', '$164,000 per player'],
            ['Formula 1', 'About $140M in prize money to teams in 2025, with bonuses for drivers who have them in contracts'],
          ],
        },
        {
          type: 'kpis',
          items: [
            { label: 'Women’s World Cup pool, 2019', value: '$30M', note: '' },
            { label: 'Men’s World Cup pool, 2026', value: '$655M', note: 'winner $51M' },
            { label: 'Women’s World Cup pool, 2027', value: '$150M', note: 'winner to be decided' },
          ],
        },
      ],
    },
    {
      kicker: 'A case',
      title: 'Taylor v Serrano: the biggest women’s boxing night',
      blocks: [
        {
          type: 'p',
          text: 'In November 2024 the Katie Taylor v Amanda Serrano championship bout opened the card for Mike Tyson v Jake Paul on Netflix.',
        },
        {
          type: 'kpis',
          items: [
            { label: 'Households that watched', value: '50M', note: 'according to Netflix, likely the most-watched women’s sporting event in US history' },
            { label: 'Taylor / Serrano', value: '$6.1M / $8M', note: 'the largest purse in women’s boxing' },
            { label: 'Tyson / Paul', value: '~$20M / ~$40M', note: 'the main bout, same card' },
          ],
        },
        {
          type: 'bullets',
          items: [
            'The July 2025 rematch paid each boxer **$9M**, with a Netflix audience of about **6 million**.',
            'The case shows that **audience, platform, promoter and star power** all affect pay, and that even a record women’s purse was well below the men’s on the same night.',
          ],
        },
      ],
    },
    {
      kicker: 'The debate',
      title: 'Should women and men get the same prize money?',
      blocks: [
        {
          type: 'columns',
          items: [
            { title: 'For equal prize money', text: '**Fairness**: both train as hard and make similar sacrifices, so the prize recognizes achievement. **Symbolic impact**: it signals that women’s achievements matter. **Commercial potential**: low investment has held women’s sport back, and equal pay can bring media, sponsors and participation. **Comparable viewership**: Grand Slam women’s finals often match or beat men’s.' },
            { title: 'Against equal prize money', text: '**Revenue**: prize money should match what each category earns, and men’s events often earn more. **Event structure**: men play five sets, women three. **Incentives**: pay rewards what attracts commercial interest. **History**: organizers say they cannot afford equal money until women’s sport grows.' },
          ],
        },
        { type: 'callout', title: 'A balanced answer', text: 'It depends on the **principle** you put first: **fairness and equality** support equal prize money, **market-based economics** supports pay based on revenue. Many sports are moving to equality, arguing that prize money should reflect achievement. Others say pay should mirror each category’s financial reality. State your principle, then argue from it.' },
      ],
    },
    {
      kicker: 'Contracts',
      title: 'Team contracts and other sources',
      blocks: [
        {
          type: 'table',
          head: ['Sport', 'Examples from the slides (approximate)'],
          rows: [
            ['Formula 1', 'Max Verstappen $70M, Lewis Hamilton $60M, Kimi Antonelli $3.4M'],
            ['NBA', 'Steph Curry $59M, LeBron James $52M. WNBA’s A’ja Wilson, Napheesa Collier and Kelsey Mitchell $1.4M each'],
            ['Football', 'Ronaldo $235M, Benzema $211M, Messi $55M, Florian Balogun (AS Monaco) about $6.2M, Trinity Rodman $2M'],
          ],
        },
        {
          type: 'bullets',
          items: [
            'A **standard player contract**, usually negotiated by an authorized **agent**, has a **base salary** and sometimes incentives.',
            '**Incentives**: some National Olympic Committees pay medal bonuses.',
            '**Government funding** reduces the financial barriers to compete, for example Canada’s Athlete Assistance Program and Trinidad and Tobago’s financial assistance.',
            '**Friends and family** can be a necessary, and sometimes the only, form of support.',
          ],
        },
      ],
    },
    {
      kicker: 'The top earners',
      title: 'Forbes 2026: a few stars take almost everything',
      blocks: [
        {
          type: 'kpis',
          items: [
            { label: 'Top 50 athletes combined, 2026', value: '~$4bn', note: 'endorsements and off-field income just over $1bn' },
            { label: 'Top woman, Coco Gauff', value: '~$33M', note: 'against $54M for the 50th man' },
            { label: 'Tennis share of the top 10 women', value: '9 of 10', note: '' },
          ],
        },
        {
          type: 'table',
          head: ['Rank', 'Male athletes', 'Female athletes'],
          rows: [
            ['1', '$275M', '$33M'],
            ['2', '$156M', '$30M'],
            ['3', '$146M', '$25.1M'],
            ['4', '$137M', '$23.1M'],
            ['5', '$135M', '$22.6M'],
          ],
        },
        {
          type: 'bullets',
          items: [
            'The median of the top 20 women rose to **$10.7M** in 2024, from $8.5M a year earlier.',
            'Many Olympic athletes have **little or no income** from sport.',
            'Questions to be ready for: **why are there so few women on the list, and how will women break in?** Think about media rights, sponsorship, exposure, and the fact that most top women come from one sport.',
          ],
        },
      ],
    },
  ],

  // ------------------------------------------------------------------ terms
  terms: [
    { term: 'Prize money', def: 'Money paid to athletes for results at an event, funded mainly by media rights and sponsorship.' },
    { term: 'Appearance fee', def: 'A payment to an athlete for taking part in an event, whatever the result.' },
    { term: 'Endorsement', def: 'A deal in which a brand pays an athlete to be linked with its products.' },
    { term: 'Player contract', def: 'A standard agreement with a team with a base salary and sometimes incentives, usually negotiated by an agent.' },
    { term: 'Incentive (medal bonus)', def: 'An extra payment, for example from a National Olympic Committee, for winning a medal.' },
    { term: 'Government funding', def: 'Public support for athletes through a sport ministry and public budgets, to lower the cost of competing.' },
    { term: 'Individual sport', def: 'A sport where athletes compete for themselves and usually rely on prize money, with no fixed contract to compete.' },
    { term: 'Team sport', def: 'A sport where athletes sign player contracts with a team, giving short-term financial stability.' },
    { term: 'Gender pay gap (in sport)', def: 'The difference between what male and female athletes earn, in prize money, salaries or endorsements.' },
    { term: 'Pay equity', def: 'Paying for achievement and contribution, without regard to gender or historical revenue differences.' },
  ],
  cards: [
    { front: 'Name the six ways athletes get paid', back: 'Endorsements and corporate sponsorship, prize money and appearance fees, contracts with a team, incentives (medal bonuses), government funding, and friends and family.' },
    { front: 'Why do individual-sport athletes rely on prize money?', back: 'They usually have no fixed contract to compete, so their income depends on results and the sport.' },
    { front: 'What pays for prize money?', back: 'Mainly media rights deals and sponsorship earned by the federation, league or event.' },
    { front: 'Is prize money paid at the Olympic Games?', back: 'No. Athletes compete for medals, recognition, sponsors and national bonuses or funding.' },
    { front: 'Give two arguments for equal prize money', back: 'Fairness (the same training and sacrifice) and symbolic impact, plus potential commercial growth and, in some sports such as Grand Slam tennis, similar viewership.' },
    { front: 'Give two arguments against equal prize money', back: 'Prize money should match the revenue each category earns, and events differ in structure (five sets against three). Some organizers say they cannot afford it until women’s sport grows.' },
    { front: 'How did the Taylor v Serrano purse compare with the men’s main bout?', back: 'Taylor reportedly received $6.1M and Serrano $8M, the largest women’s boxing purse, while Tyson received about $20M and Paul about $40M on the same card.' },
    { front: 'How does the top woman’s 2026 income compare with the men’s list?', back: 'Coco Gauff, the top woman, earned about $33M, which is less than the 50th man at $54M. Nine of the top ten women are tennis players.' },
  ],

  // ------------------------------------------------------------------ real example
  real: {
    title: 'The 2026 Forbes list and women’s World Cup prize pools',
    note: 'Figures are as shown on the Lecture 11 slides (several marked approximate there). The slides name Forbes “The World’s Highest-Paid Athletes 2026” as the reading. FIFA’s own announcement lists the 2026 winner’s prize as $50M, where the slide shows $51M, so say “about $50M” if you quote it.',
    slides: [
      {
        kicker: 'Top five',
        title: 'Top five earners, men and women, 2026',
        blocks: [
          {
            type: 'bars',
            title: 'Highest-paid male athletes, 2026',
            unit: '$M',
            items: [
              { label: '#1', value: 275 },
              { label: '#2', value: 156 },
              { label: '#3', value: 146 },
              { label: '#4', value: 137 },
              { label: '#5', value: 135 },
            ],
          },
          {
            type: 'bars',
            title: 'Highest-paid female athletes, 2026',
            unit: '$M',
            items: [
              { label: '#1', value: 33 },
              { label: '#2', value: 30 },
              { label: '#3', value: 25.1 },
              { label: '#4', value: 23.1 },
              { label: '#5', value: 22.6 },
            ],
          },
          {
            type: 'bullets',
            items: [
              'The top man earns about **8.3 times** the top woman (275 ÷ 33), and the top woman earns less than the **50th man** ($54M).',
              'The five men on the list together earn about **$849M**, and the five women about **$134M** (849 ÷ 134 is about 6.3).',
            ],
          },
        ],
      },
      {
        kicker: 'Prize pools',
        title: 'World Cup prize pools, men and women',
        blocks: [
          {
            type: 'table',
            head: ['Tournament', 'Total prize pool', 'Winner'],
            rows: [
              ['Women, 2019', '$30M', ''],
              ['Men, 2022', '$440M', '$42M'],
              ['Women, 2023', '$110M', '$10.5M'],
              ['Men, 2026', '$655M', '$51M'],
              ['Women, 2027', '$150M', 'to be decided'],
            ],
          },
          {
            type: 'steps',
            items: [
              'The women’s pool rose from $30M to $110M (more than three times), then $150M planned for 2027.',
              '$110M is **25%** of the men’s $440M (2022). $150M is about **23%** of the men’s $655M (2026).',
              'So the pool is growing fast, but the **gap in dollars has widened** even as the percentage stays near a quarter.',
            ],
          },
          { type: 'callout', title: 'Using it', text: 'Say **both**: growth in the women’s pool is real, and the gap with the men’s pool is still large. Then link it to revenue and media rights.' },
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
                title: 'Why none of 2026’s 50 highest-paid athletes are women (Forbes)',
                url: 'https://www.forbes.com.au/?p=190626',
                note: 'Forbes. No woman among the 50 highest-paid athletes for the third year running, with a cutoff of $54.6 million. Coco Gauff earned about $33 million.',
              },
              {
                title: 'FIFA Council approves record-breaking World Cup 2026 financial contribution (FIFA)',
                url: 'https://inside.fifa.com/organisation/fifa-council/media-releases/council-approves-record-breaking-world-cup-2026-financial-contribution',
                note: 'FIFA. $655 million prize money for the 48 teams, with $50 million to the champions.',
              },
              {
                title: 'FIFA won’t give equal pay at the 2027 Women’s World Cup (Sports Illustrated)',
                url: 'https://www.si.com/soccer/fifa-wont-equal-pay-2027-women-world-cup-uswnt-wins-anyway',
                note: 'Sports Illustrated. The 2027 women’s prize money is reported to rise sharply but stay well below the 2026 men’s pool, despite the 2023 ambition of equality.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ sports example (fictional)
  sports: {
    title: 'How Summit’s players are paid',
    universe: 'summit',
    slides: [
      {
        kicker: 'A team sport',
        title: 'Summit Peaks: fixed contracts, plus extras',
        blocks: [
          {
            type: 'table',
            head: ['Source', 'At Summit'],
            rows: [
              ['Team contract', 'Players sign a standard contract negotiated by an agent: a base salary, with some incentives'],
              ['Endorsements', 'Local sponsors pay star players for appearances and social content'],
              ['Prize money', 'Little. Summit is a team sport with a league season, so contracts matter most'],
              ['Government funding', 'None for the pros, but its development academy may receive public support'],
            ],
          },
          { type: 'p', text: 'This matches the slides: team-sport athletes have **more short-term stability**, individual-sport athletes depend on **prize money**.' },
        ],
      },
      {
        kicker: 'The same question',
        title: 'Would Summit pay its women’s team the same?',
        blocks: [
          {
            type: 'steps',
            items: [
              'Start with the **principle**: fairness says the same pay for the same achievement. Market economics says pay should follow revenue.',
              'Then look at **revenue**: gate, media and sponsorship for each team, and the **investment** each has had.',
              'Reasonable answer: equal treatment on facilities and prize money at joint events, and a **share of revenue** that grows as the women’s team’s audience grows.',
            ],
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
      q: 'Which of the following is NOT one of the six ways athletes are paid?',
      options: [
        'Ownership of the league’s media rights',
        'Endorsements and corporate sponsorship',
        'Prize money and appearance fees',
        'Government funding',
      ],
      answer: 0,
      explanation: 'The six sources are endorsements, prize money and appearance fees, team contracts, incentives, government funding, and friends and family.',
      review: { section: 'plain', slide: 0 },
    },
    {
      id: 'q2',
      type: 'mcq',
      q: 'Why do athletes in individual sports rely heavily on prize money?',
      options: [
        'They usually have no fixed contract to compete',
        'They are banned from sponsorship',
        'Prize money is always equal for everyone',
        'They have guaranteed team salaries',
      ],
      answer: 0,
      explanation: 'Team-sport athletes have a fixed player contract, but individual-sport athletes depend on prize money, which varies with the sport and their results.',
      review: { section: 'plain', slide: 1 },
    },
    {
      id: 'q3',
      type: 'mcq',
      q: 'What mainly pays for prize money?',
      options: [
        'Media rights deals and sponsorship earned by the federation, league or event',
        'Athletes’ own fees',
        'Government taxes only',
        'Ticket refunds',
      ],
      answer: 0,
      explanation: 'Prize money is paid mainly thanks to media rights deals and sponsorship.',
      review: { section: 'plain', slide: 1 },
    },
    {
      id: 'q4',
      type: 'mcq',
      q: 'What happens with prize money at the Olympic Games?',
      options: [
        'None is paid, although some National Olympic Committees pay medal bonuses',
        'It equals the World Cup prize pool',
        'Only male athletes receive it',
        'Winners receive it from the host city',
      ],
      answer: 0,
      explanation: 'No prize money is paid at the Olympic Games, although some National Olympic Committees pay medal bonuses.',
      review: { section: 'plain', slide: 1 },
    },
    {
      id: 'q5',
      type: 'mcq',
      q: 'How much prize money does the Six Nations rugby tournament pay its men’s and women’s winners?',
      options: [
        'Men €7.78 million and women €0',
        'Equal for men and women',
        'Women €7.78 million and men €0',
        'Both €0',
      ],
      answer: 0,
      explanation: 'The tournament’s stance is that prize money for the women’s tournament would increase inequality in female rugby, which is itself a point of debate.',
      review: { section: 'plain', slide: 2 },
    },
    {
      id: 'q6',
      type: 'mcq',
      q: 'How did the 2023 Women’s World Cup prize pool ($110 million) compare with the 2022 men’s World Cup pool ($440 million)?',
      options: [
        'It was about a quarter of the men’s pool',
        'It was about half of the men’s pool',
        'It was equal to the men’s pool',
        'It was larger than the men’s pool',
      ],
      answer: 0,
      explanation: '110 ÷ 440 = 0.25, so 25%. The 2027 women’s pool of $150 million is about 23% of the men’s $655 million in 2026.',
      review: { section: 'real', slide: 1 },
    },
    {
      id: 'q7',
      type: 'mcq',
      q: 'Which is an argument FOR equal prize money?',
      options: [
        'Both train just as hard, so the prize recognizes achievement, not gender',
        'Men’s events always earn less',
        'Men play more sets',
        'Women’s sport has no audience',
      ],
      answer: 0,
      explanation: 'Fairness and equality, symbolic impact, commercial potential and, in some sports, comparable viewership are the main arguments for.',
      review: { section: 'plain', slide: 4 },
    },
    {
      id: 'q8',
      type: 'mcq',
      q: 'Which is an argument AGAINST equal prize money?',
      options: [
        'Prize money should match the revenue each category generates',
        'Equal pay promotes gender equality',
        'Women’s finals draw similar audiences',
        'Equal pay may grow the sport',
      ],
      answer: 0,
      explanation: 'The revenue argument says men’s events currently earn more. Others are different event structures, incentives and history.',
      review: { section: 'plain', slide: 4 },
    },
    {
      id: 'q9',
      type: 'mcq',
      q: 'In the Forbes 2026 data, how does the top female earner compare with the men’s list?',
      options: [
        'The top woman, about $33M, earns less than the 50th man at $54M',
        'The top woman earns more than the top man',
        'The top woman earns the same as the top man',
        'No woman appears in any list',
      ],
      answer: 0,
      explanation: 'Coco Gauff earned about $33M, against $54M for the 50th man. Nine of the top ten women are tennis players.',
      review: { section: 'plain', slide: 6 },
    },
    {
      id: 'q10',
      type: 'open',
      q: 'Exercise. Should men and women receive the same prize money for the same sport? Take a side, give two reasons, and answer the strongest argument against you.',
      answer: [
        'A strong answer names the principle it puts first (fairness and equality, or market-based economics) and argues from it.',
        'It gives two reasons with evidence, such as Grand Slam tennis paying equally, or the Six Nations paying women nothing, and answers the other side honestly, for example the revenue argument.',
        'It can reach a balanced view: equal prize money at joint events, and a revenue share that grows with the women’s game.',
      ],
      review: { section: 'plain', slide: 4 },
    },
  ],

  // ------------------------------------------------------------------ exam-level written questions
  exam: [
    {
      id: 'e1',
      marks: 8,
      q: 'Describe the main ways athletes earn income and explain why income differs so much between athletes.',
      answer: [
        'The six sources are endorsements and sponsorship, prize money and appearance fees, team contracts, incentives such as medal bonuses, government funding, and friends and family.',
        'Team sport athletes have fixed contracts and more short-term stability. Individual sport athletes rely on prize money, which depends on results and on how much media rights and sponsorship money the event earns.',
        'There is no prize money at the Olympics, and many Olympic athletes have little or no income. Government funding and family may be essential.',
        'At the top, a few stars take most of the money: the top 50 athletes earned about $4 billion in 2026, with just over $1 billion from endorsements and other off-field work.',
      ],
      marking: [
        'Names at least four sources of income (2)',
        'Explains team versus individual sports (2)',
        'Explains why income differs: media money, no Olympic prize money, funding (2)',
        'Uses a figure or example for the top earners (2)',
      ],
    },
    {
      id: 'e2',
      marks: 8,
      q: 'Discuss whether men and women should receive the same prize money, using examples.',
      answer: [
        'For: fairness (both train as hard and make similar sacrifices), symbolic impact for gender equality, commercial potential (low investment has held women’s sport back), and similar viewership in some sports such as Grand Slam tennis finals.',
        'Against: prize money should match revenue, which is higher for men’s events in many sports. Events differ in structure (men play five sets in tennis, women three). Pay rewards what attracts commercial interest, and organizers may say they cannot afford it until women’s sport grows.',
        'Examples: the four Grand Slams pay equally, World Athletics and World Aquatics are equal, while the Canadian Open pays about $1.124M to the men’s winner and $752,000 to the women’s, and the Six Nations pays women €0 against €7.78M for men.',
        'Judgment: depends on the principle. Fairness supports equal prize money. Market economics supports pay based on revenue. A reasonable view is equal prize money at joint events and a revenue share that grows with the women’s game.',
      ],
      marking: [
        'Arguments for, with reasons (2)',
        'Arguments against, with reasons (2)',
        'Uses examples from sports (2)',
        'Reasoned judgment that names the principle (2)',
      ],
    },
    {
      id: 'e3',
      marks: 6,
      q: 'Why are there so few women among the highest-paid athletes, and what could change it?',
      answer: [
        'Evidence: the top woman in 2026, Coco Gauff at about $33M, earned less than the 50th man at $54M, and nine of the top ten women are tennis players. The top man earned $275M.',
        'Reasons: earnings follow revenue, which comes from media rights, sponsorship and exposure, and women’s sport has historically had lower investment and less coverage. Prize pools are lower (the 2027 women’s World Cup pool of $150M against $655M for the men’s 2026).',
        'What could change it: more media coverage and rights value, more sponsors (women’s sport is attracting unprecedented investment), athletes building personal brands, and equal prize money in more events.',
      ],
      marking: [
        'Uses evidence of the gap (2)',
        'Explains reasons linked to revenue or investment (2)',
        'Suggests what could change it (2)',
      ],
    },
  ],

  videos: [],
};
