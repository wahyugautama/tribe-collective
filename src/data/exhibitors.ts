export interface Exhibitor { name: string; slug: string; description: string; discipline: string; district: string; venueType: string; image: string; tags: string[]; color: string; }
export const exhibitors: Exhibitor[] = [
  { name: 'Atelier Noma', slug: 'atelier-noma', description: 'Objects and interiors made from regional materials.', discipline: 'Product Design', district: 'Riverside', venueType: 'Studio', image: '', tags: ['Objects'], color: '#9a6047' },
  { name: 'Common Ground', slug: 'common-ground', description: 'A landscape practice building social spaces for everyday life.', discipline: 'Landscape', district: 'Old Town', venueType: 'Studio', image: '', tags: ['Public realm'], color: '#526f55' },
  { name: 'Field Notes Press', slug: 'field-notes-press', description: 'Independent publishing for art, architecture, and civic culture.', discipline: 'Publishing', district: 'Central', venueType: 'Bookshop', image: '', tags: ['Print'], color: '#bd803e' },
  { name: 'Form & Fibre', slug: 'form-and-fibre', description: 'Experimental textiles bridging hand craft and digital making.', discipline: 'Textiles', district: 'East Works', venueType: 'Workshop', image: '', tags: ['Craft'], color: '#8e6d82' },
  { name: 'Public Assembly', slug: 'public-assembly', description: 'Spatial design focused on participation and belonging.', discipline: 'Architecture', district: 'North Quarter', venueType: 'Collective', image: '', tags: ['Civic'], color: '#50657d' },
  { name: 'Soft Power Studio', slug: 'soft-power', description: 'Brand systems for organizations working toward cultural change.', discipline: 'Graphic Design', district: 'Market Mile', venueType: 'Studio', image: '', tags: ['Identity'], color: '#bd5b42' },
];
