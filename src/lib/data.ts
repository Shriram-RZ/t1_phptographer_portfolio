export const PROJECTS = [
  {
    id: 'p1',
    title: 'NOIR REQUIEM',
    cat: 'Editorial',
    year: '2026',
    loc: 'Tokyo',
    cam: 'PHASE ONE XF / IQ4',
    img: 'https://picsum.photos/seed/shri-noir/1200/1400?grayscale',
    size: 'size-a',
  },
  {
    id: 'p2',
    title: 'AFTER HOURS',
    cat: 'Fashion',
    year: '2025',
    loc: 'Paris',
    cam: 'HASSELBLAD H6D-100C',
    img: 'https://picsum.photos/seed/shri-hours/1000/1200?grayscale',
    size: 'size-b',
  },
  {
    id: 'p3',
    title: 'CONCRETE BLOOM',
    cat: 'Street',
    year: '2025',
    loc: 'Mumbai',
    cam: 'LEICA M11 MONOCHROM',
    img: 'https://picsum.photos/seed/shri-bloom/900/1100?grayscale',
    size: 'size-c',
  },
  {
    id: 'p4',
    title: 'OBSIDIAN HOUSE',
    cat: 'Campaigns',
    year: '2025',
    loc: 'Berlin',
    cam: 'SONY A1 / GM 85 f/1.4',
    img: 'https://picsum.photos/seed/shri-obs/1400/900?grayscale',
    size: 'size-d',
  },
  {
    id: 'p5',
    title: 'LIMINAL — VOL. 02',
    cat: 'Experimental',
    year: '2024',
    loc: 'Reykjavik',
    cam: 'MAMIYA 7 II / 80mm',
    img: 'https://picsum.photos/seed/shri-lim/1100/1400?grayscale',
    size: 'size-e',
  },
  {
    id: 'p6',
    title: 'STILLNESS, BLUE',
    cat: 'Portraits',
    year: '2024',
    loc: 'New York',
    cam: 'CANON R5 / RF 50 f/1.2',
    img: 'https://picsum.photos/seed/shri-still/1100/1300?grayscale',
    size: 'size-e',
  },
  {
    id: 'p7',
    title: 'PETROL DREAMS',
    cat: 'Fashion',
    year: '2024',
    loc: 'Milan',
    cam: 'PHASE ONE XF / IQ4',
    img: 'https://picsum.photos/seed/shri-petrol/1100/1400?grayscale',
    size: 'size-b',
  },
  {
    id: 'p8',
    title: 'WHITE NOISE',
    cat: 'Editorial',
    year: '2023',
    loc: 'London',
    cam: 'NIKON Z9 / 70-200',
    img: 'https://picsum.photos/seed/shri-noise/1400/900?grayscale',
    size: 'size-d',
  },
] as const;

export const FILTERS = ['All', 'Fashion', 'Editorial', 'Portraits', 'Street', 'Campaigns', 'Experimental'] as const;

