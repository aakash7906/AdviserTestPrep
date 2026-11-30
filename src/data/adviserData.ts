import type {
  ExamCourse,
  ExamUpdateItem,
  StudyRoadmapStep,
  Testimonial,
} from '@/types'

export const BRAND = {
  name: 'Adviser Test Prep',
  tagline: 'Securities License Training That Sticks',
  badge: '#1 First-Time Pass Leader',
  logoUrl: '/Adviser-Test-Prep-Logo-1.jpg',
  squareLogoUrl: '/Adviser-Test-Prep-Logo-1.jpg',
  freeTestSecretsVideoUrl:
    'https://advisertestprep.com/wp-content/uploads/2020/01/ATP-FREE-TEST-SECRETS-2020.mp4',
  emailCoach: 'Coach@AdviserTestPrep.com',
  emailRegister: 'Register@AdviserTestPrep.com',
  phonePrimary: '719-278-3883',
  phoneSecondary: '719-377-1125',
  guaranteeSummary:
    'Free 1-hour Custom Coaching Session ($100 value) included with every course.',
}

export const KEY_METRICS = [
  { label: 'Pass Rate', value: '#1', detail: 'First-Attempt' },
  { label: 'Exams', value: '7', detail: 'FINRA & NASAA' },
  { label: 'Access', value: '24/7', detail: 'Mobile Ready' },
  { label: 'Coaching', value: '1-Hr', detail: 'Included Free' },
]

export const DIFFERENTIATORS = [
  {
    id: 'banished-boring',
    title: 'Illustrated & Story-Based',
    description: 'Visual lessons with humor that stick on exam day.',
  },
  {
    id: 'test-secrets',
    title: 'Test-Writer Secrets',
    description: 'Learn how exam writers build traps so you can spot them fast.',
  },
  {
    id: 'practitioners',
    title: 'Industry Pros',
    description: 'Taught by practicing professionals, not career academics.',
  },
  {
    id: 'schedule',
    title: '24/7 Mobile Access',
    description: 'Study anywhere on phone, tablet, or laptop.',
  },
]

