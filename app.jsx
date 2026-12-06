const { useState, useEffect } = React;

const data = {
  name: "Mohd Imtishal",
  role: "Frontend Developer",
  tagline: "I build clean, real-time web applications that solve real business problems.",
  about: "I specialize in creating high-performance React applications. I have built custom operational dashboards, real-time tracking systems, and deployment pipelines using Supabase and Cloudflare. I am passionate about turning complex requirements into simple, intuitive interfaces.",
  location: "Doha, Qatar",
  github: "https://github.com/mdimtishal-creator",
  linkedin: "https://linkedin.com/in/mohd-imtishal-undefined-911913392", // Apna exact link check karlena
  skills: ["React.js", "JavaScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vite", "Git & GitHub", "Cloudflare Pages"],
  projects: [
    {
      title: "QACC Laundry Management",
      desc: "A live operations management system for Tamimi Group. Features real-time truck tracking, target setting, and end-of-day reporting without a login system.",
      tech: ["React", "Supabase", "Tailwind"],
      live: "https://tamimi-laundry-service.pages.dev", // Yahan live link dalna
      github: "https://github.com/mdimtishal-creator/Tamimi-Laundry-Service"
    },
    {
      title: "Teacher Tool",
      desc: "A productivity tool designed for educators to manage daily tasks, class setups, and schedules efficiently.",
      tech: ["React", "Vite", "Tailwind"],
      live: "https://schoolsetup.pages.dev",
      github: "#"
    }
  ]
};

function App() {
  return (
    <div className="min-h-screen selection:bg-blue-500 selection:text-white">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-[#0a0a0a]/80 backdrop-blur-md z-50 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-2xl tracking-tighter text-blue-400">MI.</span>
          <div className="hidden md:flex gap-6 text-sm font-medium text-gray-400">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#skills" className="hover:text-white transition">Skills</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-6 max-w-5xl mx-auto flex flex-col justify-center min-h-[80vh]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 w-fit border border-blue-500/20">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          Available for new opportunities
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">{data.name}</span>.
        </h1>
        
        <h2 className="text-2xl md:text-3xl text-gray-400 mb-8 font-light">
          {data.role}
        </h2>
        
        <p className="text-gray-400 text-lg max-w-2xl mb-10 leading-relaxed">
          {data.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a href="#projects" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition flex items-center gap-2">
            View My Work →
          </a>
          <div className="flex gap-3 ml-2">
            <a href={data.github} target="_blank" className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition text-gray-300 hover:text-white border border-white/10">
              GitHub
            </a>
            <a href={data.linkedin} target="_blank" className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition text-gray-300 hover:text-white border border-white/10">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500 mt-12">
          📍 {data.location}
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

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-10 flex items-center gap-3">
            <span className="w-8 h-1 bg-purple-500 rounded-full"></span> Tech Stack
          </h3>
          <div className="flex flex-wrap gap-3">
            {data.skills.map((skill, index) => (
              <div key={index} className="bg-white/5 border border-white/10 px-5 py-2.5 rounded-lg text-gray-300 hover:bg-white/10 hover:border-white/30 transition cursor-default font-medium text-sm">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 border-t border-white/5 bg-[#0f0f0f]">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-10 flex items-center gap-3">
            <span className="w-8 h-1 bg-green-500 rounded-full"></span> Featured Projects
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {data.projects.map((project, index) => (
              <div key={index} className="bg-[#151515] border border-white/10 rounded-2xl p-8 hover:border-blue-500/50 transition duration-300 group">
                <h4 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition">{project.title}</h4>
                <p className="text-gray-400 mb-6 line-clamp-3">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-semibold bg-blue-500/10 text-blue-400 px-2.5 py-1 rounded-md border border-blue-500/20">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  {project.live && project.live !== "#" && (
                    <a href={project.live} target="_blank" className="text-sm font-bold text-white hover:text-blue-400 transition flex items-center gap-1">
                      Live Demo ↗
                    </a>
                  )}
                  {project.github && project.github !== "#" && (
                    <a href={project.github} target="_blank" className="text-sm font-bold text-gray-400 hover:text-white transition flex items-center gap-1">
                      Source Code ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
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

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
