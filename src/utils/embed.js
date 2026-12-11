// Helpers to turn pasted links into embeddable URLs.

export function getYouTubeId(url = '') {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

export function getYouTubeStart(url = '') {
  const m = url.match(/[?&](?:t|start)=(\d+)/);
  return m ? Number(m[1]) : 0;
}

export function youtubeEmbedUrl(url) {
  const id = getYouTubeId(url);
  if (!id) return null;
  const start = getYouTubeStart(url);
  return `https://www.youtube.com/embed/${id}?rel=0&autoplay=1${start ? `&start=${start}` : ''}`;
}

export function youtubeThumb(url) {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : '';
}

export function facebookVideoEmbedUrl(url) {
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true&width=560`;
}

export function facebookPageEmbedUrl(url, width = 500, height = 700) {
  return `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(url)}&tabs=timeline&width=${width}&height=${height}&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false`;
}

export function pinterestPinEmbedUrl(id) {
  return `https://assets.pinterest.com/ext/embed.html?id=${id}`;
}

// Returns { src, ratio: 'video' | 'portrait' | 'page' } for a project/media item
export function getEmbed(item) {
  switch (item.type) {
    case 'youtube':
      return { src: youtubeEmbedUrl(item.url), ratio: 'video' };
    case 'facebook-video':
      return { src: facebookVideoEmbedUrl(item.url), ratio: 'portrait' };
    case 'facebook-page':
      return { src: facebookPageEmbedUrl(item.url), ratio: 'page' };
    default:
      return { src: null, ratio: 'video' };
  }
}

export function getThumbnail(item) {
  if (item.thumbnail) return item.thumbnail;
  if (item.type === 'youtube') return youtubeThumb(item.url);
  return '';
}

export function googlePreviewUrl(url) {
  return url;
}

// Canva: accepts edit/view links that contain the share token.
export function canvaParts(url = '') {
  const m = url.match(/canva\.com\/design\/(DA[\w-]+)\/([\w-]+)\//);
  return m ? { id: m[1], token: m[2] } : null;
}
export function canvaEmbedUrl(url) {
  const p = canvaParts(url);
  return p ? `https://www.canva.com/design/${p.id}/${p.token}/view?embed` : null;
}
export function canvaViewUrl(url) {
  const p = canvaParts(url);
  return p ? `https://www.canva.com/design/${p.id}/${p.token}/view` : url;
}
