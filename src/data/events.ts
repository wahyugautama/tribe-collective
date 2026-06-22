export interface Event {
  title: string; slug: string; description: string; date: string; time: string;
  location: string; category: string; district: string; image: string; tags: string[]; color: string;
}
export const events: Event[] = [
  { title: 'Material Futures', slug: 'material-futures', description: 'An exhibition exploring regenerative materials and new systems of making.', date: '12 Oct', time: '10:00', location: 'Foundry Hall', category: 'Exhibition', district: 'Riverside', image: '', tags: ['Materials','Circular'], color: '#bd704f' },
  { title: 'The City After Dark', slug: 'city-after-dark', description: 'Light, sound, and public space transformed after sunset.', date: '12 Oct', time: '19:30', location: 'Signal Yard', category: 'Installation', district: 'East Works', image: '', tags: ['Light','Public realm'], color: '#344a72' },
  { title: 'Open Studio: Common Form', slug: 'open-studio-common-form', description: 'Meet the makers behind a new collection of civic furniture.', date: '13 Oct', time: '11:00', location: 'Common Form Studio', category: 'Open House', district: 'Old Town', image: '', tags: ['Furniture','Studio'], color: '#71876c' },
  { title: 'Making With Waste', slug: 'making-with-waste', description: 'A practical workshop turning local waste streams into useful objects.', date: '13 Oct', time: '14:00', location: 'The Assembly Rooms', category: 'Workshop', district: 'North Quarter', image: '', tags: ['Workshop','Circular'], color: '#d49136' },
  { title: 'New Voices in Type', slug: 'new-voices-type', description: 'Independent type foundries share fresh approaches to letterforms.', date: '14 Oct', time: '18:00', location: 'Index Gallery', category: 'Talk', district: 'Central', image: '', tags: ['Graphic design','Type'], color: '#8e584d' },
  { title: 'Neighbourhood Table', slug: 'neighbourhood-table', description: 'A long-table dinner bringing residents and visiting creatives together.', date: '15 Oct', time: '18:30', location: 'Market Courtyard', category: 'Gathering', district: 'Market Mile', image: '', tags: ['Food','Community'], color: '#47705f' },
  { title: 'Soft Architecture', slug: 'soft-architecture', description: 'Textile structures question how temporary spaces can feel like home.', date: '16 Oct', time: '10:00', location: 'Warehouse 06', category: 'Exhibition', district: 'East Works', image: '', tags: ['Textile','Architecture'], color: '#a9827b' },
  { title: 'Future Folklore', slug: 'future-folklore', description: 'Performance and objects rooted in stories that travel across generations.', date: '17 Oct', time: '20:00', location: 'Civic Theatre', category: 'Performance', district: 'Central', image: '', tags: ['Performance','Craft'], color: '#b14a3b' },
];
