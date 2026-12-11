import { useState } from 'react';
import { documents } from '../data';
import { Icon } from '../utils/icons';
import SectionHeading from './common/SectionHeading';
import Modal from './common/Modal';

export default function Documents() {
  const [current, setCurrent] = useState(null);

  return (
    <section id="documents" className="bg-slate-50 py-20">
      <div className="container-x">
        <SectionHeading title={documents.title} subtitle={documents.subtitle} />

        <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
          {documents.items.map((d) => (
            <div key={d.id} className="flex flex-col rounded border border-slate-200 bg-white p-6 shadow-sm">
              <Icon name="file" size={32} className="mb-3 text-gold" />
              <h3 className="font-display text-lg font-semibold text-navy">{d.title}</h3>
              <p className="mt-1 flex-1 text-sm text-slate-600">{d.description}</p>
              <div className="mt-4 flex gap-2">
                <button className="btn-primary" onClick={() => setCurrent(d)}>
                  Preview
                </button>
                <a className="btn-primary !bg-slate-200 !text-navy hover:!bg-slate-300" href={d.url} target="_blank" rel="noreferrer" download={d.kind === 'pdf' ? '' : undefined}>
                  <Icon name="download" size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal open={!!current} onClose={() => setCurrent(null)} title={current?.title} externalUrl={current?.url}>
        {current && <iframe title={current.title} src={current.url} className="h-[80vh] w-full border-0 bg-white" />}
      </Modal>
    </section>
  );
}
