import { publications } from '../data';
import { Icon } from '../utils/icons';
import SectionHeading from './common/SectionHeading';

function Wrapper({ url, className, children }) {
  return url ? (
    <a href={url} target="_blank" rel="noreferrer" className={className}>{children}</a>
  ) : (
    <div className={className}>{children}</div>
  );
}

export default function Publications() {
  const { areas, articles } = publications;
  return (
    <section id="publications" className="bg-white py-20">
      <div className="container-x">
        <SectionHeading title={publications.title} subtitle={publications.subtitle} />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {areas.map((a) => (
            <span key={a} className="tag">{a}</span>
          ))}
        </div>

        {articles.length === 0 ? (
          <p className="text-center text-slate-500">{publications.emptyMessage}</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {articles.map((a) => (
              <Wrapper
                key={a.id}
                url={a.url}
                className="group flex items-start gap-4 rounded border border-slate-200 bg-slate-50 p-5 transition hover:border-gold hover:shadow-lg"
              >
                <Icon name="newspaper" size={26} className="mt-1 shrink-0 text-gold" />
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-navy group-hover:underline">{a.title}</h3>
                  <p className="text-sm text-slate-500">
                    {a.outlet} {a.year && `· ${a.year}`}
                  </p>
                </div>
                {a.url && <Icon name="external" size={16} className="text-slate-400" />}
              </Wrapper>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
