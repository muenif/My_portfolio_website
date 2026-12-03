// Content for the Research pages. Source: CV, updated December 2026.

// Research Profile
export const researchInterests = [
  'Artificial Intelligence',
  'Data Governance & Ethical AI',
  'Machine Learning',
  'Health Informatics',
  'Internet of Things',
  'Responsible Digital Systems',
  'Software Quality Assurance',
];

export const currentResearchThemes = [
  {
    id: 1,
    title: 'Responsible AI & Data Governance',
    description:
      'Investigating ethical frameworks, bias mitigation, and data governance models for responsible AI adoption in low-resource and higher education environments.',
  },
  {
    id: 2,
    title: 'Health Informatics & IoT',
    description:
      'Developing Internet of Things-based models for health monitoring, including preeclampsia management, coronary heart disease prediction, and mental health platforms.',
  },
  {
    id: 3,
    title: 'Machine Learning & Predictive Modelling',
    description:
      'Applying hybrid machine learning and ensemble approaches for risk prediction in healthcare and insurance, with emphasis on practical deployment in low-resource settings.',
  },
  {
    id: 4,
    title: 'Digital Intervention for Mental Health',
    description:
      'Leading IDRC-funded research on digital interventions for the early detection and prevention of depression and suicide among youth in Kenya.',
  },
];

// Google Scholar metrics. Update these figures (and the date) from the Google Scholar profile.
export const scholarMetrics = {
  citations: 507,
  hIndex: 8,
  i10Index: 5,
  asOf: '1 December 2026',
};

// Publications, newest first. `category` must match one of publicationCategories.
export const publicationCategories = ['Journal Articles', 'Conference Papers', 'Preprints'];

