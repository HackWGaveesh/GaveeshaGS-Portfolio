import React from 'react';
import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/gaveeshags/',
      icon: <Linkedin size={20} />
    },
    {
      name: 'GitHub',
      href: 'https://github.com/HackWGaveesh',
      icon: <Github size={20} />
    },
    {
      name: 'Email',
      href: 'mailto:gaveeshags2004@gmail.com',
      icon: <Mail size={20} />
    }
  ];

  return (
    <footer className={`relative ${
      darkMode ? 'bg-gray-900 border-t border-gray-800' : 'bg-white border-t border-gray-200'
    }`}>
      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`absolute -top-6 left-1/2 transform -translate-x-1/2 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
          darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'
        } text-white`}
      >
        <ArrowUp size={20} />
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <h3 className={`text-2xl font-bold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Gaveesha G S
            </h3>
            <p className={`text-lg mb-4 ${
              darkMode ? 'text-blue-400' : 'text-blue-600'
            }`}>
              Data Science Student & AI Enthusiast
            </p>
            <p className={`leading-relaxed mb-6 max-w-md ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Passionate about transforming data into actionable insights through machine learning, 
              deep learning, and AI. Currently pursuing B.Tech in Computer Science Engineering at 
              Vidyashilp University.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-lg transition-colors ${
                    darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                  }`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-lg font-semibold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className={`transition-colors ${
                      darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className={`text-lg font-semibold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Contact
            </h4>
            <div className="space-y-2">
              <p className={`text-sm ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                📧 gaveeshags2004@gmail.com
              </p>
              <p className={`text-sm ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                📱 +91 8431672149
              </p>
              <p className={`text-sm ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                📍 Bangalore, Karnataka
              </p>
            </div>
            
            {/* Resume Link */}
            <div className="mt-4">
              <a
                href="https://drive.google.com/file/d/1A8vmPnswheHxkf_shFk2fepqCG3VKc9y/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center space-x-2 text-sm font-medium transition-colors ${
                  darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                }`}
              >
                <span>📄 Download Resume</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className={`mt-12 pt-8 border-t ${
          darkMode ? 'border-gray-800' : 'border-gray-200'
        }`}>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className={`flex items-center space-x-2 text-sm ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              <span>© {currentYear} Gaveesha G S. Made with</span>
              <Heart size={16} className="text-red-500" />
              <span>and lots of ☕</span>
            </div>
            
            <div className={`mt-4 md:mt-0 text-sm ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              <span>Built with React, TypeScript & Tailwind CSS</span>
            </div>
          </div>
        </div>

        {/* Inspirational Quote */}
        <div className={`mt-8 p-6 rounded-xl text-center ${
          darkMode ? 'bg-gray-800/50' : 'bg-gray-50'
        }`}>
          <blockquote className={`text-lg font-medium italic ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            "Data is the new oil, but like oil, it's valuable only when refined."
          </blockquote>
          <cite className={`block mt-2 text-sm ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            - Inspired by the endless possibilities of data science
          </cite>
        </div>
      </div>
    </footer>
  );
};

export default Footer;