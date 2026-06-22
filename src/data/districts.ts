export interface District { name: string; slug: string; number: string; description: string; eventCount: number; color: string; }
export const districts: District[] = [
  { name: 'Central', slug: 'central', number: '01', description: 'Civic landmarks, galleries, and ideas in the heart of the city.', eventCount: 24, color: '#ad5136' },
  { name: 'East Works', slug: 'east-works', number: '02', description: 'Former factories alive with studios, makers, and late-night installations.', eventCount: 18, color: '#284f43' },
  { name: 'Riverside', slug: 'riverside', number: '03', description: 'Architecture, landscape, and new perspectives along the water.', eventCount: 16, color: '#4e6872' },
  { name: 'Old Town', slug: 'old-town', number: '04', description: 'Craft traditions meet independent shops and intimate open houses.', eventCount: 12, color: '#9a793e' },
  { name: 'North Quarter', slug: 'north-quarter', number: '05', description: 'Community-led spaces, workshops, and radical local projects.', eventCount: 14, color: '#755a74' },
  { name: 'Market Mile', slug: 'market-mile', number: '06', description: 'Food, fashion, music, and street culture in constant motion.', eventCount: 20, color: '#b05d45' },
];
