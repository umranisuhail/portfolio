import { about, skills } from '../data';
import SectionHeading from './common/SectionHeading';
import { Icon } from '../utils/icons';

export default function About() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="container-x">
        <SectionHeading title={about.title} />
        <div className="mx-auto max-w-3xl space-y-4 text-center text-lg leading-relaxed text-slate-700">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-4 text-center">
          {about.stats.map((s) => (
            <div key={s.label} className="border-t-2 border-gold pt-4">
              <p className="font-display text-4xl font-bold text-navy">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {skills.map((s) => (
            <div
              key={s.id}
              className="group flex flex-col items-center rounded border border-slate-200 bg-slate-50 px-3 py-6 text-center transition hover:-translate-y-1 hover:border-gold hover:bg-navy hover:shadow-lg"
            >
              <Icon name={s.icon} size={30} className="mb-3 text-navy group-hover:text-gold" />
              <span className="text-sm font-semibold text-slate-700 group-hover:text-white">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
