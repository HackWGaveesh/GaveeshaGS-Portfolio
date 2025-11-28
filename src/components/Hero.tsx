import React from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ChevronDown } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
}

const Hero: React.FC<HeroProps> = ({ darkMode }) => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className={`min-h-screen flex items-center justify-center relative ${
      darkMode ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900' : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50'
    }`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
              }`}>
                👋 Hello, I'm
              </div>
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Gaveesha G S
              </h1>
              <div className="space-y-2">
                <p className={`text-xl sm:text-2xl font-medium ${
                  darkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  Data Science Student
                </p>
                <p className={`text-lg ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  B.Tech Computer Science Engineering
                </p>
              </div>
            </div>

            <p className={`text-lg leading-relaxed max-w-2xl ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Passionate about transforming data into actionable insights through machine learning, 
              deep learning, and AI. Currently pursuing my degree at Vidyashilp University with 
              hands-on experience in data analytics and NLP.
            </p>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="mailto:gaveeshags2004@gmail.com"
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Mail size={16} />
                <span className="hidden sm:inline">gaveeshags2004@gmail.com</span>
                <span className="sm:hidden">Email</span>
              </a>
              <a
                href="tel:+918431672149"
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Phone size={16} />
                <span>+91 8431672149</span>
              </a>
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-600'
              }`}>
                <MapPin size={16} />
                <span>Bangalore, Karnataka</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 justify-center lg:justify-start">
              <a
                href="https://www.linkedin.com/in/gaveeshags/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/HackWGaveesh"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-lg transition-colors ${
                  darkMode ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-800 text-white hover:bg-gray-700'
                }`}
              >
                <Github size={20} />
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Get In Touch
              </button>
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                  darkMode ? 'border border-gray-600 text-gray-300 hover:bg-gray-800' : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                View Projects
              </button>
            </div>
          </div>

          {/* Right Column - Photo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className={`absolute inset-0 rounded-2xl transform rotate-3 ${
                darkMode ? 'bg-gradient-to-br from-blue-600 to-purple-600' : 'bg-gradient-to-br from-blue-500 to-indigo-600'
              }`}></div>
              <div className="relative bg-white rounded-2xl p-2 transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                <img
                  src="Gaveesh_Photo.jpg"
                  alt="Gaveesha G S"
                  className="w-80 h-96 object-cover rounded-xl shadow-lg"
                />
              </div>
              {/* Floating Elements */}
              <div className={`absolute -top-4 -right-4 w-16 h-16 rounded-full flex items-center justify-center ${
                darkMode ? 'bg-blue-600' : 'bg-blue-500'
              } text-white text-2xl animate-bounce`}>
                🎓
              </div>
              <div className={`absolute -bottom-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center ${
                darkMode ? 'bg-purple-600' : 'bg-purple-500'
              } text-white text-lg animate-pulse`}>
                💻
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce ${
          darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
        } transition-colors`}
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
};

export default Hero;