export const EXAM_COURSES: ExamCourse[] = [
  {
    slug: 'sie',
    code: 'SIE',
    title: 'Securities Industry Essentials (SIE)',
    shortTitle: 'SIE Exam Prep',
    category: 'FINRA',
    tagline: 'No sponsor required. Start your licensing here.',
    description:
      'Covers core investment rules and practices. Recommended before Series 6 or 7.',
    sponsorRequired: false,
    prerequisiteNote: 'No prerequisites or firm sponsorship required.',
    questionCount: 75,
    pretestCount: 10,
    passingScorePercent: 70,
    passingCorrectCount: 49,
    videoSessions: 31,
    liveClassDays: '2 Days',
    recommendedStudyHours: '40+ Hrs',
    includedFeatures: [
      '31 illustrated video sessions (24/7 access)',
      'Print-at-home outline & study guide',
      'Unlimited practice final exams',
      '1-hr Custom Coaching included',
    ],
    packages: [
      {
        id: 'sie-ondemand',
        name: 'Online On-Demand',
        subtitle: '31 video sessions + quizzes + 1-hr coaching',
        price: 99,
        features: [
          '31 Illustrated Video Sessions',
          'Print-at-Home Outline',
          'Unlimited Practice Finals',
          '1-Hr Custom Coaching',
        ],
      },
      {
        id: 'sie-complete',
        name: 'SIE Complete Package',
        subtitle: 'Video course + Printed Workbook + Question Bank',
        price: 149,
        popular: true,
        features: [
          'Full Online Video Course',
          'Shipped Printed Workbook',
          'X-Ray Question Review Bank',
          '1-Hr Custom Coaching',
        ],
      },
    ],
    xraySample: {
      question:
        'A customer purchases $10,000 of equity in a new margin account. Under Reg T, what is the minimum initial deposit?',
      options: ['$2,000', '$2,500', '$5,000', '$7,500'],
      correctIndex: 2,
      xrayInsight:
        'X-Ray: Reg T initial margin is 50% ($5,000). $2,000 and $2,500 are classic minimum-equity and maintenance distractors.',
    },
  },
  {
    slug: 'series-6',
    code: 'Series 6',
    title: 'Series 6 Top-Off: Mutual Funds & Variable Contracts',
    shortTitle: 'Series 6 Top-Off',
    category: 'FINRA',
    tagline: 'For selling mutual funds and variable annuities.',
    description:
      'Top-off exam paired with the SIE for mutual fund and variable contract representatives.',
    sponsorRequired: true,
    prerequisiteNote: 'FINRA firm sponsorship required; SIE needed to sell.',
    questionCount: 50,
    pretestCount: 5,
    passingScorePercent: 70,
    passingCorrectCount: 35,
    videoSessions: 27,
    liveClassDays: '2 Days',
    recommendedStudyHours: '40+ Hrs',
    includedFeatures: [
      '27 illustrated video sessions (24/7 access)',
      'Print-at-home outline & session quizzes',
      'X-Rayed practice questions',
      '1-hr Custom Coaching included',
    ],
    packages: [
      {
        id: 's6-ondemand',
        name: 'Series 6 On-Demand',
        subtitle: '27 video sessions + quizzes + 1-hr coaching',
        price: 119,
        popular: true,
        features: [
          '27 Illustrated Video Sessions',
          'Print-at-Home Outline',
          'X-Rayed Practice Questions',
          '1-Hr Custom Coaching',
        ],
      },
      {
        id: 's6-bundle',
        name: 'SIE + Series 6 Combo',
        subtitle: 'Complete mutual fund & variable annuity path',
        price: 199,
        features: [
          'Full SIE + Series 6 Courses',
          'All Outlines & Practice Exams',
          'Two 1-Hr Coaching Sessions',
        ],
      },
    ],
    xraySample: {
      question:
        'A client invests $10,000 in Class A shares and signs a Letter of Intent (LOI) for $25,000. How long do they have to complete it?',
      options: ['90 days', '6 months', '13 months', '24 months'],
      correctIndex: 2,
      xrayInsight:
        'X-Ray: An LOI gives 13 months to complete (90 days is the backdating limit, a common trap).',
    },
  },
  {
    slug: 'series-7',
    code: 'Series 7',
    title: 'Series 7: General Securities Representative',
    shortTitle: 'Series 7 Top-Off',
    category: 'FINRA',
    tagline: 'Stocks, bonds, options, ETFs, REITs & more.',
    description:
      'Full general securities license for representatives selling all investment products.',
    sponsorRequired: true,
    prerequisiteNote: 'FINRA sponsorship (Form U-4) + SIE required.',
    questionCount: 125,
    pretestCount: 10,
    passingScorePercent: 72,
    passingCorrectCount: 90,
    durationMinutes: 225,
    liveClassDays: '4–5 Days',
    recommendedStudyHours: '120 Hrs',
    includedFeatures: [
      'Illustrated options, munis & suitability videos',
      'X-Ray breakdown of multi-step FINRA questions',
      'Print-at-home outline & practice finals',
      '1-hr Custom Coaching included',
    ],
    packages: [
      {
        id: 's7-ondemand',
        name: 'Series 7 On-Demand',
        subtitle: 'Full video library + X-Ray labs + 1-hr coaching',
        price: 179,
        popular: true,
        features: [
          'Complete Series 7 Video Library',
          'Options & Munis Deep-Dives',
          'Practice Finals & Outline',
          '1-Hr Custom Coaching',
        ],
      },
      {
        id: 's7-coaching-plus',
        name: 'Series 7 + Extra Coaching',
        subtitle: 'Video course + 3 hours of 1-on-1 coaching',
        price: 329,
        features: [
          'Full Series 7 Video Course',
          '3 Hours 1-on-1 Live Coaching',
          'Weak-Area Diagnostic Plan',
        ],
      },
    ],
    xraySample: {
      question:
        'An investor buys 1 ABC Jan 50 Call at 4 and sells 1 ABC Jan 60 Call at 1. What is the maximum gain?',
      options: ['$300', '$700', '$1,000', 'Unlimited'],
      correctIndex: 1,
      xrayInsight:
        'X-Ray: Net debit = 3. Strike spread = 10. Max gain = (10 - 3) × $100 = $700 ($300 is max loss).',
    },
  },
  {
    slug: 'series-26',
    code: 'Series 26',
    title: 'Series 26: Investment Company Principal',
    shortTitle: 'Series 26 Principal',
    category: 'FINRA',
    tagline: 'Supervise reps selling mutual funds & annuities.',
    description:
      'Qualifies principals to supervise branch offices and registered representatives.',
    sponsorRequired: true,
    prerequisiteNote: 'Series 6 (or 7) + FINRA sponsorship required.',
    questionCount: 110,
    pretestCount: 10,
    passingScorePercent: 70,
    passingCorrectCount: 77,
    durationMinutes: 165,
    liveClassDays: '1 Day',
    recommendedStudyHours: '45+ Hrs',
    includedFeatures: [
      'Supervisory & FINRA compliance video sessions',
      'Print-at-home outline & checklists',
      'Session review quizzes',
      '1-hr Custom Coaching included',
    ],
    packages: [
      {
        id: 's26-ondemand',
        name: 'Series 26 On-Demand',
        subtitle: 'Supervisory videos + quizzes + 1-hr coaching',
        price: 159,
        popular: true,
        features: [
          'Principal Supervision Videos',
          'FINRA Compliance Checklists',
          'Quizzes & Final Exams',
          '1-Hr Custom Coaching',
        ],
      },
    ],
    xraySample: {
      question:
        'When must a principal approve a retail communication regarding a mutual fund?',
      options: [
        'Prior to first use',
        'Within 5 business days',
        'Within 10 business days',
        'Within 30 calendar days',
      ],
      correctIndex: 0,
      xrayInsight:
        'X-Ray: Principal approval is required PRIOR to first use. FINRA filing (10 business days) is a separate rule.',
    },
  },
  {
    slug: 'series-63',
    code: 'Series 63',
    title: 'Series 63: Uniform Securities Agent State Law',
    shortTitle: 'Series 63 State Law',
    category: 'NASAA',
    tagline: 'Master state securities law & tight exam timing.',
    description:
      'Required by most states for securities agents. Short exam with tricky wording.',
    sponsorRequired: false,
    prerequisiteNote: 'No firm sponsorship required.',
    questionCount: 60,
    pretestCount: 5,
    passingScorePercent: 72,
    passingCorrectCount: 43,
    durationMinutes: 75,
    liveClassDays: '1 Day',
    recommendedStudyHours: '25–35 Hrs',
    includedFeatures: [
      '24/7 illustrated state-law video sessions',
      'Exam Review Study Guide',
      'Question Review Bank (target 80%+)',
      '1-hr Custom Coaching included',
    ],
    packages: [
      {
        id: 's63-ondemand',
        name: 'Series 63 On-Demand',
        subtitle: 'State-law videos + Question Review Bank',
        price: 100,
        popular: true,
        features: [
          'Full Series 63 Video Course',
          'Exam Review Study Guide',
          'Question Review Bank',
          '1-Hr Custom Coaching',
        ],
      },
    ],
    xraySample: {
      question:
        'Under the Uniform Securities Act, which individual is NOT defined as an "Agent"?',
      options: [
        'A BD rep effecting trades',
        'An issuer rep selling non-exempt securities',
        'A BD partner doing only clerical work',
        'A rep earning muni bond commissions',
      ],
      correctIndex: 2,
      xrayInsight:
        'X-Ray: Clerical/ministerial personnel who do not effect securities transactions are excluded.',
    },
  },
  {
    slug: 'series-65',
    code: 'Series 65',
    title: 'Series 65: Uniform Investment Adviser Law',
    shortTitle: 'Series 65 IAR',
    category: 'NASAA',
    tagline: 'For Series 6 reps becoming Investment Advisers.',
    description:
      'Qualifies Investment Adviser Representatives (IARs). Pair with Series 6.',
    sponsorRequired: false,
    prerequisiteNote: 'No prerequisite; recommended after SIE & Series 6.',
    questionCount: 130,
    pretestCount: 10,
    passingScorePercent: 72,
    passingCorrectCount: 94,
    durationMinutes: 180,
    liveClassDays: '2 Days',
    recommendedStudyHours: '60+ Hrs',
    includedFeatures: [
      'Fiduciary duty, economics & portfolio videos',
      '180-minute pacing strategies',
      'Study Guide & Practice Quizzes',
      '1-hr Custom Coaching included',
    ],
    packages: [
      {
        id: 's65-ondemand',
        name: 'Series 65 On-Demand',
        subtitle: 'IAR video course + Study Guide + Quizzes',
        price: 100,
        popular: true,
        features: [
          'Full Series 65 Video Course',
          'Exam Review Study Guide',
          'Unlimited Practice Quizzes',
          '1-Hr Custom Coaching',
        ],
      },
    ],
    xraySample: {
      question:
        'An IAR recommends a high-fee illiquid annuity to a 78-year-old needing cash. Which duty is violated?',
      options: [
        'Brochure delivery',
        'Suitability & Duty of Care',
        'Custody verification',
        'Solicitor disclosure',
      ],
      correctIndex: 1,
      xrayInsight:
        'X-Ray: Age + liquidity need + high surrender fees always signal a Suitability & Duty of Care violation.',
    },
  },
  {
    slug: 'series-66',
    code: 'Series 66',
    title: 'Series 66: Uniform Combined State Law',
    shortTitle: 'Series 66 Combined',
    category: 'NASAA',
    tagline: 'For Series 7 reps — combines Series 63 & 65.',
    description:
      'For Series 7 holders becoming IARs. Heavy emphasis on state & federal regulations.',
    sponsorRequired: false,
    prerequisiteNote: 'SIE + Series 7 co-requisite to become effective.',
    questionCount: 100,
    pretestCount: 10,
    passingScorePercent: 73,
    passingCorrectCount: 73,
    durationMinutes: 150,
    liveClassDays: '2 Days',
    recommendedStudyHours: '50+ Hrs',
    includedFeatures: [
      'State & federal regulatory comparison videos',
      'BD vs. IA rule breakdowns',
      'Study Guide & Practice Questions',
      '1-hr Custom Coaching included',
    ],
    packages: [
      {
        id: 's66-ondemand',
        name: 'Series 66 On-Demand',
        subtitle: 'Combined state law course + Practice Questions',
        price: 100,
        popular: true,
        features: [
          'Full Series 66 Video Course',
          'Exam Review Study Guide',
          'Practice Question Bank',
          '1-Hr Custom Coaching',
        ],
      },
    ],
    xraySample: {
      question:
        'An out-of-state IA is exempt from state registration if its only clients are:',
      options: [
        'High-net-worth individuals',
        'Institutions & ≤5 retail clients in 12 months',
        'Any accredited investor',
        'Up to 15 institutions/month',
      ],
      correctIndex: 1,
      xrayInsight:
        'X-Ray: De Minimis rule = institutions + 5 or fewer retail clients in any 12-month period.',
    },
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'david-manrique',
    name: 'David Manrique',
    location: 'Burbank, CA',
    roleOrExam: 'UCLA Grad Student',
    quote:
      'Far better than any college course I’ve taken. Fun, animated, truly wants students to pass.',
    rating: 5,
    photoUrl:
      'https://advisertestprep.com/wp-content/uploads/2017/10/David-Manrique-PFS-11-2017-Copy-2.jpg',
  },
  {
    id: 'yvette-read',
    name: 'Yvette Read',
    location: 'Denver, CO',
    roleOrExam: 'First-Time Pass',
    quote:
      'Took brain-busting info and made it fun and engaging. Made me confident going in.',
    rating: 5,
    photoUrl:
      'https://advisertestprep.com/wp-content/uploads/2017/11/Yvette-Read-Photo-2-e1511818380589.jpg',
  },
  {
    id: 'scot-mcconnaughay',
    name: 'Scot McConnaughay',
    location: 'Denver, CO',
    roleOrExam: 'Series 6 Candidate',
    quote:
      'Entertaining, educational, practical. Essential for anyone hoping to pass Series 6.',
    rating: 5,
    photoUrl:
      'https://advisertestprep.com/wp-content/uploads/2018/03/Scot-McConnaughay-PFS2-e1520460279159.jpg',
  },
  {
    id: 'judy-camarena',
    name: 'Judy Camarena',
    location: 'Phoenix, AZ',
    roleOrExam: 'Coaching & Live Class',
    quote: 'The instructor’s humor keeps you motivated and stories make examples clearer.',
    rating: 5,
  },
  {
    id: 'andre-raymond',
    name: 'Andre Raymond',
    location: 'Fort Worth, TX',
    roleOrExam: 'Live Class',
    quote: 'Amazing experience — connects with everyone no matter their learning style.',
    rating: 5,
  },
  {
    id: 'brendan-dalley',
    name: 'Brendan Dalley',
    location: 'St. George, UT',
    roleOrExam: 'Live Class',
    quote: 'Upbeat and interactive — connects the text directly to current events.',
    rating: 5,
  },
  {
    id: 'james-shapouri',
    name: 'James Shapouri',
    location: 'Burbank, CA',
    roleOrExam: 'On-Site Training',
    quote: 'Highlighted the most important issues. Funny, insightful, and on target.',
    rating: 5,
  },
  {
    id: 'jairo-juarez',
    name: 'Jairo Juarez',
    location: 'La Puente, CA',
    roleOrExam: 'On-Site Training',
    quote: 'Fun and packed with important info to help my business succeed.',
    rating: 5,
  },
  {
    id: 'francisco-rodriquez',
    name: 'Francisco Rodriquez',
    location: 'Fort Worth, TX',
    roleOrExam: 'On-Site Training',
    quote: 'Easy to understand and involved everyone in the class.',
    rating: 5,
  },
]

