// Foundations of Sport Management: exam preparation guide for the final exam (Wed 16 December 2026).
// Format as given by the instructor: 17 multiple choice (20 points, 3 with two correct answers), 4 short answers (30 points),
// 2 essays (35 points; the first is compulsory, then one of two options). Two hours.
//
// Facts come from the lecture slides in this app. Women's sport, sponsorship trends and athlete income are from Lectures 10 and 11.
// The data analytics session (Lecture 12) and the review of the semester are not in the app yet (see `gaps`).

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
    { step: 'Implications and strategic responses', text: 'Say what the change means for each stakeholder, then what a club, league, broadcaster or sponsor **should do about it**. Essays on contemporary challenges often ask for this.' },
    { step: 'Evaluation', text: 'Give a limit, a risk or a counter-argument, then judge it. “Reach is not the same as revenue.” “Measurable does not mean meaningful.” Say **who** benefits most and **under what conditions**.' },
    { step: 'Conclusion (2 to 3 sentences)', text: 'Answer the question directly, add a condition (“provided that ...”), and leave one clear takeaway. Do not introduce new evidence.' },
  ],
  essayAim: 'The instructor describes the essay as assessing important contemporary challenges and developments in the sports industry: understand the broader industry transformation, identify its **implications**, consider **strategic responses**, and build a **logical argument** with critical thinking.',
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
      topics: [['athlete-income', 'Athlete income and the male and female gap'], ['sponsorship-trends', 'Sponsorship trends and women’s sport'], ['sport-mgmt-intro', 'The Nielsen report']],
      timeline: [
        '**Separate the kinds of pay**: prize money (set by the event), team contracts (set by the club or league) and endorsements (set by the market).',
        '**Growth**: audience, media rights, sponsors (strong return at an affordable price) and social media are all growing.',
        '**The gap**: pay and prize money follow revenue from media rights, sponsorship and tickets, and women’s sport has had less investment and exposure.',
        '**The debate**: for equal prize money (fairness, symbolic impact, commercial potential, comparable viewership) and against (revenue, event structure, incentives, affordability).',
        '**What changes it**: more exposure, rights value and sponsors, bargaining, equal prize money at joint events, and athletes’ personal brands.',
      ],
      evidence: [
        'Interest in women’s sport: 50% of the global population in 2024, up from 45% in 2022 (Nielsen).',
        'Sponsorship: 30% of UK adults more favorable to a women’s sport sponsor, against 20% for a men’s. Sephora with two WNBA teams, e.l.f. with the NWSL.',
        'Women’s Rugby World Cup 2025: 1.1 billion social impressions, 81,885 at the final, a sold-out sponsorship program.',
        'World Cup prize pools: women 2023 $110M against men 2022 $440M (a quarter). Women 2027 $150M against men 2026 $655M.',
        'Equal: the four Grand Slams, World Aquatics, World Athletics. Unequal: the Canadian Open (about $1.124M against $752,000) and the Six Nations (€7.78M against €0).',
        'Boxing: Taylor v Serrano, the largest women’s purse ($6.1M and $8M) against Tyson about $20M and Paul about $40M on the same card.',
        'Contracts: WNBA stars about $1.4M against Curry $59M and LeBron James $52M.',
        'Forbes 2026: the top woman, Coco Gauff (about $33M), earned less than the 50th man ($54M). The top man earned $275M. Nine of the top ten women are tennis players.',
      ],
      plan: [
        'Introduction: say which kind of pay you discuss and which principle you put first (fairness or market economics). Position: revenue and history explain most of the gap, but it can be narrowed.',
        'Growth, with Nielsen, sponsorship and the Rugby World Cup as evidence.',
        'The gap, with one figure each from football, basketball (or boxing) and the top earners list.',
        'The debate: two arguments for and two against, with an example of each, and the tennis and Six Nations contrast.',
        'Stakeholders: governing bodies, media companies, sponsors, athletes and fans, each with one action (strategic responses).',
        'Evaluation: equal prize money is easier than equal salaries, which depend on revenue. Conclude with a condition.',
      ],
      practice: { short: ['a3', 'b6'], essay: ['k3', 'p2'] },
    },
    {
      id: 'sponsorship',
      title: 'Sponsorship: from visibility to relationships',
      ask: 'Likely wording: “Sponsorship is changing. Assess the trends, the implications and how a property or brand should respond.”',
      topics: [['sponsorship-trends', 'Trends in sports sponsorship'], ['sponsorship-f1-activation', 'F1, Oracle and activation'], ['sports-sponsorship', 'Sponsorship of teams']],
      timeline: [
        '**The shift**: from visibility-based to relationship-based marketing, judged by fan behavior, brand perception and business performance.',
        '**Measure it**: data, purchase intent and engagement instead of impressions and TV audience size.',
        '**Experience and purpose**: AR and VR, continuous engagement, ESG and authenticity.',
        '**Athletes and creators**: co-creation, content, podcasts and short video, and equity or profit share.',
        '**New money**: women’s sport, luxury (strategic accessibility), crypto (boom, 2022 crash, legitimacy), fashion and beauty.',
        '**Long term**: multi-year partnerships with content, product development, community and technology.',
      ],
      evidence: [
        'Activation ratio at least 1:1 and up to 5:1. Oracle and Red Bull Racing about $300 to $500 million over five years.',
        'Louis Vuitton and F1: official partner from 2025, ten-year LVMH deal, trophy trunks, title sponsor of the 2025 Australian GP and 2026 Monaco GP. No public sales figures, and 63% of UK respondents said it would not change their buying.',
        'Crypto: grew fast between 2019 and 2021, cooled after the 2022 crash, established players stayed with more responsible marketing.',
        'Women’s sport: 30% against 20% favorable, brands reaching new consumers, sold-out Rugby World Cup program.',
      ],
      plan: [
        'Introduction: define the shift and state a position.',
        'Evidence of the shift and how it is measured.',
        'Trends: experience, purpose, athletes and creators, new sponsors.',
        'Implications for sponsors, athletes and fans.',
        'Limits and evidence: Louis Vuitton, crypto after 2022.',
        'Strategic responses and a conclusion with a condition.',
      ],
      practice: { short: ['b2', 'b7'], essay: ['p5'] },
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
    ['Women’s sport sponsorship', '30% of UK adults more favorable to a women’s sport sponsor, against 20% for men’s'],
    ['Women’s Rugby World Cup 2025', '1.1 billion social impressions, 440,000 tickets (43% female), 81,885 at the final, 5.8 million on BBC One'],
    ['World Cup prize pools', 'Women: $30M (2019), $110M (2023), $150M (2027). Men: $440M (2022), $655M (2026)'],
    ['Six Nations prize money', 'Men €7.78M, women €0'],
    ['Canadian Open tennis', 'Men’s winner about $1.124M, women’s winner about $752,000. The four Grand Slams pay equally'],
    ['Taylor v Serrano', '$6.1M and $8M, against about $20M (Tyson) and $40M (Paul) on the same card. 50 million households'],
    ['Top earners 2026', 'Top 50 athletes about $4 billion. Top man $275M, top woman $33M (Gauff), 50th man $54M'],
    ['Louis Vuitton and F1', 'Ten-year LVMH partnership from 2025. 63% of UK respondents said it would not change their buying'],
    ['Turning point for media rights', '1984 Summer Olympics'],
  ],

  gaps: [
    'The slides for **Session 12** (introduction to sport analytics and the review of the semester) are not in the app yet. Analytics answers use what the other lectures say about fan data and the Oracle case. Send those slides and the analytics answers can be matched to your instructor’s examples. Session 9 (athlete endorsements, Guinness and the Six Nations, Arsenal and Emirates) is also missing, apart from the short review at the start of Lecture 10.',
    'Where the slides give an approximate figure, the answers use it with “about”. Check any number against your own notes before the exam.',
  ],
};
