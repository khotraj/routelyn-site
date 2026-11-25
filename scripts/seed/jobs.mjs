import { CITIES, PARTNERS, VEHICLES, ZIPS, TODAY } from './data.mjs';

// Title templates
const T = {
  SV:  { t: 'Delivery Driver - Step Van (Company Vehicle Provided)', s: 'Step Van Delivery Driver', role: 'delivery-driver', pay: [19.5, 22], type: 'FULL_TIME', sched: '4 or 5 days a week, 10-hour shifts' },
  SV2: { t: 'Last Mile Delivery Driver | Step Van | Weekly Pay', s: 'Last Mile Delivery Driver', role: 'delivery-driver', pay: [20, 22.5], type: 'FULL_TIME', sched: '5 days a week, 9–10 hour shifts' },
  CV:  { t: 'Package Delivery Driver – Cargo Van', s: 'Cargo Van Delivery Driver', role: 'delivery-driver', pay: [19, 21.5], type: 'FULL_TIME', sched: '4 days a week, 10-hour shifts' },
  CV2: { t: 'Cargo Van Delivery Driver (No Experience Needed)', s: 'Entry-Level Delivery Driver', role: 'delivery-driver', pay: [18.5, 21], type: 'FULL_TIME', sched: '5 days a week, 8–10 hour shifts' },
  BT:  { t: 'Non-CDL Box Truck Driver (26 ft)', s: 'Non-CDL Box Truck Driver', role: 'delivery-driver', pay: [21, 24.5], type: 'FULL_TIME', sched: '5 days a week, early starts' },
  PV:  { t: 'Delivery Driver – Use Your Own Vehicle', s: 'Delivery Driver With Own Car', role: 'delivery-driver', pay: [22, 28], type: 'CONTRACTOR', sched: 'Pick your own 3–6 hour blocks' },
  PT:  { t: 'Part-Time Delivery Driver (Evening Routes)', s: 'Part-Time Delivery Driver', role: 'delivery-driver', pay: [19, 21], type: 'PART_TIME', sched: '3 evenings a week, 5–6 hour routes' },
  WK:  { t: 'Weekend Delivery Driver - Step Van', s: 'Weekend Delivery Driver', role: 'delivery-driver', pay: [20.5, 23], type: 'PART_TIME', sched: 'Saturday and Sunday, 10-hour shifts' },
  LD:  { t: 'Lead Delivery Driver / Driver Trainer', s: 'Lead Delivery Driver', role: 'delivery-driver', pay: [22.5, 25], type: 'FULL_TIME', sched: '5 days a week, 10-hour shifts' },
  SE:  { t: 'Seasonal Holiday Delivery Driver', s: 'Seasonal Delivery Driver', role: 'delivery-driver', pay: [19, 22], type: 'TEMPORARY', sched: 'Full-time, mid-November through early January' },
  HL:  { t: 'Delivery Helper / Ride-Along Associate', s: 'Delivery Helper', role: 'delivery-helper', pay: [16.5, 18], type: 'FULL_TIME', sched: '5 days a week, 8–10 hour shifts' },
  DP:  { t: 'Dispatcher – Last Mile Delivery Station', s: 'Delivery Dispatcher', role: 'dispatcher', pay: [21, 24], type: 'FULL_TIME', sched: 'Early mornings, 4:30 a.m. start, 5 days' },
  FT:  { t: 'Fleet Maintenance Technician', s: 'Fleet Maintenance Technician', role: 'fleet-technician', pay: [24, 30], type: 'FULL_TIME', sched: 'Monday to Friday, 7:00 a.m. – 3:30 p.m.' },
};

const PARTNER_BY_CITY = { dallas: 'bluegate-delivery-co', houston: 'harbor-and-pine-logistics', austin: 'copperline-courier', phoenix: 'saguaro-route-partners', atlanta: 'redclay-parcel-group', charlotte: 'crownpoint-lastmile', orlando: 'suncoast-doorstep-delivery', tampa: 'suncoast-doorstep-delivery', chicago: 'lakeshore-route-co', columbus: 'buckeye-lane-logistics', 'las-vegas': 'neon-mile-delivery', nashville: 'harmony-hill-logistics', indianapolis: 'crossroads-route-partners' };

