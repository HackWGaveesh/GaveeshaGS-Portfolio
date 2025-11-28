import React from 'react';
import { Briefcase, Calendar, MapPin, ExternalLink, TrendingUp, Users, Zap } from 'lucide-react';

interface ExperienceProps {
  darkMode: boolean;
}

const Experience: React.FC<ExperienceProps> = ({ darkMode }) => {
  const experiences = [
    {
      company: "Trent Limited",
      position: "Data Analytics Intern",
      duration: "May 2025 – July 2025",
      location: "Mumbai, Maharashtra",
      type: "Internship",
      current: false,
      certificate: "https://drive.google.com/file/d/1o7a42uZtMBlD9t8P8pIgETx6pMLb_zdj/view?usp=sharing",
      achievements: [
        "Implemented Statistical and Machine Learning techniques for anomaly detection in sales data (Zudio & WestSide)",
        "Developed Random Forest model achieving 99% accuracy",
        "Identified and mitigated invalid transactions representing 6% of total invoice value",
        "Improved data integrity and reduced financial discrepancies"
      ],
      skills: ["Machine Learning", "Random Forest", "Anomaly Detection", "Statistical Analysis", "Python", "Data Integrity"],
      impact: {
        accuracy: "99%",
        transactions: "6%",
        description: "Model accuracy and invalid transactions identified"
      }
    },
    {
      company: "Hitachi Energy",
      position: "Natural Language Processing (NLP) Intern",
      duration: "Jun 2024 – Aug 2024",
      location: "Bangalore, Karnataka",
      type: "Internship",
      certificate: "https://drive.google.com/file/d/1ro2D5nbY3JiWuEyySZloUIEGV8iiwG8j/view?usp=drivesdk",
      achievements: [
        "Developed NLP-based workflow automation solutions",
        "Reduced manual processing time by 30%",
        "Improved operational efficiency by 15%",
        "Deployed 2 chatbot systems via Power Automate and Copilot Studio",
        "Reduced onboarding time by 20%",
        "Created 2 analytics dashboards benefiting 300+ employees"
      ],
      skills: ["NLP", "Power Automate", "Copilot Studio", "Chatbot Development", "Analytics Dashboards", "Workflow Automation"],
      impact: {
        efficiency: "30%",
        employees: "300+",
        description: "Processing time reduction and employees benefited"
      }
    },
    {
      company: "Jalaposhan Foundation",
      position: "Research Intern",
      duration: "May 2023 – Jul 2023",
      location: "Bangalore, Karnataka",
      type: "Research Internship",
      certificate: "https://drive.google.com/file/d/1rtlkbI3p6GJL4rrof3jwTaeb8CkdCSmZ/view?usp=drivesdk",
      achievements: [
        "Conducted research and led surveys on water conservation efforts",
        "Engaged with over 100 households across 4 villages",
        "Gathered community insights on water conservation practices",
        "Contributed to sustainable development initiatives"
      ],
      skills: ["Research Methodology", "Survey Design", "Data Collection", "Community Engagement", "Sustainability", "Field Research"],
      impact: {
        households: "100+",
        villages: "4",
        description: "Households surveyed across villages"
      }
    }
  ];

  return (
    <section id="experience" className={`py-20 relative overflow-hidden ${
      darkMode ? 'bg-gray-800' : 'bg-gray-50'
    }`}>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium mb-4 ${
            darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
          }`}>
            <Briefcase size={16} />
            <span>Experience</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 transition-all duration-700 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Professional Journey
          </h2>
          <p className={`text-lg max-w-3xl mx-auto transition-all duration-700 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Hands-on experience in data analytics, NLP, and research across diverse industries
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative p-6 md:p-8 rounded-2xl shadow-lg transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl group ${
                darkMode ? 'bg-gray-900 hover:bg-gray-850' : 'bg-white hover:shadow-xl'
              } ${exp.current ? (darkMode ? 'ring-2 ring-blue-500' : 'ring-2 ring-blue-400') : ''}`}
              style={{
                animationDelay: `${index * 0.1}s`,
                transform: 'translateY(20px)',
                opacity: '0',
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`
              }}
            >
              {/* Animated border gradient */}
              <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                darkMode ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20' : 'bg-gradient-to-r from-blue-200/50 to-indigo-200/50'
              }`}></div>

              {/* Current indicator with pulse animation */}
              {exp.current && (
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full animate-ping"></div>
              )}

              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 relative z-10">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className={`text-2xl font-bold transition-colors duration-300 group-hover:text-blue-500 ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {exp.company}
                    </h3>
                    {exp.current && (
                      <span className={`px-3 py-1 text-xs font-medium rounded-full animate-pulse ${
                        darkMode ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-700'
                      }`}>
                        Current
                      </span>
                    )}
                  </div>
                  <p className={`text-xl font-medium mb-3 transition-colors duration-300 ${
                    darkMode ? 'text-blue-400' : 'text-blue-600'
                  }`}>
                    {exp.position}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className={`flex items-center space-x-2 transition-transform duration-300 hover:scale-105 ${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      <Calendar size={16} className="animate-pulse" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className={`flex items-center space-x-2 transition-transform duration-300 hover:scale-105 ${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      <MapPin size={16} className="animate-bounce" />
                      <span>{exp.location}</span>
                    </div>
                    <span className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-300 hover:scale-105 ${
                      darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Impact Stats with hover animation */}
                <div className={`mt-4 md:mt-0 md:ml-8 p-4 rounded-xl transition-all duration-300 hover:scale-105 ${
                  darkMode ? 'bg-gray-800' : 'bg-gray-50'
                }`}>
                  <div className="text-center">
                    <div className={`text-2xl font-bold transition-all duration-300 group-hover:scale-110 ${
                      darkMode ? 'text-blue-400' : 'text-blue-600'
                    }`}>
                      {Object.values(exp.impact)[0]}
                    </div>
                    <div className={`text-xs ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {exp.impact.description.split(' and ')[0]}
                    </div>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div className="mb-6 relative z-10">
                <h4 className={`text-lg font-semibold mb-4 flex items-center space-x-2 ${
                  darkMode ? 'text-gray-200' : 'text-gray-700'
                }`}>
                  <TrendingUp size={18} className="animate-pulse" />
                  <span>Key Achievements</span>
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {exp.achievements.map((achievement, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start space-x-3 p-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-md ${
                        darkMode ? 'bg-gray-800/50 hover:bg-gray-700/50' : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0 animate-pulse"></div>
                      <span className={`text-sm leading-relaxed ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {achievement}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="mb-6 relative z-10">
                <h4 className={`text-lg font-semibold mb-3 flex items-center space-x-2 ${
                  darkMode ? 'text-gray-200' : 'text-gray-700'
                }`}>
                  <Zap size={18} className="animate-bounce" />
                  <span>Technologies & Skills</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className={`px-3 py-1 text-sm font-medium rounded-full transition-all duration-300 hover:scale-110 hover:shadow-md transform ${
                        darkMode ? 'bg-blue-900/50 text-blue-300 hover:bg-blue-900/70' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                      }`}
                      style={{
                        animationDelay: `${idx * 0.05}s`,
                        animation: `fadeInScale 0.4s ease-out ${idx * 0.05}s forwards`
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certificate Link */}
              {exp.certificate && (
                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700 relative z-10">
                  <a
                    href={exp.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center space-x-2 text-sm font-medium transition-all duration-300 hover:scale-105 ${
                      darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                    }`}
                  >
                    <span>View Certificate</span>
                    <ExternalLink size={14} className="animate-pulse" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Summary with enhanced animations */}
        <div className={`mt-16 p-8 rounded-2xl transition-all duration-500 hover:scale-105 ${
          darkMode ? 'bg-gradient-to-r from-blue-900/30 to-purple-900/30' : 'bg-gradient-to-r from-blue-50 to-indigo-50'
        }`}>
          <div className="text-center">
            <h3 className={`text-2xl font-bold mb-4 transition-all duration-300 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Experience Highlights
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center group">
                <div className={`text-3xl font-bold transition-all duration-300 group-hover:scale-125 ${
                  darkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  3+
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Internships Completed
                </div>
              </div>
              <div className="text-center group">
                <div className={`text-3xl font-bold transition-all duration-300 group-hover:scale-125 ${
                  darkMode ? 'text-green-400' : 'text-green-600'
                }`}>
                  400+
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  People Impacted
                </div>
              </div>
              <div className="text-center group">
                <div className={`text-3xl font-bold transition-all duration-300 group-hover:scale-125 ${
                  darkMode ? 'text-purple-400' : 'text-purple-600'
                }`}>
                  99%
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Model Accuracy Achieved
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;