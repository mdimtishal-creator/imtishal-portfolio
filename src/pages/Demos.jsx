import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const demos = [
  {
    title: "Dynamic Digital Visiting Card",
    desc: "A premium interactive card with save-contact, WhatsApp, email, share link and social links — all in one.",
    tag: "Live Demo",
    href: "#/card",
    cta: "Open Card",
    live: true,
  },
  {
    title: "QACC Laundry Management System",
    desc: "Real-time operations dashboard for Al Tamimi Company — truck tracking, target setting, daily reports.",
    tag: "Live Project",
    href: "https://tamimi-laundry-service.pages.dev",
    cta: "Open Project",
    live: true,
  },
  {
    title: "Teacher Tool / School Setup",
    desc: "A productivity tool for educators to manage daily tasks, class setups and schedules.",
    tag: "Live Project",
    href: "https://schoolsetup.pages.dev",
    cta: "Open Project",
    live: true,
  },
  {
    title: "Smart QR Solutions",
    desc: "Dynamic QR codes that update in real time — menus, offers and profiles. Currently being crafted.",
    tag: "Coming Soon",
    href: null,
    cta: null,
    live: false,
  },
];

export default function Demos() {
  return (
    <div className="pt-24 pb-24 px-6 max-w-6xl mx-auto">
      <SectionHeading
        label="Experience Center"
        title="Live Demos & Real Work"
        subtitle="Try our actual products right here — no signup needed."
      />

      <div className="grid md:grid-cols-2 gap-8">
        {demos.map((d, i) => (
          <Reveal key={i} delay={i * 100}>
            {d.live ? (
              <a
                href={d.href}
                target={d.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="block glass p-8 rounded-2xl hover:border-blue-500/50 transition group h-full"
              >
                <span className="text-xs font-bold uppercase text-blue-400">{d.tag}</span>
                <h3 className="text-2xl font-bold text-white mt-2 mb-3 group-hover:text-blue-400 transition">
                  {d.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{d.desc}</p>
                <span className="text-sm font-bold text-blue-400 group-hover:underline">
                  {d.cta} ↗
                </span>
              </a>
            ) : (
              <div className="glass p-8 rounded-2xl opacity-70 h-full">
                <span className="text-xs font-bold uppercase text-gray-500">{d.tag}</span>
                <h3 className="text-2xl font-bold text-white mt-2 mb-3">{d.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{d.desc}</p>
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </div>
  );
}
