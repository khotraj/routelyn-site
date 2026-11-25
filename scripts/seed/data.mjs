// Seed data for Routelyn (fictional brand). Everything here is invented.
// This file is only used to generate content/site-content.xlsx the first time.
// After that, the Excel workbook is the source of truth.

export const TODAY = '2026-11-26';

export const SITE = {
  brand: 'Routelyn',
  legalName: '', // deliberately empty -> footer/entity issue (see registry)
  phone: '(469) 555-0142',
  tagline: 'Delivery driver jobs with local delivery partners',
};

// ---------- cities ----------
// page: 'yes' (has a city page), 'no' (no page -> missing opportunity), 'error' (page returns 500)
export const CITIES = [
  { slug: 'dallas', name: 'Dallas', st: 'TX', state: 'Texas', region: 'South', page: 'yes', label: 'Dallas, TX' },
  { slug: 'houston', name: 'Houston', st: 'TX', state: 'Texas', region: 'South', page: 'no', label: 'Houston' },
  { slug: 'austin', name: 'Austin', st: 'TX', state: 'Texas', region: 'South', page: 'yes', label: 'Austin, Texas' },
  { slug: 'phoenix', name: 'Phoenix', st: 'AZ', state: 'Arizona', region: 'West', page: 'error', label: 'Phoenix, AZ' },
  { slug: 'atlanta', name: 'Atlanta', st: 'GA', state: 'Georgia', region: 'South', page: 'no', label: 'ATL' },
  { slug: 'charlotte', name: 'Charlotte', st: 'NC', state: 'North Carolina', region: 'South', page: 'yes', label: 'Charlotte, NC' },
  { slug: 'orlando', name: 'Orlando', st: 'FL', state: 'Florida', region: 'South', page: 'no', label: 'Orlando, FL' },
  { slug: 'tampa', name: 'Tampa', st: 'FL', state: 'Florida', region: 'South', page: 'yes', label: 'Tampa Bay' },
  { slug: 'chicago', name: 'Chicago', st: 'IL', state: 'Illinois', region: 'Midwest', page: 'yes', label: 'Chicago, IL' },
  { slug: 'columbus', name: 'Columbus', st: 'OH', state: 'Ohio', region: 'Midwest', page: 'yes', label: 'Columbus, OH' },
  { slug: 'denver', name: 'Denver', st: 'CO', state: 'Colorado', region: 'West', page: 'yes', label: 'Denver, CO' },
  { slug: 'las-vegas', name: 'Las Vegas', st: 'NV', state: 'Nevada', region: 'West', page: 'no', label: 'Las Vegas, NV' },
  { slug: 'nashville', name: 'Nashville', st: 'TN', state: 'Tennessee', region: 'South', page: 'yes', label: 'Nashville, TN' },
  { slug: 'indianapolis', name: 'Indianapolis', st: 'IN', state: 'Indiana', region: 'Midwest', page: 'no', label: 'Indy' },
];

export const ZIPS = {
  dallas: ['75207', '75247', '75061'], houston: ['77032', '77041', '77061'], austin: ['78744', '78754'], phoenix: ['85043', '85009'],
  atlanta: ['30336', '30354', '30349'], charlotte: ['28208', '28214'], orlando: ['32824', '32809'], tampa: ['33619', '33610'],
  chicago: ['60632', '60638', '60618'], columbus: ['43207'], denver: ['80216'], 'las-vegas': ['89115', '89118'],
  nashville: ['37207', '37210'], indianapolis: ['46241', '46219'],
};

// ---------- vehicles ----------
// hub: 'yes' has /vehicles/{slug}; 'no' missing hub page (opportunity)
export const VEHICLES = [
  { slug: 'step-van', name: 'Step van', long: 'Step van (company provided)', license: 'Standard license (Class C / D)', hub: 'no', icon: 'util',
    note: 'The workhorse of last-mile delivery. The delivery partner provides and maintains the van; you just need a valid license.' },
  { slug: 'cargo-van', name: 'Cargo van', long: 'Cargo van', license: 'Standard license (Class C / D)', hub: 'yes', icon: 'van',
    note: 'Smaller than a step van and easier to park. Most cargo van routes are in dense neighborhoods and apartment complexes.' },
  { slug: 'box-truck', name: 'Box truck (non-CDL)', long: '26 ft box truck, non-CDL', license: 'Standard license, no CDL required', hub: 'no', icon: 'truck',
    note: 'Higher-volume routes between stations and large business customers. Trucks are under 26,001 lbs, so no CDL is needed.' },
  { slug: 'personal-vehicle', name: 'Personal vehicle', long: 'Your own car, SUV or minivan', license: 'Standard license + personal auto insurance', hub: 'yes', icon: 'car',
    note: 'Use your own car, SUV or minivan for flexible delivery blocks. Mileage is on you, so check the per-block rate.' },
];

export const ROLES = [
  { slug: 'delivery-driver', name: 'Delivery driver' },
  { slug: 'delivery-helper', name: 'Delivery helper' },
  { slug: 'dispatcher', name: 'Dispatcher' },
  { slug: 'fleet-technician', name: 'Fleet technician' },
];

