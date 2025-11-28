import React, { useState } from 'react';
import { Code, Calendar, ExternalLink, Github, Filter, X, Star, Trophy, Zap, Target } from 'lucide-react';

interface ProjectsProps {
  darkMode: boolean;
}

const Projects: React.FC<ProjectsProps> = ({ darkMode }) => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    {
      title: "MSP Intelligence Network Prototype",
      duration: "Sep 2024 – Dec 2024",
      category: "Full Stack",
      technologies: ["FastAPI", "React", "TypeScript", "Docker", "WebSocket", "Prometheus", "Grafana", "PyTorch"],
      github: "https://github.com/HackWGaveesh/MSP-Intelligence-Network-Prototype",
      description: "Multi-agent AI system for MSP operations featuring threat intelligence, market analysis, client health prediction, and compliance monitoring with real-time updates.",
      achievements: [
        "Developed FastAPI backend with real AI model integrations for threat detection and analysis",
        "Built React/TypeScript dashboard with live WebSocket updates for real-time monitoring",
        "Implemented Docker stack with Grafana and Prometheus for comprehensive monitoring",
        "Created 10 specialized AI agents for threat intelligence, market analysis, and compliance",
        "Designed scalable architecture supporting multiple concurrent WebSocket connections"
      ],
      features: [
        "Threat intelligence analysis with ransomware and malware detection",
        "Market intelligence for MSP pricing trends and industry insights",
        "Client health prediction based on ticket volume and satisfaction metrics",
        "Anomaly detection for network metrics and security events",
        "Compliance checking for SOC2, GDPR, and other frameworks",
        "Revenue forecasting with predictive analytics",
        "Real-time collaboration matching for MSP expertise",
        "Interactive monitoring dashboards with Grafana integration"
      ],
      impact: "Comprehensive intelligence platform that helps MSPs proactively manage threats, optimize operations, ensure compliance, and improve client relationships through AI-powered insights.",
      highlight: false,
      stats: { agents: "10", APIs: "10+", monitoring: "24/7" }
    },
    {
      title: "FinSentiment Pro - AI Stock Sentiment Analysis",
      duration: "Sep 2024 – Nov 2024",
      category: "AI/ML",
      technologies: ["FinBERT", "Flask", "React", "TypeScript", "Transformers", "yfinance", "News API", "NLP"],
      github: "https://github.com/HackWGaveesh/FinSentiment-Pro",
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
      stats: { coverage: "100%", queries: "50+", users: "Multi" }
    },
    {
      title: "Google Play Store Data Analysis",
      duration: "Aug 2022 – Dec 2022",
      category: "Data Analysis",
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
      category: "Analytics",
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
    }
  ];

  const categories = ['All', 'AI/ML', 'Data Science', 'Full Stack', 'Database', 'Data Analysis', 'Analytics'];

  const filteredProjects = selectedFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedFilter);

  const getCategoryColor = (category: string) => {
    const colors = {
      'AI/ML': 'from-purple-500 to-pink-500',
      'Data Science': 'from-blue-500 to-cyan-500',
      'Full Stack': 'from-emerald-500 to-teal-500',
      'Database': 'from-green-500 to-teal-500',
      'Data Analysis': 'from-orange-500 to-red-500',
      'Analytics': 'from-indigo-500 to-purple-500'
    };
    return colors[category as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  return (
    <section id="projects" className={`py-20 relative overflow-hidden ${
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
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className={`group relative p-6 rounded-2xl shadow-lg transition-all duration-500 hover:scale-105 cursor-pointer border ${
                project.highlight 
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
                <div className={`inline-block px-3 py-1 text-xs font-medium rounded-full mb-3 bg-gradient-to-r ${getCategoryColor(project.category)} text-white`}>
                  {project.category}
                </div>
                <h3 className={`text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {project.title}
                </h3>
                <div className={`flex items-center space-x-2 text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  <Calendar size={14} />
                  <span>{project.duration}</span>
                </div>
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
              <div className="mb-4">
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
              <div className="flex items-center justify-between">
                <button className={`text-sm font-medium transition-colors flex items-center space-x-1 ${
                  darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                }`}>
                  <span>View Details</span>
                  <ExternalLink size={12} />
                </button>
                {project.github && (
                  <div className="flex space-x-2">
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
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className={`max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl ${
              darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
            }`}>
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
                      <div className="flex items-center space-x-2">
                        <Calendar size={14} />
                        <span>{selectedProject.duration}</span>
                      </div>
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
                  <div className={`grid grid-cols-3 gap-4 mb-6 p-4 rounded-lg ${
                    darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
                  }`}>
                    {Object.entries(selectedProject.stats).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className={`text-2xl font-bold ${
                          darkMode ? 'text-blue-400' : 'text-blue-600'
                        }`}>
                          {value}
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

                {/* Description */}
                <p className={`text-lg leading-relaxed mb-6 ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {selectedProject.description}
                </p>

                {/* Achievements */}
                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <Trophy className="text-yellow-500" size={20} />
                    <h4 className={`text-lg font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      Key Achievements
                    </h4>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedProject.achievements.map((achievement: string, idx: number) => (
                      <div
                        key={idx}
                        className={`flex items-start space-x-3 p-3 rounded-lg transition-all duration-300 hover:scale-105 ${
                          darkMode ? 'bg-gray-700/50 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className={`text-sm ${
                          darkMode ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                          {achievement}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <Zap className="text-green-500" size={20} />
                    <h4 className={`text-lg font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      Key Features
                    </h4>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedProject.features.map((feature: string, idx: number) => (
                      <div
                        key={idx}
                        className={`flex items-start space-x-3 p-3 rounded-lg transition-all duration-300 hover:scale-105 ${
                          darkMode ? 'bg-blue-900/20 hover:bg-blue-900/30' : 'bg-blue-50 hover:bg-blue-100'
                        }`}
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-teal-500 rounded-full mt-2 flex-shrink-0"></div>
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
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech: string, idx: number) => (
                      <span
                        key={idx}
                        className={`px-3 py-1 text-sm font-medium rounded-full transition-all duration-300 hover:scale-110 ${
                          darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Impact */}
                <div className={`p-4 rounded-lg mb-6 ${
                  darkMode ? 'bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-700/30' : 'bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200'
                }`}>
                  <div className="flex items-center space-x-2 mb-2">
                    <Target className="text-orange-500" size={20} />
                    <h4 className={`text-lg font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      Impact & Significance
                    </h4>
                  </div>
                  <p className={`${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {selectedProject.impact}
                  </p>
                </div>

                {/* Links */}
                {selectedProject.github && (
                  <div className="flex space-x-4">
                    {Array.isArray(selectedProject.github) ? (
                      selectedProject.github.map((link: string, idx: number) => (
                        <a
                          key={idx}
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg hover:from-gray-700 hover:to-gray-800 transition-all duration-300 hover:scale-105"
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
                        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg hover:from-gray-700 hover:to-gray-800 transition-all duration-300 hover:scale-105"
                      >
                        <Github size={16} />
                        <span>View Repository</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;