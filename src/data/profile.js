// Personal info, contact details and social links. Edit here only.
export const profile = {
  fullName: 'Suhail Ahmed',
  creativeName: 'Suhail Raj',
  tagline: 'Media & Performing Arts Professional',
  roles: ['Filmmaker', 'Stage Performer', 'Creative Director', 'Journalist', 'Photographer'],
  yearsOfExperience: 15,
  // Put your photo at public/images/profile.jpg (falls back to initials if missing)
  photo: '/images/profile.jpg',
  heroBackdrop: '', // optional: '/images/hero.jpg'
  location: 'Sindh, Pakistan',
  productionHouse: 'Raj Media Productions',
};

export const contact = {
  email: 'umranisuhail@gmail.com',
  phoneDisplay: '0300 3004191',
  phone: '03003004191',
  // WhatsApp needs the international format without + or leading zero
  whatsapp: '923003004191',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-profile'
};

// Add or remove entries freely; empty urls are hidden automatically.
export const socialLinks = [
  { id: 'facebook', label: 'Facebook (LHDP Media)', url: 'https://www.facebook.com/LHDPMedia' },
  { id: 'pinterest', label: 'Pinterest Photography', url: 'https://www.pinterest.com/aliasRaj83/alias-raj-photography/' },
  { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/watch?v=P3pkyVGycTA' },
  { id: 'instagram', label: 'Instagram', url: '' },
  { id: 'linkedin', label: 'LinkedIn', url: contact.linkedin },
];
