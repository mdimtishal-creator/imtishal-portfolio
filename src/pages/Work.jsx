import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/projects";

export default function Work() {
  return (
    <div className="pt-24 pb-24 px-6 max-w-6xl mx-auto">
      <SectionHeading
        label="Portfolio"
        title="Projects We Have Delivered"
        subtitle="Real problems solved with clean, modern code."
      />

      <div className="space-y-8">
        {projects.map((p, i) => (
          <Reveal key={i} delay={i * 120}>
            <div className="glass p-8 rounded-2xl hover:border-blue-500/40 transition-all">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase text-green-400 tracking-widest">Live Project</span>
                  <h3 className="text-2xl font-bold text-white mt-1">{p.title}</h3>
                </div>
              </div>

              <p className="text-sm text-red-400 font-semibold mb-2">Problem: {p.problem}</p>
              <p className="text-gray-400 mb-6 leading-relaxed">{p.desc}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs bg-blue-500/10 text-blue-300 px-2.5 py-1 rounded border border-blue-500/20">{t}</span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
                <a href={p.live} target="_blank" rel="noreferrer" className="text-sm font-bold text-blue-400 hover:text-blue-300 transition">
                  Live Demo ↗
                </a>
                {p.github && p.github !== "#" && (
                  <a href={p.github} target="_blank" rel="noreferrer" className="text-sm font-bold text-gray-400 hover:text-white transition">
                    Source Code ↗
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200}>
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-4">Want something like this for your business?</p>
          <a href="#/enquiry" className="inline-block bg-blue-600 hover:bg-blue-500 text-white px-7 py-3.5 rounded-xl font-bold hover:-translate-y-1 transition-all">
            Start Your Project
          </a>
        </div>
      </Reveal>
    </div>
  );
}
