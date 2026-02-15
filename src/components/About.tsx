import React from 'react';
import { User, Target, Heart, Lightbulb, GraduationCap, Briefcase, Trophy } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

const About: React.FC<AboutProps> = ({ darkMode }) => {
  const highlights = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Mission-Driven",
      description: "Passionate about leveraging data science to solve real-world problems and create meaningful impact."
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Innovation Focused",
      description: "Always exploring cutting-edge technologies in AI, ML, and data analytics to stay ahead of the curve."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Community Impact",
      description: "Committed to using technology for social good, as demonstrated through research work with communities."
    }
  ];

  return (
    <section id="about" className={`py-20 ${
      darkMode ? 'bg-gray-800' : 'bg-gray-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium mb-4 ${
            darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
          }`}>
            <User size={16} />
            <span>About Me</span>
          </div>
          <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Passionate Data Science Student
          </h2>
          <p className={`text-xl max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Data science undergrad with real industry experience, a global hackathon win, and published research
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Story */}
          <div className="flex flex-col h-full">
            <div className={`p-6 rounded-2xl flex-1 ${
              darkMode ? 'bg-gray-900/50' : 'bg-white'
            } shadow-lg mb-6`}>
              <h3 className={`text-3xl font-bold mb-6 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                My Journey
              </h3>
              <div className="flex flex-col gap-4 h-[calc(100%-3.5rem)]">
                {/* Paragraph 1 — Education */}
                <div className={`group flex-1 flex gap-4 p-4 rounded-xl transition-all duration-300 cursor-default ${
                  darkMode 
                    ? 'hover:bg-gray-800/60 border border-transparent hover:border-gray-700/50' 
                    : 'hover:bg-blue-50/50 border border-transparent hover:border-blue-100'
                }`}>
                  <div className="flex-shrink-0 pt-0.5">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                      darkMode 
                        ? 'bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20' 
                        : 'bg-blue-100 text-blue-600 group-hover:bg-blue-200'
                    }`}>
                      <GraduationCap size={18} />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={`text-xs font-semibold uppercase tracking-wider mb-1.5 transition-colors duration-300 ${
                      darkMode ? 'text-blue-400/70 group-hover:text-blue-400' : 'text-blue-500/70 group-hover:text-blue-600'
                    }`}>
                      Academics
                    </h4>
                    <p className={`text-[15px] leading-[1.75] ${
                      darkMode ? 'text-gray-400 group-hover:text-gray-300' : 'text-gray-500 group-hover:text-gray-600'
                    } transition-colors duration-300`}>
                      I'm a final-year B.Tech student specializing in Data Science at Vidyashilp University, 
                      with a CGPA of 8.13. My journey started at Jawahar Navodaya Vidyalaya, where I built 
                      a strong foundation in science and mathematics before diving into the world of AI.
                    </p>
                  </div>
                </div>

                {/* Paragraph 2 — Experience */}
                <div className={`group flex-1 flex gap-4 p-4 rounded-xl transition-all duration-300 cursor-default ${
                  darkMode 
                    ? 'hover:bg-gray-800/60 border border-transparent hover:border-gray-700/50' 
                    : 'hover:bg-purple-50/50 border border-transparent hover:border-purple-100'
                }`}>
                  <div className="flex-shrink-0 pt-0.5">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                      darkMode 
                        ? 'bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20' 
                        : 'bg-purple-100 text-purple-600 group-hover:bg-purple-200'
                    }`}>
                      <Briefcase size={18} />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={`text-xs font-semibold uppercase tracking-wider mb-1.5 transition-colors duration-300 ${
                      darkMode ? 'text-purple-400/70 group-hover:text-purple-400' : 'text-purple-500/70 group-hover:text-purple-600'
                    }`}>
                      Industry Experience
                    </h4>
                    <p className={`text-[15px] leading-[1.75] ${
                      darkMode ? 'text-gray-400 group-hover:text-gray-300' : 'text-gray-500 group-hover:text-gray-600'
                    } transition-colors duration-300`}>
                      I've interned at Hitachi Energy (anomaly detection, time-series forecasting) and 
                      Tata's Trent Limited (retail analytics, ML pipelines) — two experiences that taught me 
                      how ML actually works in production, not just in notebooks. At Jalaposhan Foundation, 
                      I applied NLP-based workflow automation to community research challenges.
                    </p>
                  </div>
                </div>

                {/* Paragraph 3 — Achievements */}
                <div className={`group flex-1 flex gap-4 p-4 rounded-xl transition-all duration-300 cursor-default ${
                  darkMode 
                    ? 'hover:bg-gray-800/60 border border-transparent hover:border-gray-700/50' 
                    : 'hover:bg-amber-50/50 border border-transparent hover:border-amber-100'
                }`}>
                  <div className="flex-shrink-0 pt-0.5">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                      darkMode 
                        ? 'bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20' 
                        : 'bg-amber-100 text-amber-600 group-hover:bg-amber-200'
                    }`}>
                      <Trophy size={18} />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={`text-xs font-semibold uppercase tracking-wider mb-1.5 transition-colors duration-300 ${
                      darkMode ? 'text-amber-400/70 group-hover:text-amber-400' : 'text-amber-500/70 group-hover:text-amber-600'
                    }`}>
                      Achievements & Research
                    </h4>
                    <p className={`text-[15px] leading-[1.75] ${
                      darkMode ? 'text-gray-400 group-hover:text-gray-300' : 'text-gray-500 group-hover:text-gray-600'
                    } transition-colors duration-300`}>
                      My team placed as Global Runner-Up at SuperHack 2025 (by SuperOps & AWS), beating 10,430+ teams in a 
                      $100,000 prize pool hackathon. We built a multi-agent AI system for MSP operations 
                      that the jury couldn't ignore. I've also published research on multi-modal learning 
                      and reinforcement learning, and hold multiple Google certifications in data analytics, 
                      AI essentials, and project management.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Current Focus */}
            <div className={`p-6 rounded-2xl ${
              darkMode ? 'bg-blue-900/20 border border-blue-800' : 'bg-blue-50 border border-blue-200'
            }`}>
              <h4 className={`text-xl font-semibold mb-4 ${
                darkMode ? 'text-blue-300' : 'text-blue-700'
              }`}>
                Current Focus
              </h4>
              <ul className={`space-y-3 ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                  <span className="text-base">Advanced Machine Learning & Deep Learning</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                  <span className="text-base">Computer Vision & Natural Language Processing</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                  <span className="text-base">AI Ethics & Responsible AI Development</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                  <span className="text-base">Data Engineering & MLOps</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="flex flex-col h-full">
            <div className="flex-1 space-y-6 mb-6">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                    darkMode ? 'bg-gray-900/50 hover:bg-gray-900/70' : 'bg-white hover:shadow-lg'
                  } shadow-lg`}
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6 ${
                    darkMode ? 'bg-blue-600' : 'bg-blue-500'
                  } text-white`}>
                    {highlight.icon}
                  </div>
                  <h4 className={`text-2xl font-semibold mb-4 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {highlight.title}
                  </h4>
                  <p className={`text-base leading-relaxed ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {highlight.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className={`p-8 rounded-2xl ${
              darkMode ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50' : 'bg-gradient-to-r from-blue-500 to-purple-600'
            } text-white`}>
              <h4 className="text-xl font-semibold mb-6">Quick Stats</h4>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="flex justify-center mb-2"><Trophy size={28} className="text-amber-300" /></div>
                  <div className="text-sm opacity-90">Global Runner-Up</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">3+</div>
                  <div className="text-sm opacity-90">Internships</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">9+</div>
                  <div className="text-sm opacity-90">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">5</div>
                  <div className="text-sm opacity-90">Certifications</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;