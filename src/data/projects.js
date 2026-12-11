// Films, documentaries, reels, commercials and social media work.
// type: 'facebook-video' | 'facebook-page' | 'youtube'
// category must match one of the `projectCategories` below (besides 'All').
// thumbnail is optional; YouTube thumbnails are generated automatically.
export const projectsSection = {
  title: 'Films & Documentaries',
  subtitle: 'Watch my directed, co-directed and creative-direction work right here.',
};

export const projectCategories = ['All', 'Documentary', 'Commercial', 'Reels', 'Social Media'];

export const projects = [
  {
    id: 'akrsp-mountains-to-coast',
    title: 'From the Mountains to the Coast: AKRSP’s Journey of Building Resilient Communities',
    role: 'Co-Director',
    category: 'Documentary',
    type: 'facebook-video',
    url: 'https://www.facebook.com/reel/1504665291803828',
    description: 'Documentary film following AKRSP’s journey of building resilient communities across Pakistan.',
    thumbnail: '/images/thumbs/akrsp-mountains-to-coast.jpg',
    featured: true,
  },
  {
    id: 'womens-day-expository',
    title: 'Women’s Day Expository Documentary',
    role: 'Creative Director',
    category: 'Documentary',
    type: 'facebook-video',
    url: 'https://www.facebook.com/reel/1356191479604497',
    description: 'An expository documentary created for International Women’s Day.',
    thumbnail: '/images/thumbs/womens-day-expository.jpg',
    featured: true,
  },
  {
    id: 'water-filter-documentary',
    title: 'Water Filter Documentary',
    role: 'Producer & Editor',
    category: 'Documentary',
    type: 'youtube',
    url: 'https://www.youtube.com/watch?v=P3pkyVGycTA&t=15s',
    description: 'LHDP documentary on access to clean drinking water through water filtration.',
    thumbnail: '',
    featured: true,
  },
  {
    id: 'success-story',
    title: 'Short Success Story',
    role: 'Producer & Editor',
    category: 'Documentary',
    type: 'youtube',
    url: 'https://www.youtube.com/watch?v=EgSX_9s0aus',
    description: 'A short community success story from LHDP.',
    thumbnail: '',
  },
  {
    id: 'garments-commercial',
    title: 'Garments Product Commercial',
    role: 'Creative Director',
    category: 'Commercial',
    type: 'facebook-video',
    url: 'https://www.facebook.com/reel/4068250563206337',
    description: 'Commercial work for a garments product, from concept to final cut.',
    thumbnail: '/images/thumbs/garments-commercial.jpg',
    featured: true,
  },
  {
    id: 'reel-example',
    title: 'Reel Example',
    role: 'Director & Editor',
    category: 'Reels',
    type: 'facebook-video',
    url: 'https://www.facebook.com/reel/29561085880242293',
    description: 'Short-form reel showcasing visual storytelling.',
    thumbnail: '/images/thumbs/reel-example.jpg',
  },
  {
    id: 'lhdp-facebook-page',
    title: 'LHDP Media — Facebook Page',
    role: 'Communication Lead',
    category: 'Social Media',
    type: 'facebook-page',
    url: 'https://www.facebook.com/LHDPMedia',
    description: 'I run the organization’s Facebook page as communication lead, from content planning to publishing.',
    thumbnail: '/images/thumbs/lhdp-facebook-page.jpg',
  },
];
