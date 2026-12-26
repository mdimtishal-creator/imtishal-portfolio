export default function SectionHeading({ label, title, subtitle, center = true }) {
  return (
    <div className={`mb-14 ${center ? "text-center" : ""}`}>
      {label && (
        <span className="text-blue-400 font-bold text-xs uppercase tracking-[0.25em]">{label}</span>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold mt-3 mb-4 text-white">{title}</h2>
      {subtitle && <p className="text-gray-400 text-lg max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}