export const STUDY_ROADMAP: StudyRoadmapStep[] = [
  {
    step: 1,
    title: 'Watch Test Secrets',
    detail: 'See how exam writers build questions before studying.',
  },
  {
    step: 2,
    title: 'Read & Pre-Test',
    detail: 'Build baseline familiarity (40+ hrs; ~120 hrs for Series 7).',
  },
  {
    step: 3,
    title: 'Watch Video Sessions',
    detail: 'Stream illustrated lessons 24/7 on any device.',
  },
  {
    step: 4,
    title: 'Hit 80%+ & Coach',
    detail: 'Drill X-Ray quizzes, then use your free 1-hr coaching.',
  },
]

export const EXAM_UPDATES: ExamUpdateItem[] = [
  {
    id: 'update-whitepaper',
    examCode: 'ALL EXAMS',
    title: 'Why Candidates Fail FINRA Exams',
    dateLabel: 'Whitepaper',
    summary: 'Avoid passive reading — learn how test writers twist simple concepts.',
    tag: 'Whitepaper',
  },
  {
    id: 'update-sie-order',
    examCode: 'SIE / S6 / S7',
    title: 'Pass the SIE First',
    dateLabel: 'Strategy',
    summary: 'SIE concepts appear on Series 6 and Series 7 — taking it first boosts scores.',
    tag: 'Study Strategy',
  },
  {
    id: 'update-s63-timing',
    examCode: 'SERIES 63',
    title: 'Respect the 75-Minute Clock',
    dateLabel: 'Emphasis',
    summary: 'Hit 80%+ on timed quizzes before sitting for Series 63.',
    tag: 'Exam Emphasis',
  },
  {
    id: 'update-s65-66',
    examCode: 'SERIES 65 & 66',
    title: 'Series 65 vs. Series 66',
    dateLabel: 'Guide',
    summary: 'Series 6 reps take Series 65; Series 7 reps take Series 66.',
    tag: 'Study Strategy',
  },
]
