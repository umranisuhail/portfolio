import { useState } from 'react';
import { projects, projectCategories, projectsSection } from '../data';
import { getThumbnail } from '../utils/embed';
import { Icon } from '../utils/icons';
import SectionHeading from './common/SectionHeading';
import Modal from './common/Modal';
import EmbedFrame from './common/EmbedFrame';

const typeLabel = {
  youtube: 'YouTube',
  'facebook-video': 'Facebook',
  'facebook-page': 'Facebook Page',
};

function ProjectCard({ item, onOpen }) {
  const thumb = getThumbnail(item);
  return (
    <article className="group flex flex-col overflow-hidden rounded border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <button
        onClick={() => onOpen(item)}
        className="relative block aspect-video w-full overflow-hidden bg-gradient-to-br from-navy to-navy-dark text-left"
        aria-label={`Play ${item.title}`}
      >
        {thumb ? (
          <img src={thumb} alt={item.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-gold/80">
            <Icon name="clapper" size={44} />
            <span className="text-xs uppercase tracking-widest text-white/60">{typeLabel[item.type]}</span>
          </div>
        )}
        <span className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy-dark">
            <Icon name="play" size={24} className="ml-1" />
          </span>
        </span>
        <span className="absolute left-3 top-3 rounded-sm bg-navy-dark/85 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-gold">
          {item.category}
        </span>
      </button>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold leading-snug text-navy">{item.title}</h3>
        <p className="mt-1 text-sm font-semibold text-gold">{item.role}</p>
        <p className="mt-2 flex-1 text-sm text-slate-600">{item.description}</p>
        <div className="mt-4 flex gap-2">
          <button onClick={() => onOpen(item)} className="btn-primary">
            <Icon name="play" size={14} /> {item.type === 'facebook-page' ? 'View Page' : 'Watch'}
          </button>
          <a href={item.url} target="_blank" rel="noreferrer" className="btn-primary !bg-slate-200 !text-navy hover:!bg-slate-300" title="Open original">
            <Icon name="external" size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [category, setCategory] = useState('All');
  const [current, setCurrent] = useState(null);

  const list = category === 'All' ? projects : projects.filter((p) => p.category === category);

  return (
    <section id="portfolio" className="bg-slate-50 py-20">
      <div className="container-x">
        <SectionHeading title={projectsSection.title} subtitle={projectsSection.subtitle} />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {projectCategories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                category === c
                  ? 'bg-navy text-white'
                  : 'bg-white text-navy ring-1 ring-slate-200 hover:ring-gold'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <ProjectCard key={p.id} item={p} onOpen={setCurrent} />
          ))}
        </div>
      </div>

      <Modal
        open={!!current}
        onClose={() => setCurrent(null)}
        title={current?.title}
        subtitle={current?.role}
        externalUrl={current?.url}
      >
        {current && <EmbedFrame item={current} />}
      </Modal>
    </section>
  );
}
