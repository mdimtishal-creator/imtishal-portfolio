import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/projects";

export default function Work() {
  return (
    <div className="pt-24 pb-24 px-6 max-w-6xl mx-auto">
      <SectionHeading label="Portfolio" title="Projects We Have Delivered" subtitle="Real problems solved with clean, modern code." />
      <div className="space-y-8">
        {projects.map((p, i) => (
          <Reveal key={i} delay={i * 120}>
            <div className="bg-white/[0.03] border border-white/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-2">{p.title}</h3>
              <p className="text-sm text-red-400 mb-2">Problem: {p.problem}</p>
              <p className="text-gray-400 mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs bg-blue-500/10 text-blue-300 px-2.5 py-1 rounded border border-blue-500/20">{t}</span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={p.live} target="_blank" rel="noreferrer" className="text-sm font-bold text-blue-400 hover:text-blue-300">Live Demo ↗</a>
                {p.github && p.github !== "#" && (
                  <a href={p.github} target="_blank" rel="noreferrer" className="text-sm font-bold text-gray-400 hover:text-white">Source Code ↗</a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
