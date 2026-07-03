export interface ProjectRecord {
  title: string;
  duration: string;
  category: 'Full Stack' | 'AI/ML' | 'Data Science' | 'Research' | 'Database';
  technologies: string[];
  github?: string | string[];
  demoVideo?: string;
  hackathonLink?: string;
  description: string;
  achievements: string[];
  features: string[];
  impact: string;
  highlight?: boolean;
  stats?: Record<string, string>;
  pdfPath?: string;
  driveLink?: string;
}

export const projects: ProjectRecord[] = [
  {
    title: 'MSP Intelligence Network Prototype',
    duration: 'Sep 2025 - Nov 2025',
    category: 'Full Stack',
    technologies: ['FastAPI', 'React', 'TypeScript', 'Docker', 'WebSocket', 'Prometheus', 'Grafana', 'PyTorch'],
    github: 'https://github.com/HackWGaveesh/MSP-Intelligence-Network-Prototype',
    demoVideo: '/Projects/MSP Intelligence Network Prototype Demo.mp4',
    hackathonLink: 'https://superops.com/lp/hackathon',
    description:
      'Global Runner-Up at SuperHack 2025 by SuperOps & AWS ($100K prize pool, 10,430+ teams). Built a real-time multi-agent AI system where 10 specialized agents collaborate to surface threats, identify growth signals, and help MSPs operate proactively instead of reactively.',
    achievements: [
      'Placed Global Runner-Up at SuperHack 2025 (by SuperOps & AWS) - 10,430 teams -> 476 ideas -> 187 prototypes -> 39 finalists -> Runner-Up',
      'Built 10 specialized AI agents for threat intelligence, market analysis, client health, and compliance',
      'Developed FastAPI backend with real AI model integrations and live WebSocket monitoring',
      'Implemented privacy-first federated systems for cross-MSP learning without exposing client data',
      'Built React and TypeScript dashboard with Docker stack, Grafana, and Prometheus monitoring',
    ],
    features: [
      'Threat intelligence analysis with ransomware and malware detection',
      'Market intelligence for MSP pricing trends and industry insights',
      'Client health prediction based on ticket volume and satisfaction metrics',
      'Anomaly detection for network metrics and security events',
      'Compliance checking for SOC2, GDPR, and other frameworks',
      'Revenue forecasting with predictive analytics',
      'Privacy-first federated cross-MSP learning and collaboration',
      'Interactive monitoring dashboards with Grafana integration',
    ],
    impact:
      "What started as a hackathon prototype turned into something real. We called it 'Waze for MSPs' - instead of reacting to problems, MSPs get a strategic advisor that never sleeps. The jury at SuperHack 2025 saw what we saw: a system that turns reactive chaos into proactive strategy.",
    highlight: true,
    stats: { Rank: 'Runner-Up', Teams: '10,430+', Agents: '10' },
  },
  {
    title: 'FinSentiment Pro - AI Stock Sentiment Analysis',
    duration: 'Sep 2025 - Nov 2025',
    category: 'AI/ML',
    technologies: ['FinBERT', 'Flask', 'React', 'TypeScript', 'Transformers', 'yfinance', 'News API', 'NLP'],
    github: 'https://github.com/HackWGaveesh/FinSentiment-Pro',
    demoVideo: '/Projects/FinSentiment Pro - AI Stock Sentiment Analysis.mp4',
    description:
      'Real-time AI-powered sentiment analysis platform for stock market using FinBERT NLP with advanced interactive visualizations and multi-dimensional analysis.',
    achievements: [
      'Built web scraping system that extracts financial data from 247+ sources including news sites and financial APIs',
      'Used BeautifulSoup and Scrapy for scraping, handling different site structures and anti-scraping measures',
      'Implemented data validation checks to ensure accuracy and reliability of scraped content',
      'Stored data in SQL database with proper indexing and used Redis for caching frequently accessed data',
      'Built API integrations (News API, Yahoo Finance) to pull real-time data alongside scraped content',
    ],
    features: [
      'Multi-model AI with FinBERT sentiment analysis and emotion detection',
      'Real-time data from News API and Yahoo Finance with live stock prices',
      'Interactive dashboards with sentiment gauges, timeline charts, and radar visualizations',
      'Voice input for stock tickers using Web Speech API',
      'Dark and light theme with localStorage persistence',
    ],
    impact:
      'Provides real-time AI-powered insights for stock market sentiment analysis, helping traders make informed decisions based on news sentiment and market correlation.',
    stats: { Sources: '247+', Models: '3', Features: '8+' },
  },
  {
    title: 'Emotion Recognition, Generation, and Future Prediction',
    duration: 'Feb 2025 - May 2025',
    category: 'AI/ML',
    technologies: ['Transformers', 'GAN', 'StyleGAN', 'LSTM', 'Python', 'PyTorch'],
    github: [
      'https://github.com/HackWGaveesh/Neural-Style-Transfer-Studio',
      'https://github.com/HackWGaveesh/emotion-ai-app',
    ],
    description:
      'Advanced AI system for emotion recognition, generation, and prediction using state-of-the-art deep learning techniques.',
    achievements: [
      'Fine-tuned Vision Transformer (ViT) on 118,000-image EmoSet-118K dataset',
      'Classified eight primary emotions with high accuracy',
      'Developed SPADE-GAN pipeline for emotion-consistent image generation',
      'Built LSTM-based sequence model for emotional state forecasting',
    ],
    features: [
      'Real-time emotion detection from facial expressions',
      'Emotion-based image generation using GANs',
      'Temporal emotion prediction using LSTM networks',
      'Interactive web interface for emotion analysis',
    ],
    impact:
      'Advanced research in affective computing with applications in mental health monitoring and human-computer interaction.',
    stats: { Accuracy: '96.8%', Dataset: '118K', Models: '4' },
  },
  {
    title: 'Airline Fare Prediction using Machine Learning',
    duration: 'Oct 2023 - Dec 2023',
    category: 'Data Science',
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy', 'Matplotlib'],
    description:
      'Machine learning pipeline predicting airline ticket prices from 445K flight records, with the best of 3 models reaching 96.1% accuracy.',
    achievements: [
      'Built and evaluated multiple ML models (Random Forest, XGBoost, Linear Regression)',
      'Selected XGBoost for optimal performance with 96.1% R² score',
      'Preprocessed and analyzed 445,366 rows of flight data',
      'Implemented advanced feature engineering techniques',
    ],
    features: [
      'Multi-model comparison and evaluation',
      'Advanced data preprocessing pipeline',
      'Feature importance analysis',
      'Interactive price prediction interface',
    ],
    impact:
      'Helps travelers make informed decisions about flight bookings and assists airlines in dynamic pricing strategies.',
    stats: { Accuracy: '96.1%', Records: '445K', Models: '3' },
  },
  {
    title: 'Employee Management System',
    duration: 'Jan 2023 - May 2023',
    category: 'Database',
    technologies: ['MySQL', 'SQL', 'Database Design', 'Normalization'],
    description:
      'Normalized MySQL database covering the full employee lifecycle: 50+ optimized queries, role-based access control, and 100% of records digitized.',
    achievements: [
      'Designed scalable employee database with advanced normalization',
      'Optimized complex queries for efficient data retrieval',
      'Digitized 100% of employee records and processes',
      'Implemented data integrity constraints and security measures',
    ],
    features: [
      'Complete employee lifecycle management',
      'Advanced reporting and analytics',
      'Role-based access control',
      'Automated backup and recovery systems',
    ],
    impact:
      'Streamlined HR operations and improved data accessibility for organizational decision-making.',
    stats: { Coverage: '100%', Queries: '50+', Users: 'Multi' },
    pdfPath: '/Projects/Employee Management System.pdf',
  },
  {
    title: 'Cross-Modal Retrieval with Noisy Data using Multi Modal Learning',
    duration: '',
    category: 'Research',
    technologies: ['CLIP', 'Vision Transformer', 'PyTorch', 'Transformers', 'Flickr30K', 'Cross-Attention', 'InfoNCE Loss'],
    description:
      'Enhanced CLIP with cross-attention fusion layers to improve cross-modal retrieval on noisy image-text data, achieving 76.45% R@1 accuracy at 20% noise.',
    achievements: [
      'Improved baseline CLIP from 33.22% to 76.45% R@1 at 20% noise - a 30 percentage point gain',
      'Added cross-attention fusion layers (2 layers, 8 heads) adding 12.6M parameters for better image-text alignment',
      'Implemented adaptive temperature scheduling, label smoothing, and co-teaching techniques',
      'Achieved results close to state-of-the-art: BiCro (78.3%), MSCN (77.4%), ASL (79.2%)',
    ],
    features: [
      'Cross-attention fusion layers for image-text feature interaction',
      'Adaptive temperature scheduling (0.07 to 0.12) for noise robustness',
      'Label smoothing and co-teaching with curriculum learning',
      'Robust performance even at 60% noise level (75.32% R@1)',
    ],
    impact:
      'Demonstrated that adding cross-attention fusion layers is a simpler yet effective approach to improve CLIP on noisy data, achieving competitive results compared to complex specialized methods.',
    stats: { 'R@1': '76.45%', Params: '163.89M', Dataset: '31.7K' },
    pdfPath: '/Projects/Cross-Modal Retrieval with Noisy Data using Multi Modal Learning.pdf',
    driveLink: 'https://drive.google.com/drive/folders/1ZIpen5EtNwm7xWteTQXa9yXQWj6VYtsi?usp=drive_link',
  },
  {
    title: 'Google Play Store Data Analysis',
    duration: 'Aug 2022 - Dec 2022',
    category: 'Data Science',
    technologies: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'Matplotlib', 'Jupyter'],
    description:
      'Exploratory analysis of 10,800 Play Store apps across 12 features, isolating the factors that actually drive ratings, reviews, and app success.',
    achievements: [
      'Analyzed 10,800 app records with 12 key features',
      'Conducted in-depth analysis of app ratings, reviews, and genres',
      'Identified key factors influencing app success',
      'Generated actionable insights for app developers',
    ],
    features: [
      'Interactive data visualizations',
      'Statistical analysis of app performance',
      'Genre-wise comparison and trends',
      'User rating and review sentiment analysis',
    ],
    impact:
      'Provided valuable insights for app developers and marketers to improve app performance and user engagement.',
    stats: { Apps: '10.8K', Features: '12', Insights: '25+' },
  },
  {
    title: 'Payment System Analysis in India',
    duration: 'Jan 2022 - May 2022',
    category: 'Data Science',
    technologies: ['Microsoft Excel', 'Tableau', 'Data Visualization', 'Statistical Analysis'],
    description:
      "Analysis of UPI and digital payment adoption across India: 5+ platforms compared through 8 interactive Tableau dashboards tracking regional growth patterns.",
    achievements: [
      'Analyzed digital payment trends across multiple platforms',
      'Created interactive dashboards for stakeholder insights',
      'Visualized payment system performance metrics',
      'Highlighted growth patterns in digital transactions',
    ],
    features: [
      'Interactive Tableau dashboards',
      'Trend analysis and forecasting',
      'Regional payment pattern analysis',
      'Comparative study of payment methods',
    ],
    impact:
      "Contributed to understanding of India's digital payment ecosystem and informed policy recommendations.",
    stats: { Platforms: '5+', Dashboards: '8', Regions: 'All' },
  },
  {
    title: 'Reinforcement Learning Algorithms for Connect Four Game',
    duration: '',
    category: 'Research',
    technologies: ['PPO', 'DQN', 'AlphaZero', 'MCTS', 'PyTorch', 'Double Q-learning', 'Rainbow DQN', 'A2C', 'SARSA'],
    description:
      'Comprehensive comparison of 9 reinforcement learning algorithms for Connect Four, with PPO achieving 89.5% win rate and AlphaZero reaching 81%.',
    achievements: [
      'Implemented and compared 9 RL algorithms across 4 categories (tabular, deep value-based, policy gradient, search-based)',
      'PPO achieved highest win rate of 89.5% with fastest wins at 10.9 average moves',
      'AlphaZero-style self-play reached 81% win rate through neural network guided MCTS',
      'Compared results against 4 published research papers validating findings',
    ],
    features: [
      'Tabular methods: Double Q-learning (69.5%), Expected SARSA (67.5%)',
      'Deep value-based: DQN, Double DQN, Dueling DQN, Rainbow (74.5%)',
      'Policy gradient: PPO (89.5%) outperforming all other approaches',
      'AlphaZero self-play with residual networks and MCTS (81%)',
    ],
    impact:
      'Demonstrated that modern policy gradient methods (PPO) outperform traditional value-based approaches for Connect Four, while AlphaZero self-play achieved strong results without requiring an opponent.',
    stats: { PPO: '89.5%', AlphaZero: '81%', Algorithms: '9' },
    pdfPath: '/Projects/Reinforcement Learning Algorithms for Connect Four Game.pdf',
    driveLink: 'https://drive.google.com/drive/folders/15ANwF3vkKhq35wpyg6uoWbkXahMTLfKq?usp=drive_link',
  },
];