export const publications = [
  // ── Journal articles ──
  {
    category: 'Journal Articles',
    title: 'Development of deep learning medical imaging model for interpreting pneumonia diagnosis',
    authors: 'Gikandi, J. W., Musyoka, F. M., & Okemwa, M. O.',
    venue: 'International Transactions on Electrical Engineering and Computer Science, 5(3), 177–188',
    year: '2026',
  },
  {
    category: 'Journal Articles',
    title: 'A framework for enhancing personalized learning of computer programming using large language models',
    authors: 'Omuya, E. O., Mboya, F. M., Wambugu, G. M., Gikandi, J. W., & Musyoka, F. M.',
    venue: 'International Journal of Computing Sciences Research, 10, 4266–4291',
    year: '2026',
  },
  {
    category: 'Journal Articles',
    title: "Reconciling cultural values with algorithmic profiling through Kenya's data protection lens: A conceptual framework for inferential privacy",
    authors: 'Murikah, W., Nthenge, J. K., & Musyoka, F. M.',
    venue: 'Telematics and Informatics Reports, 100318',
    year: '2026',
    link: 'https://doi.org/10.1016/j.teler.2026.100318',
  },
  {
    category: 'Journal Articles',
    title: 'Enhanced machine learning and hybrid ensemble approaches for coronary heart disease prediction',
    authors: 'Wanyonyi, M., Morris, Z. N., Musyoka, F. M., & Kitavi, D. M.',
    venue: 'PLoS One, 20(12), e0328338',
    year: '2025',
    link: 'https://doi.org/10.1371/journal.pone.0328338',
  },
  {
    category: 'Journal Articles',
    title: 'Predicting coronary heart disease using classical statistical models: A comparative evaluation of logistic regression and Cox proportional hazards',
    authors: 'Wanyonyi, M., Morris, Z. N., Musyoka, F. M., & Kitavi, D. M.',
    venue: 'IAENG International Journal of Applied Mathematics, 55(12), 4173–4190',
    year: '2025',
  },
  {
    category: 'Journal Articles',
    title: 'Enhancing biometric access security in pharmaceutical companies through contactless multimodal fusion: A proposed model framework and systematic review',
    authors: 'Wambui, B. M., Kamau, J., & Musyoka, F. M.',
    venue: 'Journal of Intelligent Systems and Applied Data Science, 3(2)',
    year: '2025',
    link: 'https://doi.org/10.64680/jisads.v3i2.48',
  },
  {
    category: 'Journal Articles',
    title: 'How knowledge management systems trap dynamic organisations into outdated practices: A systematic review',
    authors: 'Njiru, D. K., Mugo, D. M., Musyoka, F. M., & Murikah, W.',
    venue: 'Scientific African, 29, e02946',
    year: '2025',
    link: 'https://doi.org/10.1016/j.sciaf.2025.e02946',
  },
  {
    category: 'Journal Articles',
    title: 'Ethical considerations in AI-based user profiling for knowledge management: A critical review',
    authors: 'Njiru, D. K., Mugo, D. M., & Musyoka, F. M.',
    venue: 'Telematics and Informatics Reports, 18, 100205',
    year: '2025',
    link: 'https://doi.org/10.1016/j.teler.2025.100205',
  },
  {
    category: 'Journal Articles',
    title: 'Sentiment analysis-based model for monitoring user engagement with mental health chatbots',
    authors: 'Mmbayi, I. I., Gakii, C., & Musyoka, F. M.',
    venue: 'Engineering Reports, 7(6), e70247',
    year: '2025',
    link: 'https://doi.org/10.1002/eng2.70247',
  },
  {
    category: 'Journal Articles',
    title: "Applying SERVQUAL model in library service delivery to attain students' satisfaction at a private university in Kenya",
    authors: 'Masinde, J. M., Mugambi, F., Musyoka, F. M., & Masinde, R. C.',
    venue: 'International Journal of Librarianship, 10(1), 54–68',
    year: '2025',
    link: 'https://doi.org/10.23974/ijol.2025.vol10.1.445',
  },
  {
    category: 'Journal Articles',
    title: 'Enhancing personalized learning in programming education through generative artificial intelligence frameworks: A systematic literature review',
    authors: 'Mboya, F. M., Wambugu, G. M., Oirere, A. M., Omuya, E. O., Musyoka, F. M., & Gikandi, J. W.',
    venue: 'International Journal of Advanced Trends in Computer Science and Engineering, 14(2)',
    year: '2025',
  },
  {
    category: 'Journal Articles',
    title: 'Content based approach for detecting smishing messages in mobile phones using an improved convolutional neural networks model',
    authors: 'Mbevi, R. M., Kamau, J., & Musyoka, F. M.',
    venue: 'African Journal of Empirical Research, 6(2), 188–204',
    year: '2025',
    link: 'https://doi.org/10.51867/ajernet.6.2.17',
  },
  {
    category: 'Journal Articles',
    title: 'A simplified approach to establishing the impact of software source code changes on requirements specifications',
    authors: 'Muthengi, F. M., Mugo, D. M., Mutua, S. M., & Musyoka, F. M.',
    venue: 'Bulletin of Electrical Engineering and Informatics, 14(1), 543–550',
    year: '2025',
  },
  {
    category: 'Journal Articles',
    title: 'Bias and ethics of AI systems applied in auditing – A systematic review',
    authors: 'Murikah, W., Nthenge, J. K., & Musyoka, F. M.',
    venue: 'Scientific African, 25, e02281',
    year: '2024',
    link: 'https://doi.org/10.1016/j.sciaf.2024.e02281',
  },
  {
    category: 'Journal Articles',
    title: 'Method level static source code analysis on behavioral change impact analysis in software regression testing',
    authors: 'Muthengi, F. M., Mugo, D. M., Mutua, S. M., & Musyoka, F. M.',
    venue: 'Indonesian Journal of Electrical Engineering and Computer Science, 35(1), 665–672',
    year: '2024',
    link: 'https://doi.org/10.11591/ijeecs.v35.i1.pp665-672',
  },
  {
    category: 'Journal Articles',
    title: "Model for total cost determination in open-source software ownership: Case of Kenyan universities' learning management system",
    authors: 'Kodhek, D. K., Kamau, J. W., & Musyoka, F. M.',
    venue: 'Computer and Information Science, 17(1)',
    year: '2024',
    link: 'https://doi.org/10.5539/cis.v17n1p18',
  },
  {
    category: 'Journal Articles',
    title: 'Hybrid machine learning algorithms for risk assessment in insurance industry: Empirical review',
    authors: 'Nthenge, J. K., Musyoka, F. M., & Mugo, D. M.',
    venue: 'Heliyon',
    year: '2024',
    link: 'https://doi.org/10.2139/ssrn.4498613',
  },
  {
    category: 'Journal Articles',
    title: 'Implementing a hybrid model using K-means clustering and artificial neural networks for risk prediction in life insurance',
    authors: 'Kimanga, J., Musyoka, F. M., & Mugo, D.',
    venue: 'International Journal on Recent and Innovation Trends in Computing and Communication, 11(9)',
    year: '2023',
    link: 'https://doi.org/10.17762/ijritcc.v11i9.9622',
  },
  {
    category: 'Journal Articles',
    title: 'Role of a 24-hour ambulatory Internet of Things system in preeclampsia monitoring: Technologies, challenges, and future path survey',
    authors: 'Musyoka, F. M.',
    venue: 'International Journal on Recent and Innovation Trends in Computing and Communication, 11(6)',
    year: '2023',
    link: 'https://doi.org/10.17762/ijritcc.v11i6.7387',
  },
  {
    category: 'Journal Articles',
    title: 'Internet of Things based model for identifying paediatric emergency cases',
    authors: 'Muchori, J. G., Kamau, G., & Musyoka, F. M.',
    venue: 'Advanced Medical Sciences: An International Journal (AMS), 8(1/2/3)',
    year: '2021',
    link: 'https://doi.org/10.5121/ams.2021.8301',
  },
  {
    category: 'Journal Articles',
    title: 'Performance evaluation of Internet of Things prototype for preeclampsia monitoring in antenatal care',
    authors: 'Musyoka, F. M.',
    venue: 'International Journal of Engineering and Advanced Technology, 10(2)',
    year: '2020',
    link: 'https://www.ijeat.org/wp-content/uploads/papers/v10i2/B20091210220.pdf',
  },
  {
    category: 'Journal Articles',
    title: 'A 24-hour ambulatory blood pressure monitoring system for preeclampsia management in antenatal care',
    authors: 'Musyoka, F. M., Thiga, M. M., & Muketha, G. M.',
    venue: 'Informatics in Medicine Unlocked, 16, 100199',
    year: '2019',
    link: 'https://doi.org/10.1016/j.imu.2019.100199',
  },
  {
    category: 'Journal Articles',
    title: 'An assessment of suitable and affordable smart armband for preeclampsia management in antenatal care',
    authors: 'Musyoka, F. M., Thiga, M. M., & Muketha, G. M.',
    venue: 'International Journal of Information Technology, 3(6)',
    year: '2019',
  },
  {
    category: 'Journal Articles',
    title: 'Analysis of static code techniques for vulnerability detection: A reviewed literature',
    authors: 'Musyoka, F. M.',
    venue: 'International Journal of Modern Computer Science (IJMCS), 5(5), 29–31',
    year: '2017',
  },
  {
    category: 'Journal Articles',
    title: 'Determinants of mobile apps in C++ programming course: A reviewed literature',
    authors: 'Musyoka, F. M.',
    venue: 'International Journal of Modern Computer Science (IJMCS), 5(5), 26–28',
    year: '2017',
  },
  {
    category: 'Journal Articles',
    title: 'An assessment framework for Internet banking system reliability',
    authors: 'Musyoka, F. M., Muketha, G. M., & Ikoha, A. P.',
    venue: 'International Journal of Technology in Computer Science & Engineering, 1(3), 88–100',
    year: '2014',
  },

  // ── Conference proceedings ──
  {
    category: 'Conference Papers',
    title: 'Cramer-Rao bound for direction-of-arrival estimation using a triad of first-order cardioid sensors',
    authors: 'Kitavi, D. M., & Musyoka, F. M.',
    venue: '2021 International Conference on Electrical, Computer and Energy Technologies (ICECET), IEEE, pp. 1–3',
    year: '2021',
    link: 'https://doi.org/10.1109/ICECET52533.2021.9698456',
  },

  // ── Preprints ──
  {
    category: 'Preprints',
    title: 'Machine learning models for predicting stroke risk among patients with coronary heart disease',
    authors: 'Wanyonyi, M., Kitavi, D. M., Musyoka, F. M., & Morris, Z. N.',
    venue: 'medRxiv, 2025.12.26.25342925',
    year: '2026',
  },
  {
    category: 'Preprints',
    title: 'Balancing interpretability and accuracy: A comparative evaluation of logistic regression and machine learning approaches for coronary heart disease risk prediction in low-resource settings',
    authors: 'Wanyonyi, M., Morris, Z. N., Musyoka, F. M., Makaa, D., & Kitavi, D. M.',
    venue: 'TechRxiv / Authorea Preprints',
    year: '2026',
  },
].map((pub, index) => ({ id: index + 1, ...pub }));

