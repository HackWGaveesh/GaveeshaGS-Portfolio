import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ChevronDown, ArrowRight, GraduationCap, Code2, Trophy, ExternalLink, Play, X } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
}

const Hero: React.FC<HeroProps> = ({ darkMode }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [popoverAnimating, setPopoverAnimating] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [badgePulse, setBadgePulse] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const badgeRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && popoverOpen) closePopover();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [popoverOpen]);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        popoverOpen &&
        popoverRef.current &&
        badgeRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        !badgeRef.current.contains(e.target as Node)
      ) {
        closePopover();
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [popoverOpen]);

  const openPopover = useCallback(() => {
    setBadgePulse(true);
    setTimeout(() => setBadgePulse(false), 150);
    setPopoverOpen(true);
    setTimeout(() => setPopoverAnimating(true), 10);
  }, []);

  const closePopover = useCallback(() => {
    setPopoverAnimating(false);
    setTimeout(() => setPopoverOpen(false), 180);
  }, []);

  const togglePopover = () => {
    if (popoverOpen) closePopover();
    else openPopover();
  };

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
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute top-40 right-10 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className={`relative z-10 text-center lg:text-left space-y-6 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start relative">
                <div className={`inline-block px-5 py-2 rounded-full text-xs font-semibold tracking-widest uppercase ${
                  darkMode ? 'bg-blue-900/50 text-blue-300 border border-blue-700/50' : 'bg-blue-50 text-blue-600 border border-blue-200'
                }`}>
                  Data Science & AI
                </div>

                {/* Achievement Badge */}
                <div className="relative">
                  <button
                    ref={badgeRef}
                    onClick={togglePopover}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    aria-expanded={popoverOpen}
                    aria-haspopup="dialog"
                    aria-label="SuperHack 2025 Global Runner-Up achievement. Click to see details."
                    className={`group/badge relative inline-flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-bold overflow-hidden cursor-pointer transition-all duration-300 ease-out ${
                      darkMode 
                        ? 'bg-amber-900/40 text-amber-300 border border-amber-500/50' 
                        : 'bg-amber-50 text-amber-700 border border-amber-300'
                    }`}
                    style={{
                      animation: badgePulse ? 'badgePulseOnce 150ms ease-out' : undefined,
                      boxShadow: popoverOpen || isHovered
                        ? darkMode 
                          ? '0 0 20px rgba(245,158,11,0.3), 0 0 8px rgba(245,158,11,0.15), 0 0 40px rgba(245,158,11,0.08)'
                          : '0 0 20px rgba(245,158,11,0.25), 0 0 8px rgba(245,158,11,0.12), 0 0 40px rgba(245,158,11,0.06)'
                        : undefined,
                      transform: popoverOpen || isHovered ? 'scale(1.05)' : undefined,
                    }}
                  >
                    {/* Shimmer overlay */}
                    <div 
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" 
                      style={{ 
                        animation: 'badgeShimmer 4s ease-in-out infinite',
                        opacity: isHovered || popoverOpen ? 1 : 0.5
                      }}
                    />
                    <Trophy size={14} className="relative z-10" />
                    <span className="relative z-10">Global Runner-Up · SuperHack 2025</span>
                  </button>

                  {/* Popover — Desktop */}
                  {popoverOpen && (
                    <div
                      ref={popoverRef}
                      role="dialog"
                      aria-label="SuperHack 2025 Achievement Details"
                      onClick={(e) => e.stopPropagation()}
                      onMouseDown={(e) => e.stopPropagation()}
                      className={`absolute left-full ml-4 -top-2 z-50 hidden sm:block transition-[opacity,transform] ease-out ${
                        popoverAnimating 
                          ? 'opacity-100 translate-x-0 scale-100' 
                          : 'opacity-0 -translate-x-2 scale-[0.96]'
                      }`}
                      style={{ 
                        transitionDuration: popoverAnimating ? '300ms' : '150ms',
                        width: '340px',
                      }}
                    >
                      {/* Arrow pointing left */}
                      <div 
                        className={`absolute top-5 -left-[6px] w-3 h-3 rotate-45 border-l border-b ${
                          darkMode ? 'border-amber-500/20' : 'border-amber-200/80'
                        }`}
                        style={{ backgroundColor: darkMode ? '#1e2433' : '#ffffff' }}
                      />

                      <div className={`relative rounded-xl border ${
                        darkMode 
                          ? 'bg-[#1e2433] border-amber-500/20 shadow-[0_8px_32px_rgba(0,0,0,0.5),0_0_0_1px_rgba(245,158,11,0.05)]' 
                          : 'bg-white border-amber-200/80 shadow-[0_8px_32px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06)]'
                      }`}>
                        <div className="p-5">
                          {/* Achievement Title */}
                          <div className="flex items-center gap-2 mb-3">
                            <Trophy size={16} className={darkMode ? 'text-amber-400' : 'text-amber-500'} />
                            <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              SuperHack 2025 — Global Runner-Up
                            </h3>
                          </div>

                          {/* Key Stats */}
                          <div className="grid grid-cols-3 gap-2 mb-3">
                            {[
                              { value: '🏆 2nd', label: 'Global Rank' },
                              { value: '10,430+', label: 'Teams' },
                              { value: '$100K', label: 'Prize Pool' },
                            ].map((stat) => (
                              <div key={stat.label} className={`text-center py-2 rounded-lg ${
                                darkMode ? 'bg-gray-700/40' : 'bg-amber-50/80'
                              }`}>
                                <div className={`text-xs font-bold ${darkMode ? 'text-amber-400' : 'text-amber-600'}`}>
                                  {stat.value}
                                </div>
                                <div className={`text-[9px] mt-0.5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                  {stat.label}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Divider */}
                          <div className={`h-px mb-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />

                          {/* Project Info */}
                          <div className="mb-4">
                            <p className={`text-xs font-semibold mb-0.5 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                              MSP Intelligence Network Prototype
                            </p>
                            <p className={`text-[11px] leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              10 AI agents for threat intelligence, growth signals & proactive MSP operations. Built with SuperOps & AWS.
                            </p>
                          </div>

                          {/* Buttons */}
                          <div className="space-y-2">
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                onClick={() => {
                                  closePopover();
                                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                                  setTimeout(() => {
                                    window.dispatchEvent(new CustomEvent('openProject', { detail: 'MSP Intelligence Network Prototype' }));
                                  }, 700);
                                }}
                                className="flex items-center justify-center space-x-1.5 px-3 py-[9px] bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-medium transition-all duration-200 hover:shadow-md"
                              >
                                <ExternalLink size={12} />
                                <span>View Full Project</span>
                              </button>
                              <a
                                href="https://superops.com/lp/hackathon"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center space-x-1.5 px-3 py-[9px] rounded-lg text-xs font-medium transition-all duration-200 bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 hover:shadow-md"
                              >
                                <Trophy size={12} />
                                <span>Winner Highlights</span>
                              </a>
                            </div>
                            <button
                              onClick={() => setShowVideo(true)}
                              className="flex items-center justify-center space-x-1.5 w-full px-3 py-[9px] bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg text-xs font-medium transition-all duration-200 border border-red-500/20 hover:border-red-500/30"
                            >
                              <Play size={12} />
                              <span>Watch Demo</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile Bottom Drawer */}
                {popoverOpen && (
                  <>
                    <div 
                      className={`fixed inset-0 z-50 sm:hidden transition-opacity duration-200 ${
                        popoverAnimating ? 'bg-black/40' : 'bg-black/0'
                      }`}
                      onClick={closePopover}
                    />
                    <div 
                      className={`fixed bottom-0 left-0 right-0 z-50 sm:hidden transition-transform ease-out ${
                        popoverAnimating ? 'translate-y-0' : 'translate-y-full'
                      }`}
                      style={{ transitionDuration: popoverAnimating ? '300ms' : '200ms' }}
                      role="dialog"
                      aria-label="SuperHack 2025 Achievement Details"
                      onClick={(e) => e.stopPropagation()}
                      onMouseDown={(e) => e.stopPropagation()}
                    >
                      <div className={`rounded-t-2xl px-5 pb-6 pt-4 ${
                        darkMode ? 'bg-gray-800 border-t border-amber-500/20' : 'bg-white border-t border-amber-200'
                      }`}>
                        {/* Drag Handle */}
                        <div className="flex justify-center mb-3">
                          <div className={`w-10 h-1 rounded-full ${darkMode ? 'bg-gray-600' : 'bg-gray-300'}`} />
                        </div>

                        {/* Close button */}
                        <button 
                          onClick={closePopover}
                          className={`absolute top-4 right-4 p-1.5 rounded-lg transition-colors ${
                            darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
                          }`}
                          aria-label="Close"
                        >
                          <X size={18} />
                        </button>

                        {/* Achievement Title */}
                        <div className="flex items-center gap-2 mb-3">
                          <Trophy size={16} className={darkMode ? 'text-amber-400' : 'text-amber-500'} />
                          <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            SuperHack 2025 — Global Runner-Up
                          </h3>
                        </div>

                        {/* Key Stats */}
                        <div className="grid grid-cols-3 gap-2 mb-3">
                          {[
                            { value: '🏆 2nd', label: 'Global Rank' },
                            { value: '10,430+', label: 'Teams' },
                            { value: '$100K', label: 'Prize Pool' },
                          ].map((stat) => (
                            <div key={stat.label} className={`text-center py-2.5 rounded-lg ${
                              darkMode ? 'bg-gray-700/40' : 'bg-amber-50/80'
                            }`}>
                              <div className={`text-xs font-bold ${darkMode ? 'text-amber-400' : 'text-amber-600'}`}>
                                {stat.value}
                              </div>
                              <div className={`text-[10px] mt-0.5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                {stat.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className={`h-px mb-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />

                        <div className="mb-4">
                          <p className={`text-xs font-semibold mb-0.5 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                            MSP Intelligence Network Prototype
                          </p>
                          <p className={`text-[11px] leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            10 AI agents for threat intelligence, growth signals & proactive MSP operations. Built with SuperOps & AWS.
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => {
                                closePopover();
                                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                                setTimeout(() => {
                                  window.dispatchEvent(new CustomEvent('openProject', { detail: 'MSP Intelligence Network Prototype' }));
                                }, 700);
                              }}
                              className="flex items-center justify-center space-x-1.5 px-3 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-medium transition-colors"
                            >
                              <ExternalLink size={12} />
                              <span>View Full Project</span>
                            </button>
                            <a
                              href="https://superops.com/lp/hackathon"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center space-x-1.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600"
                            >
                              <Trophy size={12} />
                              <span>Winner Highlights</span>
                            </a>
                          </div>
                          <button
                            onClick={() => setShowVideo(true)}
                            className="flex items-center justify-center space-x-1.5 w-full px-3 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg text-xs font-medium transition-colors border border-red-500/20"
                          >
                            <Play size={12} />
                            <span>Watch Demo</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Gaveesha{' '}
                <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  G S
                </span>
              </h1>
              <p className={`text-lg sm:text-xl font-medium ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}>
                B.Tech CSE (Data Science) · AI & ML Enthusiast
              </p>
            </div>

            <p className={`text-base sm:text-lg leading-relaxed max-w-xl ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Global Runner-Up at SuperHack 2025 ($100K prize pool, 10,430+ teams). 
              Final-year Data Science student building production AI systems 
              at Hitachi Energy and Tata Trent. I specialize in multi-agent platforms 
              and real-time NLP pipelines.
            </p>

            {/* Contact Info */}
            <div className={`flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start text-sm ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              <a
                href="mailto:gaveeshags2004@gmail.com"
                className="flex items-center space-x-2 hover:text-blue-500 transition-colors"
              >
                <Mail size={15} />
                <span>gaveeshags2004@gmail.com</span>
              </a>
              <a
                href="tel:+918431672149"
                className="flex items-center space-x-2 hover:text-blue-500 transition-colors"
              >
                <Phone size={15} />
                <span>+91 8431672149</span>
              </a>
              <div className="flex items-center space-x-2">
                <MapPin size={15} />
                <span>Bangalore, KA</span>
              </div>
            </div>

            {/* CTA Buttons + Social Icons */}
            <div className="flex flex-wrap items-center gap-4 justify-center lg:justify-start">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center space-x-2 px-7 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors font-semibold shadow-lg shadow-blue-500/25"
              >
                <span>Get In Touch</span>
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className={`px-7 py-3 rounded-full font-semibold transition-colors ${
                  darkMode ? 'border border-gray-600 text-gray-300 hover:bg-gray-800' : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                View Projects
              </button>
              <a
                href="https://www.linkedin.com/in/gaveeshags/"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2.5 rounded-full transition-colors ${
                  darkMode ? 'text-gray-400 hover:text-blue-400 hover:bg-gray-800' : 'text-gray-400 hover:text-blue-600 hover:bg-gray-100'
                }`}
              >
                <Linkedin size={22} />
              </a>
              <a
                href="https://github.com/HackWGaveesh"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2.5 rounded-full transition-colors ${
                  darkMode ? 'text-gray-400 hover:text-white hover:bg-gray-800' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Github size={22} />
              </a>
            </div>
          </div>

          {/* Right Column - Photo */}
          <div className={`flex justify-center lg:justify-end transition-all duration-1000 ease-out delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative">
              <div className={`absolute -inset-1 rounded-2xl transform rotate-3 ${
                darkMode ? 'bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600' : 'bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600'
              }`}></div>
              <div className="relative bg-white rounded-2xl p-2.5 transform -rotate-1 hover:rotate-0 transition-transform duration-500">
                <img
                  src="Gaveesh_Photo.jpg"
                  alt="Gaveesha G S"
                  className="w-72 h-80 sm:w-80 sm:h-96 object-cover rounded-xl shadow-lg"
                />
              </div>
              {/* Floating Elements */}
              <div className={`absolute -top-3 -right-3 w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${
                darkMode ? 'bg-blue-600' : 'bg-blue-500'
              } text-white hover:scale-110 transition-transform duration-300`}
                style={{ animation: 'gentleFloat 4s ease-in-out infinite' }}
              >
                <GraduationCap size={20} />
              </div>
              <div className={`absolute -bottom-3 -left-3 w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                darkMode ? 'bg-purple-600' : 'bg-purple-500'
              } text-white hover:scale-110 transition-transform duration-300`}
                style={{ animation: 'gentleFloat 4s ease-in-out 2s infinite' }}
              >
                <Code2 size={18} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes badgeShimmer {
          0% { transform: translateX(-200%); opacity: 0; }
          15% { opacity: 0.5; }
          35% { opacity: 0.5; }
          50% { transform: translateX(200%); opacity: 0; }
          100% { transform: translateX(200%); opacity: 0; }
        }

        @keyframes badgePulseOnce {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1.05); }
        }
      `}</style>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce ${
          darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
        } transition-colors`}
      >
        <ChevronDown size={28} />
      </button>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center" onClick={() => setShowVideo(false)}>
          <div className="relative bg-black rounded-xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-3 right-3 bg-black/60 hover:bg-red-600 text-white transition-all duration-200 p-1.5 rounded-full z-10 backdrop-blur-sm"
            >
              <X size={20} />
            </button>
            <video
              src="/Projects/MSP Intelligence Network Prototype Demo.mp4"
              controls
              autoPlay
              muted
              className="block no-audio"
              style={{ maxWidth: '70vw', maxHeight: '75vh', objectFit: 'contain' }}
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
