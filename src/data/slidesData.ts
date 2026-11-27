import { SlideData } from '../types/presentation';

export interface ArtDirectedSlideData extends SlideData {
  backgroundWord: string;
  eyebrow: string;
  headlineFirstLine: string;
  headlineSecondLine: string;
  headlineThirdLine?: string;
  bgGradientClass: string;
  isBlank?: boolean;
}

export const SLIDES_DATA: ArtDirectedSlideData[] = [
  // ----------------------------------------------------
  // 0.1: OUR TEAM (Information Page 0.1)
  // ----------------------------------------------------
  {
    id: 0,
    slideNumber: '0.1',
    backgroundWord: 'TEAM',
    eyebrow: '0.1 / OUR TEAM',
    shortTitle: 'Team',
    title: 'Meet Our Team',
    headlineFirstLine: 'Meet the',
    headlineSecondLine: 'Team Members',
    leadProse: "Introducing the engineering minds behind today's Machine Learning session.",
    supportingProse: 'Five multidisciplinary engineers specializing in machine learning, neural architectures, data analytics, and intelligent systems.',
    bgGradientClass: 'slide-bg-team',
    speakerNotes: `Welcome everyone. Before we dive into the core architecture of Machine Learning, we would like to introduce our five team members presenting today's session.`,
    suggestedTimingSeconds: [0, 15],
    suggestedDuration: '00:00 – 00:15',
    isBlank: false,
  },

  // ----------------------------------------------------
  // 1: INTRODUCTION TO MACHINE LEARNING (SLIDE 1)
  // ----------------------------------------------------
  {
    id: 1,
    slideNumber: '01',
    backgroundWord: 'ML INTRO',
    eyebrow: '01 / INTRODUCTION TO MACHINE LEARNING',
    shortTitle: 'Intro to ML',
    title: '1. Introduction to Machine Learning',
    headlineFirstLine: 'Introduction to',
    headlineSecondLine: 'Machine Learning',
    leadProse: 'Machine Learning (ML) is a branch of Artificial Intelligence (AI) enabling computers to learn patterns from data.',
    supportingProse: 'Visual Flow: Data → Training → Learned Model → Prediction with Cat & Dog Image Classification Example.',
    bgGradientClass: 'slide-bg-intro-ml',
    speakerNotes: 'Slide 1 covers What is Machine Learning and How Does ML Work in Simple Terms.',
    suggestedTimingSeconds: [15, 45],
    suggestedDuration: '00:15 – 00:45',
    isBlank: false,
  },

  // ----------------------------------------------------
  // 2: TRADITIONAL PROGRAMMING VS. ML (SLIDE 2)
  // ----------------------------------------------------
  {
    id: 2,
    slideNumber: '02',
    backgroundWord: 'VS ML',
    eyebrow: '02 / TRADITIONAL PROGRAMMING VS ML',
    shortTitle: 'Traditional vs ML',
    title: '2. Traditional Programming vs. ML',
    headlineFirstLine: 'Traditional Programming',
    headlineSecondLine: 'vs. Machine Learning',
    leadProse: '3. Difference Between Traditional Programming and Machine Learning.',
    supportingProse: 'Comparison Table covering Rule Creation, Inputs, Outputs, Best Use Cases, Calculator vs Email Spam Detection.',
    bgGradientClass: 'slide-bg-trad-vs-ml',
    speakerNotes: 'Slide 2 compares Traditional Programming vs. Machine Learning across key paradigms.',
    suggestedTimingSeconds: [45, 90],
    suggestedDuration: '00:45 – 01:30',
    isBlank: false,
  },

  // ----------------------------------------------------
  // 3: TYPES OF MACHINE LEARNING (SLIDE 3)
  // ----------------------------------------------------
  {
    id: 3,
    slideNumber: '03',
    backgroundWord: 'TYPES',
    eyebrow: '03 / 2. TYPES OF MACHINE LEARNING',
    shortTitle: 'Types of ML',
    title: '2. Types of Machine Learning',
    headlineFirstLine: '2. Types of',
    headlineSecondLine: 'Machine Learning',
    leadProse: 'Machine Learning has three main learning approaches, each using a different method to learn from data or experience.',
    supportingProse: 'Supervised Learning (labeled data), Unsupervised Learning (patterns), and Reinforcement Learning (actions & rewards).',
    bgGradientClass: 'slide-bg-types-ml',
    speakerNotes: 'Presenter: Shajedul Islam (263-15-252). Slide 3 covers the 3 main types of Machine Learning: Supervised, Unsupervised, and Reinforcement Learning with examples.',
    suggestedTimingSeconds: [90, 135],
    suggestedDuration: '01:30 – 02:15',
    isBlank: false,
  },

  // ----------------------------------------------------
  // 4: HOW THE THREE TYPES WORK (SLIDE 4)
  // ----------------------------------------------------
  {
    id: 4,
    slideNumber: '04',
    backgroundWord: 'HOW IT WORKS',
    eyebrow: '04 / HOW EACH TYPE LEARNS',
    shortTitle: 'How Types Learn',
    title: 'How the Three Types of Machine Learning Work',
    headlineFirstLine: 'How the Three Types of',
    headlineSecondLine: 'Machine Learning Work',
    leadProse: 'Supervised learning uses labeled examples, unsupervised learning discovers patterns, and reinforcement learning learns through feedback.',
    supportingProse: 'Supervised: Labeled Data → Training → Prediction. Unsupervised: Unlabeled Data → Pattern Discovery → Groups. Reinforcement: Action → Feedback → Improved Strategy.',
    bgGradientClass: 'slide-bg-types-work',
    speakerNotes: 'Presenter: Shajedul Islam (263-15-252). Slide 4 details how each learning type processes data and refines its output.',
    suggestedTimingSeconds: [135, 180],
    suggestedDuration: '02:15 – 03:00',
    isBlank: false,
  },

  // ----------------------------------------------------
  // 05: APPLICATIONS OF MACHINE LEARNING
  // ----------------------------------------------------
  {
    id: 5,
    slideNumber: '05',
    backgroundWord: 'APPLICATIONS',
    eyebrow: '05 / 3. APPLICATIONS OF MACHINE LEARNING',
    shortTitle: 'Applications of ML',
    title: '3. Applications of Machine Learning',
    headlineFirstLine: '3. Applications of',
    headlineSecondLine: 'Machine Learning',
    leadProse: 'Where is Machine Learning used in everyday life? Discover key implementations across healthcare, banking, education, commerce, and mobility.',
    supportingProse: 'Healthcare (Medical images & disease detection), Banking (Fraud prevention), Education (Personalized study), E-commerce (Product recommendations), Transportation (Autonomous systems).',
    bgGradientClass: 'slide-bg-apps-ml',
    speakerNotes: 'Presenter: SM Muhit Hasan Parosh (263-15-206). Slide 5 introduces five everyday domains transformed by Machine Learning with a dedicated area for transparent PNG illustration.',
    suggestedTimingSeconds: [180, 225],
    suggestedDuration: '03:00 – 03:45',
    isBlank: false,
  },

  // ----------------------------------------------------
  // 06: CREATING REAL-WORLD VALUE
  // ----------------------------------------------------
  {
    id: 6,
    slideNumber: '06',
    backgroundWord: 'VALUE',
    eyebrow: '06 / HOW ML POWERS TECHNOLOGY',
    shortTitle: 'Real-World Value',
    title: 'How Machine Learning Powers Everyday Technology',
    headlineFirstLine: 'How Machine Learning Powers',
    headlineSecondLine: 'Everyday Technology',
    leadProse: 'Machine Learning turns data into useful predictions and personalized experiences across many industries.',
    supportingProse: 'Reliable pattern detection in medical scans, transaction anomaly flagging, adaptive educational journeys, dynamic e-commerce catalogs, and computer vision for intelligent transportation.',
    bgGradientClass: 'slide-bg-apps-value',
    speakerNotes: 'Presenter: SM Muhit Hasan Parosh (263-15-206). Slide 6 synthesizes how Machine Learning creates practical value across sectors and highlights the importance of data quality.',
    suggestedTimingSeconds: [225, 270],
    suggestedDuration: '03:45 – 04:30',
    isBlank: false,
  },

  // ----------------------------------------------------
  // 07: ADVANTAGES AND CHALLENGES OF MACHINE LEARNING
  // ----------------------------------------------------
  {
    id: 7,
    slideNumber: '07',
    backgroundWord: 'TRADE-OFFS',
    eyebrow: '07 / 4. ADVANTAGES AND CHALLENGES',
    shortTitle: 'Adv & Challenges',
    title: '4. Advantages and Challenges of Machine Learning',
    headlineFirstLine: '4. Advantages and',
    headlineSecondLine: 'Challenges of ML',
    leadProse: 'Machine Learning offers many benefits, but its effectiveness also depends on data quality, model complexity, and available resources.',
    supportingProse: 'Advantages: Fast Data Analysis, Pattern Recognition, Task Automation. Challenges: Data Quality Requirements, Bias & Incorrect Predictions, Cost & Resources.',
    bgGradientClass: 'slide-bg-adv-chal',
    speakerNotes: 'Presenter: Mahmudul Hasan Nirob (263-15-290). Slide 7 explores the balance between ML strengths (speed, pattern detection, automation) and operational challenges (data quality, bias, compute cost).',
    suggestedTimingSeconds: [270, 315],
    suggestedDuration: '04:30 – 05:15',
    isBlank: false,
  },

  // ----------------------------------------------------
  // 08: BALANCING THE BENEFITS AND CHALLENGES OF ML
  // ----------------------------------------------------
  {
    id: 8,
    slideNumber: '08',
    backgroundWord: 'BALANCE',
    eyebrow: '08 / BALANCING BENEFITS & CHALLENGES',
    shortTitle: 'Balancing Benefits',
    title: 'Balancing the Benefits and Challenges of ML',
    headlineFirstLine: 'Balancing the Benefits and',
    headlineSecondLine: 'Challenges of ML',
    leadProse: 'A structured 2x3 matrix comparing core analytical advantages against critical real-world implementation challenges.',
    supportingProse: 'Row 1 (Advantages): Efficient Analysis, Better Pattern Detection, Automation & Scalability. Row 2 (Challenges): Data Dependency, Bias & Reliability, Cost & Maintenance. Takeaway: Success requires data quality, bias control, and continuous maintenance.',
    bgGradientClass: 'slide-bg-balance',
    speakerNotes: 'Presenter: Mahmudul Hasan Nirob (263-15-290). Slide 8 provides a comprehensive 2x3 matrix balancing advantages and challenges with actionable takeaways.',
    suggestedTimingSeconds: [315, 360],
    suggestedDuration: '05:15 – 06:00',
    isBlank: false,
  },

  // ----------------------------------------------------
  // 09: FUTURE OF MACHINE LEARNING (SLIDE 9)
  // ----------------------------------------------------
  {
    id: 9,
    slideNumber: '09',
    backgroundWord: 'FUTURE',
    eyebrow: '09 / 5. FUTURE OF MACHINE LEARNING',
    shortTitle: 'Future of ML',
    title: '5. Future of Machine Learning',
    headlineFirstLine: '5. Future of',
    headlineSecondLine: 'Machine Learning',
    leadProse: 'How will Machine Learning shape tomorrow? Discover how ML drives AI innovation, transforms professions, and requires responsible governance.',
    supportingProse: 'Driving AI Innovation (Patterns, generation, prediction), Future Career Applications (Healthcare, finance, engineering, education), Responsible AI & Data Privacy (Fairness, transparency, security, privacy).',
    bgGradientClass: 'slide-bg-future',
    speakerNotes: 'Presenter: HASIBUR RAHMAN (263-15-202). Slide 9 outlines the future trajectory of ML: advancing AI systems, transforming career skills across industries, and prioritizing responsible AI and data privacy.',
    suggestedTimingSeconds: [360, 405],
    suggestedDuration: '06:00 – 06:45',
    isBlank: false,
  },

  // ----------------------------------------------------
  // 10: CONCLUSION (SLIDE 10)
  // ----------------------------------------------------
  {
    id: 10,
    slideNumber: '10',
    backgroundWord: 'CONCLUSION',
    eyebrow: '10 / CONCLUSION',
    shortTitle: 'Conclusion',
    title: 'Conclusion: Building a Smarter and More Responsible Future',
    headlineFirstLine: 'Conclusion: Building a Smarter and',
    headlineSecondLine: 'More Responsible Future',
    leadProse: 'Machine Learning is transforming how people analyze information and build intelligent applications.',
    supportingProse: 'ML will continue advancing AI, influence many professions, and demand responsible deployment. Success depends on high-quality data, careful evaluation, and human oversight.',
    bgGradientClass: 'slide-bg-conclusion',
    speakerNotes: 'Presenter: HASIBUR RAHMAN (263-15-202). Slide 10 concludes the presentation: summarizing core learnings, reinforcing that ML is about using intelligence responsibly to solve real-world problems, and opening for Q&A.',
    suggestedTimingSeconds: [405, 450],
    suggestedDuration: '06:45 – 07:30',
    isBlank: false,
  },

  // ----------------------------------------------------
  // 11: THANK YOU (SLIDE 11 - FINAL SLIDE)
  // ----------------------------------------------------
  {
    id: 11,
    slideNumber: '11',
    backgroundWord: 'THANK YOU',
    eyebrow: '11 / THANK YOU',
    shortTitle: 'Thank You',
    title: 'Thank You',
    headlineFirstLine: 'Thank You',
    headlineSecondLine: '',
    leadProse: '',
    supportingProse: '',
    bgGradientClass: 'slide-bg-thankyou',
    speakerNotes: 'Slide 11 concludes the presentation. Open the floor for questions, remarks, and discussions.',
    suggestedTimingSeconds: [450, 480],
    suggestedDuration: '07:30 – 08:00',
    isBlank: false,
  },
];


