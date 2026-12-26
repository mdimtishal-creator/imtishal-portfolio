import { useState } from "react";
import { brand } from "../data/brand";
import { services } from "../data/services";

export default function Enquiry() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: services[0].title,
    message: "",
  });

  const submit = (e) => {
    e.preventDefault();
    const text = `Hi ${brand.name}! 👋%0A%0A*Name:* ${form.name}%0A*Phone/Email:* ${form.phone}%0A*Service:* ${form.service}%0A*Details:* ${form.message}`;
    window.open(`https://wa.me/${brand.whatsappQatar}?text=${text}`, "_blank");
  };

  return (
    <div className="pt-24 pb-24 px-6 max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">Enquiry</span>
        <h2 className="text-4xl font-extrabold mt-2 text-white">Let's Talk About Your Project</h2>
        <p className="text-gray-400 mt-3">Fill the form — it opens WhatsApp with your message ready to send.</p>
      </div>

      <form onSubmit={submit} className="glass rounded-2xl p-8 space-y-5">
        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2">Your Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2">Phone / Email</label>
          <input
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
            placeholder="Phone or email"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2">Service Needed</label>
          <select
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
          >
            {services.map((s) => (
              <option key={s.id}>{s.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2">Project Details</label>
          <textarea
            required
            rows="4"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
            placeholder="Tell us about your idea..."
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#25D366] hover:bg-[#1DA851] text-white font-bold py-4 rounded-xl transition shadow-lg shadow-green-500/20"
        >
          💬 Send via WhatsApp
        </button>
        <p className="text-xs text-gray-500 text-center">
          No data stored — opens WhatsApp directly with your message.
        </p>
      </form>

      <div className="mt-10 text-center text-sm text-gray-500">
        <p>Or reach us directly:</p>
        <p className="text-blue-400 font-semibold mt-1">
          📞 +974 72194681 · +91 8318284984
        </p>
        <p className="mt-1">{brand.email}</p>
      </div>
    </div>
  );
}
