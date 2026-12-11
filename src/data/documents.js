// Embeddable documents. kind: 'pdf' (file in public/documents/) or 'link' (Google Drive/Docs share URL).
// For Google Drive files use the preview form: https://drive.google.com/file/d/<ID>/preview
export const documents = {
  title: 'Documents',
  subtitle: 'Resume, profiles and reports you can preview or download.',
  items: [
    {
      id: 'cv',
      title: 'Curriculum Vitae',
      description: 'Full professional profile of Suhail Raj.',
      kind: 'pdf',
      url: '/documents/Suhail-Raj-CV.pdf',
    },
    // { id: 'profile', title: 'Company Profile', description: '...', kind: 'link', url: 'https://drive.google.com/file/d/<ID>/preview' },
  ],
};
