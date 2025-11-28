import React, { useState } from 'react';
import { Code2, Database, Brain, Wrench, BarChart3, Cloud } from 'lucide-react';

interface SkillsProps {
  darkMode: boolean;
}

const Skills: React.FC<SkillsProps> = ({ darkMode }) => {
  const [activeCategory, setActiveCategory] = useState('Languages');

  const skillCategories = {
    Languages: {
      icon: <Code2 className="w-6 h-6" />,
      skills: [
        { name: 'Python', level: 95, description: 'Primary language for data science and ML' },
        { name: 'SQL/MySQL', level: 90, description: 'Database querying and management' },
        { name: 'R', level: 85, description: 'Statistical analysis and data visualization' },
        { name: 'Java', level: 75, description: 'Object-oriented programming' },
        { name: 'C/C++', level: 70, description: 'System programming and algorithms' },
        { name: 'HTML/CSS', level: 85, description: 'Web development and styling' }
      ]
    },
    'Developer Tools': {
      icon: <Wrench className="w-6 h-6" />,
      skills: [
        { name: 'Jupyter Notebook', level: 95, description: 'Interactive data analysis and prototyping' },
        { name: 'Visual Studio Code', level: 90, description: 'Primary code editor' },
        { name: 'Tableau', level: 85, description: 'Data visualization and analytics' },
        { name: 'Power BI', level: 88, description: 'Business intelligence and dashboards' },
        { name: 'Tableau', level: 85, description: 'Data visualization and analytics' },
                { name: 'Cursor', level: 75, description: 'AI-powered code editor' },

        { name: 'PyCharm', level: 80, description: 'Python development environment' },
        { name: 'Power Apps', level: 75, description: 'Low-code application development' },
        { name: 'Power Automate', level: 75, description: 'Workflow automation' },
        { name: 'Streamlit', level: 80, description: 'ML web app development' }
      ]
    },
    'Technologies': {
      icon: <Brain className="w-6 h-6" />,
      skills: [
        { name: 'Machine Learning', level: 92, description: 'Scikit-learn, XGBoost, ensemble methods' },
        { name: 'Deep Learning', level: 88, description: 'TensorFlow, neural networks, CNNs' },
        { name: 'Data Science', level: 95, description: 'NumPy, Pandas, statistical analysis' },
        { name: 'Computer Vision', level: 85, description: 'OpenCV, image processing' },
        { name: 'NLP', level: 82, description: 'Text processing and language models' },
        { name: 'GitHub', level: 85, description: 'Version control and collaboration' },
        { name: 'Google Cloud', level: 75, description: 'Cloud computing and ML services' },
        { name: 'AWS Cloud', level: 68, description: 'Amazon Web Services and cloud infrastructure' }
      ]
    },
    'Core Competencies': {
      icon: <BarChart3 className="w-6 h-6" />,
      skills: [
        { name: 'Data Analysis', level: 95, description: 'Statistical analysis and insights' },
        { name: 'AI Development', level: 88, description: 'AI agents and intelligent systems' },
        { name: 'Database Management', level: 85, description: 'Design, optimization, and querying' },
        { name: 'Algorithm Analysis', level: 82, description: 'Complexity analysis and optimization' },
        { name: 'Data Structures', level: 80, description: 'Efficient data organization' },
        { name: 'Operating Systems', level: 75, description: 'System-level programming' },
        { name: 'Project Management', level: 85, description: 'Agile methodologies and leadership' }
      ]
    }
  };

  const getSkillColor = (level: number) => {
    if (level >= 90) return darkMode ? 'bg-green-500' : 'bg-green-500';
    if (level >= 80) return darkMode ? 'bg-blue-500' : 'bg-blue-500';
    if (level >= 70) return darkMode ? 'bg-yellow-500' : 'bg-yellow-500';
    return darkMode ? 'bg-gray-500' : 'bg-gray-400';
  };

  const getSkillBg = (level: number) => {
    if (level >= 90) return darkMode ? 'bg-green-900/20' : 'bg-green-50';
    if (level >= 80) return darkMode ? 'bg-blue-900/20' : 'bg-blue-50';
    if (level >= 70) return darkMode ? 'bg-yellow-900/20' : 'bg-yellow-50';
    return darkMode ? 'bg-gray-800/20' : 'bg-gray-50';
  };

  return (
    <section id="skills" className={`py-20 ${
      darkMode ? 'bg-gray-800' : 'bg-gray-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium mb-4 ${
            darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
          }`}>
            <Brain size={16} />
            <span>Skills</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Technical Proficiency
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Comprehensive skill set in data science, machine learning, and software development
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(skillCategories).map(([category, data]) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                activeCategory === category
                  ? darkMode ? 'bg-blue-600 text-white' : 'bg-blue-600 text-white'
                  : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {data.icon}
              <span>{category}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories[activeCategory as keyof typeof skillCategories].skills.map((skill, index) => (
            <div
              key={index}
              className={`p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                getSkillBg(skill.level)
              } ${darkMode ? 'hover:bg-gray-700/50' : 'hover:shadow-lg'}`}
            >
              {/* Skill Header */}
              <div className="flex items-center justify-between mb-3">
                <h3 className={`text-lg font-semibold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {skill.name}
                </h3>
                <span className={`text-sm font-medium px-2 py-1 rounded ${
                  skill.level >= 90 
                    ? darkMode ? 'bg-green-900/50 text-green-300' : 'bg-green-100 text-green-700'
                    : skill.level >= 80
                    ? darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
                    : darkMode ? 'bg-yellow-900/50 text-yellow-300' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className={`w-full h-2 rounded-full mb-3 ${
                darkMode ? 'bg-gray-700' : 'bg-gray-200'
              }`}>
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${getSkillColor(skill.level)}`}
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>

              {/* Description */}
              <p className={`text-sm ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {skill.description}
              </p>

              {/* Proficiency Level */}
              <div className="mt-3">
                <span className={`text-xs font-medium ${
                  skill.level >= 90 
                    ? 'text-green-500'
                    : skill.level >= 80
                    ? 'text-blue-500'
                    : skill.level >= 70
                    ? 'text-yellow-500'
                    : 'text-gray-500'
                }`}>
                  {skill.level >= 90 ? 'Expert' : skill.level >= 80 ? 'Advanced' : skill.level >= 70 ? 'Intermediate' : 'Beginner'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Summary */}
        <div className={`mt-16 p-8 rounded-2xl ${
          darkMode ? 'bg-gradient-to-r from-blue-900/30 to-purple-900/30' : 'bg-gradient-to-r from-blue-50 to-indigo-50'
        }`}>
          <div className="text-center">
            <h3 className={`text-2xl font-bold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Skill Highlights
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className={`text-3xl font-bold ${
                  darkMode ? 'text-green-400' : 'text-green-600'
                }`}>
                  15+
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Expert Level Skills
                </div>
              </div>
              <div className="text-center">
                <div className={`text-3xl font-bold ${
                  darkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  10+
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Advanced Skills
                </div>
              </div>
              <div className="text-center">
                <div className={`text-3xl font-bold ${
                  darkMode ? 'text-purple-400' : 'text-purple-600'
                }`}>
                  3+
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Years Learning
                </div>
              </div>
              <div className="text-center">
                <div className={`text-3xl font-bold ${
                  darkMode ? 'text-yellow-400' : 'text-yellow-600'
                }`}>
                  4
                </div>
                <div className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Core Domains
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;