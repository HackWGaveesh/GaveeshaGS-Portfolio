import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, ExternalLink } from 'lucide-react';

interface EducationProps {
  darkMode: boolean;
}

const Education: React.FC<EducationProps> = ({ darkMode }) => {
  const educationData = [
    {
      institution: "Vidyashilp University",
      degree: "B.Tech in Computer Science Engineering (Data Science)",
      duration: "Aug 2022 – Jun 2026",
      location: "Bangalore, Karnataka",
      grade: "CGPA: 8.13",
      certificate: "https://drive.google.com/file/d/1-db7voF_O1STYTijGVd-xurl8asl1Nou/view?usp=sharing",
      highlights: [
        "Specialization in Data Science and AI",
        "Strong foundation in Machine Learning algorithms",
        "Hands-on experience with Python, R, and SQL",
        "Active participation in coding competitions"
      ],
      current: true
    },
    {
      institution: "Jawahar Navodaya Vidyalaya",
      degree: "XII - CBSE - Science",
      duration: "May 2021 – Jun 2022",
      location: "Shimoga, Karnataka",
      grade: "Percentage: 86.8%",
      certificate: "https://drive.google.com/file/d/1l2_nuMH4q4byB7-DaKh8-wRpNTiBBUPH/view?usp=drive_link",
      highlights: [
        "Science stream with Mathematics",
        "Strong performance in Physics and Mathematics",
        "Leadership roles in school activities",
        "Merit-based scholarship recipient"
      ]
    },
    {
      institution: "Jawahar Navodaya Vidyalaya",
      degree: "X - CBSE",
      duration: "2020 – 2021",
      location: "Shimoga, Karnataka",
      grade: "Percentage: 94.2%",
      certificate: "https://drive.google.com/file/d/17niGNPM6W91Wf6-Ix6euPZ3WXCSIJHm0/view?usp=drive_link",
      highlights: [
        "Excellent academic performance",
        "Strong foundation in Science and Mathematics",
        "Active in extracurricular activities",
        "School topper in multiple subjects"
      ]
    }
  ];

  return (
    <section id="education" className={`py-24 ${
      darkMode ? 'bg-gray-900' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium mb-6 ${
            darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
          }`}>
            <GraduationCap size={16} />
            <span>Education</span>
          </div>
          <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Academic Journey
          </h2>
          <p className={`text-xl max-w-4xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Building a strong foundation in computer science and data science through quality education
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className={`absolute left-6 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 ${
            darkMode ? 'bg-gradient-to-b from-blue-600 via-gray-700 to-gray-700' : 'bg-gradient-to-b from-blue-400 via-gray-300 to-gray-300'
          } rounded-full`}></div>

          <div className="space-y-16">
            {educationData.map((edu, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className={`absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 rounded-full border-4 ${
                  edu.current 
                    ? darkMode ? 'bg-blue-500 border-blue-400 shadow-lg shadow-blue-500/50' : 'bg-blue-600 border-blue-500 shadow-lg shadow-blue-500/30'
                    : darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-300 border-gray-200'
                } ${edu.current ? 'animate-pulse' : ''}`}></div>

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-5/12 ${
                  index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'
                }`}>
                  <div className={`p-8 rounded-3xl shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                    darkMode ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:shadow-2xl'
                  } ${edu.current ? (darkMode ? 'ring-2 ring-blue-500 shadow-blue-500/20' : 'ring-2 ring-blue-400 shadow-blue-400/20') : ''}`}>
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        <h3 className={`text-2xl font-bold mb-2 ${
                          darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {edu.institution}
                        </h3>
                        <p className={`text-lg font-medium ${
                          darkMode ? 'text-blue-400' : 'text-blue-600'
                        }`}>
                          {edu.degree}
                        </p>
                      </div>
                      {edu.current && (
                        <span className={`px-4 py-2 text-sm font-medium rounded-full ${
                          darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-700'
                        }`}>
                          Current
                        </span>
                      )}
                    </div>

                    {/* Details */}
                    <div className="space-y-4 mb-6">
                      <div className={`flex items-center space-x-3 text-base ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        <Calendar size={18} className="flex-shrink-0" />
                        <span>{edu.duration}</span>
                      </div>
                      <div className={`flex items-center space-x-3 text-base ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        <MapPin size={18} className="flex-shrink-0" />
                        <span>{edu.location}</span>
                      </div>
                      <div className={`flex items-center space-x-3 text-base font-medium ${
                        darkMode ? 'text-green-400' : 'text-green-600'
                      }`}>
                        <Award size={18} className="flex-shrink-0" />
                        <span>{edu.grade}</span>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="mb-6">
                      <h4 className={`text-lg font-semibold mb-4 ${
                        darkMode ? 'text-gray-200' : 'text-gray-700'
                      }`}>
                        Key Highlights:
                      </h4>
                      <ul className="space-y-3">
                        {edu.highlights.map((highlight, idx) => (
                          <li
                            key={idx}
                            className={`flex items-start space-x-3 text-base ${
                              darkMode ? 'text-gray-300' : 'text-gray-600'
                            }`}
                          >
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Certificate Link */}
                    <a
                      href={edu.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center space-x-2 text-base font-medium transition-all duration-200 hover:scale-105 ${
                        darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                      }`}
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className={`mt-20 p-8 rounded-3xl ${
          darkMode ? 'bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-800/30' : 'bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/30'
        }`}>
          <div className="text-center">
            <h3 className={`text-2xl font-bold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Academic Excellence
            </h3>
            <p className={`text-lg leading-relaxed max-w-3xl mx-auto ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Consistent high performance throughout my academic journey, with multiple scholarships 
              and recognition for excellence in science and mathematics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;