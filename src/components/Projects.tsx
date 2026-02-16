import React, { useState, useRef, useEffect } from 'react';
import { Code, Calendar, ExternalLink, Github, Filter, X, Star, Trophy, Zap, Target, FileText, FolderOpen, ChevronDown, ChevronUp, BookOpen, ArrowRight, Award, BarChart3, FlaskConical, Play, Download } from 'lucide-react';

interface ProjectsProps {
  darkMode: boolean;
}

const projects = [
    {
      title: "MSP Intelligence Network Prototype",
      duration: "Sep 2024 – Dec 2024",
      category: "Full Stack",
      technologies: ["FastAPI", "React", "TypeScript", "Docker", "WebSocket", "Prometheus", "Grafana", "PyTorch"],
      github: "https://github.com/HackWGaveesh/MSP-Intelligence-Network-Prototype",
      demoVideo: "/Projects/MSP Intelligence Network Prototype Demo.mp4",
      hackathonLink: "https://superops.com/lp/hackathon",
      description: "Global Runner-Up at SuperHack 2025 by SuperOps & AWS ($100K prize pool, 10,430+ teams). Built a real-time multi-agent AI system where 10 specialized agents collaborate to surface threats, identify growth signals, and help MSPs operate proactively instead of reactively.",
      achievements: [
        "Placed Global Runner-Up at SuperHack 2025 (by SuperOps & AWS) — 10,430 teams → 476 ideas → 187 prototypes → 39 finalists → Runner-Up",
        "Built 10 specialized AI agents for threat intelligence, market analysis, client health, and compliance",
        "Developed FastAPI backend with real AI model integrations and live WebSocket monitoring",
        "Implemented privacy-first federated systems for cross-MSP learning without exposing client data",
        "Built React/TypeScript dashboard with Docker stack, Grafana, and Prometheus monitoring"
      ],
      features: [
        "Threat intelligence analysis with ransomware and malware detection",
        "Market intelligence for MSP pricing trends and industry insights",
        "Client health prediction based on ticket volume and satisfaction metrics",
        "Anomaly detection for network metrics and security events",
        "Compliance checking for SOC2, GDPR, and other frameworks",
        "Revenue forecasting with predictive analytics",
        "Privacy-first federated cross-MSP learning and collaboration",
        "Interactive monitoring dashboards with Grafana integration"
      ],
      impact: "What started as a hackathon prototype turned into something real. We called it 'Waze for MSPs' — instead of reacting to problems, MSPs get a strategic advisor that never sleeps. The jury at SuperHack 2025 saw what we saw: a system that turns reactive chaos into proactive strategy.",
      highlight: true,
      stats: { "🏆": "Runner-Up", teams: "10,430+", agents: "10" }
    },
    {
      title: "FinSentiment Pro - AI Stock Sentiment Analysis",
      duration: "Sep 2024 – Nov 2024",
      category: "AI/ML",
      technologies: ["FinBERT", "Flask", "React", "TypeScript", "Transformers", "yfinance", "News API", "NLP"],
      github: "https://github.com/HackWGaveesh/FinSentiment-Pro",
      demoVideo: "/Projects/FinSentiment Pro - AI Stock Sentiment Analysis.mp4",
      description: "Real-time AI-powered sentiment analysis platform for stock market using FinBERT NLP with advanced interactive visualizations and multi-dimensional analysis.",
      achievements: [
        "Built web scraping system that extracts financial data from 247+ sources including news sites and financial APIs",
        "Used BeautifulSoup and Scrapy for scraping, handling different site structures and anti-scraping measures",
        "Implemented data validation checks to ensure accuracy and reliability of scraped content",
        "Stored data in SQL database with proper indexing, used Redis for caching frequently accessed data",
        "Built API integrations (News API, Yahoo Finance) to pull real-time data alongside scraped content"
      ],
      features: [
        "Multi-model AI with FinBERT sentiment analysis and emotion detection",
        "Real-time data from News API and Yahoo Finance with live stock prices",
        "Interactive dashboards with sentiment gauges, timeline charts, and radar visualizations",
        "Voice input for stock tickers using Web Speech API",
        "Dark/light theme with localStorage persistence"
      ],
      impact: "Provides real-time AI-powered insights for stock market sentiment analysis, helping traders make informed decisions based on news sentiment and market correlation.",
      highlight: false,
      stats: { sources: "247+", models: "3", features: "8+" }
    },
    {
      title: "Emotion Recognition, Generation, and Future Prediction",
      duration: "Feb 2024 – May 2024",
      category: "AI/ML",
      technologies: ["Transformers", "GAN", "StyleGAN", "LSTM", "Python", "PyTorch"],
      github: ["https://github.com/HackWGaveesh/Neural-Style-Transfer-Studio", "https://github.com/HackWGaveesh/emotion-ai-app"],
      description: "Advanced AI system for emotion recognition, generation, and prediction using state-of-the-art deep learning techniques.",
      achievements: [
        "Fine-tuned Vision Transformer (ViT) on 118,000-image EmoSet-118K dataset",
        "Classified eight primary emotions with high accuracy",
        "Developed SPADE-GAN pipeline for emotion-consistent image generation",
        "Built LSTM-based sequence model for emotional state forecasting"
      ],
      features: [
        "Real-time emotion detection from facial expressions",
        "Emotion-based image generation using GANs",
        "Temporal emotion prediction using LSTM networks",
        "Interactive web interface for emotion analysis"
      ],
      impact: "Advanced research in affective computing with applications in mental health monitoring and human-computer interaction.",
      highlight: false,
      stats: { accuracy: "96.8%", dataset: "118K", models: "4" }
    },
    {
      title: "Airline Fare Prediction using Machine Learning",
      duration: "Oct 2023 – Dec 2023",
      category: "Data Science",
      technologies: ["Python", "Scikit-learn", "XGBoost", "Pandas", "NumPy", "Matplotlib"],
      description: "Comprehensive machine learning solution for predicting airline ticket prices with high accuracy.",
      achievements: [
        "Built and evaluated multiple ML models (Random Forest, XGBoost, Linear Regression)",
        "Selected XGBoost for optimal performance with 96.1% R² score",
        "Preprocessed and analyzed 445,366 rows of flight data",
        "Implemented advanced feature engineering techniques"
      ],
      features: [
        "Multi-model comparison and evaluation",
        "Advanced data preprocessing pipeline",
        "Feature importance analysis",
        "Interactive price prediction interface"
      ],
      impact: "Helps travelers make informed decisions about flight bookings and assists airlines in dynamic pricing strategies.",
      stats: { accuracy: "96.1%", records: "445K", models: "3" }
    },
    {
      title: "Employee Management System",
      duration: "Jan 2023 – May 2023",
      category: "Database",
      technologies: ["MySQL", "SQL", "Database Design", "Normalization"],
      description: "Robust database management system for comprehensive employee data management.",
      achievements: [
        "Designed scalable employee database with advanced normalization",
        "Optimized complex queries for efficient data retrieval",
        "Digitized 100% of employee records and processes",
        "Implemented data integrity constraints and security measures"
      ],
      features: [
        "Complete employee lifecycle management",
        "Advanced reporting and analytics",
        "Role-based access control",
        "Automated backup and recovery systems"
      ],
      impact: "Streamlined HR operations and improved data accessibility for organizational decision-making.",
      stats: { coverage: "100%", queries: "50+", users: "Multi" },
      pdfPath: "/Projects/Employee Management System.pdf"
    },
    {
      title: "Cross-Modal Retrieval with Noisy Data using Multi Modal Learning",
      duration: "",
      category: "Research",
      technologies: ["CLIP", "Vision Transformer", "PyTorch", "Transformers", "Flickr30K", "Cross-Attention", "InfoNCE Loss"],
      description: "Enhanced CLIP with cross-attention fusion layers to improve cross-modal retrieval on noisy image-text data, achieving 76.45% R@1 accuracy at 20% noise.",
      achievements: [
        "Improved baseline CLIP from 33.22% to 76.45% R@1 at 20% noise \u2014 a 30 percentage point gain",
        "Added cross-attention fusion layers (2 layers, 8 heads) adding 12.6M parameters for better image-text alignment",
        "Implemented adaptive temperature scheduling, label smoothing, and co-teaching techniques",
        "Achieved results close to state-of-the-art: BiCro (78.3%), MSCN (77.4%), ASL (79.2%)"
      ],
      features: [
        "Cross-attention fusion layers for image-text feature interaction",
        "Adaptive temperature scheduling (0.07 to 0.12) for noise robustness",
        "Label smoothing and co-teaching with curriculum learning",
        "Robust performance even at 60% noise level (75.32% R@1)"
      ],
      impact: "Demonstrated that adding cross-attention fusion layers is a simpler yet effective approach to improve CLIP on noisy data, achieving competitive results compared to complex specialized methods.",
      stats: { "R@1": "76.45%", params: "163.89M", dataset: "31.7K" },
      pdfPath: "/Projects/Cross-Modal Retrieval with Noisy Data using Multi Modal Learning.pdf",
      driveLink: "https://drive.google.com/drive/folders/1ZIpen5EtNwm7xWteTQXa9yXQWj6VYtsi?usp=drive_link"
    },
    {
      title: "Google Play Store Data Analysis",
      duration: "Aug 2022 – Dec 2022",
      category: "Data Science",
      technologies: ["Python", "Pandas", "NumPy", "Seaborn", "Matplotlib", "Jupyter"],
      description: "Comprehensive exploratory data analysis of Google Play Store applications and user behavior.",
      achievements: [
        "Analyzed 10,800 app records with 12 key features",
        "Conducted in-depth analysis of app ratings, reviews, and genres",
        "Identified key factors influencing app success",
        "Generated actionable insights for app developers"
      ],
      features: [
        "Interactive data visualizations",
        "Statistical analysis of app performance",
        "Genre-wise comparison and trends",
        "User rating and review sentiment analysis"
      ],
      impact: "Provided valuable insights for app developers and marketers to improve app performance and user engagement.",
      stats: { apps: "10.8K", features: "12", insights: "25+" }
    },
    {
      title: "Payment System Analysis in India",
      duration: "Jan 2022 – May 2022",
      category: "Data Science",
      technologies: ["Microsoft Excel", "Tableau", "Data Visualization", "Statistical Analysis"],
      description: "Comprehensive analysis of UPI and digital payment systems adoption and performance in India.",
      achievements: [
        "Analyzed digital payment trends across multiple platforms",
        "Created interactive dashboards for stakeholder insights",
        "Visualized payment system performance metrics",
        "Highlighted growth patterns in digital transactions"
      ],
      features: [
        "Interactive Tableau dashboards",
        "Trend analysis and forecasting",
        "Regional payment pattern analysis",
        "Comparative study of payment methods"
      ],
      impact: "Contributed to understanding of India's digital payment ecosystem and informed policy recommendations.",
      stats: { platforms: "5+", dashboards: "8", regions: "All" }
    },
    {
      title: "Reinforcement Learning Algorithms for Connect Four Game",
      duration: "",
      category: "Research",
      technologies: ["PPO", "DQN", "AlphaZero", "MCTS", "PyTorch", "Double Q-learning", "Rainbow DQN", "A2C", "SARSA"],
      description: "Comprehensive comparison of 9 reinforcement learning algorithms for Connect Four, with PPO achieving 89.5% win rate and AlphaZero reaching 81%.",
      achievements: [
        "Implemented and compared 9 RL algorithms across 4 categories (tabular, deep value-based, policy gradient, search-based)",
        "PPO achieved highest win rate of 89.5% with fastest wins at 10.9 average moves",
        "AlphaZero-style self-play reached 81% win rate through neural network guided MCTS",
        "Compared results against 4 published research papers validating findings"
      ],
      features: [
        "Tabular methods: Double Q-learning (69.5%), Expected SARSA (67.5%)",
        "Deep value-based: DQN, Double DQN, Dueling DQN, Rainbow (74.5%)",
        "Policy gradient: PPO (89.5%) outperforming all other approaches",
        "AlphaZero self-play with residual networks and MCTS (81%)"
      ],
      impact: "Demonstrated that modern policy gradient methods (PPO) outperform traditional value-based approaches for Connect Four, while AlphaZero's self-play achieved strong results without requiring an opponent.",
      stats: { "PPO": "89.5%", "AlphaZero": "81%", algorithms: "9" },
      pdfPath: "/Projects/Reinforcement Learning Algorithms for Connect Four Game.pdf",
      driveLink: "https://drive.google.com/drive/folders/15ANwF3vkKhq35wpyg6uoWbkXahMTLfKq?usp=drive_link"
    }
  ];

