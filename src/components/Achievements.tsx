import React from 'react';
import { Trophy, Star, Gift, GraduationCap } from 'lucide-react';

interface AchievementsProps {
  darkMode: boolean;
}

const Achievements: React.FC<AchievementsProps> = ({ darkMode }) => {
  const achievements = [
    {
      title: "SuperHack 2025 — Global Runner-Up",
      organization: "SuperOps · AWS · Hack2skill",
      year: "2025",
      type: "Global Hackathon · $100,000 Prize Pool",
      description: "Placed as Global Runner-Up in Theme 1: Growth & Financial Improvement at SuperHack 2025, the largest AI hackathon for IT management. Our team (Lossless) built a multi-agent AI system for MSP operations out of 10,430+ competing teams worldwide. The journey: 10,430 teams → 476 ideas selected → 187 prototypes → 39 finalists → Global Runner-Up.",
      icon: <Trophy className="w-8 h-8" />,
      color: "from-pink-500 to-rose-500",
      impact: "Competed against 10,430+ teams globally and built a production-ready AI system that impressed the jury panel",
      category: "Hackathon"
    },
    {
      title: "Karta Catalyst Scholarship",
      organization: "Karta Initiative",
      year: "2020-2026",
      type: "Academic Excellence",
      description: "Awarded for outstanding academic performance and potential in technology and innovation. This prestigious scholarship recognizes students who demonstrate exceptional promise in their field of study.",
      icon: <Star className="w-8 h-8" />,
      color: "from-yellow-500 to-orange-500",
      impact: "Recognition for academic excellence and innovation potential",
      category: "Scholarship"
    },
    {
      title: "Vidyashilp University Scholarship",
      organization: "Vidyashilp University",
      year: "2022-2026",
      type: "Full Academic Scholarship",
      description: "Awarded a complete scholarship covering tuition fees for the entire duration of B.Tech program based on exceptional academic merit and entrance examination performance.",
      icon: <GraduationCap className="w-8 h-8" />,
      color: "from-blue-500 to-indigo-500",
      impact: "Full financial support for undergraduate education",
      category: "Scholarship"
    },
    {
      title: "JNV Academic Excellence Scholarship",
      organization: "Jawahar Navodaya Vidyalaya",
      year: "2015-2022",
      type: "Merit-Based Scholarship",
      description: "Received full scholarship for secondary and higher secondary education at one of India's premier residential schools, awarded based on national-level entrance examination and sustained academic excellence.",
      icon: <Trophy className="w-8 h-8" />,
      color: "from-green-500 to-teal-500",
      impact: "7 years of quality education with full financial support",
      category: "Scholarship"
    }
  ];

  const stats = [
    {
      number: "",
      icon: <Trophy className="w-9 h-9" />,
      label: "Global Runner-Up",
      description: "SuperHack 2025 · 10,430+ teams"
    },
    {
      number: "3",
      label: "Major Scholarships",
      description: "Prestigious awards for academic excellence"
    },
    {
      number: "10+",
      label: "Years Supported",
      description: "Continuous scholarship support"
    },
    {
      number: "$100K",
      label: "Prize Pool",
      description: "SuperHack 2025 global competition"
    }
  ];

  return (
    <section id="achievements" className={`py-20 ${
      darkMode ? 'bg-gray-800' : 'bg-gray-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium mb-4 ${
            darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
          }`}>
            <Trophy size={16} />
            <span>Achievements</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Recognition & Awards
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            From competing against 10,430+ teams globally to earning prestigious academic scholarships
          </p>
        </div>

        {/* Achievement Cards */}
        <div className="space-y-8 mb-16">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl shadow-lg transition-all duration-300 hover:scale-[1.02] ${
                darkMode ? 'bg-gray-900 hover:bg-gray-850' : 'bg-white hover:shadow-xl'
              }`}
            >
              {/* Background Gradient */}
              <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${achievement.color} rounded-t-2xl`}></div>
              
              <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-8">
                {/* Icon and Category */}
                <div className="flex items-center space-x-4 mb-6 lg:mb-0">
                  <div className={`p-4 rounded-2xl bg-gradient-to-r ${achievement.color} text-white`}>
                    {achievement.icon}
                  </div>
                  <div>
                    <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full mb-2 ${
                      darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {achievement.category}
                    </span>
                    <div className={`text-sm ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {achievement.year}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="mb-4">
                    <h3 className={`text-2xl font-bold mb-2 ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {achievement.title}
                    </h3>
                    <p className={`text-lg font-medium ${
                      darkMode ? 'text-blue-400' : 'text-blue-600'
                    }`}>
                      {achievement.organization}
                    </p>
                    <p className={`text-sm ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {achievement.type}
                    </p>
                  </div>

                  <p className={`leading-relaxed mb-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {achievement.description}
                  </p>

                  <div className={`p-4 rounded-lg ${
                    darkMode ? 'bg-gray-800/50' : 'bg-gray-50'
                  }`}>
                    <h4 className={`text-sm font-semibold mb-1 ${
                      darkMode ? 'text-gray-200' : 'text-gray-700'
                    }`}>
                      Impact:
                    </h4>
                    <p className={`text-sm ${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {achievement.impact}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div className={`p-8 rounded-2xl ${
          darkMode ? 'bg-gradient-to-r from-blue-900/30 to-purple-900/30' : 'bg-gradient-to-r from-blue-50 to-indigo-50'
        }`}>
          <div className="text-center mb-8">
            <h3 className={`text-2xl font-bold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Achievement Statistics
            </h3>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`text-4xl font-bold mb-2 flex justify-center ${
                  index === 0 ? (darkMode ? 'text-yellow-400' : 'text-yellow-600') :
                  index === 1 ? (darkMode ? 'text-blue-400' : 'text-blue-600') :
                  index === 2 ? (darkMode ? 'text-green-400' : 'text-green-600') :
                  (darkMode ? 'text-purple-400' : 'text-purple-600')
                }`}>
                  {stat.icon || stat.number}
                </div>
                <div className={`text-lg font-semibold mb-1 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {stat.label}
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recognition Timeline - Commented out for cleaner design */}
        {/* 
        <div className={`mt-16 p-8 rounded-2xl ${
          darkMode ? 'bg-gray-900' : 'bg-white'
        } shadow-lg`}>
          <h3 className={`text-2xl font-bold text-center mb-8 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Recognition Timeline
          </h3>
          <div className="relative">
            <div className={`absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 ${
              darkMode ? 'bg-gray-700' : 'bg-gray-300'
            }`}></div>
            
            <div className="space-y-12">
              {[
                { year: "2022", event: "Vidyashilp University Scholarship", type: "Academic Merit" },
                { year: "2020", event: "Karta Catalyst Scholarship", type: "Innovation Recognition" },
                { year: "2015", event: "JNV Entrance Success", type: "National Level Selection" }
              ].map((item, index) => (
                <div key={index} className={`relative flex items-center ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}>
                  <div className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full border-4 ${
                    darkMode ? 'bg-blue-500 border-blue-400' : 'bg-blue-600 border-blue-500'
                  }`}></div>
                  
                  <div className={`w-5/12 p-4 rounded-lg ${
                    darkMode ? 'bg-gray-800' : 'bg-gray-50'
                  }`}>
                    <div className={`text-lg font-bold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {item.year}
                    </div>
                    <div className={`text-sm font-medium ${
                      darkMode ? 'text-blue-400' : 'text-blue-600'
                    }`}>
                      {item.event}
                    </div>
                    <div className={`text-xs ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {item.type}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        */}

        {/* Future Goals */}
        <div className={`mt-12 p-6 rounded-2xl text-center ${
          darkMode ? 'bg-gradient-to-r from-green-900/30 to-blue-900/30' : 'bg-gradient-to-r from-green-50 to-blue-50'
        }`}>
          <h4 className={`text-xl font-bold mb-2 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Continuing the Journey
          </h4>
          <p className={`${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            From global hackathon stages to scholarship recognitions — each milestone fuels the drive 
            to keep building, keep learning, and keep pushing what's possible.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Achievements;