export const atAGlance = [
  { value: String(publications.length), label: 'Publications' },
  { value: String(scholarMetrics.citations), label: 'Citations' },
  { value: String(scholarMetrics.hIndex), label: 'h-index' },
  { value: String(scholarMetrics.i10Index), label: 'i10-index' },
];

// Grants, newest first
export const areasSupported = [
  {
    id: 1,
    title: 'UoEm OpenPay Innovation Challenge: Empowering Students to Build Inclusive and Interoperable Digital Payment Solutions',
    funder: 'Interledger Foundation (Interledger on Campus Mini-Grant)',
    amount: 'USD 5,000',
    year: 'Oct 2026 – Jan 2027',
    description:
      'Principal Investigator and Faculty Advisor. Supporting University of Embu students to design and build inclusive, interoperable digital payment solutions.',
  },
  {
    id: 2,
    title: 'Africa AI Upskilling Programme for Higher Educational Institutions',
    funder: 'FATE Foundation, African Institute for Mathematical Sciences (AIMS) & Google.org',
    amount: 'USD 57,333',
    year: 'Jun 2026 – Jan 2029',
    description:
      'Principal Investigator. Building AI research capacity at the University of Embu through the Google DeepMind AI Research Foundations curriculum, delivered by trained AI Champions and Teaching Assistants.',
  },
  {
    id: 3,
    title: 'Application of Generative Artificial Intelligence to Enhance Practical Teaching of Computer Programming Using a High-Level Language',
    funder: 'Kenya Education Network (KENET)',
    amount: 'KES 1,500,000',
    year: 'Mar 2024 – Feb 2025',
    description:
      'Co-Principal Investigator. Applying generative AI to strengthen the practical teaching of computer programming.',
  },
  {
    id: 4,
    title: 'A Digital Intervention for the Prevention and Early Detection of Depression and Suicide among the Youth in Kenya',
    funder: 'IDRC (Canada) & UK FCDO, through ACTS and the National Research Fund (NRF), Kenya',
    amount: 'USD 37,069',
    year: 'Oct 2023 – Oct 2025',
    description:
      'Principal Investigator. Research on digital interventions for the early detection and prevention of depression and suicide among young people in Kenya.',
  },
];

