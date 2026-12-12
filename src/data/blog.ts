/* KRC Academy blog. Each post is plain data so it can be rendered, pre-rendered for SEO and
   listed in the sitemap without a CMS. Facts about the exam are as published by NTA for the
   JEE Main 2027 cycle (checked December 2026); update `updated` when you edit a post. */

export type Block =
  | { t: 'p'; text: string }
  | { t: 'h2'; text: string; id: string }
  | { t: 'h3'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { t: 'note'; text: string }

export type Post = {
  slug: string
  title: string
  seoTitle: string
  description: string
  category: string
  date: string
  updated: string
  minutes: number
  cover: string
  keywords: string[]
  intro: string
  body: Block[]
  faqs: { q: string; a: string }[]
}

export const POSTS: Post[] = [
  {
    slug: 'jee-main-2027-syllabus-and-exam-pattern',
    title: 'JEE Main 2027 syllabus and exam pattern, explained simply',
    seoTitle: 'JEE Main 2027 Syllabus & Exam Pattern: Marks, Dates, Deleted Topics',
    description: 'JEE Main 2027 explained for students and parents: 75 questions, 300 marks, +4/−1 marking, all questions compulsory, Session 1 dates in January 2027, and the NCERT-based syllabus for Physics, Chemistry and Maths.',
    category: 'Exam guide',
    date: '2026-12-12',
    updated: '2026-12-12',
    minutes: 7,
    cover: '/images/blog/jee-main-2027-syllabus-pattern',
    keywords: ['JEE Main 2027 syllabus', 'JEE Main 2027 exam pattern', 'JEE Mains syllabus', 'JEE Main marking scheme', 'JEE Main 2027 exam date', 'JEE Main deleted syllabus', 'JEE Main Session 1 2027', 'NTA JEE Main'],
    intro: 'If your child is in intermediate MPC and dreams of an NIT, IIIT or IIT, JEE Main is the first door. Here is everything about the 2027 exam on one page, in plain language: how the paper is built, how it is marked, when it is held and what it covers.',
    body: [
      { t: 'h2', id: 'what', text: 'What is JEE Main?' },
      { t: 'p', text: 'JEE Main is the national engineering entrance exam conducted by the National Testing Agency (NTA). Its score is used for admission to NITs, IIITs and other centrally funded institutes, and it is also the qualifying exam for JEE Advanced, the exam for the IITs. It is a computer-based test, and students can write it in English, Hindi or one of several regional languages, including Telugu.' },
      { t: 'p', text: 'Students get two attempts each year, one in January (Session 1) and one in April (Session 2). If you write both, your better score counts.' },

      { t: 'h2', id: 'dates', text: 'JEE Main 2027 important dates' },
      { t: 'table', head: ['Event', 'Date'], rows: [
        ['Session 1 exam city slip', '30 December 2026'],
        ['Session 1 admit card', '13 January 2027'],
        ['Session 1 exam (Paper 1, B.E./B.Tech)', '20, 21, 22, 23, 24 and 28 January 2027'],
        ['Session 2 exam', 'April 2027'],
      ], caption: 'As per the JEE Main 2027 information bulletin. NTA revised the Session 1 dates from its earlier tentative calendar, so always confirm on jeemain.nta.nic.in.' },

      { t: 'h2', id: 'pattern', text: 'JEE Main 2027 exam pattern (Paper 1, B.E./B.Tech)' },
      { t: 'p', text: 'The paper has three subjects with equal weight. Each subject has 25 questions: 20 multiple-choice questions in Section A and 5 numerical-value questions in Section B, where you type the answer instead of choosing it.' },
      { t: 'table', head: ['Subject', 'Section A (MCQ)', 'Section B (numerical)', 'Marks'], rows: [
        ['Physics', '20', '5', '100'],
        ['Chemistry', '20', '5', '100'],
        ['Mathematics', '20', '5', '100'],
        ['Total', '60', '15', '300'],
      ] },
      { t: 'ul', items: [
        'Duration: 3 hours, computer-based test.',
        'All 75 questions are compulsory. The old option of choosing 5 out of 10 numerical questions was removed in 2025.',
        'Marking: +4 for a correct answer, −1 for a wrong answer, 0 if you leave it.',
        'Negative marking applies to numerical questions too, not only to MCQs.',
      ] },
      { t: 'note', text: 'Because numerical answers now carry a penalty, a wild guess in Section B can cost you. Attempt a numerical only when you have actually worked it out.' },

      { t: 'h2', id: 'syllabus', text: 'JEE Main 2027 syllabus: what is covered' },
      { t: 'p', text: 'The syllabus is built on the NCERT Class 11 and Class 12 books. That is good news for intermediate students: what you study for your board exams is most of what you need for JEE Main, if you study it to JEE depth.' },
      { t: 'h3', text: 'Physics' },
      { t: 'p', text: 'Units and measurement, kinematics, laws of motion, work, energy and power, rotational motion, gravitation, properties of solids and liquids, thermodynamics, kinetic theory of gases, oscillations and waves, electrostatics, current electricity, magnetic effects of current and magnetism, electromagnetic induction and alternating currents, electromagnetic waves, optics, dual nature of matter and radiation, atoms and nuclei, electronic devices, and experimental skills.' },
      { t: 'h3', text: 'Chemistry' },
      { t: 'p', text: 'Physical chemistry (mole concept, atomic structure, chemical bonding, thermodynamics, solutions, equilibrium, redox and electrochemistry, chemical kinetics), inorganic chemistry (periodic table, p-, d- and f-block elements, coordination compounds) and organic chemistry (purification and characterisation, basic principles, hydrocarbons, haloalkanes, alcohols, aldehydes and ketones, carboxylic acids, amines, biomolecules, and principles of practical chemistry).' },
      { t: 'h3', text: 'Mathematics' },
      { t: 'p', text: 'Sets, relations and functions, complex numbers and quadratic equations, matrices and determinants, permutations and combinations, binomial theorem, sequences and series, limits, continuity and differentiability, integral calculus, differential equations, coordinate geometry, three-dimensional geometry, vector algebra, statistics and probability, and trigonometry.' },

      { t: 'h2', id: 'deleted', text: 'Topics removed in recent years' },
      { t: 'p', text: 'NTA trimmed the syllabus in 2024 to match the rationalised NCERT books, and has kept that reduced syllabus since. A few examples of what was removed: Communication Systems in Physics; Hydrogen, and General Principles and Processes of Isolation of Metals in Chemistry; and Heights and Distances in Mathematics. Do not spend time on these, but check the official syllabus PDF for the full list before you plan your revision.' },

      { t: 'h2', id: 'next', text: 'After JEE Main: the road to IIT' },
      { t: 'p', text: 'Roughly the top 2.5 lakh candidates in JEE Main become eligible to write JEE Advanced, which decides IIT admission. JEE Main scores are also used directly for NIT, IIIT and GFTI seats through JoSAA counselling. In Andhra Pradesh and Telangana, the same preparation also covers AP EAPCET and TS EAPCET.' },
      { t: 'p', text: 'At KRC Academy in Kanuru, Vijayawada, the intermediate MPC timetable is planned around this exact pattern: weekly tests in the JEE format, numerical-value practice from the first month, and full mock tests under real timing before each session.' },
    ],
    faqs: [
      { q: 'How many questions are there in JEE Main 2027 Paper 1?', a: '75 questions: 25 each in Physics, Chemistry and Mathematics. Each subject has 20 MCQs and 5 numerical-value questions, and all 75 are compulsory.' },
      { q: 'Is there negative marking for numerical questions in JEE Main?', a: 'Yes. Under the current pattern a wrong answer loses 1 mark in both MCQs and numerical-value questions. An unanswered question scores 0.' },
      { q: 'When is JEE Main 2027 Session 1?', a: 'According to the JEE Main 2027 information bulletin, Session 1 Paper 1 is on 20, 21, 22, 23, 24 and 28 January 2027. Session 2 is in April 2027.' },
      { q: 'Is the JEE Main syllabus the same as the intermediate syllabus?', a: 'It is based on the NCERT Class 11 and 12 syllabus, so it overlaps heavily with intermediate MPC. JEE Main asks questions at a higher level of application, which is why integrated coaching helps.' },
    ],
  },

  {
    slug: 'jee-main-high-weightage-chapters',
    title: 'JEE Main high-weightage chapters: where the marks really are',
    seoTitle: 'JEE Main High-Weightage Chapters 2027: Physics, Chemistry, Maths',
    description: 'The chapters that bring the most marks in JEE Main, based on previous-year trends: calculus and coordinate geometry in Maths, mechanics, current electricity and modern physics in Physics, and physical chemistry in Chemistry.',
    category: 'Strategy',
    date: '2026-12-12',
    updated: '2026-12-12',
    minutes: 6,
    cover: '/images/blog/jee-main-high-weightage-chapters',
    keywords: ['JEE Main high weightage chapters', 'JEE Main important chapters', 'JEE Main chapter wise weightage', 'JEE Main scoring topics', 'JEE Mains maths important topics', 'JEE Mains physics important chapters', 'JEE Mains chemistry important chapters'],
    intro: 'Every chapter in the JEE Main syllabus can appear, but not every chapter appears equally. Looking at previous papers shows clear patterns. Knowing them helps you decide what to master first and what to revise last.',
    body: [
      { t: 'note', text: 'Weightage changes a little every year. Use this as a priority order, not as permission to skip chapters. Every question in JEE Main carries the same 4 marks.' },
      { t: 'h2', id: 'maths', text: 'Mathematics: calculus and algebra lead' },
      { t: 'p', text: 'Across recent papers, calculus and algebra together make up more than half of the Maths section. Coordinate geometry is the next big block.' },
      { t: 'ul', items: [
        'Integral calculus: definite integrals and area under curves come almost every shift.',
        'Differential calculus: limits, continuity, differentiability and applications of derivatives.',
        'Coordinate geometry: straight lines, circles and conic sections (parabola, ellipse, hyperbola).',
        'Algebra: matrices and determinants, sequences and series, complex numbers, binomial theorem.',
        'Vectors and 3D geometry: short, formula-driven and very scoring once practised.',
        'Probability and statistics: a few questions each paper, usually straightforward.',
      ] },
      { t: 'h2', id: 'physics', text: 'Physics: mechanics, electricity and modern physics' },
      { t: 'p', text: 'Mechanics, electrodynamics and modern physics have dominated JEE Main Physics for a decade. Current electricity alone often carries three questions in a paper.' },
      { t: 'ul', items: [
        'Current electricity, electrostatics and capacitors.',
        'Modern physics: photoelectric effect, atoms, nuclei and semiconductors.',
        'Mechanics: laws of motion, work-energy, rotational motion and gravitation.',
        'Optics: ray optics and wave optics.',
        'Magnetism and electromagnetic induction.',
        'Thermodynamics and kinetic theory, which overlap with Chemistry.',
      ] },
      { t: 'h2', id: 'chemistry', text: 'Chemistry: the most NCERT-dependent subject' },
      { t: 'p', text: 'Chemistry is usually the fastest section to finish, and many of its questions come almost directly from NCERT lines, tables and examples.' },
      { t: 'ul', items: [
        'Physical: mole concept, chemical thermodynamics, equilibrium, electrochemistry, kinetics and solutions.',
        'Inorganic: chemical bonding, periodic properties, coordination compounds, and d- and f-block elements.',
        'Organic: general organic chemistry (GOC), named reactions and reagents, biomolecules, and compounds containing nitrogen.',
      ] },
      { t: 'h2', id: 'how', text: 'How to use this list' },
      { t: 'ol', items: [
        'Master the high-weightage chapters first in Class 11 and Class 12, then widen out.',
        'Pair each heavy chapter with its basics. You cannot do integration questions without strong algebra and trigonometry.',
        'Do previous-year questions chapter by chapter right after you finish each chapter.',
        'Keep short chapters such as vectors, statistics and semiconductors for quick revision in the final month.',
        'Never skip a chapter completely. In a 75-question paper, one easy question from a "small" chapter can be worth several ranks.',
      ] },
      { t: 'p', text: 'At KRC Academy, weekly topic tests follow this order through the year, and every grand test is analysed chapter by chapter so students know exactly which chapter is costing them marks.' },
    ],
    faqs: [
      { q: 'Which chapters have the highest weightage in JEE Main Maths?', a: 'Calculus (especially integration and applications of derivatives), coordinate geometry and algebra (matrices, sequences and series, complex numbers) carry the most marks in most papers.' },
      { q: 'Which Physics chapters are most important for JEE Main?', a: 'Current electricity, electrostatics, modern physics, mechanics (rotation and work-energy), optics and electromagnetic induction appear most often.' },
      { q: 'Is NCERT enough for JEE Main Chemistry?', a: 'NCERT is essential, especially for inorganic chemistry, but you also need regular practice of numerical problems in physical chemistry and reaction mechanisms in organic chemistry.' },
    ],
  },

  {
    slug: 'jee-main-preparation-tips-and-tricks',
    title: '12 JEE Main tips and tricks that actually improve your score',
    seoTitle: 'JEE Main Preparation Tips & Tricks 2027: 12 Proven Strategies',
    description: 'Practical JEE Main preparation tips from the KRC Academy faculty: handling negative marking, the three-round method in the exam hall, mock test analysis, an error notebook, and how to use NCERT and previous-year papers.',
    category: 'Tips',
    date: '2026-12-12',
    updated: '2026-12-12',
    minutes: 6,
    cover: '/images/blog/jee-main-tips-and-tricks',
    keywords: ['JEE Main preparation tips', 'JEE Main tips and tricks', 'how to score 99 percentile in JEE Main', 'JEE Main exam strategy', 'JEE Main mock test strategy', 'JEE Main time management', 'how to prepare for JEE Main'],
    intro: 'Most students who miss their target in JEE Main did not lack knowledge. They lost marks to guessing, poor timing and repeating the same mistakes. These are the habits our faculty push every batch to build.',
    body: [
      { t: 'h2', id: 'prep', text: 'During preparation' },
      { t: 'ol', items: [
        'Read NCERT line by line, then go beyond it. In Chemistry many questions come straight from NCERT text and tables. In Physics and Maths NCERT gives you the concepts; practice books give you the speed.',
        'Solve previous-year questions after every chapter, not just in the final month. They show you exactly how NTA asks about each topic.',
        'Keep an error notebook. Every wrong answer in a test goes into it with the reason: concept gap, calculation slip, misread question or time pressure. Re-read it every weekend.',
        'Make one formula sheet per chapter in your own handwriting. Revising from your own sheets is much faster than re-reading a textbook.',
        'Practise numerical-value questions deliberately. There are 15 in the paper and all are compulsory, so get used to typing exact answers without options to check against.',
        'Revise in cycles. Return to each chapter after a day, a week and a month. Spaced revision is what makes formulas stay in memory during the exam.',
      ] },
      { t: 'h2', id: 'mocks', text: 'Mock tests' },
      { t: 'ol', items: [
        'Write full 3-hour mock tests at the same time of day as your exam shift, so your brain is sharp at that hour.',
        'Spend as long analysing a mock as you spent writing it. A mock you do not analyse is wasted.',
        'Track three numbers after each mock: accuracy, number of attempts and time per subject. Improve one of them at a time.',
      ] },
      { t: 'h2', id: 'hall', text: 'In the exam hall' },
      { t: 'ol', items: [
        'Use three rounds. Round one: answer every question you can solve in under a minute. Round two: the ones that need working. Round three: review, and only attempt what you can now solve with confidence.',
        'Respect negative marking. With +4 and −1, a pure guess on a question you do not understand is a bad bet, and in numerical questions you cannot guess at all. Eliminate options until you are confident.',
        'Start with your strongest subject. Many toppers begin with Chemistry because it is quick, which builds confidence and saves time for Maths.',
      ] },
      { t: 'note', text: 'A simple maths check: 60 correct and 15 wrong gives 225 marks. 58 correct and only 2 wrong gives 230. Fewer careless attempts often beat more attempts.' },
      { t: 'h2', id: 'health', text: 'Sleep, routine and family' },
      { t: 'p', text: 'Seven hours of sleep, fixed study hours and short breaks are not optional extras; they are how memory consolidates. Parents can help most by keeping the home routine calm and by talking about progress over months, not about one bad test.' },
      { t: 'p', text: 'This is the routine KRC students follow on our residential campuses in Vijayawada: classes, self-study, doubt clearing and rest at the same times every day, with a test every week.' },
    ],
    faqs: [
      { q: 'How many mock tests should I write before JEE Main?', a: 'Quality matters more than number. Most toppers write a full mock every week in the last three months and analyse each one thoroughly, then increase to two or three a week in the final month.' },
      { q: 'Should I guess answers in JEE Main?', a: 'Avoid pure guesses because each wrong answer costs 1 mark. If you can eliminate two options confidently, an attempt can be worth it. For numerical questions, answer only when you have worked out the value.' },
      { q: 'Which subject should I attempt first in JEE Main?', a: 'Start with the subject you are fastest and most accurate in. Many students begin with Chemistry to build momentum and save time for Mathematics.' },
    ],
  },

  {
    slug: 'jee-basics-before-advanced-level',
    title: 'Master these basics before you touch JEE Advanced-level problems',
    seoTitle: 'JEE Preparation for Beginners: Basics to Master Before Advanced Level',
    description: 'Starting JEE preparation after Class 10? Master these foundations first: algebra, trigonometry and basic calculus for Physics, the mole concept and chemical bonding, vectors, graphs and units, before moving to JEE Advanced-level problems.',
    category: 'Beginners',
    date: '2026-12-12',
    updated: '2026-12-12',
    minutes: 6,
    cover: '/images/blog/jee-basics-before-advanced',
    keywords: ['JEE preparation for beginners', 'JEE basics', 'how to start JEE preparation after 10th', 'JEE foundation topics', 'basic maths for JEE physics', 'mole concept JEE', 'JEE Main vs JEE Advanced'],
    intro: 'The biggest mistake new intermediate students make is jumping into the hardest problem books in the first month. JEE Advanced-level questions are built from simple ideas stacked together. If the base is shaky, the stack falls. Here is what to master first.',
    body: [
      { t: 'h2', id: 'maths-for-physics', text: 'Mathematics that Physics depends on' },
      { t: 'p', text: 'Class 11 Physics uses mathematics before the Maths class teaches it. Learn these tools in the first few weeks:' },
      { t: 'ul', items: [
        'Algebra: rearranging equations, quadratics and solving simultaneous equations quickly.',
        'Trigonometry: sine, cosine and tangent values, identities, and resolving a quantity into components.',
        'Vectors: addition, components, the dot product and the cross product.',
        'Basic differentiation and integration: enough to handle velocity, acceleration and work done.',
        'Graphs: reading slopes and areas, and sketching straight lines, parabolas and exponentials.',
        'Logarithms and approximations, for quick calculation without a calculator.',
      ] },
      { t: 'h2', id: 'physics-basics', text: 'Physics foundations' },
      { t: 'ul', items: [
        'Units, dimensions and significant figures. Dimensional analysis also lets you check answers in seconds.',
        "Free-body diagrams. Almost every mechanics problem starts with drawing every force correctly.",
        "Newton's laws in a moving frame, friction and constraint relations.",
        'Energy and momentum conservation: when to use which.',
      ] },
      { t: 'h2', id: 'chemistry-basics', text: 'Chemistry foundations' },
      { t: 'ul', items: [
        'Mole concept and stoichiometry: the language of all physical chemistry.',
        'Atomic structure and the periodic table: trends explain most of inorganic chemistry.',
        'Chemical bonding: hybridisation, VSEPR shapes and molecular orbital theory.',
        'General organic chemistry (GOC): inductive, resonance and hyperconjugation effects, which decide almost every organic reaction.',
      ] },
      { t: 'h2', id: 'ladder', text: 'The difficulty ladder' },
      { t: 'ol', items: [
        'NCERT text and in-text examples, until you can explain each idea in your own words.',
        'NCERT exercises and board-level problems.',
        'JEE Main previous-year questions, chapter by chapter.',
        'Mixed-concept problems that combine two or three chapters.',
        'JEE Advanced-level problems, once JEE Main questions feel routine.',
      ] },
      { t: 'p', text: 'JEE Main tests whether you can apply concepts quickly and accurately. JEE Advanced, for the roughly top 2.5 lakh JEE Main candidates, tests whether you can combine them in unfamiliar ways. Both reward the same thing: rock-solid basics.' },
      { t: 'h2', id: 'when', text: 'When should you start?' },
      { t: 'p', text: 'The summer after Class 10 is the ideal time to build these foundations, because Class 11 moves fast. A student who starts Class 11 already comfortable with vectors, basic calculus and the mole concept saves weeks of confusion.' },
      { t: 'p', text: 'At KRC Academy in Kanuru, Vijayawada, the first weeks of intermediate are spent on exactly these foundations before the full JEE timetable begins, so students from every school background start on equal footing.' },
    ],
    faqs: [
      { q: 'Can I start JEE preparation after Class 10?', a: 'Yes. Starting in Class 11 gives two full years, which is enough to complete the syllabus and revise it, if you build strong basics first and follow a fixed daily routine.' },
      { q: 'What is the difference between JEE Main and JEE Advanced?', a: 'JEE Main is conducted by NTA for NIT, IIIT and GFTI admissions and as the qualifier for JEE Advanced. JEE Advanced is for IIT admission, is taken by roughly the top 2.5 lakh JEE Main candidates, and tests deeper multi-concept problem solving.' },
      { q: 'Which basics are most important for JEE Physics?', a: 'Vectors, trigonometry, basic calculus, graphs, units and dimensions, and free-body diagrams. Most mechanics and electricity problems depend on these.' },
    ],
  },
]

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug)

/* Old krccollege.com blog URLs, mapped to the closest new post (used in public/_redirects). */
export const OLD_BLOG_REDIRECTS: Record<string, string> = {
  'how-to-prepare-for-iit-jee-after-10th': 'jee-basics-before-advanced-level',
  'daily-routine-for-iit-jee-preparation': 'jee-main-preparation-tips-and-tricks',
  'common-mistakes-in-iit-jee-preparation': 'jee-main-preparation-tips-and-tricks',
}
