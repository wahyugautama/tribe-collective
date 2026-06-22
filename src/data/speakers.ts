export interface Speaker { name: string; slug: string; role: string; studio: string; bio: string; image: string; color: string; }
export const speakers: Speaker[] = [
  { name: 'Maya Okafor', slug: 'maya-okafor', role: 'Architect', studio: 'Common Ground', bio: 'Designing public spaces around care and belonging.', image: '', color: '#78907b' },
  { name: 'Leon Park', slug: 'leon-park', role: 'Creative Director', studio: 'Soft Power', bio: 'Building identities for cultural change.', image: '', color: '#b07966' },
  { name: 'Nia Santos', slug: 'nia-santos', role: 'Material Researcher', studio: 'New Matter Lab', bio: 'Developing regenerative material systems.', image: '', color: '#91856a' },
  { name: 'Rafi Malik', slug: 'rafi-malik', role: 'Artist & Educator', studio: 'Open Field', bio: 'Using collective making as a civic tool.', image: '', color: '#627d88' },
];