// ---------- partner companies (all fictional) ----------
// page: 'good' | 'thin' | 'orphan' (page exists, no internal links) | 'broken' (linked with wrong slug -> 404)
export const PARTNERS = [
  { slug: 'bluegate-delivery-co', name: 'Bluegate Delivery Co.', city: 'dallas', founded: 2019, fleet: 46, page: 'good',
    about: 'Bluegate Delivery Co. runs last-mile routes out of two delivery stations on the west side of Dallas. The team started with eight vans in 2019 and now dispatches more than forty routes a day across Dallas, Irving and Grand Prairie.',
    benefits: ['Paid training from day one', 'Weekly pay every Friday', 'Health, dental and vision after 60 days', '401(k) with 3% match', 'Paid time off that grows with tenure'] },
  { slug: 'harbor-and-pine-logistics', name: 'Harbor & Pine Logistics', city: 'houston', founded: 2020, fleet: 38, page: 'broken', linkedAs: 'harbor-pine-logistics',
    about: 'Harbor & Pine Logistics delivers packages across north and west Houston from a station near Bush Intercontinental. Drivers are mostly assigned recurring routes so they get to know their neighborhoods.',
    benefits: ['Weekly pay', 'Medical and dental insurance', 'Safe-driving bonus every quarter', 'Uniforms and phone provided'] },
  { slug: 'copperline-courier', name: 'Copperline Courier', city: 'austin', founded: 2021, fleet: 22, page: 'good',
    about: 'Copperline Courier is a 22-van delivery partner based in southeast Austin. Routes cover Austin, Pflugerville and Round Rock, with most shifts starting between 9:30 and 11:00 a.m.',
    benefits: ['Weekly direct deposit', 'Health insurance after 30 days', 'Paid holidays', 'Referral bonus up to $500'] },
  { slug: 'saguaro-route-partners', name: 'Saguaro Route Partners', city: 'phoenix', founded: 2018, fleet: 51, page: 'thin',
    about: 'Delivery company in Phoenix.',
    benefits: ['Weekly pay'] },
  { slug: 'redclay-parcel-group', name: 'Redclay Parcel Group', city: 'atlanta', founded: 2019, fleet: 60, page: 'orphan',
    about: 'Redclay Parcel Group is one of the larger independent delivery partners in metro Atlanta, operating out of stations in Union City and Forest Park. The company is known for promoting drivers into lead and dispatch roles.',
    benefits: ['Weekly pay', 'Full medical, dental and vision', 'Tuition assistance', 'Promotion track to lead driver and dispatcher', 'Paid time off'] },
  { slug: 'crownpoint-lastmile', name: 'Crownpoint Lastmile', city: 'charlotte', founded: 2022, fleet: 19, page: 'good',
    about: 'Crownpoint Lastmile serves south and west Charlotte from a station off Wilkinson Boulevard. It is a smaller company where dispatch knows every driver by name.',
    benefits: ['Weekly pay', 'Health insurance', 'Fuel provided for all company vans', 'Paid training'] },
  { slug: 'suncoast-doorstep-delivery', name: 'Suncoast Doorstep Delivery', city: 'tampa', founded: 2020, fleet: 33, page: 'good',
    about: 'Suncoast Doorstep Delivery runs routes across Tampa, Brandon and Orlando. Vans are newer high-roof models with air conditioning, which matters during Florida summers.',
    benefits: ['Weekly pay', 'Medical, dental and vision', 'Air-conditioned vans', 'Paid time off', 'Holiday peak bonus'] },
  { slug: 'lakeshore-route-co', name: 'Lakeshore Route Co.', city: 'chicago', founded: 2018, fleet: 72, page: 'good',
    about: 'Lakeshore Route Co. operates from stations in Chicago\'s Archer Heights and Garfield Ridge neighborhoods and covers the South and Southwest Sides. It is the largest Routelyn partner in Illinois.',
    benefits: ['Weekly pay', 'Medical, dental and vision on day one', '401(k) with match', 'Winter gear allowance', 'Paid time off'] },
  { slug: 'buckeye-lane-logistics', name: 'Buckeye Lane Logistics', city: 'columbus', founded: 2023, fleet: 12, page: 'orphan',
    about: 'Buckeye Lane Logistics is a young delivery partner on the south side of Columbus. The team is small and growing, and new drivers often train directly with the owner.',
    benefits: ['Weekly pay', 'Health stipend', 'Paid training'] },
  { slug: 'neon-mile-delivery', name: 'Neon Mile Delivery', city: 'las-vegas', founded: 2021, fleet: 27, page: 'thin',
    about: 'Neon Mile Delivery is hiring.',
    benefits: ['Weekly pay'] },
  { slug: 'harmony-hill-logistics', name: 'Harmony Hill Logistics', city: 'nashville', founded: 2020, fleet: 31, page: 'good',
    about: 'Harmony Hill Logistics delivers across Nashville, Antioch and Madison from a station near the river. Most drivers work four 10-hour shifts with three days off.',
    benefits: ['Weekly pay', 'Medical, dental and vision', '4x10 schedules', 'Paid time off', 'Safe-driving bonuses'] },
  { slug: 'crossroads-route-partners', name: 'Crossroads Route Partners', city: 'indianapolis', founded: 2019, fleet: 40, page: 'orphan',
    about: 'Crossroads Route Partners covers Indianapolis and the west-side suburbs from a station near the airport. Routes are a mix of residential neighborhoods and light-industrial parks.',
    benefits: ['Weekly pay', 'Medical and dental', 'Paid time off', 'Perfect-attendance bonus'] },
];