const AREAS = {
  dallas: 'Irving, Grand Prairie and west Dallas', houston: 'north Houston, Spring and Humble', austin: 'south Austin, Pflugerville and Round Rock', phoenix: 'west Phoenix, Tolleson and Glendale',
  atlanta: 'Union City, College Park and southwest Atlanta', charlotte: 'west Charlotte, Gastonia and Steele Creek', orlando: 'south Orlando, Kissimmee and Lake Nona', tampa: 'Brandon, east Tampa and Riverview',
  chicago: 'the South and Southwest Sides, Cicero and Oak Lawn', columbus: 'south Columbus, Grove City and Obetz', 'las-vegas': 'east Las Vegas, Henderson and Sunrise Manor', nashville: 'Antioch, Madison and east Nashville', indianapolis: 'Plainfield, Speedway and west Indianapolis',
};

// [city, vehicle|'-', titleKey, flags]
const ROWS = [
  ['dallas', 'step-van', 'SV', ''],
  ['dallas', 'cargo-van', 'CV', 'S:none M:missing C:none'],
  ['dallas', 'box-truck', 'BT', 'S:nosalary T:generic'],
  ['dallas', '-', 'HL', 'S:none M:missing C:none THIN'],
  ['dallas', 'step-van', 'WK', 'S:badtype C:utm LOC:Dallas–Fort Worth'],
  ['dallas', '-', 'DP', ''],
  ['dallas', 'personal-vehicle', 'PV', 'S:remote M:generic LOC:DFW'],
  ['dallas', 'step-van', 'SE', 'EXP M:missing'],
  ['houston', 'step-van', 'SV2', 'S:none T:undef M:missing C:none'],
  ['houston', 'cargo-van', 'CV2', 'S:noloc C:none'],
  ['houston', 'box-truck', 'BT', 'ORPHAN'],
  ['houston', '-', 'HL', 'S:orgstr M:generic'],
  ['houston', 'step-van', 'PT', 'EXP S:none'],
  ['austin', 'cargo-van', 'CV', ''],
  ['austin', 'step-van', 'SV', 'S:nosalary T:generic M:missing C:none'],
  ['austin', 'personal-vehicle', 'PV', 'S:none H:none'],
  ['austin', 'step-van', 'LD', 'S:mismatch'],
  ['phoenix', 'step-van', 'SV', 'S:none T:hash M:missing C:none'],
  ['phoenix', 'box-truck', 'BT', 'S:shortdesc THIN M:missing'],
  ['phoenix', '-', 'FT', 'ORPHAN'],
  ['atlanta', 'step-van', 'SV2', ''],
  ['atlanta', 'cargo-van', 'CV', 'S:none T:generic M:missing C:jobs'],
  ['atlanta', 'step-van', 'WK', 'S:nodate C:none'],
  ['atlanta', '-', 'DP', 'ORPHAN S:none'],
  ['atlanta', '-', 'HL', 'EXP M:missing'],
  ['atlanta', 'box-truck', 'BT', 'S:badtype T:long'],
  ['charlotte', 'cargo-van', 'CV2', ''],
  ['charlotte', 'step-van', 'SV', 'S:none T:undef C:none H:double'],
  ['charlotte', 'step-van', 'PT', 'S:nosalary M:missing C:www'],
  ['orlando', 'step-van', 'SV', 'S:none M:missing C:none'],
  ['orlando', 'cargo-van', 'CV', 'ORPHAN S:noloc'],
  ['orlando', 'step-van', 'SE', 'EXP'],
  ['tampa', 'step-van', 'SV2', 'S:syntax C:none'],
  ['tampa', 'cargo-van', 'CV', ''],
  ['tampa', '-', 'HL', 'S:none T:generic M:missing THIN'],
  ['chicago', 'step-van', 'SV', ''],
  ['chicago', 'cargo-van', 'CV', ''],
  ['chicago', 'box-truck', 'BT', ''],
  ['chicago', 'step-van', 'WK', 'S:nosalary C:jobs LOC:Chicago Southside'],
  ['chicago', '-', 'FT', 'S:none T:generic M:missing C:none'],
  ['chicago', 'step-van', 'LD', 'ORPHAN'],
  ['chicago', 'cargo-van', 'PT', 'EXP S:none'],
  ['columbus', 'step-van', 'SV', 'S:none T:undef M:missing C:none H:none'],
  ['las-vegas', 'cargo-van', 'CV2', 'S:none T:generic M:generic C:www'],
  ['las-vegas', 'personal-vehicle', 'PV', 'ORPHAN S:nosalary'],
  ['nashville', 'step-van', 'SV2', ''],
  ['nashville', 'cargo-van', 'CV', ''],
  ['nashville', '-', 'HL', 'S:none M:missing C:none'],
  ['indianapolis', 'step-van', 'SV', 'S:noloc T:long C:none'],
  ['indianapolis', 'box-truck', 'BT', 'S:none M:missing C:www'],
];

