import { profile } from './portfolio';

export { profile };

export interface Work {
  name: string;
  category: 'AI & data' | 'Web development' | 'Security';
  discipline: string;
  cover: string;
  summary: string;
  approach: string;
  tools: string[];
  url: string;
}

const repo = (path: string) => `${profile.github}/${path}`;

export const works: Work[] = [
  {
    name: 'Scannon.AI',
    category: 'AI & data',
    discipline: 'Computer vision',
    cover: 'scannon',
    summary: 'Keeping private information out of the frame.',
    approach:
      'A video can reveal more than its subject intended. Scannon.AI uses computer vision to detect sensitive details and blur them as the footage plays. The same approach works with recorded video and live streams.',
    tools: ['JavaScript', 'TensorFlow.js', 'Computer Vision', 'Privacy Tech'],
    url: repo('Scannon.Ai'),
  },
  {
    name: 'Hospital Management System',
    category: 'Web development',
    discipline: 'Healthcare software',
    cover: 'hospital',
    summary: 'One place to coordinate the work behind a hospital visit.',
    approach:
      'Patient records, doctor profiles, appointments and billing all relate to the same visit. This application brings them together in a Flask and MySQL platform, with scheduling tools for staff and a dashboard for tracking hospital activity.',
    tools: ['Python', 'Flask', 'MySQL', 'Healthcare'],
    url: repo('Hospital_Management'),
  },
  {
    name: 'LUMORA',
    category: 'Web development',
    discipline: 'E-commerce',
    cover: 'lumora',
    summary:
      'A digital storefront for the slower ritual of choosing a fragrance.',
    approach:
      'Perfume is hard to experience through a screen. LUMORA gives each fragrance room for imagery and product details, then carries shoppers through a responsive storefront with animated transitions and delivery integration.',
    tools: ['HTML5', 'CSS3', 'JavaScript', 'E-commerce'],
    url: repo('LUMORA'),
  },
  {
    name: 'SafeNet',
    category: 'Security',
    discipline: 'Network security',
    cover: 'safenet',
    summary: 'Making network activity easier to see and investigate.',
    approach:
      'SafeNet brings monitoring, intrusion detection and threat analysis into a shared dashboard. It connects real-time network activity with automated responses so someone reviewing an alert can see what happened and how the system reacted.',
    tools: ['TypeScript', 'Node.js', 'Security', 'Monitoring'],
    url: repo('SafeNet'),
  },
  {
    name: 'Credit Card Fraud Detection',
    category: 'AI & data',
    discipline: 'Machine learning',
    cover: 'fraud',
    summary: 'Finding suspicious patterns in transaction data.',
    approach:
      'This project uses feature engineering to turn transaction records into inputs for a machine learning model. The model uses those patterns to flag potentially fraudulent transactions as new records arrive.',
    tools: ['Python', 'Scikit-learn', 'Pandas', 'Machine Learning'],
    url: repo('Credit_Card_Fraud_Detection'),
  },
  {
    name: 'AI Career Path Recommender',
    category: 'AI & data',
    discipline: 'Career technology',
    cover: 'career',
    summary: 'Connecting a student’s interests and skills to possible careers.',
    approach:
      'The web app considers a student’s interests, academic background and skills together. It uses machine learning to suggest career paths a student can explore as they plan their next step.',
    tools: ['JavaScript', 'AI/ML', 'Career Tech', 'Web Platform'],
    url: repo('AI-Career-Path-Recommender'),
  },
  {
    name: 'TrailerFlix',
    category: 'Web development',
    discipline: 'Movie trailer streaming',
    cover: 'trailerflix',
    summary: 'A streaming-style library for discovering movie trailers.',
    approach:
      'TrailerFlix connects a responsive viewing interface with backend APIs. Visitors can explore a catalogue of films and watch trailers in the same place, on a phone or a larger screen.',
    tools: ['JavaScript', 'Node.js', 'Full Stack', 'OTT Platform'],
    url: repo('Movies'),
  },
  {
    name: 'WallVault',
    category: 'Web development',
    discipline: 'Wallpaper gallery',
    cover: 'wallvault',
    summary: 'A curated shelf of high-resolution wallpapers.',
    approach:
      'WallVault takes visitors from browsing an image collection to downloading a wallpaper. The gallery is built with plain HTML, CSS and JavaScript, with the images taking up most of the visual space.',
    tools: ['HTML5', 'CSS3', 'JavaScript', 'Gallery'],
    url: repo('Wallpaper-Website'),
  },
  {
    name: 'Code Debug Competition',
    category: 'Web development',
    discipline: 'Developer tools',
    cover: 'debug',
    summary: 'A place to practice debugging against the clock.',
    approach:
      'Participants work through real-time debugging challenges, compare scores and solve problems together. The platform combines a JavaScript interface with a Node.js backend to support the competition.',
    tools: ['JavaScript', 'Node.js', 'Full Stack', 'Competition'],
    url: 'https://code-debug-competition.vercel.app',
  },
];

export const skills: { name: string; items: [string, number][] }[] = [
  {
    name: 'Frontend development',
    items: [
      ['HTML5', 90],
      ['CSS3 / SCSS', 85],
      ['JavaScript', 80],
      ['React', 75],
    ],
  },
  {
    name: 'Backend development',
    items: [
      ['Python', 85],
      ['Node.js', 80],
      ['Flask / Django', 75],
      ['MySQL / MongoDB', 70],
    ],
  },
  {
    name: 'AI & machine learning',
    items: [
      ['TensorFlow / PyTorch', 80],
      ['Scikit-learn', 85],
      ['OpenCV', 75],
      ['NLP / LLMs', 80],
    ],
  },
  {
    name: 'Cybersecurity',
    items: [
      ['Network Security', 75],
      ['Penetration Testing', 70],
      ['Cryptography', 80],
      ['Threat Detection', 75],
    ],
  },
  {
    name: 'Design & tools',
    items: [
      ['Figma / UI Design', 70],
      ['Git / GitHub', 85],
      ['Docker', 75],
      ['Linux / Command Line', 70],
    ],
  },
];

export const interests = [
  [
    'Artificial intelligence',
    'Machine learning, deep learning, neural networks, language processing and computer vision.',
  ],
  [
    'Full stack development',
    'Web interfaces and cloud architecture with React, Node.js and Python.',
  ],
  [
    'Cybersecurity',
    'Network security, privacy systems, threat detection and ethical hacking.',
  ],
  [
    'Data science',
    'Analytics, visualization, predictive modeling and statistics.',
  ],
];
export const contactFormId = 'c23e0f95-5211-49ad-b9b5-a1143dbd8840';
