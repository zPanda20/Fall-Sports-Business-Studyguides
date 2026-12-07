// Foundations of Sport Management: exam preparation guide for the final exam (Wed 16 December 2026).
// Format as given by the instructor: 17 multiple choice (20 points, 3 with two correct answers), 4 short answers (30 points),
// 2 essays (35 points; the first is compulsory, then one of two options). Two hours.
//
// Facts marked `public: true` come from public sources, not from the lecture slides, because the slides for the sessions on
// women's sport, athlete income and analytics are not in the app yet (see `gaps`). Everything else is from the slides.

export const examPrep = {
  format: [
    { part: 'Part A. Multiple choice', detail: '17 questions, 20 points. Basic facts and definitions. Choose the best answer. Three questions have two correct answers (we count them as 2 points each, so 14 × 1 + 3 × 2 = 20).' },
    { part: 'Part B. Short answers', detail: '4 questions, 30 points, about 6 to 7 points each (the practice ones are 8, 8, 7 and 7). Not a big essay: key issues and concepts, and recall of relevant information.' },
    { part: 'Part C. Essays', detail: '2 essays, 35 points. The first is compulsory. For the second you pick one of two. Write a proper essay: introduction, body, conclusion. Analytical, with the interconnection between things and different stakeholders.' },
  ],
  note: 'These three parts add up to 85 points. If the real exam has another section that makes up the rest, ask the instructor what it is.',

  timePlan: [
    { part: 'Part A: 17 multiple choice', points: 20, minutes: 22, tip: 'About 75 seconds each. Do the two-answer questions slowly, and mark both. Skip and return if stuck.' },
    { part: 'Part B: 4 short answers', points: 30, minutes: 40, tip: 'About 10 minutes each. One distinct point per mark. Do not write an essay.' },
    { part: 'Part C: 2 essays', points: 35, minutes: 50, tip: 'About 25 minutes each: 3 to plan, 18 to write, 4 to check. Start with the compulsory one.' },
    { part: 'Check and spare time', points: 0, minutes: 8, tip: 'Read the essay introductions again. Add any missing key term or example.' },
  ],

  mcqTips: [
    'Learn the **definitions and lists** first: the five pillars, the three sectors of sports marketing, the F1 sponsorship benefits, the ways to divide media rights (territory, time, platform, content, exclusivity), the 15 media trends in short form.',
    'On a **choose TWO** question, find the two answers you are sure about and test the others against them. Both must be right for full marks.',
    'Wrong options are usually **too absolute** (“only”, “never”, “all”) or **the opposite of the true statement**, such as “exclusive rights give wider reach”.',
  ],

  shortMethod: [
    '**Count the marks.** A 7 or 8 point question needs 7 or 8 separate, specific points. One idea per line.',
    '**Define, explain, apply.** Start with a one-line definition. Then give uses or reasons. End with a relevance, an example or a limit.',
    '**Use the stem’s words.** “What are data analytics and how are they relevant to sporting organizations?” has two parts: what they are, and why they matter. Answer both.',
    '**Name real examples** from the course: Oracle and Red Bull, MotoGP on-bike cameras, the NFL’s separate packages, the 1984 Olympics, Coco Gauff’s earnings.',
    'Bullet points or short sentences are fine. Spend your time on content, not on style.',
  ],

  essayMethod: [
    { step: 'Introduction (2 to 3 sentences)', text: 'Define the key terms, say what the question is really asking, and **state your position** in one sentence. End with the order you will take (“I will look at fans, clubs, media and sponsors”).' },
    { step: 'Body (4 or 5 paragraphs)', text: 'One idea per paragraph, with the **PEEL** pattern: **P**oint, **E**vidence (a figure or example from the course), **E**xplain why it matters, **L**ink back to the question or to another pillar or stakeholder.' },
    { step: 'Interconnection', text: 'Say it in words: “Media rights bring audiences, **which** attract sponsors, **which** pay for ..., **which** feeds back into fan engagement.” Examiners reward the link, not the list.' },
    { step: 'Different stakeholders', text: 'Name at least four (fans, clubs and leagues, athletes, media companies, sponsors, governing bodies) and say what each **gains or risks**. Show that their interests can conflict.' },
    { step: 'Evaluation', text: 'Give a limit, a risk or a counter-argument, then judge it. “Reach is not the same as revenue.” “Measurable does not mean meaningful.” Say **who** benefits most and **under what conditions**.' },
    { step: 'Conclusion (2 to 3 sentences)', text: 'Answer the question directly, add a condition (“provided that ...”), and leave one clear takeaway. Do not introduce new evidence.' },
  ],
  essayWords: 'A 17 or 18 mark essay in about 25 minutes is roughly 450 to 600 words. Plan for 5 or 6 paragraphs.',

  themes: [
    {
      id: 'tech',
      title: 'Technology in sport and its development',
      ask: 'Likely wording: “Discuss how technology has developed in sport and evaluate its effects on different stakeholders.”',
      topics: [['sports-media-rights', 'Media rights and consumption'], ['stakeholder-fan-engagement', 'Fan engagement'], ['sponsorship-f1-activation', 'F1, Oracle and activation']],
      timeline: [
        'Print and linear broadcast TV (scheduled, free-to-air and pay TV)',
        'Cable and satellite, and the media rights boom (1984 Olympics was the turning point)',
        'Streaming and OTT: video over the internet, bypassing cable and broadcast',
        'Social media and short-form clips, second screens (87% of fans use one)',
        'Data, AI and immersive technology: personalization, stats overlays, AR and VR, on-bike cameras',
      ],
      evidence: [
        '74% of Millennials and 71% of Gen Z stream sport online.',
        'The media ecosystem is becoming more fragmented, digital, data-driven, global and consumer focused.',
        'Drone racing: real-time speed and position overlays and first-person-view footage.',
        'MotoGP: wearable technology and on-bike cameras give a rider’s-eye view.',
        'Oracle and Red Bull Racing: a five-year deal of about $300 to $500 million. Oracle’s cloud cuts the cost of billions of simulations.',
        'Global media rights: about $58 billion in 2025, over $78 billion by 2030.',
      ],
      plan: [
        'Introduction: technology changes how sport is produced, distributed, watched and paid for. Position: it creates value but unevenly.',
        'Development: from broadcast to streaming to data and immersive tools.',
        'Fans: choice, access, immersion. Risk: fragmentation and many subscriptions.',
        'Clubs and media: direct relationships, data, subscriptions. Risk: cost, dependence on platforms.',
        'Sponsors: technology firms showcase products (Oracle), but must measure return.',
        'Evaluation and conclusion: who gains most (rights holders with scale and data), and the condition (content and authenticity still matter).',
      ],
      practice: { short: ['a1', 'a2', 'b3'], essay: ['k1', 'p1', 'p4'] },
    },
    {
      id: 'pillars',
      title: 'The five pillars and their interconnection',
      ask: 'Likely wording: “The sport business ecosystem is an interconnected network. Discuss, using the five pillars.”',
      topics: [['sport-industry-ecosystem', 'The ecosystem and the five pillars'], ['sports-marketing', 'Sports marketing'], ['sports-sponsorship', 'Sponsorship']],
      timeline: [
        '**Sports marketing**: promotes sport (marketing of sport) and uses sport to promote brands (marketing through sport).',
        '**Media rights**: the right to show events. Often the biggest revenue source. Value flows to salaries, venues and production.',
        '**Data analytics**: turns fan, commercial and performance data into decisions.',
        '**Fan and community engagement**: the center of the network. Most engagement happens beyond live event time.',
        '**Sports sponsorship**: brands pay for rights and association, then activate them (at least 1:1, sometimes 5:1).',
      ],
      evidence: [
        'The 1984 Summer Olympics was the turning point of the media value explosion.',
        'Fans are not all alike: diehard, general sport and entertainment (the largest), and business fans.',
        'Core sports industry about $500 billion. Broader sports economy about $2.3 trillion.',
        'Fan engagement data helps optimize advertising revenue, sponsorship, subscriptions, future rights and distribution.',
        'F1 team sponsorship: about $2.04 billion in 2024 across about 340 deals.',
      ],
      plan: [
        'Introduction: define the ecosystem and the five pillars, with fans at the center. Position: they create value together, unevenly.',
        'One short paragraph per pillar, each with one fact.',
        'The links: engagement creates audiences, audiences attract rights buyers and sponsors, their money funds salaries and content, data sharpens every decision, and value flows back into engagement. Write two full chains.',
        'Stakeholders: who gains most, who is exposed (small clubs reliant on one pillar, fans facing paywalls).',
        'Evaluation: dependence cuts both ways. If fans disengage, every pillar weakens.',
        'Conclusion with a condition.',
      ],
      practice: { short: ['a4', 'b1', 'b2'], essay: ['k2', 'x5', 'p3'] },
    },
    {
      id: 'women',
      title: 'Women’s sport and the pay difference',
      ask: 'Likely wording: “Women’s sport is growing but pay differences remain. Discuss.”',
      topics: [['sport-mgmt-intro', 'The industry and the Nielsen report (slide: women’s sport and pay facts)'], ['sports-media-rights', 'Media rights']],
      timeline: [
        '**Separate the kinds of pay**: prize money (set by the event), salaries (set by the club or league), endorsements (set by the market).',
        '**Growth**: audience, media rights, sponsors and social media are all growing.',
        '**The gap**: pay follows revenue, and women’s sport has had less exposure and investment. Many leagues are young.',
        '**What changes it**: campaigns and bargaining (tennis, the WNBA), more exposure and rights value, sponsor investment.',
        '**Who can act**: governing bodies, media companies, sponsors, athletes and unions, and fans.',
      ],
      evidence: [
        'Interest in women’s sport: 50% of the global population in 2024, up from 45% in 2022 (Nielsen). Women make up 47% of women’s sports fans.',
        'Media rights growth to 2030 is partly driven by cricket and women’s sport.',
        'Public fact: the US Open paid equal prize money from 1973 and all four Grand Slams were equal by 2007.',
        'Public fact: Women’s World Cup 2023 prize money $110 million against $440 million at the men’s 2022 World Cup (about a quarter).',
        'Public fact: WNBA 2026 agreement, cap $7 million (from $1.5 million), average salary about $583,000, about 20% of revenue shared.',
        'Public fact: Forbes 2025, Coco Gauff about $33 million ($25 million off court). No woman in the overall top 50 since 2023.',
      ],
      plan: [
        'Introduction: say which kind of pay you discuss. Position: revenue and history explain most of the gap, but it can be narrowed.',
        'Growth, with Nielsen and media rights evidence.',
        'The gap, with one figure from football, one from basketball, and one from endorsements.',
        'The tennis case: proof that a gap can close, and that other tour events still lag.',
        'Stakeholders: governing bodies, media, sponsors, athletes and fans, each with one action.',
        'Evaluation: equal prize money is easier than equal salaries, which depend on revenue. Conclude with a condition.',
      ],
      practice: { short: ['a3'], essay: ['k3', 'p2'] },
    },
  ],

  numbers: [
    ['Core sports industry / broader sports economy', 'About $500 billion / about $2.3 trillion'],
    ['Global sports media rights', 'About $58 billion in 2025, over $78 billion by 2030'],
    ['Second screen / streaming', '87% of fans use a second screen. 74% of Millennials and 71% of Gen Z stream sport'],
    ['Activation ratio', 'At least 1:1, sometimes up to 5:1 (on a $6M fee, $12M to $36M in total)'],
    ['F1 team sponsorship, 2024', 'About $2.04 billion, about 340 deals, about $6 million per deal'],
    ['Oracle and Red Bull Racing', 'Five-year title deal, about $300 to $500 million (about $60 to $100 million a year)'],
    ['Women’s sport interest (Nielsen)', '45% of the global population in 2022, 50% in 2024'],
    ['Turning point for media rights', '1984 Summer Olympics'],
    ['Women’s World Cup prize money (public)', '$110 million in 2023, against $440 million for men in 2022'],
    ['Grand Slam equal prize money (public)', 'US Open 1973, Australian Open consistently from 2001, all four by 2007'],
    ['WNBA 2026 agreement (public)', 'Cap $7 million (from $1.5 million), average salary about $583,000, about 20% revenue share'],
  ],

  gaps: [
    'The slides for **Sessions 10, 11 and 12** (women’s sport and sponsorship trends, athlete incomes and the gender pay gap, and analytics) are not in the app. Women’s sport, pay and analytics answers combine what the other lectures say with public facts, which are marked. Send those slides and the answers can be matched to your instructor’s examples.',
    'Public figures change. Use them as evidence only if your session notes agree, and say “reported” or “in 2023” when you write them.',
  ],
};