function hash(str) { let h = 5381; for (const c of str) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return h.toString(16).padStart(8, '0').slice(-8); }
function addDays(iso, n) { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));

function parseFlags(s) {
  const f = { S: 'full', T: 'good', M: 'good', H: 'good', C: 'self', ORPHAN: false, EXP: false, THIN: false, LOC: null };
  s.split(/\s+(?=[A-Z]+[:\s]|[A-Z]+$)/).filter(Boolean).forEach(tok => {
    const m = tok.match(/^([A-Z]+):(.*)$/);
    if (m) f[m[1]] = m[2]; else f[tok.trim()] = true;
  });
  return f;
}

function describe(j, city, partner, veh, tk, f) {
  const area = AREAS[city.slug];
  const co = partner.name;
  const tl = tk.t.toLowerCase();
  if (f.THIN) {
    return { intro: `${co} is hiring in ${city.name}. Apply today.`, day: [], resp: [], reqs: [], ben: [] };
  }
  const n = j.n;
  let intro;
  if (tk.role === 'delivery-helper') intro = `${co} is hiring delivery helpers in ${city.name}. You'll ride along with an experienced driver, help sort packages in the van, and run deliveries to doorsteps while the driver handles the next stop. It's a good way to learn the job before driving a route yourself.`;
  else if (tk.role === 'dispatcher') intro = `${co} is looking for a dispatcher to run morning load-out at our ${city.name} delivery station. You'll assign routes, keep drivers on schedule, and solve problems on the road as they happen. Most of our dispatchers started as drivers.`;
  else if (tk.role === 'fleet-technician') intro = `${co} needs a fleet technician to keep ${partner.fleet} delivery vans safe and on the road in ${city.name}. You'll handle preventive maintenance, pre-trip inspection follow-ups and light repairs, and work with outside shops on bigger jobs.`;
  else if (veh && veh.slug === 'personal-vehicle') intro = `Have a reliable car, SUV or minivan? ${co} is adding drivers in ${city.name} who want to deliver packages in their own vehicle. You choose delivery blocks that fit your week and get paid for each completed block.`;
  else {
    const variants = [
      `${co} is hiring ${tl.includes('part-time') ? 'part-time ' : ''}delivery drivers in ${city.name}. You'll load your ${veh.name.toLowerCase()} at our station, follow a planned route in the driver app, and deliver roughly ${120 + (n % 5) * 20} packages to homes and businesses across ${area}.`,
      `Looking for steady work that keeps you moving? ${co} needs drivers for ${veh.name.toLowerCase()} routes across ${area}. The route is planned for you, the vehicle is provided and fueled, and pay lands in your account every week.`,
      `Join the ${co} team in ${city.name} as a ${tk.s.toLowerCase()}. It's a hands-on job: most of the shift is spent on the road and on your feet, delivering packages across ${area}. No delivery experience is needed; we train you.`,
    ];
    intro = variants[n % 3];
  }
  const day = tk.role === 'delivery-driver' ? [
    ['Load-out', `Arrive at the station, scan your packages and load the ${veh ? veh.name.toLowerCase() : 'van'} in route order.`],
    ['On the road', 'Follow the turn-by-turn route in the app. Stops are close together, so you are in and out of the vehicle all day.'],
    ['Wrap-up', 'Return to the station, drop off any undeliverable packages, complete your post-trip inspection and clock out.'],
  ] : [];
  const resp = {
    'delivery-driver': ['Deliver packages safely and on time', 'Complete pre-trip and post-trip vehicle inspections', 'Use the driver app for navigation and proof of delivery', 'Give friendly, professional service at every stop', 'Follow all traffic and safety rules'],
    'delivery-helper': ['Organize packages in the cargo area by stop', 'Carry packages to doorsteps and mailrooms', 'Photograph deliveries in the app when asked', 'Help the driver stay on schedule'],
    dispatcher: ['Assign routes and vehicles each morning', 'Track route progress and rescue late routes', 'Answer driver calls and solve on-road issues', 'Keep daily attendance and route records'],
    'fleet-technician': ['Perform preventive maintenance on vans', 'Follow up on driver inspection reports', 'Replace tires, brakes, batteries and lights', 'Coordinate larger repairs with outside shops'],
  }[tk.role];
  const reqs = ['At least 21 years old', 'Valid U.S. driver\'s license', 'Pass a background check and drug screen', 'Able to lift up to 50 lbs and walk or climb stairs throughout the shift', 'Smartphone for the delivery app'];
  if (veh && veh.slug === 'box-truck') reqs.push('Comfortable driving a 26 ft truck (no CDL required)');
  if (veh && veh.slug === 'personal-vehicle') reqs.splice(4, 0, '4-door vehicle, model year 2010 or newer, with personal auto insurance');
  if (tk.role === 'dispatcher') reqs.splice(0, reqs.length, 'At least 18 years old', '1+ year in dispatch, logistics or delivery driving', 'Comfortable with spreadsheets and routing software', 'Clear communicator under pressure');
  if (tk.role === 'fleet-technician') reqs.splice(0, reqs.length, '2+ years of automotive or fleet maintenance experience', 'Own basic hand tools', 'Valid driver\'s license', 'ASE certification is a plus');
  return { intro, day, resp, reqs, ben: partner.benefits };
}

