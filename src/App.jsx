import QRManager from './QRManager';
import { useState, useEffect, useRef } from 'react';

function Reveal({ children, delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      {children}
    </div>
  );
}

const data = {
  name: "Mohd Imtishal",
  brand: "NizimVertex",
  role: "Frontend Developer | Real-Time Web Apps (React + Supabase)",
  heroTitle: "I Build Real-Time Web Apps That Solve Real Business Problems.",
  heroSubtitle: "From custom dashboards to automated tracking systems — I turn complex operational challenges into clean, fast, and user-friendly web applications using React, Supabase (PostgreSQL & Realtime), and Cloudflare.",
  about: "I combine hands-on operational experience with modern web development to build tools that actually work in the real world. I work across the stack: React + Tailwind on the frontend, Supabase (Postgres, Realtime, RLS) on the backend, and Cloudflare Pages for deployment. I don't just write code; I solve problems.",
  location: "Doha, Qatar",
  email: "mohdimtishal@gmail.com",
  phone: "+974 72194681",
  whatsapp1: "97472194681",
  whatsapp2: "918318284984",
  github: "https://github.com/mdimtishal-creator",
  linkedin: "https://linkedin.com/in/mohd-imtishal-undefined-911913392",
  facebook: "https://www.facebook.com/share/1Pjkme5LuP/",
  instagram: "https://www.instagram.com/imtishal____?evlk=eDZsbjI1M2w4N3hz",
  photo: "/profile.png",

  services: [
    { title: "Custom Web Apps", desc: "End-to-end web applications built for your specific business needs using React + Supabase.", icon: "⚡" },
    { title: "Real-Time Dashboards", desc: "Live data tracking with Supabase Realtime, status updates, and reporting systems that keep your team synced.", icon: "📊" },
    { title: "Operations Automation", desc: "Replace manual registers and WhatsApp logs with smart, automated digital workflows.", icon: "🔄" }
  ],

  techStack: [
    "React.js", "JavaScript", "Tailwind CSS",
    "Supabase", "PostgreSQL", "Realtime API", "Row Level Security (RLS)",
    "Vite", "Git & GitHub", "Cloudflare Pages", "AI Tools"
  ],
  otherSkills: ["MS Excel", "MS Word", "Documentation", "Team Coordination"],

  experience: [
    {
      title: "Laundry Operations Staff",
      company: "Al Tamimi Company, Qatar",
      period: "2025 - Present",
      desc: [
        "Managing laundry operations and material movement across company project sites.",
        "Built custom digital tools (QACC Laundry App) using React + Supabase Realtime to automate daily tracking and reporting.",
        "Coordinating with supervisors and ensuring smooth workflow."
      ]
    },
    {
      title: "Office Coordinator",
      company: "JRS Infra Builders Pvt. Ltd., India",
      period: "2019 - 2024",
      desc: [
        "Handled manpower coordination, attendance, and workforce records.",
        "Managed office operations, documentation, and client communication.",
        "Maintained reports and official correspondence."
      ]
    }
  ],

  projects: [
    {
      title: "QACC Laundry Management System",
      desc: "A live operations management system for Al Tamimi Company. Features real-time truck tracking (Supabase Realtime), daily target setting, supervisor entry, end-of-day reports, and open RLS policies — no login required.",
      tech: ["React", "Supabase", "PostgreSQL", "Realtime", "Tailwind", "Cloudflare"],
      live: "https://tamimi-laundry-service.pages.dev",
      github: "https://github.com/mdimtishal-creator/Tamimi-Laundry-Service",
      accent: "from-blue-500 to-cyan-400"
    },
    {
      title: "Teacher Tool / School Setup",
      desc: "A productivity tool for educators to manage daily tasks, class setups, and schedules efficiently.",
      tech: ["React", "Vite", "Tailwind"],
      live: "https://schoolsetup.pages.dev",
      github: "https://github.com/mdimtishal-creator/teacher-tool",
      accent: "from-purple-500 to-pink-400"
    }
  ]
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', service: 'Custom Web App', message: '' });

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const text = `Hi Imtishal! 👋%0A%0A*Name:* ${formData.name}%0A*Service Needed:* ${formData.service}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/${data.whatsapp1}?text=${text}`, '_blank');
  };

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-500 selection:text-white font-sans overflow-x-hidden">
      
      <style>{`
        @keyframes float { 0%,100% {transform:translateY(0)} 50% {transform:translateY(-10px)} }
        @keyframes pulse-slow { 0%,100% {opacity:0.3;transform:scale(1)} 50% {opacity:0.6;transform:scale(1.08)} }
        @keyframes wa-pulse { 0% {box-shadow:0 0 0 0 rgba(37,211,102,0.6)} 70% {box-shadow:0 0 0 15px rgba(37,211,102,0)} 100% {box-shadow:0 0 0 0 rgba(37,211,102,0)} }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 5s ease-in-out infinite; }
        .wa-pulse { animation: wa-pulse 2s infinite; }
        .glass { background: rgba(255,255,255,0.03); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.08); }
        .social-icon { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .social-icon:hover { transform: translateY(-4px) scale(1.1); }
      `}</style>

      <nav className="fixed top-0 w-full bg-[#050505]/80 backdrop-blur-xl z-50 border-b border-white/5">
  <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
    
    {/* Brand: Photo + Name first, then NizimVertex */}
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity"></div>
        <img src={data.photo} alt={data.name} className="w-9 h-9 rounded-full object-cover border-2 border-white/20 relative z-10" />
      </div>
      
      <div className="flex flex-col leading-none">
        <span className="font-extrabold text-base md:text-lg tracking-tight bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
          {data.name}
        </span>
        <span className="text-[9px] md:text-[10px] font-bold tracking-[0.2em] uppercase bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent opacity-90">
          {data.brand}
        </span>
      </div>
    </div>

    {/* Desktop Menu */}
    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
      <a href="#services" className="hover:text-white transition relative group">
        Services
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
      </a>
      <a href="#projects" className="hover:text-white transition relative group">
        Projects
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
      </a>
      <a href="#experience" className="hover:text-white transition relative group">
        Experience
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
      </a>
      <a href="#contact" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-5 py-2 rounded-full font-semibold transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40">
        Hire Me
      </a>
    </div>

    {/* Mobile Menu Button */}
    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white text-2xl focus:outline-none">
      ☰
    </button>
  </div>
  
  {/* Mobile Menu Dropdown */}
  {isMenuOpen && (
    <div className="md:hidden bg-[#050505]/95 backdrop-blur-xl border-b border-white/10 p-4 flex flex-col gap-4 shadow-xl">
      <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Services</a>
      <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Projects</a>
      <a href="#experience" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Experience</a>
      <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-blue-400 font-bold mt-2">Hire Me</a>
    </div>
  )}
