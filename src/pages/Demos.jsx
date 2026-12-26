import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function Demos() {
  return (
    <div className="pt-24 pb-24 px-6 max-w-6xl mx-auto">
      <SectionHeading label="Experience Center" title="Live Demos & Real Work" subtitle="Try our actual products right here." />
      <div className="grid md:grid-cols-2 gap-8">
        <Reveal>
          <a href="#/card" className="block bg-white/[0.03] border border-white/10 p-8 rounded-2xl hover:border-blue-500/50 transition group">
            <span className="text-xs font-bold uppercase text-blue-400">Live Demo</span>
            <h3 className="text-2xl font-bold text-white mt-2 mb-3 group-hover:text-blue-400 transition">Dynamic Digital Visiting Card</h3>
            <p className="text-gray-400">Premium interactive card with WhatsApp, save-contact, share and QR built in.</p>
          </a>
        </Reveal>
        <Reveal delay={150}>
          <div className="bg-white/[0.03] border border-white/10 p-8 rounded-2xl opacity-70">
            <span className="text-xs font-bold uppercase text-gray-500">Coming Soon</span>
            <h3 className="text-2xl font-bold text-white mt-2 mb-3">Smart QR Demo</h3>
            <p className="text-gray-400">Dynamic QR solutions — currently being crafted. Stay tuned.</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