function jobSchema(j, city, partner, f, descText) {
  const base = '{BASE}';
  const o = {
    '@context': 'https://schema.org/', '@type': 'JobPosting',
    title: j.title,
    description: descText,
    identifier: { '@type': 'PropertyValue', name: partner.name, value: j.ref },
    datePosted: j.posted,
    validThrough: j.valid + 'T23:59:00-06:00',
    employmentType: j.type,
    hiringOrganization: { '@type': 'Organization', name: partner.name, sameAs: `${base}/about-us/about-${partner.slug}` },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: city.name, addressRegion: city.st, postalCode: j.zip, addressCountry: 'US' } },
    baseSalary: { '@type': 'MonetaryAmount', currency: 'USD', value: { '@type': 'QuantitativeValue', minValue: j.payMin, maxValue: j.payMax, unitText: 'HOUR' } },
    directApply: false,
  };
  switch (f.S) {
    case 'nosalary': delete o.baseSalary; break;
    case 'noloc': o.jobLocation = { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: city.name } }; break;
    case 'badtype': o.employmentType = 'Full Time'; break;
    case 'orgstr': o.hiringOrganization = partner.name; break;
    case 'shortdesc': o.description = 'Drive a box truck.'; break;
    case 'nodate': delete o.datePosted; break;
    case 'remote': o.jobLocationType = 'TELECOMMUTE'; o.applicantLocationRequirements = { '@type': 'Country', name: 'USA' }; delete o.jobLocation; break;
    case 'mismatch': o.baseSalary.value.minValue = 17; o.baseSalary.value.maxValue = 17; break;
  }
  let s = JSON.stringify(o, null, 2);
  if (f.S === 'syntax') s = s.replace('"directApply": false', '"directApply": false,').replace(/\}\s*$/, '');
  return s;
}

