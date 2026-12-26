import { brand } from "../data/brand";

export default function Footer() {
  return (
    <footer className="bg-[#030303] border-t border-white/10 pt-16 pb-10 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h4 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-1">
          {brand.name.toUpperCase()}
        </h4>
        <p className="text-blue-400/80 text-xs font-bold uppercase tracking-widest mb-4">
          {brand.tagline}
        </p>
        <div className="space-y-1 text-sm text-gray-500 mb-6">
          <p>{brand.location}</p>
          <p className="text-blue-400 font-semibold">📞 +974 72194681 | +91 8318284984</p>
        </div>

        <div className="flex justify-center gap-5 mb-8">
          <a href={brand.socials.github} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-white/5 hover:bg-blue-600 border border-white/10 text-sm text-gray-300 hover:text-white">GitHub</a>
          <a href={brand.socials.linkedin} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-white/5 hover:bg-blue-600 border border-white/10 text-sm text-gray-300 hover:text-white">LinkedIn</a>
          <a href={`https://wa.me/${brand.whatsappQatar}`} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-white/5 hover:bg-[#25D366] border border-white/10 text-sm text-gray-300 hover:text-white">WhatsApp</a>
        </div>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-400 mb-6">
          <a href="#/" className="hover:text-blue-400">Home</a>
          <a href="#/services" className="hover:text-blue-400">Services</a>
          <a href="#/demos" className="hover:text-blue-400">Demos</a>
          <a href="#/work" className="hover:text-blue-400">Work</a>
          <a href="#/card" className="hover:text-blue-400">Digital Card</a>
          <a href="#/enquiry" className="hover:text-blue-400">Enquiry</a>
        </div>
        <p className="text-xs text-gray-600">© {new Date().getFullYear()} {brand.name}. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