// Ongoing Projects
export const ongoingProjects = [
  {
    id: 1,
    title: 'MLINZI-UoEm: Detecting Sensitive University Information Before It Reaches AI Tools',
    role: 'Project Lead',
    year: 'Nov 2026 – Present',
    description:
      'Led the University of Embu "Deep Learners" team (with Philemon Kipngetich and Paul Mburu) in the AI Research Foundations for Higher Education Capstone Hackathon. Built a research prototype that checks English, Kiswahili and mixed text before staff paste it into external AI tools, and decides to allow, redact or block it. Fine-tuned AfroXLMR-base and XLM-R-base on about 1,200 synthetic examples, reaching a mean sensitive-detail F1 of 0.97 over five seeds, and evaluated it against Microsoft Presidio and rule-based baselines. Code: github.com/mlinzi-uoem/mlinzi-uoem.',
  },
  {
    id: 2,
    title: 'Africa AI Upskilling Programme: Institutional Lead and AI Champion',
    role: 'Institutional Lead & AI Champion',
    year: '2026 – Present',
    description:
      'Leading the University of Embu team of AI Champions and Teaching Assistants in rolling out the Google DeepMind AI Research Foundations course to students, with each AI Champion expected to enrol at least 220 students and integrate the curriculum into the semester timetable. Partners: FATE Foundation, AIMS and Google.org.',
  },
  {
    id: 3,
    title: 'University of Embu Counselling Service Platform',
    role: 'Project Lead & Developer',
    year: '2026 – Present',
    description:
      'Co-led the design and development of a digital counselling platform supporting student mental health and wellbeing, covering system architecture, confidential support access, guided self-help resources, and digital screening and referral workflows. Coordinated requirements with counsellors and university units, and built in data privacy safeguards, ethical AI principles, and responsible data governance for secure, scalable deployment.',
  },
  {
    id: 4,
    title: 'Stamind: AI-Powered Mental Health Platform for University Students',
    role: 'Principal Investigator',
    year: '2023 – Present',
    description:
      'An AI-enabled mobile application designed for the local context to support early detection and intervention. Stamind integrates a depression screening tool, an AI chatbot for mental health support and suicide prevention, a digital resource repository, and secure real-time communication with support services. Registered with the Kenya Copyright Board (KECOBO) in November 2026.',
  },
  {
    id: 5,
    title: 'AI Ethics and Data Governance Youth Capacity Building Initiative',
    role: 'Project Lead',
    year: '2025 – Present',
    description:
      'Designed and launched practical training on responsible AI use, data privacy, digital rights, bias awareness, and the safe use of AI tools, delivered through workshops and outreach with young people and education institutions.',
  },
  {
    id: 6,
    title: 'AI for Climate-Smart Cowpea Production Initiative',
    role: 'Project Lead',
    year: '2026 – Present',
    description:
      'An independent initiative to improve climate-smart cowpea production through field demonstrations, agronomic data collection, and digital technologies. It documents crop performance, pest and disease occurrence, and production practices to inform future AI-driven decision support for smallholder farmers.',
  },
];
