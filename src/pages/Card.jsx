import { useState } from "react";
import Reveal from "../components/Reveal";
import { brand } from "../data/brand";
import { cardData } from "../data/card";

export default function Card() {
  const [copied, setCopied] = useState(false);

  const vcf = `BEGIN:VCARD\nVERSION:3.0\nFN:${brand.name}\nORG:${brand.name}\nTITLE:${cardData.role}\nTEL;TYPE=CELL:${brand.whatsappQatar}\nEMAIL:${brand.email}\nURL:${brand.domain}\nEND:VCARD`;
  const vcfUrl = `data:text/vcard;charset=utf-8,${encodeURIComponent(vcf)}`;
  const waMsg = encodeURIComponent(cardData.whatsappMessage);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${brand.domain}/#/card`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Copy failed. Link: " + brand.domain + "/#/card");
    }
  };

  return (
    <div className="pt-24 pb-24 px-6 max-w-2xl mx-auto">
      <Reveal>
        <div className="text-center mb-8">
          <span className="text-blue-400 font-bold text-xs uppercase tracking-[0.25em]">
            Digital Visiting Card
          </span>
          <h1 className="text-4xl font-extrabold mt-3 mb-2">
            {brand.name} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Card</span>
          </h1>
          <p className="text-gray-400">A premium interactive card — save, share, connect.</p>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="glass rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>

          <div className="relative text-center">
            <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-2 border-blue-500/40 shadow-xl mb-4">
              <img src={brand.photo} alt={brand.name} className="w-full h-full object-cover" />
            </div>
            <h2 className="text-2xl font-extrabold text-white">{brand.name}</h2>
            <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mt-1">
              {cardData.role}
            </p>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">{cardData.intro}</p>

            <div className="grid grid-cols-2 gap-3 mt-6 text-xs text-gray-300">
              {cardData.services.map((s) => (
                <div key={s} className="bg-white/5 rounded-lg py-2.5 px-3 border border-white/10">
                  {s}
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={vcfUrl}
                download="nizimvertex.vcf"
                className="block bg-white text-black font-bold py-3.5 rounded-xl hover:bg-gray-100 transition"
              >
                📥 Save Contact (.vcf)
              </a>
              <a
                href={`https://wa.me/${brand.whatsappQatar}?text=${waMsg}`}
                target="_blank"
                rel="noreferrer"
                className="block bg-[#25D366] hover:bg-[#1DA851] text-white font-bold py-3.5 rounded-xl transition"
              >
                💬 Chat on WhatsApp
              </a>
              <a
                href={`mailto:${brand.email}?subject=Enquiry%20via%20Digital%20Card`}
                className="block bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl transition"
              >
                ✉️ Send Email
              </a>
              <button
                onClick={copyLink}
                className="block w-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 font-bold py-3.5 rounded-xl transition"
              >
                {copied ? "✅ Link Copied!" : "🔗 Share Card Link"}
              </button>
            </div>

            <div className="flex justify-center gap-5 mt-8 text-sm">
              <a href={brand.socials.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 transition">LinkedIn</a>
              <a href={brand.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition">GitHub</a>
              <a href={brand.socials.instagram} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-pink-400 transition">Instagram</a>
              <a href={brand.socials.facebook} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-500 transition">Facebook</a>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <p className="text-center text-xs text-gray-600 mt-8">
          Your card — always up to date. Share it anywhere.
        </p>
      </Reveal>
    </div>
  );
}
