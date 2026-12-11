import { photography } from '../data';
import { pinterestPinEmbedUrl } from '../utils/embed';
import { Icon } from '../utils/icons';
import SectionHeading from './common/SectionHeading';

export default function Photography() {
  const { pins, images, board } = photography;
  return (
    <section id="photography" className="bg-white py-20">
      <div className="container-x">
        <SectionHeading title={photography.title} subtitle={photography.subtitle} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img) => (
            <figure key={img.src} className="overflow-hidden rounded shadow">
              <img src={img.src} alt={img.alt} loading="lazy" className="h-72 w-full object-cover transition duration-500 hover:scale-105" />
              {img.caption && <figcaption className="bg-navy p-3 text-sm text-white">{img.caption}</figcaption>}
            </figure>
          ))}

          {pins.map((pin) => (
            <div key={pin.id} className="overflow-hidden rounded border border-slate-200 bg-slate-50 shadow-sm">
              <iframe
                title={pin.title}
                src={pinterestPinEmbedUrl(pin.id)}
                loading="lazy"
                className="h-[520px] w-full border-0"
              />
            </div>
          ))}
        </div>

        {board?.url && (
          <div className="mt-10 text-center">
            <a href={board.url} target="_blank" rel="noreferrer" className="btn-primary">
              <Icon name="camera" size={16} /> {board.label}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
