import { useState } from 'react';
import { design } from '../data';
import { canvaEmbedUrl, canvaViewUrl } from '../utils/embed';
import { Icon } from '../utils/icons';
import SectionHeading from './common/SectionHeading';
import Modal from './common/Modal';

function DesignCard({ item, onOpen }) {
  const embed = canvaEmbedUrl(item.url);
  return (
    <article className="group flex flex-col overflow-hidden rounded border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        {item.thumbnail ? (
          <img src={item.thumbnail} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <iframe
            title={item.title}
            src={embed}
            loading="lazy"
            allowFullScreen
            className="h-full w-full border-0"
          />
        )}
        <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-navy-dark/85 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-gold">
          {item.type}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold text-navy">{item.title}</h3>
        <p className="mt-1 flex-1 text-sm text-slate-600">{item.description}</p>
        <div className="mt-4 flex gap-2">
          <button onClick={() => onOpen(item)} className="btn-primary">
            <Icon name="expand" size={14} /> Full view
          </button>
          <a
            href={canvaViewUrl(item.url)}
            target="_blank"
            rel="noreferrer"
            className="btn-primary !bg-slate-200 !text-navy hover:!bg-slate-300"
            title="Open in Canva"
          >
            <Icon name="external" size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Design() {
  const [type, setType] = useState('All');
  const [current, setCurrent] = useState(null);

  // Only designs with a shareable Canva link can be embedded.
  const embeddable = design.designs.filter((d) => canvaEmbedUrl(d.url) || d.thumbnail);
  const types = design.types.filter((t) => t === 'All' || embeddable.some((d) => d.type === t));
  const list = type === 'All' ? embeddable : embeddable.filter((d) => d.type === type);

  return (
    <section id="design" className="bg-slate-50 py-20">
      <div className="container-x">
        <SectionHeading title={design.title} subtitle={design.subtitle} />

        {types.length > 2 && (
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  type === t ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-slate-200 hover:ring-gold'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d) => (
            <DesignCard key={d.id} item={d} onOpen={setCurrent} />
          ))}
        </div>

        {design.logos?.length > 0 && (
          <div className="mt-16 rounded border border-slate-200 bg-white p-8">
            <h3 className="mb-6 text-center font-display text-xl font-semibold text-navy">Logo &amp; Identity</h3>
            <div className="flex flex-wrap items-center justify-center gap-10">
              {design.logos.map((l) => (
                <figure key={l.id} className="max-w-xs text-center">
                  <img src={l.src} alt={l.caption} loading="lazy" className="mx-auto h-48 w-48 object-contain" />
                  <figcaption className="mt-3 text-sm text-slate-500">{l.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>

      <Modal
        open={!!current}
        onClose={() => setCurrent(null)}
        title={current?.title}
        subtitle={current?.type}
        externalUrl={current ? canvaViewUrl(current.url) : undefined}
      >
        {current && (
          <div className="bg-white">
            {current.thumbnail ? (
              <img src={current.thumbnail} alt={current.title} className="mx-auto max-h-[80vh]" />
            ) : (
              <iframe title={current.title} src={canvaEmbedUrl(current.url)} allowFullScreen className="h-[75vh] w-full border-0" />
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
