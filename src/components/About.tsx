import React from 'react';
import { User, Target, Heart, Lightbulb } from 'lucide-react';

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
            Transforming complex data into actionable insights through innovative machine learning solutions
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
              <div className="space-y-6">
                <p className={`text-lg leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Currently pursuing my B.Tech in Computer Science Engineering with a specialization in Data Science 
                  at Vidyashilp University, I've maintained a strong academic record with a CGPA of 8.02. My journey 
                  began at Jawahar Navodaya Vidyalaya, where I developed a solid foundation in science and mathematics.
                </p>
                <p className={`text-lg leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  What drives me is the incredible potential of data science to solve real-world problems. Through my 
                  internships at Trent Limited, Hitachi Energy, and Jalaposhan Foundation, I've gained hands-on experience 
                  in applying machine learning techniques to diverse challenges - from anomaly detection in retail data 
                  to NLP-based workflow automation and community research.
                </p>
                <p className={`text-lg leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  I believe in continuous learning and have earned multiple Google certifications in data analytics, 
                  AI essentials, and project management. My goal is to contribute to the advancement of AI and data 
                  science while making a positive impact on society.
                </p>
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
                  <div className="text-3xl font-bold mb-2">8.02</div>
                  <div className="text-sm opacity-90">CGPA</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">3+</div>
                  <div className="text-sm opacity-90">Internships</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">5+</div>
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