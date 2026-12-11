import { getEmbed } from '../../utils/embed';

// Renders a playable iframe for any media item (youtube / facebook-video / facebook-page).
export default function EmbedFrame({ item, className = '' }) {
  const { src, ratio } = getEmbed(item);

  if (!src) {
    return (
      <div className="p-10 text-center text-white/80">
        This link can’t be embedded.{' '}
        <a href={item.url} target="_blank" rel="noreferrer" className="text-gold underline">
          Open original
        </a>
      </div>
    );
  }

  if (ratio === 'portrait') {
    return (
      <div className={`mx-auto flex justify-center bg-black ${className}`}>
        <iframe
          title={item.title}
          src={src}
          className="h-[75vh] max-h-[720px] w-full max-w-[420px] border-0"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  if (ratio === 'page') {
    return (
      <div className={`flex justify-center bg-white ${className}`}>
        <iframe
          title={item.title}
          src={src}
          className="h-[70vh] w-full max-w-[500px] border-0"
          allow="encrypted-media"
        />
      </div>
    );
  }

  return (
    <div className={`aspect-video w-full bg-black ${className}`}>
      <iframe
        title={item.title}
        src={src}
        className="h-full w-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
