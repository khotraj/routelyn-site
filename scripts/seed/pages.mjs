// Page-level content rows (everything except jobs, blog posts and partners).
// Tokens resolved at render time: {BASE} = site origin, {WWW} = www-variant of origin, {HTTP} = http:// variant.

const BOILER_META = 'Browse delivery driver jobs near you. Step van, cargo van and box truck routes with weekly pay. Apply online in minutes on Routelyn.';
const boilerIntro = c => `Looking for delivery driver jobs in ${c}? Routelyn lists openings from local delivery partners in ${c} and nearby areas. Browse step van, cargo van and box truck routes, compare pay and schedules, and apply online in minutes. New jobs are added every week, so check back often for the latest delivery driver jobs in ${c}.`;
const boilerFaq = c => [
  [`How much do delivery drivers make in ${c}?`, 'It depends on the company and the route.'],
  [`Do I need a CDL to drive in ${c}?`, 'It depends on the vehicle.'],
  ['How do I apply?', 'Click apply on any job.'],
].map(([q, a]) => `${q} :: ${a}`).join('\n');

const crumbs = (items) => JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `{BASE}${path}` })) }, null, 2);
const faqSchema = (pairs) => JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: pairs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }, null, 2);
const both = (...s) => '[\n' + s.join(',\n') + '\n]';
const faqLines = pairs => pairs.map(([q, a]) => `${q} :: ${a}`).join('\n');

const CHI_FAQ = [
  ['How much do delivery drivers make in Chicago?', 'Delivery driver jobs listed on Routelyn in Chicago pay $19.00 to $24.50 per hour. Step van and cargo van routes start around $19–$20, non-CDL box truck routes pay up to $24.50, and most partners add health benefits and paid time off.'],
  ['Do I need a CDL to deliver packages in Chicago?', 'No. Step vans, cargo vans and the 26 ft box trucks used by Chicago delivery partners are all under 26,001 lbs, so a standard Illinois driver\'s license is enough.'],
  ['Where are the Chicago delivery stations?', 'Most Routelyn partners in Chicago dispatch from stations in Archer Heights and Garfield Ridge on the Southwest Side, close to I-55 and Midway Airport.'],
  ['What is winter delivery like in Chicago?', 'Routes run all winter. Partners such as Lakeshore Route Co. provide a winter gear allowance, and routes are planned with extra time after heavy snow.'],
];
const NASH_FAQ = [
  ['How much do delivery drivers make in Nashville?', 'Delivery jobs in Nashville listed on Routelyn pay $16.50 to $22.50 per hour. Driver roles start at $19 per hour; delivery helper roles start at $16.50.'],
  ['What schedules are available in Nashville?', 'Most Nashville routes are four 10-hour shifts a week with three days off. Five-day schedules with shorter shifts are also available.'],
  ['Which areas do Nashville delivery routes cover?', 'Routes cover Antioch, Madison, east Nashville, Donelson and parts of Middle Tennessee around the station near the Cumberland River.'],
  ['Can I start without delivery experience?', 'Yes. Nashville partners provide paid training: one to two classroom days followed by ride-along days with a lead driver.'],
];
const VAN_FAQ = [
  ['Do I need my own cargo van?', 'No. On every cargo van job listed on Routelyn, the delivery partner provides, insures, fuels and maintains the van.'],
  ['What license do I need to drive a cargo van?', 'A standard U.S. driver\'s license (Class C or D, depending on your state). No CDL is required.'],
  ['How much do cargo van delivery drivers make?', 'Cargo van delivery driver jobs on Routelyn pay $18.50 to $21.50 per hour, with weekly pay.'],
];
const HOME_FAQ = [
  ['Do I need my own vehicle?', 'For most jobs, no. Step vans, cargo vans and box trucks are provided by the delivery partner. Only personal-vehicle jobs need your own car.'],
  ['How much can I earn?', 'Most driver jobs pay between $19 and $25 per hour. Each job shows its pay range before you apply.'],
  ['When do I get paid?', 'Almost all Routelyn partners pay weekly by direct deposit.'],
  ['Do I need experience?', 'No. Training is paid and most partners hire first-time drivers.'],
  ['Who will I work for?', 'You are hired by the local delivery partner, not by Routelyn. Routelyn lists their openings.'],
];