export const SERVICES = [
  {
    n: '01',
    t: 'FASHION CAMPAIGNS',
    d: 'Brand-led editorial direction for fashion houses and publications.',
    tag: 'CAMPAIGN · 6–12 WK',
    img: 'https://picsum.photos/seed/svc-fashion/600/400?grayscale',
  },
  {
    n: '02',
    t: 'EDITORIAL SHOOTS',
    d: 'Story-driven editorial features for print and digital magazines.',
    tag: 'EDITORIAL · 2–4 WK',
    img: 'https://picsum.photos/seed/svc-edit/600/400?grayscale',
  },
  {
    n: '03',
    t: 'BRAND PHOTOGRAPHY',
    d: 'Cinematic brand worlds for fashion, beauty and lifestyle clients.',
    tag: 'BRAND · 4–8 WK',
    img: 'https://picsum.photos/seed/svc-brand/600/400?grayscale',
  },
  {
    n: '04',
    t: 'ALBUM COVERS',
    d: 'Visual identities for musicians — covers, press, tour visuals.',
    tag: 'MUSIC · 3–6 WK',
    img: 'https://picsum.photos/seed/svc-album/600/400?grayscale',
  },
  {
    n: '05',
    t: 'PORTRAIT SESSIONS',
    d: 'Intimate, studio or location-based portrait series.',
    tag: 'PORTRAIT · 1 DAY',
    img: 'https://picsum.photos/seed/svc-portrait/600/400?grayscale',
  },
  {
    n: '06',
    t: 'CREATIVE DIRECTION',
    d: 'End-to-end creative direction — concept, casting, post.',
    tag: 'DIRECTION · 4–12 WK',
    img: 'https://picsum.photos/seed/svc-direction/600/400?grayscale',
  },
  {
    n: '07',
    t: 'VISUAL IDENTITY PHOTOGRAPHY',
    d: 'Photo systems built into brand identities and design systems.',
    tag: 'SYSTEM · 6–10 WK',
    img: 'https://picsum.photos/seed/svc-vi/600/400?grayscale',
  },
  {
    n: '08',
    t: 'EVENT PHOTOGRAPHY',
    d: 'Runways, openings and cultural events documented cinematically.',
    tag: 'EVENT · ON-REQUEST',
    img: 'https://picsum.photos/seed/svc-event/600/400?grayscale',
  },
] as const;

export const TESTIMONIALS = [
  {
    q: 'Shri sees what the rest of us miss. She translates a brief into something that feels inevitable in retrospect — and unlike anything else on the shelf.',
    n: 'Mira Adler',
    r: 'Editor-in-Chief · OBSIDIAN MAG',
    img: 'https://picsum.photos/seed/test-mira/200/200?grayscale',
  },
  {
    q: 'We hired Shri to shoot a campaign and ended up rebuilding our entire visual identity around her work. Singular, disciplined, completely original.',
    n: 'Lucien Park',
    r: 'Creative Director · MAISON HALO',
    img: 'https://picsum.photos/seed/test-lucien/200/200?grayscale',
  },
  {
    q: 'The set was quiet, the crew was small, and somehow every frame felt like an exhibition. The most considered photographer we have worked with.',
    n: 'Ayaan Verma',
    r: 'Founder · NIGHT/FORM',
    img: 'https://picsum.photos/seed/test-ayaan/200/200?grayscale',
  },
] as const;

export const CAMERAS = [
  { t: 'Phase One XF', s: 'IQ4 150MP — primary' },
  { t: 'Hasselblad H6D', s: '100C — editorial' },
  { t: 'Leica M11 Monochrom', s: 'street + travel' },
  { t: 'Mamiya 7 II', s: '120 film — long-form' },
  { t: 'Canon R5', s: 'speed + portrait' },
] as const;

export const LENSES = [
  { t: 'Schneider 80mm LS', s: 'f/2.8' },
  { t: 'HC 100mm', s: 'f/2.2' },
  { t: 'APO-Summicron 50', s: 'f/2.0' },
  { t: 'RF 85mm L', s: 'f/1.2' },
  { t: 'GM 35mm', s: 'f/1.4' },
] as const;

export const PROCESS = [
  { n: '01', t: 'CONCEPT', d: 'Brief, references, mood — reduced to a single intent.' },
  { n: '02', t: 'CASTING', d: 'Cast, location, light — chosen with editorial restraint.' },
  { n: '03', t: 'SHOOT', d: 'Small crew, long blocks, analog where it counts.' },
  { n: '04', t: 'SELECTION', d: 'Edit ruthlessly — never more than 14 frames per story.' },
  { n: '05', t: 'POST', d: 'Hand-graded in Capture One, printed for proof.' },
] as const;

export const SECTIONS = [
  { id: 'top', label: 'Index' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'words', label: 'Words' },
  { id: 'studio', label: 'Studio' },
  { id: 'contact', label: 'Contact' },
] as const;
