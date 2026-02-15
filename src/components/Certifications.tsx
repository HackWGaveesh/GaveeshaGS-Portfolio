import React from 'react';
import { Award, ExternalLink, Calendar, CheckCircle, Star, TrendingUp, Sparkles } from 'lucide-react';

interface CertificationsProps {
  darkMode: boolean;
}

const Certifications: React.FC<CertificationsProps> = ({ darkMode }) => {
  const certifications = [
    {
      title: "Google Data Analytics Professional Certificate",
      issuer: "Google",
      platform: "Coursera",
      date: "2024",
      credentialUrl: "https://www.credly.com/badges/f8b29530-c733-4e5b-8763-9f5474abe542/public_url",
      skills: ["Data Analysis", "SQL", "Tableau", "R Programming", "Data Visualization"],
      description: "Comprehensive program covering data analysis fundamentals, SQL querying, data visualization, and statistical analysis.",
      logo: "/Certificate_Logos/Google Data Analytics Professional Certificate.png",
      verified: true,
      featured: false
    },
    {
      title: "Google Advanced Data Analytics Professional Certificate",
      issuer: "Google",
      platform: "Coursera",
      date: "2024",
      credentialUrl: "https://www.credly.com/badges/12854353-3379-4f21-84e5-96042bdc4b53/public_url",
      skills: ["Machine Learning", "Python", "Statistical Analysis", "Predictive Modeling", "Advanced Analytics"],
      description: "Advanced program focusing on machine learning, predictive analytics, and statistical modeling using Python.",
      logo: "/Certificate_Logos/Google Advanced Data Analytics Professional Certificate.png",
      verified: true,
      featured: false
    },
    {
      title: "Google AI Essentials",
      issuer: "Google",
      platform: "Coursera",
      date: "2024",
      credentialUrl: "https://www.credly.com/badges/d81754b5-e99f-46fe-9d1e-426b5fdfaa46/public_url",
      skills: ["Artificial Intelligence", "Machine Learning", "AI Ethics", "AI Applications", "Responsible AI"],
      description: "Foundational course covering AI concepts, applications, and ethical considerations in AI development.",
      logo: "/Certificate_Logos/Google AI Essentials.png",
      verified: true,
      featured: false
    },
    {
      title: "Google Project Management Professional Certificate",
      issuer: "Google",
      platform: "Coursera",
      date: "2024",
      credentialUrl: "https://www.credly.com/badges/7743ca6c-fb18-4862-bde2-c84cd54a3ea2/public_url",
      skills: ["Project Management", "Agile", "Scrum", "Leadership", "Risk Management"],
      description: "Comprehensive project management program covering Agile methodologies, leadership, and project execution.",
      logo: "/Certificate_Logos/Google Project Management Professional Certificate.png",
      verified: true,
      featured: false
    },
    {
      title: "Microsoft Power BI Data Analyst Specialization",
      issuer: "Microsoft",
      platform: "Coursera",
      date: "2024",
      credentialUrl: "https://www.coursera.org/account/accomplishments/specialization/1X5M02F4TW2P",
      skills: ["Power BI", "Data Modeling", "DAX", "Business Intelligence", "Dashboard Design"],
      description: "Specialized program focusing on Power BI for business intelligence, data modeling, and dashboard creation.",
      logo: "/Certificate_Logos/Microsoft Power BI Data Analyst.png",
      verified: true,
      featured: false
    }
  ];

  return (
    <section id="certifications" className={`py-20 relative overflow-hidden ${
      darkMode ? 'bg-gray-900' : 'bg-white'
    }`}>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium mb-4 ${
            darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
          }`}>
            <Award size={16} className="animate-pulse" />
            <span>Certifications</span>
            <Sparkles size={16} className="animate-pulse" />
          </div>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Professional Certifications
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Industry-recognized certifications demonstrating expertise in data science, AI, and project management
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className={`group p-6 rounded-2xl shadow-lg transition-all duration-500 hover:scale-105 hover:rotate-1 relative ${
                darkMode ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:shadow-xl'
              } ${cert.featured ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}`}
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              {/* Featured Badge */}
              {cert.featured && (
                <div className={`absolute -top-2 -right-2 flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-bold ${
                  darkMode ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900' : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900'
                }`}>
                  <Star size={12} className="animate-pulse" />
                  <span>Featured</span>
                </div>
              )}

              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                darkMode ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10' : 'bg-gradient-to-r from-blue-100/50 to-indigo-100/50'
              }`}></div>

              {/* Header */}
              <div className="flex items-start justify-between mb-4 relative z-10">
                <div className="w-14 h-14 rounded-xl overflow-hidden p-1 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                  <img
                    src={cert.logo}
                    alt={`${cert.issuer} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>
                {cert.verified && (
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium animate-pulse ${
                    darkMode ? 'bg-green-900/50 text-green-300' : 'bg-green-100 text-green-700'
                  }`}>
                    <CheckCircle size={12} className="animate-spin" style={{ animationDuration: '3s' }} />
                    <span>Verified</span>
                  </div>
                )}
              </div>

              {/* Title and Issuer */}
              <div className="mb-4 relative z-10">
                <h3 className={`text-lg font-bold mb-2 group-hover:text-blue-500 transition-colors ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {cert.title}
                </h3>
                <div className="space-y-1">
                  <p className={`text-sm font-medium ${
                    darkMode ? 'text-blue-400' : 'text-blue-600'
                  }`}>
                    {cert.issuer}
                  </p>
                  <div className={`flex items-center space-x-2 text-sm ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    <Calendar size={14} />
                    <span>{cert.date}</span>
                    <span>•</span>
                    <span>{cert.platform}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className={`text-sm leading-relaxed mb-4 relative z-10 ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {cert.description}
              </p>

              {/* Skills */}
              <div className="mb-4 relative z-10">
                <h4 className={`text-sm font-semibold mb-2 ${
                  darkMode ? 'text-gray-200' : 'text-gray-700'
                }`}>
                  Skills Covered:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className={`px-2 py-1 text-xs font-medium rounded-full transition-all duration-300 hover:scale-105 ${
                        darkMode ? 'bg-blue-900/50 text-blue-300 hover:bg-blue-800/60' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                      }`}
                      style={{
                        animation: `fadeIn 0.6s ease-out ${idx * 0.1}s both`
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Credential Link */}
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center space-x-2 text-sm font-medium transition-all duration-300 hover:scale-105 relative z-10 ${
                  darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                }`}
              >
                <span>View Credential</span>
                <ExternalLink size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>

        {/* Certification Stats */}
        <div className={`mt-16 p-8 rounded-2xl relative overflow-hidden ${
          darkMode ? 'bg-gradient-to-r from-blue-900/30 to-purple-900/30' : 'bg-gradient-to-r from-blue-50 to-indigo-50'
        }`}>
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className={`absolute top-0 left-0 w-full h-full ${
              darkMode ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20' : 'bg-gradient-to-r from-blue-200/20 to-indigo-200/20'
            }`} style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, rgba(120, 113, 251, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(124, 58, 237, 0.1) 0%, transparent 50%)`
            }}></div>
          </div>

          <div className="text-center relative z-10">
            <h3 className={`text-2xl font-bold mb-6 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Certification Overview
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center group">
                <div className={`text-3xl font-bold transition-all duration-300 group-hover:scale-110 ${
                  darkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  <TrendingUp size={24} className="mx-auto mb-2 animate-pulse" />
                  5
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Total Certifications
                </div>
              </div>
              <div className="text-center group">
                <div className={`text-3xl font-bold transition-all duration-300 group-hover:scale-110 ${
                  darkMode ? 'text-green-400' : 'text-green-600'
                }`}>
                  <CheckCircle size={24} className="mx-auto mb-2 animate-pulse" />
                  100%
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Verified Credentials
                </div>
              </div>
              <div className="text-center group">
                <div className={`text-3xl font-bold transition-all duration-300 group-hover:scale-110 ${
                  darkMode ? 'text-purple-400' : 'text-purple-600'
                }`}>
                  <Calendar size={24} className="mx-auto mb-2 animate-pulse" />
                  2025
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Latest Year
                </div>
              </div>
              <div className="text-center group">
                <div className={`text-3xl font-bold transition-all duration-300 group-hover:scale-110 ${
                  darkMode ? 'text-yellow-400' : 'text-yellow-600'
                }`}>
                  <Star size={24} className="mx-auto mb-2 animate-pulse" />
                  3
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Major Platforms
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Learning */}
        <div className={`mt-12 p-6 rounded-2xl text-center relative overflow-hidden ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        } shadow-lg group`}>
          {/* Animated border */}
          <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
            darkMode ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20' : 'bg-gradient-to-r from-blue-100/50 to-indigo-100/50'
          }`}></div>
          
          <div className="relative z-10">
            <h4 className={`text-xl font-bold mb-2 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Commitment to Continuous Learning
            </h4>
            <p className={`${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Actively pursuing additional certifications in advanced AI, cloud computing, and emerging technologies 
              to stay current with industry trends and best practices.
            </p>
          </div>
        </div>
      </div>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
};

export default Certifications;