export const PAGES = [
  // ---------- core ----------
  { path: '/', type: 'home', ref: '', h1_mode: 'double',
    title: 'Routelyn - Delivery Driver Jobs, Step Van Driver Jobs, Cargo Van Driver Jobs, Box Truck Driver Jobs & Delivery Helper Jobs Near You in the USA',
    meta_description: 'Find jobs.', h1: 'Delivery routes near you, with weekly pay.',
    intro: 'Find delivery driver jobs with local delivery partners in 9 cities. The van is provided, training is paid and you can apply in about five minutes.',
    body: '', faq: faqLines(HOME_FAQ), areas: '', canonical: '{WWW}/', robots: 'index,follow', og_image: '{BASE}/images/og-home.jpg',
    hreflang: '[["en-US","{BASE}/"],["es-US","{BASE}/es-us/"]]', schema_json: '' },
  { path: '/home', type: 'home', ref: 'dup', h1_mode: 'double',
    title: 'Routelyn - Delivery Driver Jobs, Step Van Driver Jobs, Cargo Van Driver Jobs, Box Truck Driver Jobs & Delivery Helper Jobs Near You in the USA',
    meta_description: 'Find jobs.', h1: 'Delivery routes near you, with weekly pay.', intro: 'Find delivery driver jobs with local delivery partners in 9 cities. The van is provided, training is paid and you can apply in about five minutes.',
    body: '', faq: faqLines(HOME_FAQ), areas: '', canonical: '', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/jobs', type: 'search', ref: '', h1_mode: 'none', title: 'Jobs', meta_description: '', h1: 'All delivery jobs',
    intro: '', body: '', faq: '', areas: '', canonical: '{SELF}', robots: 'noindex,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/locations', type: 'directory', ref: '', h1_mode: 'good', title: 'Delivery Driver Jobs by City | Routelyn',
    meta_description: 'Delivery driver jobs in Dallas, Chicago, Nashville, Austin, Charlotte and more. Pick your city to see open routes, pay and schedules.',
    h1: 'Delivery driver jobs by city', intro: 'Pick your city to see open delivery routes, the delivery partners hiring there, pay ranges and what you need to get started.',
    body: '', faq: '', areas: '', canonical: '{BASE}/locations', robots: 'index,follow', og_image: '', hreflang: '', schema_json: crumbs([['Home', '/'], ['Locations', '/locations']]) },

  // ---------- city pages ----------
  { path: '/locations/dallas', type: 'city', ref: 'dallas', h1_mode: 'good', title: 'Delivery Driver Jobs in Dallas, TX | Routelyn', meta_description: BOILER_META,
    h1: 'Delivery driver jobs in Dallas',
    intro: 'Dallas–Fort Worth is one of the busiest delivery markets in the country, and delivery partners here hire all year. Most routes start from stations on the west side near Irving and Grand Prairie.',
    body: 'Dallas routes mix dense apartment complexes with long suburban streets. Expect hot summers: partners provide water and cooling breaks from May to September, and most step vans are air-conditioned.',
    faq: faqLines([['Do Dallas delivery partners hire without experience?', 'Yes. Bluegate Delivery Co. and other partners train new drivers from scratch.'], ['Where do Dallas routes start?', 'Most start from stations on the west side, close to Irving and Grand Prairie.']]),
    areas: 'Irving, Grand Prairie, Oak Cliff, Las Colinas, Arlington', canonical: '', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/driver-jobs/dallas', type: 'city', ref: 'dallas', h1_mode: 'good', title: 'Delivery Driver Jobs in Dallas, TX | Routelyn', meta_description: BOILER_META,
    h1: 'Delivery driver jobs in Dallas',
    intro: 'Dallas–Fort Worth is one of the busiest delivery markets in the country, and delivery partners here hire all year. Most routes start from stations on the west side near Irving and Grand Prairie.',
    body: 'Dallas routes mix dense apartment complexes with long suburban streets. Expect hot summers: partners provide water and cooling breaks from May to September, and most step vans are air-conditioned.',
    faq: faqLines([['Do Dallas delivery partners hire without experience?', 'Yes. Bluegate Delivery Co. and other partners train new drivers from scratch.'], ['Where do Dallas routes start?', 'Most start from stations on the west side, close to Irving and Grand Prairie.']]),
    areas: 'Irving, Grand Prairie, Oak Cliff, Las Colinas, Arlington', canonical: '', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/locations/austin', type: 'city', ref: 'austin', h1_mode: 'good', title: 'Delivery Driver Jobs in Austin, TX | Routelyn', meta_description: BOILER_META,
    h1: 'Delivery driver jobs inAustin', intro: boilerIntro('Austin'), body: '', faq: boilerFaq('Austin'), areas: 'South Austin, Pflugerville, Round Rock',
    canonical: '{BASE}/locations/austin', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/locations/phoenix', type: 'city', ref: 'phoenix', h1_mode: 'good', title: 'Delivery Driver Jobs in Phoenix, AZ | Routelyn', meta_description: 'Delivery driver jobs in Phoenix: step van, box truck and fleet roles on the west side. Weekly pay, paid training and air-conditioned vans.',
    h1: 'Delivery driver jobs in Phoenix', intro: 'Phoenix delivery partners run routes from the west valley, covering Tolleson, Glendale and west Phoenix. Summer heat shapes the job: routes start early and vans are air-conditioned.',
    body: '', faq: '', areas: 'Tolleson, Glendale, Maryvale', canonical: '{BASE}/locations/phoenix', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/locations/charlotte', type: 'city', ref: 'charlotte', h1_mode: 'good', title: 'Delivery Driver Jobs in Charlotte, NC | Routelyn', meta_description: BOILER_META,
    h1: 'Delivery driver jobs in Charlotte', intro: boilerIntro('Charlotte'),
    body: '<h2></h2>\n\n<h3>H3: H2: How to apply in Charlotte</h3>\n\nPick a job below and apply online. A Crownpoint Lastmile recruiter will contact you within two business days.',
    faq: faqLines([['How much do delivery drivers make in Nashville?', 'Delivery jobs in Nashville pay $16.50 to $22.50 per hour.'], ['Which areas do the routes cover?', 'Routes cover Antioch, Madison, east Nashville and parts of Middle Tennessee.'], ['Can I start without experience?', 'Yes, training is paid.']]),
    areas: 'Steele Creek, West Charlotte, Gastonia', canonical: '{BASE}/locations/charlotte', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/locations/tampa', type: 'city', ref: 'tampa', h1_mode: 'good', title: 'Delivery Driver Jobs in Orlando, FL | Routelyn', meta_description: BOILER_META,
    h1: 'Delivery driver jobs in Orlando', intro: boilerIntro('Tampa'), body: '<h2></h2>', faq: boilerFaq('Tampa'), areas: 'Brandon, Riverview, East Tampa',
    canonical: '{BASE}/locations/orlando', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/locations/chicago', type: 'city', ref: 'chicago', h1_mode: 'good', title: 'Delivery Driver Jobs in Chicago, IL – Step Van & Box Truck | Routelyn',
    meta_description: 'Delivery driver jobs in Chicago paying $19–$24.50/hr. Step van, cargo van and non-CDL box truck routes from Southwest Side stations. Weekly pay.',
    h1: 'Delivery driver jobs in Chicago',
    intro: 'Chicago delivery partners on Routelyn dispatch from stations on the Southwest Side, close to I-55 and Midway. Routes cover the South and Southwest Sides plus inner suburbs like Cicero and Oak Lawn, and pay runs from $19 to $24.50 per hour.',
    body: 'Chicago routes are dense: bungalow blocks, two-flats and plenty of stairs. Winter routes run every day, so partners plan extra time after snowfall and many provide a winter gear allowance.',
    faq: faqLines(CHI_FAQ), areas: 'Archer Heights, Garfield Ridge, Cicero, Oak Lawn, Brighton Park, Little Village', canonical: '{BASE}/locations/chicago', robots: 'index,follow', og_image: '', hreflang: '',
    schema_json: both(crumbs([['Home', '/'], ['Locations', '/locations'], ['Chicago', '/locations/chicago']]), faqSchema(CHI_FAQ)) },
  { path: '/locations/columbus', type: 'city', ref: 'columbus', h1_mode: 'good', title: '{{city}} Delivery Driver Jobs | Routelyn', meta_description: '',
    h1: 'Delivery driver jobs in Columbus', intro: 'Find jobs in Columbus.', body: '', faq: '', areas: '', canonical: '', robots: 'noindex,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/locations/denver', type: 'city', ref: 'denver', h1_mode: 'good', title: 'Delivery Driver Jobs in Denver, CO | Routelyn', meta_description: BOILER_META,
    h1: 'Delivery driver jobs in Denver', intro: 'There are no open jobs in Denver right now.', body: '', faq: '', areas: '', canonical: '{BASE}/locations/denver', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/locations/nashville', type: 'city', ref: 'nashville', h1_mode: 'good', title: 'Delivery Driver Jobs in Nashville, TN – 4x10 Schedules | Routelyn',
    meta_description: 'Delivery driver and helper jobs in Nashville paying $16.50–$22.50/hr. Four 10-hour shifts, three days off, weekly pay and paid training.',
    h1: 'Delivery driver jobs in Nashville',
    intro: 'Nashville delivery partners on Routelyn run routes across Antioch, Madison and east Nashville from a station near the Cumberland River. Most drivers work four 10-hour shifts a week, and pay runs from $16.50 for helpers to $22.50 per hour for drivers.',
    body: 'Nashville routes mix suburban subdivisions with fast-growing apartment corridors along Murfreesboro Pike and Gallatin Pike. Partners hire year-round with a hiring push before the holiday peak.',
    faq: faqLines(NASH_FAQ), areas: 'Antioch, Madison, East Nashville, Donelson, Hermitage', canonical: '{BASE}/locations/nashville', robots: 'index,follow', og_image: '', hreflang: '',
    schema_json: both(crumbs([['Home', '/'], ['Locations', '/locations'], ['Nashville', '/locations/nashville']]), faqSchema(NASH_FAQ)) },
  { path: '/locations/texas', type: 'state', ref: 'TX', h1_mode: 'good', title: 'Delivery Driver Jobs in Texas, TX | Routelyn', meta_description: BOILER_META,
    h1: 'Delivery driver jobs in Texas, TX', intro: boilerIntro('Texas'), body: '', faq: '', areas: 'Dallas, Austin, Houston', canonical: '', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },

  // ---------- vehicle pages ----------
  { path: '/vehicles/cargo-van', type: 'vehicle', ref: 'cargo-van', h1_mode: 'good', title: 'Cargo Van Delivery Driver Jobs | Routelyn',
    meta_description: 'Cargo van delivery driver jobs with the van provided. $18.50–$21.50/hr, no CDL needed, weekly pay. Open routes in Dallas, Chicago, Nashville and more.',
    h1: 'Cargo van delivery driver jobs', intro: 'Drive a company cargo van on routes through dense neighborhoods and apartment complexes. The delivery partner provides, insures and fuels the van, so all you need is a standard driver\'s license.',
    body: '', faq: faqLines(VAN_FAQ), areas: '', canonical: '{BASE}/vehicles/cargo-van', robots: 'index,follow', og_image: '', hreflang: '',
    schema_json: both(crumbs([['Home', '/'], ['Vehicles', '/vehicles/cargo-van'], ['Cargo van', '/vehicles/cargo-van']]), faqSchema(VAN_FAQ)) },
  { path: '/vehicles/personal-vehicle', type: 'vehicle', ref: 'personal-vehicle', h1_mode: 'double', title: 'Personal Vehicle', meta_description: '',
    h1: 'Delivery jobs with your own car', intro: 'Use your own car, SUV or minivan to deliver packages in flexible blocks.', body: '', faq: '', areas: '', canonical: '', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/locations/dallas/cargo-van', type: 'city-vehicle', ref: 'dallas|cargo-van', h1_mode: 'good', title: 'Cargo Van Jobs Dallas | Routelyn', meta_description: BOILER_META,
    h1: 'Cargo van delivery jobs in Dallas', intro: 'Cargo van jobs in Dallas.', body: '', faq: '', areas: '', canonical: '', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },

  // ---------- static ----------
  { path: '/how-it-works', type: 'static', ref: 'how', h1_mode: 'good', title: 'How It Works: From Application to First Route | Routelyn',
    meta_description: 'How Routelyn works: pick a job, apply online, pass a background check, get paid training and start your first delivery route within about two weeks.',
    h1: 'How Routelyn works', intro: 'Routelyn lists delivery jobs from independent local delivery partners. You apply to the partner, the partner hires and trains you, and you start running routes, usually within two weeks.',
    body: `## Pay at a glance

<img src="/images/pay-table.svg" alt="pay" width="760" height="300">

## The delivery partner model

Each delivery partner is a separate, locally owned company. It hires drivers, owns or leases the vans, and runs routes for a larger delivery network. Your employer is the partner, not Routelyn.

## What you need

A valid driver's license, the ability to pass a background check and drug screen, and a smartphone. See [open jobs](/jobs) to get started.`,
    faq: '', areas: '', canonical: '{BASE}/how-it-works', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/about-us', type: 'static', ref: 'about', h1_mode: 'good', title: 'About Us', meta_description: '', h1: 'About Us',
    intro: 'Routelyn helps drivers find delivery jobs. We work with delivery partners across the U.S. We are passionate about connecting great drivers with great companies. Learn more about our partners below.',
    body: '<img src="http://{HOST}/images/team-photo.svg" alt="" width="900" height="420">', faq: '', areas: '', canonical: '', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/faq', type: 'faq', ref: '', h1_mode: 'good', title: 'FAQ', meta_description: 'Frequently asked questions.', h1: 'FAQ', intro: '',
    body: '', faq: faqLines([
      ['How old do I have to be?', 'You must be 18 or older to apply for driver jobs.'],
      ['How much do drivers make?', 'It varies.'],
      ['Is there training?', 'Yes.'],
      ['Do I get benefits?', 'Some companies offer benefits.'],
      ['How long does hiring take?', 'It depends on the company.'],
    ]), areas: '', canonical: '{BASE}/faq', robots: 'index,follow', og_image: '', hreflang: '',
    schema_json: faqSchema([
      ['How old do I have to be?', 'You must be 21 or older to drive for any delivery partner on Routelyn.'],
      ['How much do drivers make?', 'Drivers make $19–$25 per hour.'],
      ['Is there training?', 'Yes.'],
      ['Do I need a CDL?', 'No CDL is needed for any job on Routelyn.'],
      ['Can I choose my route?', 'Routes are assigned by dispatch, but you can request a preferred area.'],
      ['Is Routelyn the employer?', 'No. The delivery partner is the employer.'],
    ]) },
  { path: '/contact', type: 'static', ref: 'contact', h1_mode: 'good', title: 'Contact Routelyn | Routelyn',
    meta_description: 'Contact Routelyn. If you have questions about delivery driver jobs, applying, delivery partners, step van jobs, cargo van jobs, box truck jobs, helper jobs, dispatcher jobs, technician jobs, pay, benefits, schedules, training, background checks, drug screens, or anything else about delivery work, please contact the Routelyn team and we will get back to you as soon as we can.',
    h1: 'Contact us', intro: 'Questions about a job or about Routelyn? Call us Monday to Friday, 9 a.m. to 5 p.m. Central.',
    body: 'Phone: (469) 555-0142\n\nFor questions about a specific job, contact the delivery partner listed on the job page.', faq: '', areas: '', canonical: '{BASE}/contact', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/privacy-policy', type: 'legal', ref: '', h1_mode: 'good', title: 'Routelyn', meta_description: '', h1: 'Legal Information', intro: '',
    body: 'This policy explains what information we collect when you use this website and how we use it.\n\n## Information we collect\n\nWe collect basic analytics information such as pages visited and device type. We do not sell personal information.\n\n## Cookies\n\nWe use cookies to understand how the site is used.\n\n## Contact\n\nQuestions about this policy can be sent through our contact page.',
    faq: '', areas: '', canonical: '', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/terms-and-conditions', type: 'legal', ref: '', h1_mode: 'good', title: 'Routelyn', meta_description: '', h1: 'Legal Information', intro: '',
    body: 'By using this website you agree to these terms.\n\n## Job listings\n\nJob listings are provided by independent delivery partners. Routelyn does not employ drivers and is not responsible for hiring decisions.\n\n## Changes\n\nWe may update these terms at any time.',
    faq: '', areas: '', canonical: '', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
  { path: '/blog', type: 'blog-index', ref: '', h1_mode: 'none', title: 'Blog', meta_description: '', h1: 'Guides for delivery drivers', intro: 'Tips and news.', body: '', faq: '', areas: '', canonical: '{SELF}', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },

  // ---------- Spanish ----------
  { path: '/es', type: 'es-home', ref: '', h1_mode: 'good', title: 'Routelyn – Trabajos de Repartidor', meta_description: 'Find delivery driver jobs near you.',
    h1: 'Trabajos de repartidor cerca de ti', intro: 'Encuentra empleos de repartidor con empresas de reparto locales. La camioneta la pone la empresa y la capacitación es pagada. Apply online in five minutes.',
    body: '', faq: '', areas: '', canonical: '{BASE}/es', robots: 'index,follow', og_image: '', hreflang: '[["es-SP","{BASE}/es"]]', schema_json: '' },
  { path: '/es/empleos', type: 'es-jobs', ref: '', h1_mode: 'good', title: 'Empleos | Routelyn', meta_description: '', h1: 'Empleos de repartidor', intro: 'Todas las vacantes abiertas. Job descriptions are in English.',
    body: '', faq: '', areas: '', canonical: '', robots: 'index,follow', og_image: '', hreflang: '[["es","{BASE}/es/empleos"],["en","{BASE}/jobs"]]', schema_json: '' },
  { path: '/es/empleos/dallas', type: 'es-city', ref: 'dallas', h1_mode: 'good', title: 'Trabajos de Repartidor en Dallas | Routelyn', meta_description: 'Trabajos de repartidor en Dallas con pago semanal.',
    h1: 'Trabajos de repartidor en Dallas', intro: 'Dallas es uno de los mercados de reparto más activos del país. Las rutas salen de estaciones en el oeste de la ciudad, cerca de Irving y Grand Prairie.',
    body: '', faq: '', areas: '', canonical: '{BASE}/locations/dallas', robots: 'index,follow', og_image: '', hreflang: '[["es-SP","{BASE}/es/empleos/dallas"],["en-US","{BASE}/locations/dallas"]]', schema_json: '' },
  { path: '/es/blog/como-ser-repartidor', type: 'es-post', ref: '', h1_mode: 'good', title: 'Cómo ser repartidor | Routelyn', meta_description: '',
    h1: 'Cómo ser repartidor en Estados Unidos', intro: 'Ser repartidor es una de las formas más rápidas de empezar a trabajar.',
    body: '## Requisitos\n\n- Tener 21 años o más\n- Licencia de conducir vigente\n- Pasar una verificación de antecedentes\n\n## How to apply\n\nPick a job and apply online. The delivery partner will contact you.',
    faq: '', areas: '', canonical: '', robots: 'index,follow', og_image: '', hreflang: '', schema_json: '' },
];

export const REDIRECTS = [
  ['/drivers', '/driver-jobs', 301, 'Nav "Find jobs" points here; first hop of a chain'],
  ['/driver-jobs', '/jobs', 302, 'Second hop, temporary redirect used for a permanent move'],
  ['/job-search', '/drivers', 301, 'Three-hop chain: /job-search -> /drivers -> /driver-jobs -> /jobs'],
  ['/about', '/about-us', 302, 'Temporary redirect for permanent move'],
  ['/referrals', '/referral', 301, 'Redirect loop (part 1)'],
  ['/referral', '/referrals', 301, 'Redirect loop (part 2)'],
  ['/careers', '/jobs', 301, 'OK'],
];

export const ROBOTS_TXT = `# Routelyn robots.txt
User-agent: *
Disallow: /es/empleos/
Disallow: /referrals
Allow: /

User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: PerplexityBot
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: SemrushBot
Disallow: /blog/

User-agent: AhrefsBot
Disallow: /blog/
`;

export const SETTINGS = [
  ['brand', 'Routelyn', 'Brand name'],
  ['phone', '(469) 555-0142', 'Fictional 555-01xx number'],
  ['legal_entity_name', '', 'Shown in footer + legal pages. Empty = missing entity info'],
  ['legal_address', '', 'Shown in footer. Empty = missing'],
  ['social_links', '', 'Comma-separated profile URLs for footer + Organization sameAs. Empty = icons link to #'],
  ['llms_txt', '', 'Contents of /llms.txt. Empty = /llms.txt returns 404'],
  ['ga4_measurement_id', '', 'e.g. G-XXXXXXX. Leave empty until the team sets up analytics'],
  ['gsc_verification', '', 'Google Search Console HTML-tag verification token'],
  ['staging_host', 'https://staging.routelyn.internal', 'Host leaked into og:url when OG_URL_HARDCODED_HOST is BROKEN'],
  ['sitemap_lastmod_default', '2024-01-01', ''],
];

export const TECH_FLAGS = [
  ['HOME_DOUBLE_H1', 'Logo is wrapped in an <h1> on home pages, giving the page two H1s'],
  ['PROMO_BANNER_CLS', 'Promo banner injected at top of page 1.2s after load (layout shift)'],
  ['RENDER_BLOCKING_VENDOR_JS', 'Large synchronous vendor script in <head> on every page'],
  ['HERO_IMAGE_UNOPTIMIZED', 'Home hero uses a multi-MB PNG with no dimensions, no srcset, no lazy/priority hints'],
  ['FONTS_RENDER_BLOCKING', 'Google Fonts CSS loaded render-blocking with every weight and no preconnect'],
  ['JOBS_PAGE_CSR', '/jobs results are rendered client-side from /api/jobs (empty HTML)'],
  ['PHOENIX_500', '/locations/phoenix throws a server error (HTTP 500)'],
  ['HOME_DUPLICATE_PATH', '/home serves a full duplicate of the homepage with 200'],
  ['DRIVER_JOBS_DUPLICATES', '/driver-jobs/{city} serves duplicate copies of city pages'],
  ['TRACKING_PARAMS_ON_LINKS', 'Internal links carry ?utm_* (city pages) and ?jclickid= (home feed)'],
  ['FACET_LINKS_CRAWLABLE', 'Filter links on /jobs and partner pages are plain <a> with ?vehicle=/?city=/?company= params'],
  ['NAV_LINKS_TO_REDIRECT', 'Header "Find jobs" links to /drivers (redirect chain)'],
  ['NAV_ROLE_LINKS_404', 'Role links in mega menu + footer point to /roles/* which do not exist'],
  ['NAV_CITY_LINKS_404', 'Houston and Atlanta in the mega menu link to city pages that do not exist'],
  ['FOOTER_BROKEN_LINKS', 'Footer links to /careers/benefits (404) and /referrals (redirect loop)'],
  ['ICON_LINKS_NO_NAME', 'Social + WhatsApp icon links have no text or aria-label'],
  ['NOFOLLOW_INTERNAL', 'Internal links to /how-it-works carry rel="nofollow"'],
  ['JS_ONLY_LINKS', 'City page vehicle filters and "load more" use onclick spans, not links'],
  ['EXPIRED_JOBS_200', 'Expired jobs return 200 with a "no longer available" banner (soft 404) instead of 410'],
  ['APPLY_PAGES_INDEXABLE', '/apply/{hash} thin pages are indexable with duplicate titles'],
  ['OG_URL_HARDCODED_HOST', 'og:url on every page points at the staging host from Settings'],
  ['WIDE_TABLE_MOBILE', 'Job pages contain a 960px-wide schedule table that overflows on mobile'],
  ['SPANISH_LANG_ATTR_EN', 'Spanish pages are served with <html lang="en">'],
  ['MIXED_CONTENT_IMAGE', 'About page image is loaded over http://'],
  ['API_CRAWLABLE', '/api/jobs JSON is crawlable/indexable (no X-Robots-Tag, not disallowed)'],
  ['RELATED_JOBS_MISSING', 'Job pages have no related-jobs / nearby-jobs module (dead ends)'],
  ['JOB_BREADCRUMBS_MISSING', 'Job pages have no visible breadcrumbs'],
  ['BLOG_INDEX_READ_MORE', 'Blog index cards link with generic "Read more" anchors only'],
  ['IMAGES_MISSING_ALT', 'Vehicle tile images and blog images have no alt text'],
  ['ORPHAN_SITEMAP', '/sitemap-jobs.xml exists but is not referenced in robots.txt or sitemap index'],
];
