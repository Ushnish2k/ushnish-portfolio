import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code, 
  Smartphone, 
  Terminal, 
  Database, 
  Cloud, 
  Menu, 
  X,
  ChevronRight,
  Send,
  Server,
  Activity,
  Lock,
  Award,
  Globe
} from 'lucide-react';

// --- Data Constants ---

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

const PROJECTS = [
  {
    title: "Telecom Analytics Dashboard",
    description: "High-performance traffic monitoring system processing real-time telecom data. Features ASR visualization to reduce manual oversight by 30%.",
    tags: ["PHP", "CakePHP", "Chart.js", "MySQL", "Linux"],
    link: "#",
    github: "#",
    category: "Enterprise",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "SportsMate",
    description: "Real-time sports event management app featuring live score tracking, team coordination tools, and instant push notifications for user engagement.",
    tags: ["Flutter", "Firebase", "Dart", "Mobile"],
    link: "#",
    github: "#",
    category: "Mobile App",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bde9be2d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Nutripal",
    description: "Full-stack nutrition tracking application with a personalized meal recommendation engine and real-time calorie tracking system.",
    tags: ["Flutter", "REST API", "Dart", "HealthTech"],
    link: "#",
    github: "#",
    category: "Mobile App",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800"
  }
];

const EXPERIENCE = [
  {
    company: "Gladiatech Consultancy Services",
    role: "Junior Software Developer",
    period: "Jun 2025 - Present",
    description: "Engineering high-performance telecom dashboards. Reduced manual oversight by 30% through custom ASR visualization modules. Implemented secure SSH-based server environments.",
    tags: ["CakePHP", "MySQL", "System Security"]
  },
  {
    company: "Reflexions",
    role: "Software Developer Intern",
    period: "Oct 2023 - Dec 2023",
    description: "Collaborated on REST API integration for mobile components. Optimized MySQL queries for large-scale telecom data handling.",
    tags: ["Flutter", "REST API", "Database Optimization"]
  }
];

const CERTIFICATIONS = [
  {
    name: "Google Cloud Digital Leader",
    issuer: "Google Cloud",
    desc: "Proficiency in cloud computing, networking, and storage solutions.",
    icon: <Cloud className="w-5 h-5" />
  },
  {
    name: "Oracle Cloud AI Foundations Associate",
    issuer: "Oracle (2025)",
    desc: "Generative AI concepts, LLM customization, and responsible AI practices.",
    icon: <Award className="w-5 h-5" />
  }
];

const SKILLS = [
  { name: "Backend Architecture", icon: <Server className="w-6 h-6" />, level: 90 },
  { name: "Mobile Development", icon: <Smartphone className="w-6 h-6" />, level: 85 },
  { name: "Database Management", icon: <Database className="w-6 h-6" />, level: 85 },
  { name: "Cloud & DevOps", icon: <Cloud className="w-6 h-6" />, level: 75 },
];

const TECH_STACK = [
  "PHP / CakePHP", "Flutter / Dart", "MySQL", "Python", 
  "C++ / C", "Linux Admin", "REST APIs", "Chart.js", 
  "HTML5 / CSS3", "SSH", "XAMPP", "Google Cloud"
];

// --- Components ---

