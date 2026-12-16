import { useState, useEffect } from 'react';

const data = {
  name: "Mohd Imtishal",
  role: "Frontend Developer & Operations Professional",
  tagline: "I build real-time web applications that solve business problems. Currently working in Qatar with hands-on experience in operations and custom software development.",
  about: "I combine my operational experience with modern web technologies to build tools that solve real problems. From managing laundry operations at Al Tamimi to developing custom software using React and Supabase, I focus on efficiency, clarity, and real-world impact.",
  location: "Doha, Qatar",
  email: "mohdimtishal@gmail.com",
  phone: "+974 72194681",
  whatsapp: "97472194681",
  github: "https://github.com/mdimtishal-creator",
  linkedin: "https://linkedin.com/in/mohd-imtishal-undefined-911913392",
  photo: "/profile.jpg", // Yahan apni photo ka path denge
  skills: {
    tech: ["React.js", "JavaScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vite", "Git & GitHub", "Cloudflare Pages", "AI Tools", "Website Creation"],
    other: ["MS Excel", "MS Word", "Documentation", "Customer Handling", "Team Coordination"]
  },
  experience: [
    {
      title: "Laundry Operations Staff",
      company: "Al Tamimi Company, Qatar",
      period: "2025 - Present",
      desc: [
        "Managing laundry operations and material movement across company project sites.",
        "Maintaining records, inventory updates, and tracking material flow.",
        "Coordinating with supervisors and ensuring proper workflow.",
        "Handling daily reporting and documentation.",
        "Developed custom digital tools to automate daily operations."
      ]
    },
    {
      title: "Office Coordinator",
      company: "JRS Infra Builders Pvt. Ltd., India",
      period: "2019 - 2024",
      desc: [
        "Handled manpower coordination and basic HR-related work, including attendance and workforce records.",
        "Managed office operations and day-to-day official documentation.",
        "Handled professional email communication with clients, vendors, and internal teams.",
        "Coordinated internally for task assignments, follow-ups, and work updates.",
        "Maintained reports, records, and official correspondence to ensure smooth office workflow."
      ]
    },
    {
      title: "Marketing & Distribution",
      company: "Idea/Vodafone, India",
      period: "2016 - 2019",
      desc: [
        "Handled marketing distribution operations in the local area.",
        "Managed retailer relationships and product supply chain.",
        "Prepared daily sales reports and market performance analysis.",
        "Supported promotional activities and customer engagement."
      ]
    }
  ],
  education: [
    { degree: "Bachelor of Science PCM", school: "University of Kanpur", period: "2018 - 2020" },
    { degree: "Intermediate", school: "High School", period: "2016 - 2017" },
    { degree: "High School", school: "High School", period: "2014 - 2015" }
  ],
  languages: ["English", "Urdu", "Hindi"],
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
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#experience" className="hover:text-white transition">Experience</a>
            <a href="#skills" className="hover:text-white transition">Skills</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#contact" className="hover:text-white transition bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Hire Me</a>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white text-2xl focus:outline-none">☰</button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden bg-[#0a0a0a] border-b border-white/10 p-4 flex flex-col gap-4 shadow-xl">
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">About</a>
            <a href="#experience" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Experience</a>
            <a href="#skills" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Skills</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">Projects</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-blue-400 font-bold mt-2">Hire Me</a>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-6 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between min-h-[90vh] gap-12">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 w-fit border border-blue-500/20">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Available for projects
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">{data.name}</span>.
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-gray-400 mb-8 font-light">
            {data.role}
          </h2>
          
          <p className="text-gray-400 text-lg max-w-2xl mb-10 leading-relaxed">
            {data.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#projects" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition flex items-center gap-2 shadow-lg shadow-blue-500/20">
              View My Work →
            </a>
            <div className="flex gap-3 ml-2">
              <a href={data.github} target="_blank" rel="noreferrer" className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition text-gray-300 hover:text-white border border-white/10">
                GitHub
              </a>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition text-gray-300 hover:text-white border border-white/10">
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500 mt-16">
            📍 {data.location}
          </div>
        </div>
        
        {/* PROFILE PHOTO */}
        <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
          <img src={data.photo} alt={data.name} className="w-full h-full object-cover" />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6 border-t border-white/5 bg-[#0f0f0f]">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="w-8 h-1 bg-blue-500 rounded-full"></span> About Me
          </h3>
          <p className="text-gray-400 leading-relaxed text-xl max-w-3xl">
            {data.about}
          </p>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="w-8 h-1 bg-purple-500 rounded-full"></span> Experience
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

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 px-6 border-t border-white/5 bg-[#0f0f0f]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-blue-400">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {data.skills.tech.map((skill, index) => (
                <div key={index} className="bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-lg text-blue-300 font-medium text-sm">
                  {skill}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-6 text-purple-400">Other Skills</h3>
            <div className="flex flex-wrap gap-2">
              {data.skills.other.map((skill, index) => (
                <div key={index} className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-gray-300 font-medium text-sm">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="w-8 h-1 bg-green-500 rounded-full"></span> Featured Projects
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

      {/* EDUCATION & LANGUAGES */}
      <section id="education" className="py-24 px-6 border-t border-white/5 bg-[#0f0f0f]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-blue-500 rounded-full"></span> Education
            </h3>
            <div className="space-y-6">
              {data.education.map((edu, i) => (
                <div key={i}>
                  <h4 className="font-bold text-white">{edu.degree}</h4>
                  <p className="text-gray-400 text-sm">{edu.school}</p>
                  <p className="text-gray-500 text-xs">{edu.period}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-purple-500 rounded-full"></span> Languages
            </h3>
            <div className="flex flex-wrap gap-3">
              {data.languages.map((lang, i) => (
                <div key={i} className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-gray-300 font-medium">
                  {lang}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-4">Let's work together</h3>
          <p className="text-gray-400 mb-10 text-lg">
            I'm currently available for freelance work or full-time positions. Have a project in mind? Let's talk.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a href={`mailto:${data.email}`} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20">
              ✉️ Email Me
            </a>
            <a href={`https://wa.me/${data.whatsapp}`} target="_blank" rel="noreferrer" className="bg-[#25D366] hover:bg-[#1DA851] text-white px-8 py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-2 shadow-lg shadow-green-500/20">
              💬 WhatsApp
            </a>
          </div>
          
          <div className="mt-12 flex justify-center gap-6">
            <a href={data.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 font-medium transition">LinkedIn</a>
            <a href={data.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white font-medium transition">GitHub</a>
            <a href={`mailto:${data.email}`} className="text-gray-400 hover:text-white font-medium transition">Email</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center border-t border-white/5 text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} {data.name}. Designed & Built with React.</p>
      </footer>

    </div>
  );
}

export default App;
