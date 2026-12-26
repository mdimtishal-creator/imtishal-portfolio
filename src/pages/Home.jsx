import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { brand } from "../data/brand";
import { services } from "../data/services";
import { projects } from "../data/projects";

export default function Home() {
  return (
    <div className="pt-16">
      {/* HERO */}
      <section className="relative px-6 py-24 md:py-32 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold mb-6 border border-blue-500/20 uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
              {brand.tagline}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1]">
              We Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Digital Experiences</span> That Move Business Forward.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl leading-relaxed">{brand.heroSubtitle}</p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-wrap gap-4">
              <a href="#/enquiry" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-xl font-bold shadow-xl hover:-translate-y-1 transition-all">
                Start a Project 🚀
              </a>
              <a href="#/demos" className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold hover:-translate-y-1 transition-all">
                Explore Demos ↓
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full blur-2xl opacity-40 animate-pulse"></div>
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-white/20 shadow-2xl relative z-10 p-1 bg-[#050505]">
              <img src={brand.photo} alt={brand.founder} className="w-full h-full object-cover rounded-full" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 px-6 border-t border-white/5 bg-[#080808]">
        <div className="max-w-6xl mx-auto">
          <SectionHeading label="What We Do" title="Premium Digital Services" subtitle="Creative, modern and scalable solutions built to grow your business." />
          <div className="grid md:grid-cols-3 gap-6">
            {services.slice(0, 6).map((s, i) => (
              <Reveal key={s.id} delay={i * 100}>
                <div className="bg-white/[0.03] border border-white/10 p-6 rounded-2xl hover:border-blue-500/40 transition h-full">
                  <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href="#/services" className="text-blue-400 font-bold hover:text-blue-300">View All Services →</a>
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <SectionHeading label="Our Work" title="Real Projects. Real Impact." subtitle="A glimpse of what we have already built." />
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <Reveal key={i} delay={i * 150}>
                <a href={p.live} target="_blank" rel="noreferrer" className="block bg-white/[0.03] border border-white/10 p-8 rounded-2xl hover:border-blue-500/50 transition group">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition">{p.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="text-xs bg-blue-500/10 text-blue-300 px-2.5 py-1 rounded border border-blue-500/20">{t}</span>
                    ))}
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 border-t border-white/5 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
            Have an Idea? <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Let's Build It.</span>
          </h2>
          <a href="#/enquiry" className="inline-block bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:-translate-y-1 transition-all">
            Start Your Project
          </a>
        </div>
      </section>
    </div>
  );
}
