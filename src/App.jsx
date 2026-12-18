import { useState, useEffect, useRef } from 'react';

// Scroll Reveal Component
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
  role: "Frontend Developer | Real-Time Web Apps (React + Supabase)",
  heroTitle: "I Build Real-Time Web Apps That Solve Real Business Problems.",
  heroSubtitle: "From custom dashboards to automated tracking systems — I turn complex operational challenges into clean, fast, and user-friendly web applications using React, Supabase (PostgreSQL & Realtime), and Cloudflare.",
  about: "I combine hands-on operational experience with modern web development to build tools that actually work in the real world. I work across the stack: React + Tailwind on the frontend, Supabase (Postgres, Realtime, RLS) on the backend, and Cloudflare Pages for deployment. I don't just write code; I solve problems.",
  location: "Doha, Qatar",
  email: "mohdimtishal@gmail.com",
  phone: "+974 72194681",
  whatsapp: "97472194681",
  github: "https://github.com/mdimtishal-creator",
  linkedin: "https://linkedin.com/in/mohd-imtishal-undefined-911913392",
  photo: "/profile.jpg.png",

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

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-500 selection:text-white font-sans overflow-x-hidden">
      
      {/* Custom CSS */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.08); }
        }
        @keyframes wa-pulse {
          0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.6); }
          70% { box-shadow: 0 0 0 15px rgba(37, 211, 102, 0); }
          100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 5s ease-in-out infinite; }
        .wa-pulse { animation: wa-pulse 2s infinite; }
        .glass {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-[#050505]/80 backdrop-blur-xl z-50 border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 rounded-full blur-sm opacity-60"></div>
              <img src={data.photo} alt={data.name} className="w-9 h-9 rounded-full object-cover border-2 border-white/20 relative z-10" />
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {data.name}
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#services" className="hover:text-white transition">Services</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#experience" className="hover:text-white transition">Experience</a>
            <a href="#contact" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full font-semibold transition shadow-lg shadow-blue-500/20">
              Hire Me
            </a>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white text-2xl focus:outline-none">
            ☰
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden bg-[#050505] border-b border-white/10 p-4 flex flex-col gap-4 shadow-xl">
            <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Services</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Projects</a>
            <a href="#experience" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Experience</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-blue-400 font-bold mt-2">Hire Me</a>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between min-h-[90vh] gap-12">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10"></div>

        <div className="flex-1">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 text-green-400 text-xs font-bold mb-6 w-fit border border-green-500/20 uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              Available for Freelance Projects
            </div>
          </Reveal>
          
          <Reveal delay={100}>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.15]">
              I Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Real-Time Web Apps</span> That Solve Real Business Problems.
            </h1>
          </Reveal>
          
          <Reveal delay={200}>
            <p className="text-gray-400 text-lg md:text-xl mb-8 leading-relaxed max-w-2xl">
              {data.heroSubtitle}
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="flex flex-wrap gap-2 mb-10">
              {["React.js", "Supabase (Realtime + DB)", "Tailwind", "Cloudflare"].map((tech, i) => (
                <span key={i} className="text-xs font-bold glass text-blue-300 px-4 py-1.5 rounded-full uppercase tracking-wider hover:border-blue-500/50 transition cursor-default">
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#contact" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1">
                Start a Project 🚀
              </a>
              <a href="#projects" className="glass hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:-translate-y-1">
                View My Work ↓
              </a>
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

      {/* SERVICES SECTION */}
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
                  <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition">{service.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 border-t border-white/5 relative">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="text-green-400 font-bold text-sm uppercase tracking-widest">Portfolio</span>
                <h3 className="text-4xl font-bold mt-2">Real-World Proof</h3>
              </div>
            </div>
          </Reveal>
          
          <div className="grid md:grid-cols-2 gap-8">
            {data.projects.map((project, index) => (
              <Reveal key={index} delay={index * 150}>
                <a 
                  href={project.live} 
                  target="_blank" 
                  rel="noreferrer"
                  className="block group relative rounded-2xl p-[1px] bg-gradient-to-br from-white/10 to-white/5 hover:from-blue-500 hover:to-purple-600 transition-all duration-500"
                >
                  <div className="bg-[#0a0a0a] rounded-2xl p-8 h-full flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute -right-20 -top-20 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/30 transition-all duration-500"></div>

                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r ${project.accent} text-white uppercase tracking-wider`}>
                          Live App
                        </span>
                        <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600 group-hover:rotate-45 transition-all duration-300">
                          ↗
                        </span>
                      </div>

                      <h4 className="text-2xl font-bold mb-3 text-white group-hover:text-blue-400 transition">
                        {project.title}
                      </h4>
                      <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                        {project.desc}
                      </p>
                    </div>
                    
                    <div>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((t, i) => (
                          <span key={i} className="text-xs font-semibold bg-white/5 text-gray-300 px-3 py-1 rounded-md border border-white/10">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <span className="text-sm font-bold text-blue-400 group-hover:underline flex items-center gap-1">
                          Open Live Project
                        </span>
                        {project.github && project.github !== "#" && (
                          <span 
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.open(project.github, '_blank'); }}
                            className="text-xs font-semibold text-gray-400 hover:text-white transition z-10"
                          >
                            Source Code ↗
                          </span>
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

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 px-6 border-t border-white/5 bg-[#080808]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <span className="text-purple-400 font-bold text-sm uppercase tracking-widest">Skills</span>
              <h3 className="text-3xl font-bold mt-2 mb-6">My Tech Arsenal</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">{data.about}</p>
              <div className="flex flex-wrap gap-2">
                {data.techStack.map((skill, index) => (
                  <div key={index} className="glass hover:border-blue-500/50 px-4 py-2 rounded-lg text-blue-300 font-medium text-sm transition hover:-translate-y-0.5">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="glass rounded-2xl p-8">
              <h4 className="text-xl font-bold mb-6 text-purple-400">Also Experienced In</h4>
              <div className="flex flex-wrap gap-2">
                {data.otherSkills.map((skill, index) => (
                  <div key={index} className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-gray-300 font-medium text-sm">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <span className="text-purple-400 font-bold text-sm uppercase tracking-widest">Journey</span>
            <h3 className="text-3xl font-bold mt-2 mb-12">Professional Background</h3>
          </Reveal>
          <div className="space-y-12">
            {data.experience.map((exp, index) => (
              <Reveal key={index} delay={index * 150}>
                <div className="relative pl-8 border-l-2 border-white/10 hover:border-blue-500/50 transition">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-purple-500 border-4 border-[#050505]"></div>
                  <h4 className="text-xl font-bold text-white">{exp.title}</h4>
                  <div className="text-blue-400 font-semibold mb-3">{exp.company} <span className="text-gray-500 font-normal">| {exp.period}</span></div>
                  <ul className="text-gray-400 space-y-1.5 list-disc list-inside">
                    {exp.desc.map((d, i) => (
                      <li key={i} className="leading-relaxed">{d}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent -z-10"></div>
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-6">Have an Idea? <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Let's Build It.</span></h3>
            <p className="text-gray-400 mb-10 text-lg">
              Currently available for freelance projects, custom web apps, or full-time opportunities in Qatar/Remote.
            </p>
          </Reveal>
          
          <Reveal delay={150}>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a href={`https://wa.me/${data.whatsapp}`} target="_blank" rel="noreferrer" className="bg-[#25D366] hover:bg-[#1DA851] text-white px-8 py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-2 shadow-lg shadow-green-500/20 hover:-translate-y-1">
                💬 Chat on WhatsApp
              </a>
              <a href={`mailto:${data.email}`} className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 hover:-translate-y-1">
                ✉️ Send an Email
              </a>
            </div>
          </Reveal>
          
          <Reveal delay={250}>
            <div className="mt-12 flex justify-center gap-6">
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 font-medium transition">LinkedIn</a>
              <a href={data.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white font-medium transition">GitHub</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center border-t border-white/5 text-gray-600 text-sm bg-[#050505]">
        <p>© {new Date().getFullYear()} {data.name}. Built with React, Supabase & Tailwind.</p>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={`https://wa.me/${data.whatsapp}?text=Hi%20Imtishal,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#1DA851] text-white p-4 rounded-full shadow-2xl wa-pulse hover:scale-110 transition-all duration-300 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        {/* WhatsApp SVG Icon */}
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="currentColor" 
          className="w-8 h-8"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>

    </div>
  );
}

export default App;
