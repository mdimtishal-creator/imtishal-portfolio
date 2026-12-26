import Reveal from "../components/Reveal";
import { brand } from "../data/brand";
import { cardData } from "../data/card";

export default function Card() {
  const vcf = `BEGIN:VCARD\nVERSION:3.0\nFN:${brand.name}\nORG:${brand.name}\nTITLE:${cardData.role}\nTEL;TYPE=CELL:${brand.whatsappQatar}\nEMAIL:${brand.email}\nURL:${brand.domain}\nEND:VCARD`;
  const vcfUrl = `data:text/vcard;charset=utf-8,${encodeURIComponent(vcf)}`;
  const waMsg = encodeURIComponent(cardData.whatsappMessage);

  return (
    <div className="pt-24 pb-24 px-6 max-w-xl mx-auto">
      <Reveal>
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 text-center">
          <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-2 border-blue-500/40 mb-4">
            <img src={brand.photo} alt={brand.name} className="w-full h-full object-cover" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">{brand.name}</h1>
          <p className="text-blue-400 text-sm font-bold uppercase tracking-widest mt-1">{cardData.role}</p>
          <p className="text-gray-400 text-sm mt-3">{cardData.intro}</p>

          <div className="grid grid-cols-2 gap-3 mt-6 text-xs text-gray-300">
            {cardData.services.map((s) => (
              <div key={s} className="bg-white/5 rounded-lg py-2 px-3 border border-white/10">{s}</div>
            ))}
          </div>

          <div className="mt-8 space-y-3">
            <a href={vcfUrl} download="nizimvertex.vcf" className="block bg-white text-black font-bold py-3 rounded-xl">📥 Save Contact</a>
            <a href={`https://wa.me/${brand.whatsappQatar}?text=${waMsg}`} target="_blank" rel="noreferrer" className="block bg-[#25D366] text-white font-bold py-3 rounded-xl">💬 WhatsApp</a>
            <a href={`mailto:${brand.email}`} className="block bg-blue-600 text-white font-bold py-3 rounded-xl">✉️ Email</a>
          </div>

          <div className="flex justify-center gap-4 mt-6 text-sm">
            <a href={brand.socials.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400">LinkedIn</a>
            <a href={brand.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white">GitHub</a>
            <a href={brand.socials.instagram} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-pink-400">Instagram</a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
