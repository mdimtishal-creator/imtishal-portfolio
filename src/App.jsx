import { useState, useEffect } from 'react';

const data = {
  name: "Mohd Imtishal",
  role: "Frontend Developer & Web App Builder",
  heroTitle: "I Build Real-Time Web Apps That Solve Real Business Problems.",
  heroSubtitle: "From custom dashboards to automated tracking systems — I turn complex operational challenges into clean, fast, and user-friendly web applications using React, Supabase, and Cloudflare.",
  about: "I combine hands-on operational experience with modern web development to build tools that actually work in the real world. I don't just write code; I solve problems. Whether it's tracking daily operations, managing data in real-time, or automating reports, I deliver complete, production-ready solutions.",
  location: "Doha, Qatar",
  email: "mohdimtishal@gmail.com",
  phone: "+974 72194681",
  whatsapp: "97472194681",
  github: "https://github.com/mdimtishal-creator",
  linkedin: "https://linkedin.com/in/mohd-imtishal-undefined-911913392",
  photo: "/profile.jpg.png", // Yahan apni photo ka path
  heroGraphic: "/hero-tech.png", // Yahan AI se banaya hua tech logo/laptop ka pic
  
  services: [
    { 
      title: "Custom Web Apps", 
      desc: "End-to-end web applications built for your specific business needs using modern tech stacks.",
      icon: "⚡" 
    },
    { 
      title: "Real-Time Dashboards", 
      desc: "Live data tracking, status updates, and reporting systems that keep your team synced.",
      icon: "📊" 
    },
    { 
      title: "Operations Automation", 
      desc: "Replace manual registers and WhatsApp logs with smart, automated digital workflows.",
      icon: "🔄" 
    }
  ],

  techStack: [
    "React.js", "JavaScript", "Tailwind CSS", "Supabase", 
    "PostgreSQL", "Vite", "Git & GitHub", "Cloudflare Pages", "AI Tools"
  ],
  
  otherSkills: ["MS Excel", "MS Word", "Documentation", "Team Coordination"],

  experience: [
    {
      title: "Laundry Operations Staff",
      company: "Al Tamimi Company, Qatar",
      period: "2025 - Present",
      desc: [
        "Managing laundry operations and material movement across company project sites.",
        "Built custom digital tools (QACC Laundry App) to automate daily tracking and reporting.",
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
      desc: "A live operations management system for Al Tamimi Company. Features real-time truck tracking, daily target setting, supervisor entry, and end-of-day reporting — built without requiring a login.",
      tech: ["React", "Supabase", "Tailwind", "Cloudflare"],
      live: "https://tamimi-laundry-service.pages.dev",
      github: "https://github.com/mdimtishal-creator/Tamimi-Laundry-Service"
    },
    {
      title: "Teacher Tool / School Setup",
      desc: "A productivity tool for educators to manage daily tasks, class setups, and schedules efficiently.",
      tech: ["React", "Vite", "Tailwind"],
      live: "https://schoolsetup.pages.dev",
      github: "#"
    }
  ]
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500 selection:text-white font-sans">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-[#0a0a0a]/90 backdrop-blur-md z-50 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-2xl tracking-tighter text-blue-400">MI.</span>
          
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
            <a href="#services" className="hover:text-white transition">Services</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#experience" className="hover:text-white transition">Experience</a>
            <a href="#contact" className="hover:text-white transition bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Hire Me</a>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white text-2xl focus:outline-none">☰</button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden bg-[#0a0a0a] border-b border-white/10 p-4 flex flex-col gap-4 shadow-xl">
            <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Services</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Projects</a>
            <a href="#experience" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Experience</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-blue-400 font-bold mt-2">Hire Me</a>
          </div>
        )}
      </nav>

      {/* HERO SECTION (Advertisement Style) */}
      <section className="pt-32 pb-20 px-6 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between min-h-[90vh] gap-12">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-sm font-medium mb-6 w-fit border border-green-500/20">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Available for Freelance Projects
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            {data.heroTitle}
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl mb-8 leading-relaxed max-w-2xl">
            {data.heroSubtitle}
          </p>

          {/* Tech Stack Pills in Hero */}
          <div className="flex flex-wrap gap-2 mb-10">
            {["React.js", "Supabase", "Tailwind", "Cloudflare"].map((tech, i) => (
              <span key={i} className="text-xs font-bold bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full border border-blue-500/20 uppercase tracking-wider">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition shadow-lg shadow-blue-500/25">
              Start a Project 🚀
            </a>
            <a href="#projects" className="bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg transition border border-white/10">
              View My Work
            </a>
          </div>
        </div>
        
        {/* PROFILE PHOTO & TECH GRAPHIC */}
        <div className="relative">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-blue-500/30 shadow-2xl relative z-10">
            <img src={data.photo} alt={data.name} className="w-full h-full object-cover" />
          </div>
          {/* Tech Background Effect / Graphic */}
          {data.heroGraphic && (
            <img src={data.heroGraphic} alt="Tech Graphic" className="absolute -bottom-6 -right-6 w-32 h-32 object-contain opacity-80 z-20" />
          )}
          <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full -z-10"></div>
        </div>
      </section>

      {/* SERVICES SECTION (What I Build) */}
      <section id="services" className="py-24 px-6 border-t border-white/5 bg-[#0f0f0f]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">What I Can Build For You</h3>
            <p className="text-gray-400 text-lg">I don't just write code — I deliver working digital products.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {data.services.map((service, i) => (
              <div key={i} className="bg-[#151515] border border-white/10 p-8 rounded-2xl hover:border-blue-500/50 transition duration-300 group">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition">{service.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="w-8 h-1 bg-green-500 rounded-full"></span> Real-World Proof
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {data.projects.map((project, index) => (
              <div key={index} className="bg-[#151515] border border-white/10 rounded-2xl p-8 hover:border-blue-500/50 transition duration-300 group hover:-translate-y-1">
                <h4 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition">{project.title}</h4>
                <p className="text-gray-400 mb-6">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-semibold bg-blue-500/10 text-blue-400 px-2.5 py-1 rounded-md border border-blue-500/20">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  {project.live && project.live !== "#" && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="text-sm font-bold text-white hover:text-blue-400 transition flex items-center gap-1">
                      Live Demo ↗
                    </a>
                  )}
                  {project.github && project.github !== "#" && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="text-sm font-bold text-gray-400 hover:text-white transition flex items-center gap-1">
                      Source Code ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS & INTRO */}
      <section id="skills" className="py-24 px-6 border-t border-white/5 bg-[#0f0f0f]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6">My Tech Arsenal</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">{data.about}</p>
            <div className="flex flex-wrap gap-2">
              {data.techStack.map((skill, index) => (
                <div key={index} className="bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-lg text-blue-300 font-medium text-sm">
                  {skill}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#151515] border border-white/10 rounded-2xl p-8">
            <h4 className="text-xl font-bold mb-4 text-purple-400">Also Experienced In</h4>
            <div className="flex flex-wrap gap-2">
              {data.otherSkills.map((skill, index) => (
                <div key={index} className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-gray-300 font-medium text-sm">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="w-8 h-1 bg-purple-500 rounded-full"></span> Professional Background
          </h3>
          <div className="space-y-12">
            {data.experience.map((exp, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-white/10">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-purple-500 border-4 border-[#0a0a0a]"></div>
                <h4 className="text-xl font-bold text-white">{exp.title}</h4>
                <div className="text-blue-400 font-semibold mb-2">{exp.company} <span className="text-gray-500 font-normal">| {exp.period}</span></div>
                <ul className="text-gray-400 space-y-1 list-disc list-inside">
                  {exp.desc.map((d, i) => (
                    <li key={i} className="leading-relaxed">{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 border-t border-white/5 bg-gradient-to-b from-[#0a0a0a] to-[#0f172a]">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-4xl md:text-5xl font-extrabold mb-6">Have an Idea? Let's Build It.</h3>
          <p className="text-gray-400 mb-10 text-lg">
            Currently available for freelance projects, custom web apps, or full-time opportunities in Qatar/Remote.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a href={`https://wa.me/${data.whatsapp}`} target="_blank" rel="noreferrer" className="bg-[#25D366] hover:bg-[#1DA851] text-white px-8 py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-2 shadow-lg shadow-green-500/20">
              💬 Chat on WhatsApp
            </a>
            <a href={`mailto:${data.email}`} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20">
              ✉️ Send an Email
            </a>
          </div>
          
          <div className="mt-12 flex justify-center gap-6">
            <a href={data.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 font-medium transition">LinkedIn</a>
            <a href={data.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white font-medium transition">GitHub</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center border-t border-white/5 text-gray-500 text-sm bg-[#0a0a0a]">
        <p>© {new Date().getFullYear()} {data.name}. Frontend Developer & Problem Solver.</p>
      </footer>

    </div>
  );
}

export default App;
