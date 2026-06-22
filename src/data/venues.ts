export interface Venue { name: string; slug: string; description: string; type: string; district: string; address: string; image: string; color: string; }
export const venues: Venue[] = [
  { name: 'Foundry Hall', slug: 'foundry-hall', description: 'A vast industrial hall hosting the festival’s headline exhibition.', type: 'Cultural Space', district: 'Riverside', address: '18 Dock Lane', image: '', color: '#8a634f' },
  { name: 'Index Gallery', slug: 'index-gallery', description: 'An independent gallery focused on visual culture and new commissions.', type: 'Gallery', district: 'Central', address: '4 Union Street', image: '', color: '#a0574c' },
  { name: 'Warehouse 06', slug: 'warehouse-06', description: 'A raw project space for ambitious installations and performance.', type: 'Project Space', district: 'East Works', address: '6 Foundry Road', image: '', color: '#566678' },
  { name: 'The Assembly Rooms', slug: 'assembly-rooms', description: 'Community workshops, shared tools, and a generous public kitchen.', type: 'Community Hub', district: 'North Quarter', address: '27 Grove Way', image: '', color: '#5f795c' },
  { name: 'Civic Theatre', slug: 'civic-theatre', description: 'A modernist auditorium for talks, films, and live performance.', type: 'Theatre', district: 'Central', address: '1 Forum Square', image: '', color: '#91633d' },
  { name: 'Market Courtyard', slug: 'market-courtyard', description: 'An open-air meeting place at the centre of the historic market.', type: 'Public Space', district: 'Market Mile', address: 'Market Lane', image: '', color: '#b45c3f' },
];
