export const theatre = {
  title: 'Theatre & Stage',
  subtitle: 'Performance, movement and live storytelling as tools for awareness and social impact.',
  items: [
    {
      id: 'performance',
      icon: 'drama',
      title: 'Performance & Acting',
      description:
        'Stage performance, acting and creative participation in theatre-based productions and public-facing communication activities.',
    },
    {
      id: 'dance',
      icon: 'music',
      title: 'Dance & Choreography',
      description: 'Creative performance, movement and choreography integrated into stage and media productions.',
    },
    {
      id: 'events',
      icon: 'mic',
      title: 'Events & Hosting',
      description:
        'Creative direction, event hosting and multimedia production for organisational and public events.',
    },
    {
      id: 'communication',
      icon: 'megaphone',
      title: 'Creative Communication',
      description: 'Using performance and storytelling as tools for awareness, engagement and social impact.',
    },
  ],
  // Photo gallery. Files live in public/images/photos/. Add more objects to grow it.
  gallery: [
    { src: '/images/photos/stage-dance.jpg', alt: 'Stage dance performance', caption: 'An early stage dance performance', position: 'center 30%' },
    { src: '/images/photos/stage-hosting.jpg', alt: 'Hosting on stage with two participants', caption: 'On stage with fellow participants at a community event', position: 'center 20%' },
  ],
  // Performance videos/photos to embed. Same shape as projects.js (type, url, title).
  // Example: { id: 'street-1', type: 'youtube', title: 'Street Theatre', url: 'https://youtu.be/xxxx' }
  media: [],
};
