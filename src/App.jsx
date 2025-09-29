import React, { useState, useEffect } from 'react';
import { Github, MessageCircle, Mail, ExternalLink, Menu, X, ChevronDown, BookOpen, Code, Smartphone, Users, Zap } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const projects = [
    {
      title: "School Management System",
      description: "Custom platform for managing student records, teacher data, timetables, and parent communication.",
      tech: ["React", "Firebase", "Tailwind CSS", "PWA"],
      github: "#",
      demo: "#"
    },
    {
      title: "Lesson Planner App",
      description: "Tool for teachers to generate and organize lesson notes aligned with curriculum standards.",
      tech: ["React", "Supabase", "Dexie.js", "Tailwind CSS"],
      github: "#",
      demo: "#"
    },
    {
      title: "Learning Resource Library",
      description: "Digital library for notes, past questions, and e-learning modules for students.",
      tech: ["React", "IndexedDB", "Firebase", "PWA"],
      github: "#",
      demo: "#"
    },
    {
      title: "Communication App",
      description: "Messaging platform for parents, teachers, and school administrators.",
      tech: ["React", "Node.js", "WebSockets", "Tailwind CSS"],
      github: "#",
      demo: "#"
    }
  ];

  const skills = [
    { icon: BookOpen, name: "Education Technology", description: "20 years teaching experience" },
    { icon: Code, name: "Software Development", description: "8 years building reliable apps" },
    { icon: Smartphone, name: "Custom Apps", description: "PWA, Mobile & Desktop solutions" },
    { icon: Users, name: "School Solutions", description: "Management systems & e-learning platforms" }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navigation - Minimalist */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm bg-linear-65 from-slate-300 via-gray-50 to-slate-300 shadow-sm' : 'bg-transparent'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-xl font-light tracking-wider text-slate-900">
              SKB
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-colors hover:text-emerald-600 font-light tracking-wide text-sm ${
                    activeSection === item ? 'text-emerald-600' : 'text-gray-600'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block px-3 py-2 text-base font-light capitalize hover:text-emerald-600 transition-colors text-gray-600"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section - Clean & Minimal */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gray-50">
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className="mb-8">
            {/* <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-2xl font-light mx-auto mb-6">
              SKB
            </div> */}
            <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 mt-4 border-4 border-emerald-100 shadow-lg">
              <img
                src="/developer.jpg"
                alt="Samuel K. Boateng"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-light mb-6 text-gray-900 tracking-tight">
            Samuel K. Boateng
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 font-light tracking-wide">
            Educator & Software Developer
          </p>
          <p className="text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
            Bridging education and technology through custom digital applications 
            that enhance learning experiences and streamline school operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-emerald-600 text-white rounded-lg font-light hover:bg-emerald-700 transition-all duration-200 shadow-sm"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 border border-gray-300 rounded-lg font-light hover:bg-gray-50 transition-all duration-200"
            >
              Contact Me
            </button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </div>
      </section>

      {/* About Section - Clean Cards */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light mb-4 text-gray-900">About Me</h2>
            <div className="w-16 h-0.5 bg-emerald-500 mx-auto"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-gray-600 leading-relaxed font-light">
                With 20 years in education and 8 years in software development, 
                I create digital solutions that address real challenges in teaching 
                and school administration.
              </p>
              <p className="text-gray-600 leading-relaxed font-light">
                My focus is on building practical, user-friendly applications that 
                enhance educational experiences while streamlining administrative tasks.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <div key={index} className="p-6 bg-linear-to-bl from-slate-200 to-gray-100 rounded-lg border border-gray-200 shadow-md hover:border-emerald-200 transition-colors bg-gray-50/50">
                  <skill.icon className="w-6 h-6 mb-3 text-emerald-600" />
                  <h3 className="font-normal mb-2 text-gray-900">{skill.name}</h3>
                  <p className="text-sm text-gray-500 font-light">{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - Minimal Cards */}
      <section id="projects" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light mb-4 text-gray-900">Projects</h2>
            <div className="w-16 h-0.5 bg-emerald-500 mx-auto mb-8"></div>
            <p className="text-gray-500 max-w-2xl mx-auto font-light">
              Digital solutions designed for educational environments
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-linear-to-bl from-slate-200 to-gray-100 rounded-lg border border-gray-300 shadow-md hover:shadow-md transition-all duration-300 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-normal text-gray-900">{project.title}</h3>
                    <div className="flex space-x-2">
                      {project.github !== "#" && (
                        <a href={project.github} className="text-gray-400 hover:text-gray-600 transition-colors">
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.demo !== "#" && (
                        <a href={project.demo} className="text-gray-400 hover:text-gray-600 transition-colors">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-500 mb-4 leading-relaxed font-light text-sm">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="px-2 py-1 bg-gray-300 border border-slate-400 shadow-lg text-gray-900 text-xs rounded font-light">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Simple & Clean */}
      <section id="contact" className="py-20 bg-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-light mb-4 text-gray-900">Get In Touch</h2>
          <div className="w-16 h-0.5 bg-emerald-500 mx-auto mb-8"></div>
          <p className="text-gray-500 mb-12 max-w-2xl mx-auto font-light">
            Interested in collaborating or learning more about my work? 
            I'd be happy to discuss how we can work together.
          </p>
          
          <div className="flex justify-center space-x-6 mb-12">
            <a
              href="mailto:zedesssystems@gmail.com"
              className="p-3 text-gray-400 hover:text-emerald-600 transition-colors border border-gray-200 rounded-lg hover:border-emerald-200"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/233503606073"
              className="p-3 text-gray-400 hover:text-emerald-600 transition-colors border border-gray-200 rounded-lg hover:border-emerald-200"
              target="_blank" rel="noopener noreferrer"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/zedesssystems"
              className="p-3 text-gray-400 hover:text-emerald-600 transition-colors border border-gray-200 rounded-lg hover:border-emerald-200"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
          
          <a
            href="mailto:zedesssystems@gmail.com"
            className="inline-block px-8 py-3 bg-emerald-600 text-white rounded-lg font-light hover:bg-emerald-700 transition-all duration-200 shadow-sm"
          >
            Send Message
          </a>
        </div>
      </section>

      {/* Footer - Minimal */}
      <footer className="py-8 border-t border-gray-100 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-800 text-sm font-light">
            © 2025 Samuel Boateng.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;