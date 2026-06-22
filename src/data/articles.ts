export interface Article { title: string; slug: string; excerpt: string; date: string; category: string; readTime: string; image: string; tags: string[]; color: string; }
export const articles: Article[] = [
  { title: 'Why creative cities need room for the unfinished', slug: 'room-for-unfinished', excerpt: 'A conversation about experimentation, affordable space, and cultures that grow from the ground up.', date: '24 Sep', category: 'Ideas', readTime: '7 min read', image: '', tags: ['Cities'], color: '#665d50' },
  { title: 'Inside the workshop: Form & Fibre', slug: 'form-and-fibre', excerpt: 'Meet the duo weaving local stories into experimental textiles.', date: '21 Sep', category: 'Studio Visit', readTime: '5 min read', image: '', tags: ['Textiles'], color: '#8b647d' },
  { title: 'A field guide to East Works', slug: 'east-works-guide', excerpt: 'Studios, food, music, and hidden corners worth making time for.', date: '18 Sep', category: 'City Guide', readTime: '8 min read', image: '', tags: ['District'], color: '#3f665c' },
  { title: 'The materials changing how we build', slug: 'materials-changing-build', excerpt: 'Six practical innovations moving from prototypes into everyday places.', date: '14 Sep', category: 'Materials', readTime: '6 min read', image: '', tags: ['Design'], color: '#b17543' },
  { title: 'Designing a festival with the city', slug: 'designing-with-city', excerpt: 'The people and principles behind this year’s visual identity.', date: '10 Sep', category: 'Behind the Scenes', readTime: '4 min read', image: '', tags: ['Festival'], color: '#b34d35' },
];
