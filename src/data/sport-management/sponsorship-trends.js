// Foundations of Sport Management, Lecture 10 (16 November): trends in sports sponsorship.
// Built from the "Sports Sponsorship" slides: the twelve trends, the rise of women's sport sponsorship (with the 2025 Women's Rugby World Cup),
// cryptocurrency and blockchain sponsors, luxury brands in sport, and the Louis Vuitton and Formula 1 case.
// The review of Lecture 9 at the start of the slides (athlete endorsements, Guinness and the Six Nations, Arsenal and Emirates) is summarized
// in one slide. Lecture 9 itself is not in the slides received so far.
// All figures are as shown on the slides. The Summit numbers are made up and reuse the telecom sponsor from the activation topic.

export const sponsorshipTrendsTopic = {
  id: 'sponsorship-trends',
  course: 'sport-management',
  title: 'Trends in sports sponsorship',
  sessions: 'Session 10',
  reading: 'Lecture 10 slides (sponsorship trends, women’s sport, crypto, luxury, Louis Vuitton and F1)',
  minutes: 40,
  summary:
    'Sponsorship is moving from logo visibility to relationships: engagement, measurable results and authenticity. Includes the rise of women’s sport sponsors, crypto and blockchain, luxury brands, and Louis Vuitton in Formula 1.',

  // ------------------------------------------------------------------ plain words
  plain: [
    {
      kicker: 'The big idea',
      title: 'From “how many saw our logo?” to “what did it change?”',
      blocks: [
        {
          type: 'big',
          text: 'Sponsorship is shifting from **visibility-based marketing** to **relationship-based marketing**.',
        },
        {
          type: 'bullets',
          items: [
            'Sponsorship is still an important marketing tool and **spend keeps rising**. Global events remain major platforms, and sponsors now activate **before, during and after** the event, across several channels.',
            'The old question was how many people saw the logo. The new one is **how the partnership influenced fan behavior, brand perception and business performance**.',
            'The strongest partnerships combine **authentic athlete voices, measurable outcomes, digital content, AI-powered analytics, immersive experiences and long-term collaboration**.',
          ],
        },
      ],
    },
    {
      kicker: 'The twelve trends',
      title: 'Twelve trends, grouped so you can remember them',
      blocks: [
        {
          type: 'table',
          head: ['Group', 'Trends', 'In one line'],
          rows: [
            ['Measure it', '1 spend and multichannel activation, 2 from logo to engagement, 5 data-driven digital engagement', 'Sponsors judge success by purchase intent, awareness and engagement, not only TV audience size or impressions'],
            ['Experience and purpose', '3 experience-driven, 4 purpose and community, 8 continuous engagement', 'AR and VR, virtual ad boards, ESG themes and authenticity, and engagement beyond the big moments'],
            ['Athletes and creators', '6 athletes as ambassadors, 7 creator and content marketing', 'Athletes co-create content. Money moves from signage to social posts, podcasts and short video'],
            ['New money', '9 new industries, 10 women’s sport, 11 crypto and blockchain', 'Fashion, lifestyle, beauty and crypto brands target younger, more diverse fans'],
            ['Long term', '12 long-term partnerships', 'Multi-year deals with content, product development, community, employee programs and technology'],
          ],
        },
        { type: 'callout', title: 'Exam tip', text: 'You do not need all twelve word for word. Name the **five groups**, give one example in each, and say what changed: **visibility to relationships**.' },
      ],
    },
    {
      kicker: 'Athletes and creators',
      title: 'Why athletes are such strong sponsorship assets',
      blocks: [
        {
          type: 'bullets',
          items: [
            'Athletes can build **human connections** with fans, who have strong emotional ties to them.',
            'They have **personal brands and large social followings** and can influence purchases.',
            'It is **not only star power**. Brands check an athlete’s own reach, content quality and engagement. They partner with the athlete’s own media.',
            'Endorsements must **align with values**, not only performance. **Female athletes** are gaining prominence as endorsement assets.',
            'There are **no guarantees** for the brand. Athletes increasingly want **co-creation, ownership and partnership** (equity, long-term profit share) instead of only an upfront fee.',
          ],
        },
        { type: 'p', text: 'This slide summarizes the review at the start of the Lecture 10 slides. Lecture 9 itself is not in this app yet.' },
      ],
    },
    {
      kicker: 'Women’s sport',
      title: 'Women’s sport sponsorship: strong impact at an affordable price',
      blocks: [
        {
          type: 'kpis',
          items: [
            { label: 'UK adults more favorable to a brand that sponsors women’s sport', value: '30%', note: 'against 20% for a comparable men’s sponsorship' },
          ],
        },
        {
          type: 'bullets',
          items: [
            'Tennis, gymnastics and golf have long been “marketable”. Soccer, rugby and basketball now see **unprecedented viewership and attendance**.',
            '**Unbundling**: women’s sport was historically bundled with men’s sponsorship. Properties now sell it separately.',
            'Drivers: **rapid audience growth, expanding broadcast rights, new sponsorship inventory from league expansion and strong engagement among younger fans**.',
            'Brands **reach consumers they did not reach through men’s sport**, so brands outside traditional sports categories enter. Beauty examples: Charlotte Tilbury with Formula 1, Sephora with two WNBA teams (New York and Golden State), e.l.f. with the National Women’s Soccer League.',
            'Women are more likely to favor brands that sponsor women’s sport, and sponsors can **measure** the impact with analytics.',
          ],
        },
      ],
    },
    {
      kicker: 'A case',
      title: 'The 2025 Women’s Rugby World Cup',
      blocks: [
        {
          type: 'kpis',
          items: [
            { label: 'Social impressions', value: '1.1bn', note: 'World Rugby’s digital-first strategy' },
            { label: 'Tickets sold', value: '440,000', note: '32 matches, 43% female buyers' },
            { label: 'Final attendance', value: '81,885', note: 'a record, at Twickenham' },
            { label: 'UK TV audience for the final', value: '5.8M', note: 'BBC One' },
          ],
        },
        {
          type: 'bullets',
          items: [
            'It drew **younger, more diverse fans**, especially on TikTok and Instagram. **Two-thirds of new followers were female**.',
            'The sponsorship program **sold out**, with traditional categories and brands new to the sport. Unilever signed through its **Dove and Rexona** brands.',
            'It shows how **audience, media and sponsors grow together**.',
          ],
        },
      ],
    },
    {
      kicker: 'Crypto',
      title: 'Cryptocurrency and blockchain sponsors: boom, crash, reset',
      blocks: [
        {
          type: 'steps',
          items: [
            'Crypto and blockchain firms have sponsored sport **since about 2014**, and grew **much faster than traditional categories between 2019 and 2021**.',
            'After the **2022 crash**, many deals were ended or restructured, budgets fell, leagues became cautious and regulators looked harder at crypto advertising.',
            'Established players (Crypto.com, Coinbase, Bitget) stayed, with **responsible marketing and long-term alignment**. Teams now choose partners with clearer licensing and transparency.',
          ],
        },
        {
          type: 'table',
          head: ['What the brands want', 'What it can bring'],
          rows: [
            ['Awareness and mainstream credibility', 'Borrowed trust from a respected team or event'],
            ['Fan engagement through digital collectibles and tokens', 'Fans vote on club matters such as match locations, bus design or even kit design'],
            ['To promote wallets, exchanges, stablecoins and payments', 'Customer acquisition and transactions that can be measured'],
            ['To show practical uses beyond trading', 'Technology, investment and long-term innovation (Hedera, Polygon)'],
          ],
        },
        { type: 'callout', tone: 'warn', title: 'The critical question', text: 'Success depends on **legitimacy and fan engagement**. Can the credibility of a sports property transfer to a crypto brand, and does it make sense as a sponsor?' },
      ],
    },
    {
      kicker: 'Luxury',
      title: 'Luxury brands in sport: from exclusivity to strategic accessibility',
      blocks: [
        {
          type: 'p',
          text: 'A luxury good is not essential but is highly desirable and linked to wealth, prestige and quality. It must be **desired by all but attainable by only a few**. Luxury has long used elite sports such as polo, golf and sailing. Now it is moving toward **strategic accessibility**: using sport’s universal appeal while keeping an air of aspiration.',
        },
        {
          type: 'table',
          head: ['Why luxury wants sport', 'What it means'],
          rows: [
            ['Brand image', 'Sport helps modernize the image. Athletes and brands share a commitment to excellence'],
            ['Brand visibility', 'Large digital and social audiences, and access to affluent, aspirational fans'],
            ['Relatability', 'Matching a brand to a sport: Rolex with tennis and F1, Lacoste with tennis'],
            ['Creative marketing', 'Direct ads work less well for luxury, so integration must be subtle'],
            ['Media coverage', 'Mentions, logo visibility, sponsored content and social engagement'],
          ],
        },
        {
          type: 'bullets',
          items: [
            'Sport and luxury **collaborate** on collections, creating hybrid identities. Some pieces resell for up to **10 times** their original value.',
            'Examples: Emporio Armani has outfitted the Italian Olympic teams since 2012. Lanvin partnered with AS Monaco basketball. At Paris 2024, LVMH brands made the medals (Chaumet), medal cases and torches (Louis Vuitton), and the French delegation outfits (Berluti).',
          ],
        },
      ],
    },
    {
      kicker: 'Judge the deal',
      title: 'Louis Vuitton and Formula 1: effective, but how do you know?',
      blocks: [
        {
          type: 'columns',
          items: [
            { title: 'The deal', text: 'Official Partner of F1 from 2025, part of LVMH’s **ten-year** global partnership. Activation: bespoke **trophy trunks** for winners, trackside branding and title sponsorship of the 2025 Australian GP and 2026 Monaco GP.' },
            { title: 'What worked', text: 'The trunks put the brand **in the podium moment**. It reached **younger, more diverse audiences**, key for the future of luxury. The aim is to become a **cultural brand**.' },
            { title: 'The limits', text: 'No public figures show **direct sales growth**. **63% of UK respondents** said a fashion brand’s link to a sporting event would not change their buying. Ten years is a big bet.' },
          ],
        },
        { type: 'callout', title: 'The takeaway', text: 'Judge it by whether it changes **perceptions, attracts new customers and adds revenue**, not by how many people saw the logo.' },
      ],
    },
  ],

  // ------------------------------------------------------------------ terms
  terms: [
    { term: 'Relationship-based marketing', def: 'Sponsorship built on long-term connection with fans and measurable outcomes, instead of logo visibility alone.' },
    { term: 'Visibility-based marketing', def: 'Judging sponsorship by how many people saw the brand, such as impressions or TV audience size.' },
    { term: 'Co-creation', def: 'An athlete and a brand building a campaign or product together, instead of the athlete only appearing in an advertisement.' },
    { term: 'Creator and content marketing', def: 'Paying for athlete social content, behind-the-scenes videos, podcasts and short video, not only signage or shirt space.' },
    { term: 'Unbundling', def: 'Selling women’s sport sponsorship separately instead of as part of a men’s package.' },
    { term: 'Purchase intent', def: 'How likely a consumer is to buy a product. A metric sponsors track with fan data.' },
    { term: 'Strategic accessibility', def: 'Luxury brands using sport’s wide appeal to reach more people while keeping an aspirational image.' },
    { term: 'Luxury good', def: 'A product that is not essential but highly desirable, linked to wealth, prestige and quality.' },
    { term: 'Official Partner', def: 'A sponsor with a formal, recognized relationship with a property, for example Louis Vuitton with Formula 1.' },
    { term: 'Digital collectible', def: 'A digital item, such as a token, that fans can hold or trade. Crypto sponsors use them to engage fans.' },
  ],
  cards: [
    { front: 'How is sponsorship changing?', back: 'From logo visibility to relationship-based marketing: fan engagement, measurable business outcomes, cultural relevance and long-term partnerships.' },
    { front: 'What is the key question for brands now?', back: 'Not how many people saw the logo, but how the partnership influenced fan behavior, brand perception and business performance.' },
    { front: 'Name four ingredients of the strongest sponsorships today', back: 'Authentic athlete voices, measurable outcomes, digital content, AI-powered analytics, immersive fan experiences and long-term collaboration (any four).' },
    { front: 'What is the return on women’s sport sponsorship?', back: 'Superior return at an affordable price: 30% of UK adults felt more favorable to a brand sponsoring women’s sport, against 20% for a comparable men’s sponsorship.' },
    { front: 'What drives women’s sport sponsorship growth?', back: 'Rapid audience growth, expanding broadcast rights, new inventory from league expansion and strong engagement among younger fans.' },
    { front: 'What happened to crypto sponsorship after 2022?', back: 'Deals were ended or restructured, budgets fell and leagues and regulators became cautious. Established players stayed with more responsible, long-term marketing.' },
    { front: 'Why do luxury brands sponsor sport?', back: 'Brand image, brand visibility, relatability, creative marketing and media coverage.' },
    { front: 'What are the limits of Louis Vuitton’s F1 deal?', back: 'No public evidence of direct sales growth, awareness does not always change buying (63% of UK respondents), and a ten-year deal makes long-term returns uncertain.' },
  ],

  // ------------------------------------------------------------------ real example
  real: {
    title: 'The 2025 Women’s Rugby World Cup',
    note: 'Figures are as shown on the Lecture 10 slides. They come from World Rugby’s reporting of the tournament.',
    slides: [
      {
        kicker: 'The numbers',
        title: 'A digital-first tournament that sold out',
        blocks: [
          {
            type: 'kpis',
            items: [
              { label: 'Social impressions', value: '1.1bn', note: '' },
              { label: 'Tickets sold', value: '440,000', note: '43% to women' },
              { label: 'Final attendance', value: '81,885', note: 'record, Twickenham' },
              { label: 'BBC One audience', value: '5.8M', note: 'the final, England v Canada' },
            ],
          },
          {
            type: 'bullets',
            items: [
              'Women made up **two-thirds of all new followers**, and the tournament attracted younger, more diverse fans on TikTok and Instagram.',
              'The sponsorship program sold out with **traditional categories and brands new to the sport**, including Unilever’s Dove and Rexona.',
            ],
          },
        ],
      },
      {
        kicker: 'Reading it',
        title: 'How the trends show up in one event',
        blocks: [
          {
            type: 'table',
            head: ['Trend', 'In the Rugby World Cup'],
            rows: [
              ['Women’s sport attracting investment', 'Sold-out sponsorship program, with new brands'],
              ['Digital, data-driven engagement', 'A digital-first strategy and 1.1 billion social impressions'],
              ['New industries and new fans', 'Consumer goods brands, and a younger, more diverse audience'],
              ['Audience, media and sponsors grow together', 'Record crowd, 5.8 million on BBC One and new partners'],
            ],
          },
          { type: 'callout', title: 'How to use it', text: 'In an essay on women’s sport, use this as evidence that **audience growth, media coverage and sponsor interest reinforce each other**.' },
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
                title: 'With a billion social media impressions, Women’s Rugby World Cup 2025 created new stars and a new addressable audience (World Rugby)',
                url: 'https://www.world.rugby/news/1018064/with-a-billion-social-media-impressions-womens-rugby-world-cup-2025-created-new-stars-and-a-new-addressable-audience',
                note: 'World Rugby. 1.1 billion social impressions on owned channels and the digital-first strategy.',
              },
              {
                title: 'Women’s Rugby World Cup 2025 leaves powerful legacy (World Rugby)',
                url: 'https://www.world.rugby/news/1042587/womens-rugby-world-cup-2025-leaves-powerful-legacy-as-reports-highlight-positive-impact-on-england-and-the-global-game',
                note: 'World Rugby. A record 81,885 at the final at Twickenham, and 444,465 tickets sold in total (the slides round this to 440,000).',
              },
              {
                title: 'Women’s Rugby World Cup: five takeaways (Planet Rugby)',
                url: 'https://www.planetrugby.com/news/womens-rugby-world-cup-five-takeaways-as-ellie-kildunne-must-have-shackles-removed-and-a-key-lesson-for-world-rugby-after-record-breaking-tournament1',
                note: 'Planet Rugby. The final had a reported peak audience of 5.8 million across TV and streaming on the BBC.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ sports example (fictional)
  sports: {
    title: 'Summit’s telecom sponsor, measured the new way',
    universe: 'summit',
    slides: [
      {
        kicker: 'Old and new',
        title: 'The same sponsor, two ways to judge it',
        blocks: [
          {
            type: 'table',
            head: ['', 'Visibility-based', 'Relationship-based'],
            rows: [
              ['Question', 'How many people saw the logo?', 'What did the partnership change?'],
              ['Evidence', 'Impressions and TV audience size', 'New customers, purchase intent, engagement and sales'],
              ['Summit’s telecom sponsor', 'Large audience for 40 home games', '9,000 new customers worth $800 each'],
            ],
          },
          {
            type: 'steps',
            items: [
              'Fee: **$6 million** a year. Audience reached: **600,000** fans.',
              '1.5% of 600,000 is **9,000** new customers, each worth **$800**: 9,000 × $800 = **$7.2 million**.',
              'Return: (7.2 − 6) ÷ 6 = **+20%**. This is a business outcome, not an impression count.',
            ],
          },
        ],
      },
      {
        kicker: 'Next step',
        title: 'What a modern Summit partnership could add',
        blocks: [
          {
            type: 'table',
            head: ['Trend', 'What Summit could do'],
            rows: [
              ['Athletes as creators', 'Let players co-create behind-the-scenes content with the sponsor'],
              ['Long-term partnerships', 'Move from a one-year deal to a multi-year plan with community programs'],
              ['Data-driven engagement', 'Use fan data to measure purchase intent, not only audience size'],
              ['Women’s sport', 'Unbundle a women’s team package and sell it to a brand new to hockey'],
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
      q: 'What best describes the main change in sports sponsorship?',
      options: [
        'A move from logo visibility to relationship-based marketing with measurable outcomes',
        'A move from long-term deals to one-off deals',
        'A move away from digital content',
        'A move from athletes to stadium signage only',
      ],
      answer: 0,
      explanation: 'Sponsorship is shifting from visibility-based marketing to relationship-based marketing: fan engagement, measurable business outcomes and cultural relevance.',
      review: { section: 'plain', slide: 0 },
    },
    {
      id: 'q2',
      type: 'mcq',
      q: 'Which metric reflects the newer way of judging sponsorship?',
      options: [
        'Purchase intent and social engagement',
        'Television audience size alone',
        'The number of logos on the stadium wall',
        'The age of the sponsor',
      ],
      answer: 0,
      explanation: 'With data from digital engagement, brands evaluate awareness, purchase intent, social engagement and personalization, instead of only TV audience size or impressions.',
      review: { section: 'plain', slide: 1 },
    },
    {
      id: 'q3',
      type: 'mcq',
      q: 'What does “unbundling” mean in women’s sport sponsorship?',
      options: [
        'Selling women’s sport sponsorship separately instead of as part of a men’s package',
        'Removing sponsors from women’s sport',
        'Selling all sponsorship as one package',
        'Paying athletes in equity',
      ],
      answer: 0,
      explanation: 'Women’s sport was historically bundled with men’s sponsorship. Properties now unbundle it amid rising interest and investment.',
      review: { section: 'plain', slide: 3 },
    },
    {
      id: 'q4',
      type: 'mcq',
      q: 'What did the research on UK adults find about brands that sponsor women’s sport?',
      options: [
        'More adults felt favorable toward a brand sponsoring women’s sport (30%) than toward a comparable men’s sponsorship (20%)',
        'Fewer adults felt favorable toward women’s sport sponsors than toward men’s sport sponsors',
        'There was no difference between the two',
        'Attitudes toward sponsors were not measured',
      ],
      answer: 0,
      explanation: '30% of UK adults felt more favorable toward a brand sponsoring women’s sport, against 20% for a comparable men’s sponsorship.',
      review: { section: 'plain', slide: 3 },
    },
    {
      id: 'q5',
      type: 'mcq',
      q: 'Which is a driver of the growth in women’s sport sponsorship?',
      options: [
        'Rapid audience growth and expanding broadcast rights',
        'Fewer televised matches',
        'A ban on first-time sponsors',
        'Falling engagement among younger fans',
      ],
      answer: 0,
      explanation: 'Key drivers are rapid audience growth, expanding broadcast rights, new inventory from league expansion and strong engagement among younger fans.',
      review: { section: 'plain', slide: 3 },
    },
    {
      id: 'q6',
      type: 'mcq',
      q: 'What happened to crypto and blockchain sponsorship after the 2022 market crash?',
      options: [
        'Many deals were ended or restructured and leagues became more cautious',
        'Sponsorship spending doubled immediately',
        'Regulators stopped looking at crypto advertising',
        'Every crypto sponsor left sport',
      ],
      answer: 0,
      explanation: 'The landscape cooled, with reduced budgets, more selective partnerships and more regulatory scrutiny. Established players such as Crypto.com and Coinbase stayed.',
      review: { section: 'plain', slide: 5 },
    },
    {
      id: 'q7',
      type: 'mcq',
      q: 'Which brand activation is part of Louis Vuitton’s Formula 1 partnership?',
      options: [
        'Bespoke trophy trunks for Grand Prix winners',
        'Ownership of a race team',
        'Control of F1’s media rights',
        'Selling cars at the track',
      ],
      answer: 0,
      explanation: 'Louis Vuitton makes trophy trunks, has trackside branding and title sponsorship of the 2025 Australian GP and 2026 Monaco GP.',
      review: { section: 'plain', slide: 7 },
    },
    {
      id: 'q8',
      type: 'mcq',
      q: 'Which is a limit of the Louis Vuitton and F1 partnership?',
      options: [
        'There is no public evidence of direct sales growth from it',
        'It has no visibility',
        'Formula 1 has no younger fans',
        'It lasts only one season',
      ],
      answer: 0,
      explanation: 'It created visibility and cultural relevance, but sales growth is not publicly established, and 63% of UK respondents said such a link would not influence their buying.',
      review: { section: 'plain', slide: 7 },
    },
    {
      id: 'q9',
      type: 'mcq',
      q: 'Why do luxury brands sponsor sport more strategically now?',
      options: [
        'They are moving from exclusivity toward strategic accessibility, using sport’s universal appeal',
        'They want to stay hidden from the public',
        'They avoid younger consumers',
        'They only sponsor local clubs',
      ],
      answer: 0,
      explanation: 'Luxury must be desired by all but attainable by few. Sport lets brands reach wider audiences while keeping an air of aspiration, excellence and youthfulness.',
      review: { section: 'plain', slide: 6 },
    },
    {
      id: 'q10',
      type: 'open',
      q: 'Exercise. Pick a sponsorship you know. Say whether it is judged on visibility or on relationships, and name two measures you would use.',
      answer: [
        'A strong answer says what the sponsor wants (awareness, sales, image, new customers) and picks measures to match: purchase intent, social engagement, new customers, content views or sales linked to the campaign.',
        'It says why logo counts and TV audience alone are not enough, and what longer-term outcome the partnership should change (fan behavior, brand perception, business performance).',
      ],
      review: { section: 'plain', slide: 0 },
    },
  ],

  // ------------------------------------------------------------------ exam-level written questions
  exam: [
    {
      id: 'e1',
      marks: 8,
      q: 'Explain how sports sponsorship is changing, giving four of the trends.',
      answer: [
        'Overall shift: from visibility-based marketing (logo and impressions) to relationship-based marketing built on engagement, measurable outcomes and cultural relevance.',
        'Measurement: sponsors use fan data to judge awareness, purchase intent and engagement instead of only TV audience size.',
        'Experience and purpose: AR and VR experiences, virtual ad boards, and ESG themes, because fans expect authenticity and a contribution beyond promotion.',
        'Athletes and creators: athletes co-create campaigns, and money moves to social content, podcasts and short video.',
        'New money: new industries (fashion, lifestyle, beauty), women’s sport and crypto, and long-term partnerships replacing one-off deals.',
      ],
      marking: [
        'States the overall shift from visibility to relationships (2)',
        'Explains the measurement or data trend (2)',
        'Explains an experience, purpose or athlete trend (2)',
        'Explains new money or long-term partnerships, with an example (2)',
      ],
    },
    {
      id: 'e2',
      marks: 8,
      q: 'Why is women’s sport an attractive sponsorship opportunity, and what are the risks or limits for a brand?',
      answer: [
        'Return: women’s sport can deliver strong impact at an affordable price. 30% of UK adults felt more favorable toward a brand sponsoring women’s sport, against 20% for a comparable men’s sponsorship.',
        'Growth: rapid audience growth, expanding broadcast rights, new inventory from league expansion and engaged younger fans. The 2025 Women’s Rugby World Cup had 1.1 billion social impressions and a sold-out sponsorship program.',
        'Reach: brands reach consumers they did not reach through men’s sport, so brands from beauty and other categories enter (Sephora with WNBA teams, e.l.f. with the NWSL).',
        'Measurement: sponsors can quantify impact with analytics.',
        'Limits: audiences and rights values are still smaller than in many men’s properties, and a brand should check authenticity and fit rather than follow a trend.',
      ],
      marking: [
        'Evidence of return or favorability (2)',
        'Growth drivers (2)',
        'New audiences or new brands, with an example (2)',
        'A reasoned limit or risk (2)',
      ],
    },
    {
      id: 'e3',
      marks: 8,
      q: 'Evaluate whether the Louis Vuitton and Formula 1 partnership is an effective use of sponsorship.',
      answer: [
        'The deal: official partner since 2025 within LVMH’s ten-year partnership. Activation includes trophy trunks, trackside branding and title sponsorship of the 2025 Australian GP and 2026 Monaco GP.',
        'Effective: the trunks make the brand part of the podium moment, and it reaches younger, more diverse audiences and builds cultural relevance.',
        'Limits: no public figures show direct sales growth, and 63% of UK respondents said a fashion brand’s link to a sporting event would not influence their buying. A ten-year deal makes long-term effectiveness uncertain.',
        'Judgment: it should be judged by perceptions, new luxury customers and revenue, not only by logo exposure. It works as brand building. Whether it works commercially depends on whether exposure turns into consumer preference.',
      ],
      marking: [
        'Describes the deal and the activation (2)',
        'Explains what worked (2)',
        'Explains the limits with evidence (2)',
        'Reasoned judgment with criteria (2)',
      ],
    },
  ],

  videos: [],
};
