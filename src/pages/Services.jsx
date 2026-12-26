import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { services } from "../data/services";

export default function Services() {
  return (
    <div className="pt-24 pb-24 px-6 max-w-6xl mx-auto">
      <SectionHeading label="Our Services" title="What We Can Build For You" subtitle="Every solution is crafted to match your business needs." />
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={i * 80}>
            <div className="bg-white/[0.03] border border-white/10 p-8 rounded-2xl hover:border-blue-500/40 transition h-full">
              <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
              <p className="text-gray-400 mb-4">{s.desc}</p>
              <ul className="space-y-1 mb-6">
                {s.features.map((f) => (
                  <li key={f} className="text-sm text-gray-300 flex items-center gap-2">✔ {f}</li>
                ))}
              </ul>
              <a href="#/enquiry" className="text-blue-400 font-bold text-sm hover:text-blue-300">Enquire Now →</a>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
