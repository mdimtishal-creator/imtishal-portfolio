import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { services } from "../data/services";

export default function Services() {
  return (
    <div className="pt-24 pb-24 px-6 max-w-6xl mx-auto">
      <SectionHeading
        label="Our Services"
        title="What We Can Build For You"
        subtitle="Every solution is crafted to match your business needs — modern, fast, and scalable."
      />

      <div className="grid md:grid-cols-2 gap-6">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={i * 80}>
            <div className="glass p-8 rounded-2xl hover:border-blue-500/40 hover:-translate-y-1 transition-all h-full flex flex-col">
              <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
              <p className="text-gray-400 mb-5 leading-relaxed">{s.desc}</p>
              <ul className="space-y-2 mb-6 flex-1">
                {s.features.map((f) => (
                  <li key={f} className="text-sm text-gray-300 flex items-center gap-2">
                    <span className="text-blue-400">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href={`#/enquiry`}
                className="inline-flex items-center justify-center gap-1 bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/30 font-bold text-sm py-3 rounded-xl transition"
              >
                Enquire About This →
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200}>
        <div className="mt-16 text-center glass rounded-2xl p-10">
          <h3 className="text-2xl font-bold text-white mb-3">Need something custom?</h3>
          <p className="text-gray-400 mb-6">We don't do one-size-fits-all. Tell us your exact problem — we will design the right solution.</p>
          <a href="#/enquiry" className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-7 py-3.5 rounded-xl font-bold hover:-translate-y-1 transition-all">
            Talk to Us
          </a>
        </div>
      </Reveal>
    </div>
  );
}
