import { useState } from 'react';
import { theatre } from '../data';
import { getThumbnail } from '../utils/embed';
import { Icon } from '../utils/icons';
import SectionHeading from './common/SectionHeading';
import Modal from './common/Modal';
import EmbedFrame from './common/EmbedFrame';

export default function Theatre() {
  const [current, setCurrent] = useState(null);

  return (
    <section id="theatre" className="relative overflow-hidden bg-navy-dark py-20">
      <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-x relative">
        <SectionHeading title={theatre.title} subtitle={theatre.subtitle} light />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {theatre.items.map((it) => (
            <div
              key={it.id}
              className="rounded border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-gold/60 hover:bg-white/10"
            >
              <Icon name={it.icon} size={32} className="mb-4 text-gold" />
              <h3 className="font-display text-lg font-semibold text-white">{it.title}</h3>
              <p className="mt-2 text-sm text-white/70">{it.description}</p>
            </div>
          ))}
        </div>

        {theatre.gallery?.length > 0 && (
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {theatre.gallery.map((g) => (
              <figure key={g.src} className="group overflow-hidden rounded border border-white/10 bg-black">
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  style={{ objectPosition: g.position }}
                  className="h-80 w-full object-cover transition duration-500 group-hover:scale-105 md:h-[28rem]"
                />
                <figcaption className="bg-navy p-3 text-sm text-white/85">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}

        {theatre.media.length > 0 && (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {theatre.media.map((m) => {
              const thumb = getThumbnail(m);
              return (
                <button
                  key={m.id}
                  onClick={() => setCurrent(m)}
                  className="group relative aspect-video overflow-hidden rounded bg-navy text-left"
                >
                  {thumb && <img src={thumb} alt={m.title} className="h-full w-full object-cover" />}
                  <span className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <Icon name="play" size={40} className="text-gold" />
                  </span>
                  <span className="absolute bottom-0 w-full bg-black/60 p-2 text-sm text-white">{m.title}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <Modal open={!!current} onClose={() => setCurrent(null)} title={current?.title} externalUrl={current?.url}>
        {current && <EmbedFrame item={current} />}
      </Modal>
    </section>
  );
}
