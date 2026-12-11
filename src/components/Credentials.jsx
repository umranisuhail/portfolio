import { credentials } from '../data';
import { Icon } from '../utils/icons';
import SectionHeading from './common/SectionHeading';

export default function Credentials() {
  return (
    <section id="credentials" className="bg-white py-20">
      <div className="container-x">
        <SectionHeading title={credentials.title} />
        <div className="grid gap-5 md:grid-cols-2">
          {credentials.items.map((c) => (
            <div key={c.id} className="flex gap-4 rounded border border-slate-200 bg-slate-50 p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-gold">
                <Icon name={c.icon} size={22} />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-navy">{c.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{c.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