const Projects: React.FC<ProjectsProps> = ({ darkMode }) => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [showAll, setShowAll] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Listen for external project open requests (e.g. from Hero badge)
  useEffect(() => {
    const handleOpenProject = (e: Event) => {
      const title = (e as CustomEvent).detail;
      const match = projects.find(p => p.title === title);
      if (match) setSelectedProject(match);
    };
    window.addEventListener('openProject', handleOpenProject);
    return () => window.removeEventListener('openProject', handleOpenProject);
  }, []);

  const categories = ['All', 'AI/ML', 'Data Science', 'Full Stack', 'Research', 'Database'];

  const filteredProjects = selectedFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedFilter);

  const visibleProjects = selectedFilter !== 'All' || showAll 
    ? filteredProjects 
    : filteredProjects.slice(0, 6);

  const hasMore = selectedFilter === 'All' && filteredProjects.length > 6;

  const getCategoryColor = (category: string) => {
    const colors = {
      'AI/ML': 'from-purple-500 to-pink-500',
      'Data Science': 'from-blue-500 to-cyan-500',
      'Full Stack': 'from-emerald-500 to-teal-500',
      'Research': 'from-amber-500 to-orange-500',
      'Database': 'from-green-500 to-teal-500'
    };
    return colors[category as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  return (
    <section ref={sectionRef} id="projects" className={`py-20 relative overflow-hidden ${
      darkMode ? 'bg-gray-900' : 'bg-white'
    }`}>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-sm ${
            darkMode ? 'bg-blue-900/50 text-blue-300 border border-blue-700/50' : 'bg-blue-100 text-blue-700 border border-blue-200'
          }`}>
            <Code size={16} className="animate-pulse" />
            <span>Projects</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Featured Projects
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Innovative solutions in AI, machine learning, and data science
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedFilter(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                selectedFilter === category
                  ? `bg-gradient-to-r ${getCategoryColor(category)} text-white shadow-lg`
                  : darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project, index) => (
            <div
              key={index}
              className={`group relative p-6 rounded-2xl shadow-lg transition-all duration-500 hover:scale-105 cursor-pointer border flex flex-col ${
                project.category === 'Research'
                  ? `ring-2 ring-amber-500/50 ${darkMode ? 'bg-gray-800 border-amber-500/30' : 'bg-white border-amber-200'}`
                  : project.highlight 
                    ? `ring-2 ring-purple-500/50 ${darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-purple-500/30' : 'bg-gradient-to-br from-white to-gray-50 border-purple-200'}`
                    : darkMode ? 'bg-gray-800 hover:bg-gray-750 border-gray-700' : 'bg-white hover:shadow-xl border-gray-200'
              } hover:shadow-2xl`}
              onClick={() => setSelectedProject(project)}
            >
              {/* Highlight badge */}
              {project.highlight && (
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                  <Star size={12} />
                  <span>Featured</span>
                </div>
              )}

              {/* Header */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className={`inline-block px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r ${getCategoryColor(project.category)} text-white`}>
                    {project.category}
                  </div>
                  {project.category === 'Research' && (
                    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                      darkMode ? 'bg-amber-900/40 text-amber-300' : 'bg-amber-100 text-amber-700'
                    }`}>
                      <BookOpen size={12} />
                      <span>Paper</span>
                    </div>
                  )}
                </div>
                <h3 className={`text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {project.title}
                </h3>
                {project.duration && (
                <div className={`flex items-center space-x-2 text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  <Calendar size={14} />
                  <span>{project.duration}</span>
                </div>
                )}
              </div>

              {/* Stats */}
              {project.stats && (
                <div className="mb-4">
                  <div className="grid grid-cols-3 gap-2">
                    {Object.entries(project.stats).map(([key, value]) => (
                      <div key={key} className={`text-center p-2 rounded-lg ${
                        darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
                      }`}>
                        <div className={`text-sm font-bold ${
                          darkMode ? 'text-blue-400' : 'text-blue-600'
                        }`}>
                          {value}
                        </div>
                        <div className={`text-xs ${
                          darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          {key}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              <p className={`text-sm leading-relaxed mb-4 ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {project.description}
              </p>

              {/* Technologies with animated hover */}
              <div className="mb-4 mt-auto">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className={`px-2 py-1 text-xs font-medium rounded transition-all duration-300 hover:scale-110 ${
                        darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className={`px-2 py-1 text-xs font-medium rounded ${
                      darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
                    }`}>
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Links */}
              <div className="flex items-center justify-between pt-2">
                <button className={`text-sm font-medium transition-colors flex items-center space-x-1 ${
                  darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                }`}>
                  <span>View Details</span>
                  <ExternalLink size={12} />
                </button>
                <div className="flex space-x-2">
                  {project.demoVideo && (
                    <button
                      onClick={(e) => { e.stopPropagation(); setVideoUrl(project.demoVideo); }}
                      className="p-2 rounded-lg transition-all duration-300 hover:scale-110 bg-red-500/10 text-red-500 hover:bg-red-500/20"
                    >
                      <Play size={16} />
                    </button>
                  )}
                  {project.pdfPath && (
                    <button
                      onClick={(e) => { e.stopPropagation(); setPdfUrl(project.pdfPath!); }}
                      className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                        darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <FileText size={16} />
                    </button>
                  )}
                  {project.driveLink && (
                    <a
                      href={project.driveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                        darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <FolderOpen size={16} />
                    </a>
                  )}
                  {project.hackathonLink && (
                    <a
                      href={project.hackathonLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                        darkMode ? 'bg-amber-900/30 text-amber-400 hover:bg-amber-900/50' : 'bg-amber-50 text-amber-600 hover:bg-amber-100'
                      }`}
                      title="Winner Highlights"
                    >
                      <Trophy size={16} />
                    </a>
                  )}
                  {project.github && (
                    <>
                      {Array.isArray(project.github) ? (
                        project.github.map((link, idx) => (
                          <a
                            key={idx}
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                              darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            <Github size={16} />
                          </a>
                        ))
                      ) : (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                            darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          <Github size={16} />
                        </a>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More / View Less Button */}
        {hasMore && (
          <div className="text-center mt-10">
            <button
              onClick={() => {
                if (showAll) {
                  sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
                setShowAll(!showAll);
              }}
              className={`group inline-flex items-center space-x-2 px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 hover:scale-105 ${
                darkMode 
                  ? 'bg-gray-800 text-gray-300 border border-gray-600 hover:border-gray-500 hover:bg-gray-750' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400 hover:bg-gray-50 shadow-sm hover:shadow'
              }`}
            >
              <span>{showAll ? 'Show Less' : `View ${filteredProjects.length - 6} More Projects`}</span>
              <ChevronDown size={14} className={`transition-transform duration-300 ${
                showAll ? 'rotate-180' : 'group-hover:translate-y-0.5'
              }`} />
            </button>
          </div>
        )}

        {/* Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={() => setSelectedProject(null)}>
            <div 
              className={`max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl ${
                selectedProject.category === 'Research'
                  ? darkMode ? 'bg-gray-800 border border-amber-600/30' : 'bg-white border border-amber-200'
                  : darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Research Paper Header Banner */}
              {selectedProject.category === 'Research' && (
                <div className={`px-6 py-3 rounded-t-2xl ${
                  darkMode 
                    ? 'bg-amber-900/20 border-b border-amber-700/30' 
                    : 'bg-amber-50/80 border-b border-amber-200'
                }`}>
                  <div className="flex items-center space-x-2">
                    <BookOpen size={16} className={darkMode ? 'text-amber-400' : 'text-amber-600'} />
                    <span className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-amber-400' : 'text-amber-700'}`}>Research Paper</span>
                  </div>
                </div>
              )}

              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <h3 className={`text-2xl font-bold ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {selectedProject.title}
                      </h3>
                      {selectedProject.highlight && (
                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                          <Star size={10} />
                          <span>Featured</span>
                        </div>
                      )}
                    </div>
                    <div className={`flex items-center space-x-4 text-sm ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {selectedProject.duration && (
                      <div className="flex items-center space-x-2">
                        <Calendar size={14} />
                        <span>{selectedProject.duration}</span>
                      </div>
                      )}
                      <span className={`px-3 py-1 rounded-full bg-gradient-to-r ${getCategoryColor(selectedProject.category)} text-white text-xs font-medium`}>
                        {selectedProject.category}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                      darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-600'
                    }`}
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Stats Bar */}
                {selectedProject.stats && (
                  <div className={`grid grid-cols-3 gap-4 mb-6 p-4 rounded-xl ${
                    selectedProject.category === 'Research'
                      ? darkMode ? 'bg-amber-900/15 border border-amber-700/20' : 'bg-amber-50/60 border border-amber-100'
                      : darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
                  }`}>
                    {Object.entries(selectedProject.stats).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className={`text-2xl font-bold ${
                          selectedProject.category === 'Research'
                            ? darkMode ? 'text-amber-400' : 'text-amber-600'
                            : darkMode ? 'text-blue-400' : 'text-blue-600'
                        }`}>
                          {value as string}
                        </div>
                        <div className={`text-sm ${
                          darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          {key}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Abstract (for research) / Description (for projects) */}
                <div className="mb-6">
                  {selectedProject.category === 'Research' && (
                    <div className="flex items-center space-x-2 mb-2">
                      <FlaskConical size={18} className={darkMode ? 'text-amber-400' : 'text-amber-600'} />
                      <h4 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Abstract</h4>
                    </div>
                  )}
                  <p className={`text-lg leading-relaxed ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {selectedProject.description}
                  </p>
                </div>

                {/* Key Results for Research / Achievements for Projects */}
                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-3">
                    {selectedProject.category === 'Research' ? (
                      <BarChart3 className={darkMode ? 'text-amber-400' : 'text-amber-600'} size={20} />
                    ) : (
                      <Trophy className="text-yellow-500" size={20} />
                    )}
                    <h4 className={`text-lg font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {selectedProject.category === 'Research' ? 'Key Results' : 'Key Achievements'}
                    </h4>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedProject.achievements.map((achievement: string, idx: number) => (
                      <div
                        key={idx}
                        className={`flex items-start space-x-3 p-3 rounded-lg transition-all duration-300 hover:scale-105 ${
                          selectedProject.category === 'Research'
                            ? darkMode ? 'bg-amber-900/15 hover:bg-amber-900/25' : 'bg-amber-50 hover:bg-amber-100'
                            : darkMode ? 'bg-gray-700/50 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                      >
                        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                          selectedProject.category === 'Research'
                            ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                            : 'bg-gradient-to-r from-blue-500 to-purple-500'
                        }`}></div>
                        <span className={`text-sm ${
                          darkMode ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                          {achievement}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Methodology for Research / Features for Projects */}
                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-3">
                    {selectedProject.category === 'Research' ? (
                      <Award className={darkMode ? 'text-amber-400' : 'text-amber-600'} size={20} />
                    ) : (
                      <Zap className="text-green-500" size={20} />
                    )}
                    <h4 className={`text-lg font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {selectedProject.category === 'Research' ? 'Methodology & Techniques' : 'Key Features'}
                    </h4>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedProject.features.map((feature: string, idx: number) => (
                      <div
                        key={idx}
                        className={`flex items-start space-x-3 p-3 rounded-lg transition-all duration-300 hover:scale-105 ${
                          selectedProject.category === 'Research'
                            ? darkMode ? 'bg-amber-900/10 hover:bg-amber-900/20' : 'bg-orange-50 hover:bg-orange-100'
                            : darkMode ? 'bg-blue-900/20 hover:bg-blue-900/30' : 'bg-blue-50 hover:bg-blue-100'
                        }`}
                      >
                        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                          selectedProject.category === 'Research'
                            ? 'bg-gradient-to-r from-orange-500 to-red-500'
                            : 'bg-gradient-to-r from-green-500 to-teal-500'
                        }`}></div>
                        <span className={`text-sm ${
                          darkMode ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className={`text-lg font-semibold mb-3 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {selectedProject.category === 'Research' ? 'Tools & Frameworks' : 'Technologies Used'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech: string, idx: number) => (
                      <span
                        key={idx}
                        className={`px-3 py-1 text-sm font-medium rounded-full transition-all duration-300 hover:scale-110 ${
                          selectedProject.category === 'Research'
                            ? darkMode ? 'bg-amber-900/25 text-amber-300 hover:bg-amber-900/40' : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                            : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Impact / Conclusion */}
                <div className={`p-4 rounded-xl mb-6 ${
                  selectedProject.category === 'Research'
                    ? darkMode ? 'bg-amber-900/15 border border-amber-700/20' : 'bg-amber-50/60 border border-amber-200'
                    : darkMode ? 'bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-700/30' : 'bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200'
                }`}>
                  <div className="flex items-center space-x-2 mb-2">
                    <Target className={selectedProject.category === 'Research' ? (darkMode ? 'text-amber-400' : 'text-amber-600') : 'text-orange-500'} size={20} />
                    <h4 className={`text-lg font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {selectedProject.category === 'Research' ? 'Conclusion & Significance' : 'Impact & Significance'}
                    </h4>
                  </div>
                  <p className={`${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {selectedProject.impact}
                  </p>
                </div>

                {/* Links */}
                {(selectedProject.github || selectedProject.pdfPath || selectedProject.driveLink || selectedProject.demoVideo || selectedProject.hackathonLink) && (
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.demoVideo && (
                      <button
                        onClick={() => { setVideoUrl(selectedProject.demoVideo); }}
                        className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-full hover:from-red-600 hover:to-rose-700 transition-all duration-300 hover:scale-105 shadow-md font-medium"
                      >
                        <Play size={16} />
                        <span>Watch Demo</span>
                      </button>
                    )}
                    {selectedProject.pdfPath && (
                      <button
                        onClick={() => { setPdfUrl(selectedProject.pdfPath); }}
                        className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full hover:from-amber-600 hover:to-orange-600 transition-all duration-300 hover:scale-105 shadow-md font-medium"
                      >
                        <FileText size={16} />
                        <span>Read Paper</span>
                      </button>
                    )}
                    {selectedProject.driveLink && (
                      <a
                        href={selectedProject.driveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 hover:scale-105 shadow-md font-medium"
                      >
                        <FolderOpen size={16} />
                        <span>Project Files</span>
                      </a>
                    )}
                    {selectedProject.hackathonLink && (
                      <a
                        href={selectedProject.hackathonLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center space-x-2 px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105 shadow-sm font-medium ${
                          darkMode ? 'bg-amber-900/30 text-amber-300 border border-amber-600/30 hover:bg-amber-900/50' : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                        }`}
                      >
                        <Trophy size={16} />
                        <span>Winner Highlights</span>
                      </a>
                    )}
                    {selectedProject.github && (
                      <>
                        {Array.isArray(selectedProject.github) ? (
                          selectedProject.github.map((link: string, idx: number) => (
                            <a
                              key={idx}
                              href={link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-full hover:from-gray-700 hover:to-gray-800 transition-all duration-300 hover:scale-105 shadow-md font-medium"
                            >
                              <Github size={16} />
                              <span>Repository {idx + 1}</span>
                            </a>
                          ))
                        ) : (
                          <a
                            href={selectedProject.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-full hover:from-gray-700 hover:to-gray-800 transition-all duration-300 hover:scale-105 shadow-md font-medium"
                          >
                            <Github size={16} />
                            <span>View Repository</span>
                          </a>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PDF Viewer Modal */}
        {pdfUrl && (
          <div className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center" onClick={() => setPdfUrl(null)}>
            <div 
              className="relative bg-gray-900 rounded-xl overflow-hidden shadow-2xl flex flex-col w-[95vw] md:w-[75vw] lg:w-[55vw] h-[90vh] md:h-[95vh]" 
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700">
                <div className="flex items-center space-x-2 text-white/80">
                  <FileText size={18} />
                  <span className="text-sm font-medium truncate max-w-[40vw]">
                    {decodeURIComponent(pdfUrl.split('/').pop() || '').replace('.pdf', '')}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <a
                    href={pdfUrl}
                    download
                    className="flex items-center space-x-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors"
                  >
                    <Download size={14} />
                    <span>Download</span>
                  </a>
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1.5 px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded-lg transition-colors"
                  >
                    <ExternalLink size={14} />
                    <span>Open</span>
                  </a>
                  <button
                    onClick={() => setPdfUrl(null)}
                    className="bg-gray-700 hover:bg-red-600 text-white transition-all duration-200 p-1.5 rounded-lg"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              {/* PDF iframe */}
              <div className="flex-1">
                <iframe
                  src={pdfUrl}
                  className="w-full h-full border-0"
                  title="PDF Viewer"
                />
              </div>
            </div>
          </div>
        )}

        {/* Video Player Modal */}
        {videoUrl && (
          <div className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center" onClick={() => setVideoUrl(null)}>
            <div className="relative bg-black rounded-xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setVideoUrl(null)}
                className="absolute top-3 right-3 bg-black/60 hover:bg-red-600 text-white transition-all duration-200 p-1.5 rounded-full z-10 backdrop-blur-sm"
              >
                <X size={20} />
              </button>
              <video
                src={videoUrl}
                controls
                autoPlay
                muted
                className="block no-audio"
                style={{ maxWidth: '70vw', maxHeight: '75vh', objectFit: 'contain' }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;