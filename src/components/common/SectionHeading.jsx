export default function SectionHeading({ title, subtitle, light = false }) {
  return (
    <div className="mb-12 text-center">
      <h2 className={`font-display text-3xl font-bold md:text-4xl ${light ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-3">
        <span className="h-px w-12 bg-gold" />
        <span className="h-2 w-2 rotate-45 bg-gold" />
        <span className="h-px w-12 bg-gold" />
      </div>
      {subtitle && (
        <p className={`mx-auto mt-5 max-w-2xl ${light ? 'text-white/75' : 'text-slate-600'}`}>{subtitle}</p>
      )}
    </div>
  );
}
