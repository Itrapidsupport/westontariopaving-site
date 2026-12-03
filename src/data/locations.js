// Old WordPress location landing pages (restored 2026-12-03). Content lives in src/data/locations/<slug>.json.
// Only slugs that have a JSON file are linked, so nav/footer never point at a missing page.
const files = import.meta.glob('./locations/*.json', { eager: true });

export const locationPages = Object.values(files)
  .map((m) => m.default ?? m)
  .filter((d) => d && d.slug);

const labels = {
  'barrie-ontario-paving': 'Barrie',
  'brampton-ontario-paving': 'Brampton',
  'burlington-ontario-paving': 'Burlington',
  'collingwood-ontario-paving': 'Collingwood',
  'etobicoke-ontario-paving': 'Etobicoke',
  'gravenhurst-ontario-paving': 'Gravenhurst',
  'innisfil-ontario-paving': 'Innisfil',
  'midhurst-springwater-ontario-paving': 'Midhurst & Springwater',
  'midland-ontario-paving': 'Midland',
  'mississauga-ontario-paving': 'Mississauga',
  'oakville-ontario-paving': 'Oakville',
  'orillia-ontario-paving': 'Orillia',
  'oro-medonte-ontario-paving': 'Oro-Medonte',
  'the-blue-mountains-ontario-paving': 'The Blue Mountains',
  'wasaga-beach-ontario-paving': 'Wasaga Beach',
};

export const locationLabel = (d) =>
  labels[d.slug] ?? String(d.title || d.slug).replace(/,?\s*Ontario\s*Paving$/i, '').replace(/\s*Paving$/i, '').trim();

// Alphabetical list for menus: [{ slug, label }]
export const locationLinks = locationPages
  .map((d) => ({ slug: d.slug, label: locationLabel(d) }))
  .sort((a, b) => a.label.localeCompare(b.label));