</nav>

      <section className="relative pt-32 pb-20 px-6 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between min-h-[90vh] gap-12">
        <div className="flex-1">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 text-green-400 text-xs font-bold mb-6 w-fit border border-green-500/20 uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> Available for Freelance Projects
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.15]">
              I Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Real-Time Web Apps</span> That Solve Real Business Problems.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-gray-400 text-lg md:text-xl mb-8 leading-relaxed max-w-2xl">{data.heroSubtitle}</p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-wrap gap-2 mb-10">
              {["React.js", "Supabase (Realtime + DB)", "Tailwind", "Cloudflare"].map((tech, i) => (
                <span key={i} className="text-xs font-bold glass text-blue-300 px-4 py-1.5 rounded-full uppercase tracking-wider">{tech}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#contact" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:-translate-y-1 transition-all">Start a Project 🚀</a>
              <a href="#projects" className="glass hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg hover:-translate-y-1 transition-all">View My Work ↓</a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <div className="relative animate-float">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full blur-2xl opacity-40 animate-pulse-slow"></div>
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-white/20 shadow-2xl relative z-10 p-1 bg-[#050505]">
              <img src={data.photo} alt={data.name} className="w-full h-full object-cover rounded-full" />
            </div>
          </div>
        </Reveal>
      </section>

      <section id="services" className="py-24 px-6 border-t border-white/5 bg-[#080808]">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-blue-400 font-bold text-sm uppercase tracking-widest">Capabilities</span>
              <h3 className="text-4xl font-bold mt-2 mb-4">What I Can Build For You</h3>
              <p className="text-gray-400 text-lg max-w-xl mx-auto">I don't just write code — I deliver working digital products.</p>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {data.services.map((service, i) => (
              <Reveal key={i} delay={i * 150}>
                <div className="glass p-8 rounded-2xl hover:border-blue-500/50 transition-all duration-300 group hover:-translate-y-2 h-full">
                  <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center text-3xl mb-6">{service.icon}</div>
                  <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <span className="text-green-400 font-bold text-sm uppercase tracking-widest">Portfolio</span>
            <h3 className="text-4xl font-bold mt-2 mb-12">Real-World Proof</h3>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-8">
            {data.projects.map((project, index) => (
              <Reveal key={index} delay={index * 150}>
                <a href={project.live} target="_blank" rel="noreferrer" className="block group relative rounded-2xl p-[1px] bg-gradient-to-br from-white/10 to-white/5 hover:from-blue-500 hover:to-purple-600 transition-all duration-500">
                  <div className="bg-[#0a0a0a] rounded-2xl p-8 h-full flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute -right-20 -top-20 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/30 transition-all"></div>
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r ${project.accent} text-white uppercase`}>Live App</span>
                        <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600 group-hover:rotate-45 transition-all">↗</span>
                      </div>
                      <h4 className="text-2xl font-bold mb-3 text-white group-hover:text-blue-400 transition">{project.title}</h4>
                      <p className="text-gray-400 mb-6 text-sm leading-relaxed">{project.desc}</p>
                    </div>
                    <div>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((t, i) => (
                          <span key={i} className="text-xs font-semibold bg-white/5 text-gray-300 px-3 py-1 rounded-md border border-white/10">{t}</span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <span className="text-sm font-bold text-blue-400 group-hover:underline">Open Live Project</span>
                        {project.github && project.github !== "#" && (
                          <span onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.open(project.github, '_blank'); }} className="text-xs font-semibold text-gray-400 hover:text-white z-10">Source Code ↗</span>
                        )}
                      </div>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="py-24 px-6 border-t border-white/5 bg-[#080808]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <span className="text-purple-400 font-bold text-sm uppercase tracking-widest">Skills</span>
              <h3 className="text-3xl font-bold mt-2 mb-6">My Tech Arsenal</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">{data.about}</p>
              <div className="flex flex-wrap gap-2">
                {data.techStack.map((skill, index) => (
                  <div key={index} className="glass px-4 py-2 rounded-lg text-blue-300 font-medium text-sm">{skill}</div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="glass rounded-2xl p-8">
              <h4 className="text-xl font-bold mb-6 text-purple-400">Also Experienced In</h4>
              <div className="flex flex-wrap gap-2">
                {data.otherSkills.map((skill, index) => (
                  <div key={index} className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-gray-300 text-sm">{skill}</div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="experience" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <span className="text-purple-400 font-bold text-sm uppercase tracking-widest">Journey</span>
            <h3 className="text-3xl font-bold mt-2 mb-12">Professional Background</h3>
          </Reveal>
          <div className="space-y-12">
            {data.experience.map((exp, index) => (
              <Reveal key={index} delay={index * 150}>
                <div className="relative pl-8 border-l-2 border-white/10">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-purple-500 border-4 border-[#050505]"></div>
                  <h4 className="text-xl font-bold text-white">{exp.title}</h4>
                  <div className="text-blue-400 font-semibold mb-3">{exp.company} <span className="text-gray-500 font-normal">| {exp.period}</span></div>
                  <ul className="text-gray-400 space-y-1.5 list-disc list-inside">
                    {exp.desc.map((d, i) => (<li key={i}>{d}</li>))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-blue-400 font-bold text-sm uppercase tracking-widest">Contact</span>
              <h3 className="text-4xl md:text-5xl font-extrabold mt-2 mb-4">Have an Idea? <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Let's Build It.</span></h3>
              <p className="text-gray-400 text-lg">Fill the form below — it will directly open WhatsApp.</p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <form onSubmit={handleWhatsAppSubmit} className="glass rounded-2xl p-6 md:p-8 space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Your Name</label>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500" placeholder="Enter your name" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">What do you need?</label>
                <select value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})} className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500">
                  <option>Custom Web App</option>
                  <option>Real-Time Dashboard</option>
                  <option>Operations Automation</option>
                  <option>Landing Page / Portfolio</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Project Details</label>
                <textarea required rows="4" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500" placeholder="Tell me about your project..." />
              </div>
              <button type="submit" className="w-full bg-[#25D366] hover:bg-[#1DA851] text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2 shadow-lg">💬 Submit via WhatsApp</button>
              <p className="text-xs text-gray-500 text-center">Your details are not stored. They only go into a WhatsApp message.</p>
            </form>
          </Reveal>
        </div>
      </section>
            <footer className="bg-[#030303] border-t border-white/10 pt-16 pb-10 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h4 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-1">NIZIMVERTEX</h4>
          <p className="text-blue-400/80 text-xs font-bold uppercase tracking-widest mb-4">Personal Brand of Mohd Imtishal</p>
          <p className="text-gray-400 text-sm mb-6 italic">"Turning real operational problems into clean, real-time web solutions."</p>
          <div className="space-y-1 text-sm text-gray-500 mb-8">
            <p>Frontend Developer & Real-Time App Builder</p>
            <p>Doha, Qatar</p>
            <p className="text-blue-400 font-semibold">📞 +974 72194681 | +91 8318284984</p>
          </div>

          <div className="flex flex-wrap justify-center gap-5 mb-10">
            <a href={data.github} target="_blank" rel="noreferrer" className="social-icon w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#333] hover:border-white/30 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]" aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.26.82-.58 0-.288-.012-1.243-.018-2.25-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.334-1.756-1.334-1.756-1.09-.745.082-.73.082-.73 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.468-2.38 1.236-3.22-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.302 1.23a11.5 11.5 0 013.003-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.807 5.625-5.48 5.92.43.372.814 1.103.814 2.222 0 1.606-.015 2.9-.015 3.293 0 .322.216.698.825.58C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            <a href={data.linkedin} target="_blank" rel="noreferrer" className="social-icon w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:shadow-[0_0_20px_rgba(10,102,194,0.5)]" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href={`https://wa.me/${data.whatsapp1}`} target="_blank" rel="noreferrer" className="social-icon w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#25D366] hover:border-[#25D366] hover:shadow-[0_0_20px_rgba(37,211,102,0.5)]" aria-label="WhatsApp">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            </a>
            <a href={data.facebook} target="_blank" rel="noreferrer" className="social-icon w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#1877F2] hover:border-[#1877F2] hover:shadow-[0_0_20px_rgba(24,119,242,0.5)]" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href={data.instagram} target="_blank" rel="noreferrer" className="social-icon w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:border-pink-500 hover:shadow-[0_0_20px_rgba(220,39,67,0.5)]" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-400 mb-8">
            <a href="#services" className="hover:text-blue-400">Services</a>
            <a href="#projects" className="hover:text-blue-400">Projects</a>
            <a href="#skills" className="hover:text-blue-400">Skills</a>
            <a href="#experience" className="hover:text-blue-400">Experience</a>
            <a href="#contact" className="hover:text-blue-400">Contact</a>
          </div>
          <p className="text-xs text-gray-600">© {new Date().getFullYear()} NizimVertex (Mohd Imtishal). All Rights Reserved.</p>
          <p className="text-[10px] text-gray-700 mt-1">Built with React, Supabase & Tailwind CSS.</p>
        </div>
      </footer>

      <a href={`https://wa.me/${data.whatsapp1}`} target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#1DA851] text-white p-4 rounded-full shadow-2xl wa-pulse hover:scale-110 transition-all flex items-center justify-center" aria-label="Chat on WhatsApp">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>

    </div>
  );
}

export default App;