export function buildJobs() {
  return ROWS.map(([citySlug, vSlug, key, flagStr], i) => {
    const n = i + 1;
    const f = parseFlags(flagStr);
    const city = CITIES.find(c => c.slug === citySlug);
    const partner = PARTNERS.find(p => p.slug === PARTNER_BY_CITY[citySlug]);
    const veh = VEHICLES.find(v => v.slug === vSlug) || null;
    const tk = T[key];
    const h = hash(`routelyn-job-${n}-${citySlug}-${key}`);
    const ref = String(204100 + n * 7);
    const posted = f.EXP ? addDays(TODAY, -(62 + n % 20)) : addDays(TODAY, -(((n * 7) % 26) + 1));
    const valid = f.EXP ? addDays(posted, 30) : addDays(posted, 60);
    const zips = ZIPS[citySlug];
    const j = { n, hash: h, ref, title: tk.t, type: tk.type, posted, valid, zip: zips[n % zips.length], payMin: tk.pay[0], payMax: tk.pay[1] };
    const d = describe(j, city, partner, veh, tk, f);
    const payText = tk.type === 'CONTRACTOR' ? `${money(tk.pay[0])}–${money(tk.pay[1])} per hour (estimated, before vehicle costs)` : `${money(tk.pay[0])}–${money(tk.pay[1])} per hour`;
    const descText = [d.intro, ...d.resp].join(' ');

    const titles = {
      good: `${tk.s} Job in ${city.name}, ${city.st} | Routelyn`,
      undef: 'undefined | Routelyn',
      generic: 'Delivery Driver | Routelyn',
      long: `${tk.t} in ${city.name}, ${city.st} - Apply Today - Weekly Pay - Paid Training - Benefits - Routelyn Delivery Driver Jobs`,
      hash: `Job ${h} | Routelyn`,
    };
    const metas = {
      good: `${partner.name} is hiring a ${tk.s.toLowerCase()} in ${city.name}, ${city.st}. ${payText.replace(' per hour', '/hr')}, ${tk.sched.toLowerCase()}. Weekly pay and paid training.`,
      generic: 'Apply for delivery driver jobs on Routelyn.',
      missing: '',
    };
    const canon = { self: `{BASE}/job/${h}`, none: '', jobs: '{BASE}/jobs', utm: `{BASE}/job/${h}?utm_source=routelyn&utm_medium=organic`, www: `{WWW}/job/${h}` };

    return {
      hash: h, ref_id: ref, status: f.EXP ? 'expired' : 'active',
      title: tk.t, short_title: tk.s, company: partner.slug, city: citySlug,
      location_label: f.LOC || city.label, zip: j.zip,
      vehicle: vSlug === '-' ? '' : vSlug, role: tk.role, employment_type: tk.type,
      pay_min: tk.pay[0], pay_max: tk.pay[1],
      pay_text: f.S === 'mismatch' ? payText : payText,
      schedule: tk.sched, posted_date: posted, valid_through: valid,
      intro: d.intro,
      day_in_life: d.day.map(([a, b]) => `${a} :: ${b}`).join('\n'),
      responsibilities: d.resp.join('\n'),
      requirements: d.reqs.join('\n'),
      benefits: d.ben.join('\n'),
      meta_title: titles[f.T],
      meta_description: metas[f.M] ?? '',
      h1_mode: f.H, // good | none | double
      canonical: canon[f.C],
      robots: 'index,follow',
      schema_json: f.S === 'none' ? '' : jobSchema(j, city, partner, f, descText),
      linked: f.ORPHAN ? 'no' : 'yes',
      in_sitemap: 'yes',
      _flags: flagStr || 'CONTROL',
    };
  });
}