const SectionTitle = ({ children, subtitle }) => (
  <div className="mb-16 text-center relative z-10">
    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
      {children}
    </h2>
    <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full mb-6"></div>
    {subtitle && <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light">{subtitle}</p>}
  </div>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-slate-900/60 backdrop-blur-sm border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 ${className}`}>
    {children}
  </div>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState('idle');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setActiveSection(href.substring(1));
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-slate-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      
      {/* Background Grid Effect */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
             backgroundSize: '50px 50px'
           }}>
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0f1c]/90 backdrop-blur-xl border-b border-slate-800 py-4 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="text-2xl font-bold text-white tracking-tight flex items-center gap-2 group">
            <div className="p-2 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-lg group-hover:rotate-12 transition-transform">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <span>Ushnish<span className="text-cyan-400">.Dev</span></span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium transition-all hover:text-cyan-400 relative group ${activeSection === link.href.substring(1) ? 'text-cyan-400' : 'text-slate-400'}`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all group-hover:w-full ${activeSection === link.href.substring(1) ? 'w-full' : ''}`}></span>
              </a>
            ))}
            <a 
               href="#"
               className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-500/50 text-white rounded-lg text-sm font-medium transition-all flex items-center gap-2 group"
            >
              Resume <ExternalLink className="w-4 h-4 group-hover:text-cyan-400" />
            </a>
          </div>

          <button 
            className="md:hidden text-slate-300 hover:text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#0a0f1c] border-b border-slate-800 px-6 py-8 flex flex-col gap-4 animate-in slide-in-from-top-5 shadow-2xl">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-lg font-medium text-slate-300 hover:text-cyan-400"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="space-y-8 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-semibold border border-cyan-500/20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Available for opportunities
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight">
              Architecting <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                Scalable Systems
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-xl leading-relaxed border-l-4 border-slate-700 pl-6">
              I'm <strong className="text-white">Ushnish Basu Roy</strong>, a Full-Stack Developer specializing in API-driven applications, real-time analytics dashboards, and secure backend infrastructure.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')} className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 flex items-center gap-2">
                View Projects
                <ChevronRight className="w-5 h-5" />
              </a>
              <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-white rounded-xl font-bold transition-all">
                Contact Me
              </a>
            </div>
            
            <div className="flex items-center gap-6 pt-8 border-t border-slate-800/50">
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github className="w-6 h-6" /></a>
              <a href="https://www.linkedin.com/in/ushnishbasuroy" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors"><Linkedin className="w-6 h-6" /></a>
              <a href="mailto:ushnishfcb@gmail.com" className="text-slate-500 hover:text-white transition-colors"><Mail className="w-6 h-6" /></a>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center relative">
            <div className="relative w-full max-w-md aspect-square group">
              {/* Decorative Orbit Rings */}
              <div className="absolute inset-0 border border-slate-800 rounded-full opacity-40 scale-150"></div>
              <div className="absolute inset-0 border border-slate-800 rounded-full opacity-30 scale-125 border-dashed animate-[spin_60s_linear_infinite]"></div>
              
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-3xl -rotate-6 scale-95 group-hover:rotate-0 transition-transform duration-700 ease-out blur-xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1000" 
                alt="Tech Workspace" 
                className="relative w-full h-full object-cover rounded-3xl shadow-2xl border border-slate-700 group-hover:scale-[1.02] transition-transform duration-500"
              />
              
              {/* Floating Badges */}
              <div className="absolute -right-8 top-12 bg-slate-900/90 backdrop-blur-md border border-slate-700 p-4 rounded-xl shadow-xl animate-[bounce_3s_infinite]">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400"><Database className="w-6 h-6" /></div>
                  <div>
                    <p className="text-xs text-slate-400">Specialty</p>
                    <p className="font-bold text-white">Backend & Data</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -left-8 bottom-20 bg-slate-900/90 backdrop-blur-md border border-slate-700 p-4 rounded-xl shadow-xl animate-[bounce_4s_infinite]">
                 <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400"><Smartphone className="w-6 h-6" /></div>
                  <div>
                    <p className="text-xs text-slate-400">Expertise</p>
                    <p className="font-bold text-white">Cross-Platform App</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle subtitle="My professional journey in software development.">
            Experience
          </SectionTitle>

          <div className="space-y-8 max-w-4xl mx-auto">
            {EXPERIENCE.map((job, index) => (
              <div key={index} className="relative pl-8 md:pl-0 group">
                {/* Timeline Line (Desktop) */}
                <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2 group-last:bottom-auto group-last:h-full"></div>
                
                <div className={`md:flex items-center justify-between gap-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-cyan-500 border-4 border-[#0a0f1c] -translate-x-[5px] md:-translate-x-1/2 mt-6 md:mt-0 z-10 shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>

                  <div className={`md:w-1/2 mb-8 md:mb-0 ${index % 2 === 0 ? 'text-left md:text-right md:pr-12' : 'text-left md:pl-12'}`}>
                     <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">{job.role}</h3>
                     <p className="text-blue-400 font-medium mb-2">{job.company}</p>
                     <span className="inline-block px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400 border border-slate-700 mb-4">{job.period}</span>
                  </div>

                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}>
                    <Card className="p-6 hover:-translate-y-1">
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        {job.description}
                      </p>
                      <div className={`flex flex-wrap gap-2 ${index % 2 !== 0 ? 'md:justify-end' : ''}`}>
                        {job.tags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-cyan-500/10 text-cyan-300 text-xs rounded border border-cyan-500/20">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle subtitle="Showcasing my work in Full Stack, Mobile Apps, and Data Visualization.">
            Featured Projects
          </SectionTitle>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, index) => (
              <Card key={index} className="group flex flex-col h-full">
                <div className="relative overflow-hidden h-52">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] to-transparent opacity-60 z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 z-20">
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 text-white text-xs rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1 relative z-20 -mt-10">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-600/20 group-hover:bg-cyan-500 transition-colors">
                    <Code className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm mb-6 flex-1 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium px-2.5 py-1 bg-slate-800 text-slate-300 rounded-md border border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                    <a href={project.github} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                      <Github className="w-4 h-4" /> Code
                    </a>
                    <a href={project.link} className="flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors ml-auto">
                      Live Demo <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Certifications */}
      <section id="skills" className="py-20 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-gradient-to-b from-blue-900/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16">
            
            {/* Skills */}
            <div>
               <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                 <Terminal className="text-cyan-400" /> Technical Arsenal
               </h3>
               
               <div className="space-y-6">
                 {SKILLS.map((skill) => (
                   <div key={skill.name} className="group">
                     <div className="flex items-center justify-between mb-2">
                       <div className="flex items-center gap-3 text-slate-300 group-hover:text-white transition-colors">
                         {skill.icon}
                         <span className="font-medium">{skill.name}</span>
                       </div>
                       <span className="text-cyan-400 font-mono text-sm">{skill.level}%</span>
                     </div>
                     <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                       <div 
                         className="bg-gradient-to-r from-cyan-500 to-blue-600 h-full rounded-full relative overflow-hidden" 
                         style={{ width: `${skill.level}%` }}
                       >
                          <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite] skew-x-12"></div>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>

               <div className="mt-10">
                 <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Other Technologies</h4>
                 <div className="flex flex-wrap gap-3">
                   {TECH_STACK.map((tech) => (
                     <span key={tech} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-500/30 text-slate-300 text-sm rounded-lg transition-all cursor-default">
                       {tech}
                     </span>
                   ))}
                 </div>
               </div>
            </div>

            {/* Certifications & Stats */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                 <Award className="text-cyan-400" /> Certifications
               </h3>

              <div className="grid gap-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <Card key={idx} className="p-5 flex items-start gap-4 group">
                    <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 group-hover:text-white group-hover:bg-blue-500 transition-all">
                      {cert.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-white group-hover:text-cyan-400 transition-colors">{cert.name}</h4>
                      <p className="text-sm text-cyan-500/80 mb-1">{cert.issuer}</p>
                      <p className="text-sm text-slate-400 leading-snug">{cert.desc}</p>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Info Box */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 relative overflow-hidden">
                <div className="absolute right-0 top-0 p-20 bg-cyan-500/5 rounded-full blur-2xl"></div>
                <div className="relative z-10">
                   <h4 className="text-lg font-bold text-white mb-2">Database & Server Mastery</h4>
                   <p className="text-slate-400 text-sm mb-4">
                     Experienced in Linux Administration, Query Optimization, and handling complex remote database configurations (SSH/XAMPP).
                   </p>
                   <div className="flex gap-4">
                     <div className="flex items-center gap-2 text-xs font-medium text-green-400 bg-green-400/10 px-3 py-1 rounded-full border border-green-400/20">
                       <Lock className="w-3 h-3" /> Secure
                     </div>
                     <div className="flex items-center gap-2 text-xs font-medium text-purple-400 bg-purple-400/10 px-3 py-1 rounded-full border border-purple-400/20">
                       <Activity className="w-3 h-3" /> Optimized
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <Card className="p-8 md:p-12 bg-gradient-to-b from-slate-800/50 to-slate-900/80 border-slate-700/50">
             <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Collaborate?</h2>
                <p className="text-slate-400 max-w-md mx-auto">
                  Whether you need a robust backend system or a sleek mobile application, I'm ready to help.
                </p>
             </div>

            {formStatus === 'success' ? (
              <div className="text-center py-12 animate-in zoom-in">
                <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/20">
                  <Send className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent Successfully!</h3>
                <p className="text-slate-400">I'll get back to you at <strong>ushnishfcb@gmail.com</strong> soon.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="mt-8 px-6 py-2 text-cyan-400 hover:text-white font-medium border border-cyan-500/30 hover:bg-cyan-500/10 rounded-lg transition-all"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-slate-400 ml-1">Name</label>
                    <input 
                      type="text" 
                      id="name"
                      required
                      className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-600"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-400 ml-1">Email</label>
                    <input 
                      type="email" 
                      id="email"
                      required
                      className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-600"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-slate-400 ml-1">Message</label>
                  <textarea 
                    id="message"
                    required
                    rows={5}
                    className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none placeholder:text-slate-600"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl transition-all transform active:scale-[0.98] shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {formStatus === 'submitting' ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      Send Message <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </Card>

          <div className="mt-12 flex flex-col md:flex-row justify-center gap-8 md:gap-16 text-slate-500">
            <div className="flex items-center justify-center gap-3 hover:text-cyan-400 transition-colors">
              <div className="p-2 bg-slate-800 rounded-lg"><Mail className="w-5 h-5" /></div>
              <span className="text-sm font-medium">ushnishfcb@gmail.com</span>
            </div>
            <a href="https://www.linkedin.com/in/ushnishbasuroy" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 hover:text-cyan-400 transition-colors">
              <div className="p-2 bg-slate-800 rounded-lg"><Linkedin className="w-5 h-5" /></div>
              <span className="text-sm font-medium">LinkedIn</span>
            </a>
            <div className="flex items-center justify-center gap-3 hover:text-cyan-400 transition-colors">
              <div className="p-2 bg-slate-800 rounded-lg"><Smartphone className="w-5 h-5" /></div>
              <span className="text-sm font-medium">+91-8189864017</span>
            </div>
            <div className="flex items-center justify-center gap-3 hover:text-cyan-400 transition-colors">
               <div className="p-2 bg-slate-800 rounded-lg"><Globe className="w-5 h-5" /></div>
              <span className="text-sm font-medium">Kolkata, West Bengal</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050810] py-8 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-slate-600 text-sm">
            © {new Date().getFullYear()} Ushnish Basu Roy. Engineered with React & Tailwind.
          </p>
        </div>
      </footer>
    </div>
  );
}