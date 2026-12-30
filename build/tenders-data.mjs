/* Railway cleaning, linen and on-board tenders, read one by one. Only facts of the public tender (who, number, place, dates, value,
   deposit) and one line of our own; never another site's text. To refresh: open each notice, change the rows and READ, build, look, push.
   A row stays in this file after its closing day: its own page (/tender/…) goes on, marked closed, because its number is still searched for.
   The lists take only what was open on the day of READ.
   l: 1 = Special Limited, only firms on the railway's approved list may offer. m = months of work. v and e in rupees, 0 = not printed. */
export const READ = '2026-12-30';
const L = 1e5, C = 1e7, D = (id, h) => `https://www.tenderdetail.com/Indian-Tenders/TenderNotice/${id}/${h}`;
/* kind → [page, name, one line, picture] */
export const KINDS = {
  obhs: ['obhs-tenders.html', 'On-board housekeeping (OBHS)', 'People who ride with the train and keep it clean on the way.', 'station'],
  linen: ['bedroll-linen-tenders.html', 'Bedroll and linen', 'Washing, packing, loading and handing out the bedroll.', 'linen'],
  coach: ['railway-coach-cleaning-tenders.html', 'Coach and depot cleaning', 'Machines and people at the depot, between two journeys.', 'coach'],
  station: ['railway-station-cleaning-tenders.html', 'Station cleaning and upkeep', 'Platforms, toilets, yards, offices and colonies.', 'cleaner'],
  running: ['railway-running-room-tenders.html', 'Running rooms', 'Where train crews sleep and eat between two trains.', 'loco'],
};
const row = (k, no, by, place, state, open, close, v, e, m, url, say, l = 0) => ({ k, no, by, place, state, open, close, v, e, m, url, say, l });
export const ALL = [
  row('obhs', 'Enh-OBHS-06Trains-BDTS', 'Western Railway', 'Bandra Terminus, Mumbai', 'Maharashtra', '2026-12-28', '2027-01-19', 41.58 * C, 22.29 * L, 24, D(59325195, '6a6136be05ffa8c59e7f6d55d486eeb8'), 'Six trains. AC coach attendants and on-board cleaning in one contract, the new “enhanced” kind.', 1),
  row('obhs', 'JHS_M_26_11', 'North Central Railway', 'Jhansi', 'Uttar Pradesh', '2026-12-24', '2027-01-08', 16.55 * C, 9.77 * L, 24, D(59267364, '926e76a5ac5a985fa5a94779e9b07558'), 'Trains 11123/24 and 11107/08. Cleaning and linen distribution together, 730 days.', 1),
  row('obhs', 'GEM/2026/B/8451548', 'Northeast Frontier Railway', 'Hojai (Lumding division)', 'Assam', '2026-12-29', '2027-01-19', 14.13 * C, 8.57 * L, 0, D(59344529, 'bd267a03b6f4722eaf8abcf6915674cd'), 'A long list of coach work, inside and outside: toilets, berths, glass, vestibules, floors.'),
  row('obhs', 'GEM/2026/B/8388133', 'Northern Railway', 'Varanasi', 'Uttar Pradesh', '2026-12-12', '2027-01-02', 13.87 * C, 8.43 * L, 42, D(58989876, 'f87dce016d71a84b6edb859a00558bd4'), 'Coach cleaning at the depot and on-board housekeeping in one bid, 1,277 days.'),
  row('obhs', 'GEM/2026/B/8401852', 'Western Railway', 'Gandhidham (Ahmedabad division)', 'Gujarat', '2026-12-16', '2027-01-07', 11.75 * C, 7.38 * L, 48, D(59066193, 'bc16a39e85fc01f520df0646a8d2fb55'), 'Four years. The labour part is priced with EPF, ESIC, bonus and minimum wages named in the schedule.'),
  row('obhs', 'TVC-M-CT-ROBHS-LT-2633', 'Southern Railway', 'Thiruvananthapuram', 'Kerala', '2026-12-03', '2027-01-04', 7.94 * C, 5.47 * L, 24, D(59268131, '535ec0780323fdeb1b465d191dbbf34e'), 'The title itself asks for “centralized monitoring services” beside cleaning and linen. Trains 16312/11, 22659/60, 22646/45.', 1),

  row('linen', 'GEM/2026/B/8387667', 'East Central Railway', 'Patna', 'Bihar', '2026-12-29', '2027-01-19', 34.66 * C, 18.83 * L, 0, D(59336916, 'c48598f52b2b77cc9ec67363190877fc'), 'Run the mechanised laundry: washing, drying, ironing and packing in paper bags.'),
  row('linen', 'M-41-OPML-L-UL-HTE-97', 'South Eastern Railway', 'Hatia, Ranchi', 'Jharkhand', '2026-12-11', '2027-01-04', 30.31 * C, 16.65 * L, 36, D(58970994, '04ce3ec24b26a9911044656ca3de600d'), 'Run and maintain the laundry at Hatia, then load and unload linen sets at the station.'),
  row('linen', 'GEM/2026/B/8422744', 'North Eastern Railway', 'Lucknow', 'Uttar Pradesh', '2026-12-21', '2027-01-11', 10.95 * C, 6.97 * L, 0, D(59180902, '1fb0b339804d71862d481fb0df8c6965'), 'Your own laundry, outside the railway: collect, wash, iron, pack and bring back.'),
  row('linen', 'NFR-MAS-VB vend', 'Southern Railway', 'Chennai division', 'Tamil Nadu', '2026-12-28', '2027-01-12', 0, 0, 36, D(59330480, '39b86d65d73e084db23afcc1354aa462'), 'Not a service bill but an auction: you pay the railway and sell bedrolls on demand in sleeper coaches.'),
  row('linen', 'GEM/2026/B/8408877', 'South Western Railway', 'Central Hospital, Hubballi', 'Karnataka', '2026-12-17', '2027-01-09', 28.82 * L, 57649, 0, D(59101898, '56112812444bc483e964780084f3d460'), 'Hospital linen. A small one.'),

  row('coach', 'GEM/2026/B/8411978', 'Southern Railway', 'Basin Bridge depot, Chennai', 'Tamil Nadu', '2026-12-21', '2027-01-11', 29.64 * C, 16.32 * L, 0, D(59168028, '3897aee0a72b0d9d138bf70b181c950f'), 'Labour is priced in one schedule, consumables, tools, machines and uniforms in another.'),
  row('coach', 'CleaningShellDivision-26', 'Rail Coach Factory', 'Kapurthala', 'Punjab', '2026-11-26', '2027-01-08', 17.35 * C, 10.17 * L, 0, D(59177112, '8880c20f822ef1727b1bcfda449c7349'), 'A factory, not a depot: cleaning plus sorting, loading and weighing scrap. A correction is out: read it with the paper.'),
  row('coach', 'eT-M-CD-BBS-MCC-17-2026', 'East Coast Railway', 'Bhubaneswar depot', 'Odisha', '2026-12-10', '2027-01-01', 17.20 * C, 10.10 * L, 24, D(58937805, '263539fbeb28aad59f62b04ee4baabdc'), 'Mechanised coach cleaning at the coaching depot, two years.'),
  row('coach', 'M_CTS_KGP_2026', 'South Eastern Railway', 'Kharagpur and Hijli', 'West Bengal', '2026-12-09', '2027-01-08', 12.50 * C, 7.75 * L, 24, D(58914903, '1718cca31a49aee04bc13a675d4b77dc'), 'Clean Train Station: cleaning and watering trains during a short halt.'),
  row('coach', 'GEM/2026/B/8413149', 'Southern Railway', 'Tambaram depot, Chengalpattu', 'Tamil Nadu', '2026-12-21', '2027-01-11', 12.37 * C, 7.68 * L, 0, D(59165275, 'f0fb65bdc7155e708baa2d87fa9bf8b3'), 'Same shape as Basin Bridge: a labour schedule and a consumables schedule.'),
  row('coach', 'GEM/2026/B/8413990', 'Southern Railway', 'Gopalsamy Nagar depot, Chennai', 'Tamil Nadu', '2026-12-19', '2027-01-09', 9.57 * C, 6.28 * L, 0, D(59151942, '2bba90635fa86e03c58c39c21435e1d8'), 'The third Chennai depot out now. One firm may read all three papers together.'),
  row('coach', 'C-SRC-Yard-301226', 'South Eastern Railway', 'Santragachi depot, Howrah', 'West Bengal', '2026-12-30', '2027-01-22', 8.85 * C, 5.92 * L, 24, D(59358767, '03b9c0e1e954f45c2072b43df3974c2b'), 'The depot and its premises, not the coaches.'),
  row('coach', 'MECHANISED-CLEAN-FUR-26', 'Rail Coach Factory', 'Kapurthala', 'Punjab', '2026-12-28', '2027-02-05', 6.48 * C, 4.74 * L, 0, D(59318558, '365a1ceef749125cd3024dc3a4ff1da1'), 'Furnishing group. The manpower cost is for 600 working days with EPF and ESI inside.'),

  row('station', 'RLDA/2026/RFP/SFM/86', 'Rail Land Development Authority', 'Bijwasan station', 'Delhi', '2026-12-04', '2027-01-14', 138.94 * C, 1.39 * C, 108, D(58828299, '65ad959d4f99c35f6a8a4475e7e3b7f1'), 'Nine years. The whole station: housekeeping, operation and maintenance.'),
  row('station', 'RLDA/2026/RFP/SFM/83', 'Rail Land Development Authority', 'Bhubaneswar station', 'Odisha', '2026-11-24', '2027-01-08', 102.35 * C, 1.03 * C, 108, D(58697178, '58068bf9014b2f1a53869c2ed1174a1a'), 'Nine years, station facility management.'),
  row('station', 'RLDA/2026/RFP/SFM/84', 'Rail Land Development Authority', 'Gurugram station', 'Haryana', '2026-12-04', '2027-01-14', 0, 99 * L, 108, D(58828290, 'eb92e75d3a07f1a4c444087d2e476b65'), 'Nine years. Two notices give two values, so we print none: take it from the RFP.'),
  row('station', 'RLDA/2026/RFP/SFM/89', 'Rail Land Development Authority', 'Safdarjung station', 'Delhi', '2026-12-14', '2027-01-22', 64.72 * C, 65 * L, 108, D(59011214, '928f89798b9f6d3e8b09cd8fa084bad5'), 'Nine years, station facility management.'),
  row('station', 'GEM/2026/B/8374448', 'Western Railway', 'Ujjain station', 'Madhya Pradesh', '2026-12-11', '2027-01-01', 24.41 * C, 13.70 * L, 48, D(58963556, 'f1ef617ee3bae6025f9fb2f40fee865e'), 'Four years. Minimum wages, EPF, ESIC and bonus are a schedule of their own.'),
  row('station', 'GEM/2026/B/8448965', 'West Central Railway', 'Six stations, Jabalpur division', 'Madhya Pradesh', '2026-12-29', '2027-01-19', 5.48 * C, 4.24 * L, 0, D(59337968, '476372006bd3793c326d669738e9ad48'), 'Cleaning by hand at six stations and their railway colonies.'),
  row('station', 'GEM/2026/B/8391527', 'South East Central Railway', 'Chhindwara (Nagpur division)', 'Madhya Pradesh', '2026-12-14', '2027-01-04', 5.41 * C, 4.20 * L, 48, D(59015723, '4b4c84b5656a3c3c466d723b97e79740'), '1,461 days, paid on outcome and activity: the result is judged, not the number of people.'),
  row('station', 'GEM/2026/B/8395966', 'Eastern Railway', 'Bhagalpur station', 'Bihar', '2026-12-15', '2027-01-05', 5.32 * C, 4.16 * L, 48, D(59041639, '3d73efd62c7e41aeeeb4f9d6189d389e'), 'The station and its approach road, four years, on outcome.'),
  row('station', 'GEM/2026/B/8450048', 'West Central Railway', 'Five stations, Jabalpur division', 'Madhya Pradesh', '2026-12-29', '2027-01-19', 3.44 * C, 3.22 * L, 0, D(59344054, '0778068df43f488891587603f861f786'), 'Cleaning by hand, with railway colonies.'),
  row('station', 'GEM/2026/B/8449089', 'West Central Railway', 'Four stations, Jabalpur division', 'Madhya Pradesh', '2026-12-29', '2027-01-19', 2.89 * C, 2.94 * L, 0, D(59337987, '9604be4eff6fb5100f006ad2f9ce7cd6'), 'Cleaning by hand, with railway colonies.'),
  row('station', 'GEM/2026/B/8410036', 'Northern Railway', 'Railway colony, Kalka', 'Haryana', '2026-12-18', '2027-01-11', 2.27 * C, 2.63 * L, 0, D(59118574, '4de14ad93eadbcde62341c8b9ea32080'), 'A colony, priced item by item. Read each item’s quantity before the rate.'),
  row('station', 'GEM/2026/B/8424833', 'West Central Railway', 'Sihora Road station', 'Madhya Pradesh', '2026-12-29', '2027-01-19', 1.28 * C, 2.14 * L, 0, D(59336965, '015bfb81a91cf8627ae09215e9cf5297'), 'One station and its colony with machines.'),
  row('station', 'GEM/2026/B/8433605', 'Northern Railway', 'Phaphamau station', 'Uttar Pradesh', '2026-12-23', '2027-01-13', 1.22 * C, 2.11 * L, 0, D(59232897, 'a80f69f2163cfc3625ee7e2aa6edebe8'), 'Cleaning by hand. A size a first-time bidder can carry.'),
  row('station', 'GEM/2026/B/8448617', 'West Central Railway', 'Katni South station', 'Madhya Pradesh', '2026-12-29', '2027-01-19', 1.21 * C, 2.10 * L, 0, D(59343891, 'c021242c5bac61b6ff9794ef5b9fee74'), 'One station and its colony with machines.'),
  row('station', 'GEM/2026/B/8399191', 'Southern Railway', 'Six health units, Thiruvananthapuram', 'Kerala', '2026-12-16', '2027-01-06', 35.50 * L, 71020, 24, D(59058606, '84800c0c1a290150b030fde6e86fd319'), 'Six people with uniform and protective wear, 626 working days.'),
  row('station', 'GEM/2026/B/8393800', 'South Western Railway', 'Rest houses and office, KSR Bengaluru', 'Karnataka', '2026-12-14', '2027-01-08', 26 * L, 52020, 24, D(59016441, '7455feea861dd9ddcdb471a003c9d06c'), 'Rest houses and an office, linen washing included. Two years.'),

  row('running', 'GEM/2026/B/8410481', 'East Central Railway', 'Fatuha, Patna', 'Bihar', '2026-12-18', '2027-01-08', 2.86 * C, 2.93 * L, 0, D(59118585, 'ffbc868149d95719967728028801ccb6'), 'Counted in square feet cleaned and meals cooked: 1,20,600 meals in the schedule.'),
  row('running', 'GEM/2026/B/8316000', 'East Coast Railway', 'Tomka, Chandikhol, Kamakhya (KKNR)', 'Odisha', '2026-12-14', '2027-01-04', 2.40 * C, 2.70 * L, 24, D(59010532, 'b4f381152619564ed6b73a9d45416d88'), 'Three rooms with 18, 12 and 12 beds, and subsidised meals.'),
  row('running', 'GEM/2026/B/8430577', 'Northern Railway', 'Firozpur, Ludhiana, Amritsar', 'Punjab', '2026-12-23', '2027-01-14', 1.49 * C, 2.24 * L, 12, D(59234358, '7159ebd5e462f5c556b39fb4faa4eb9b'), 'Running rooms and crew lobbies: cleaning, reception, garden and linen. One year.'),
  row('running', 'GEM/2026/B/8308849', 'East Coast Railway', 'Chatrapur', 'Odisha', '2026-12-14', '2027-01-04', 1.26 * C, 2.13 * L, 24, D(59015222, 'b159520bd68fa8212ec8b03aec8b47cd'), 'One running room with subsidised meals, two years.'),
  row('running', 'LV-T-14-TSK-LOCO-09', 'Northeast Frontier Railway', 'Running room NLP, Tinsukia division', 'Assam', '2026-12-21', '2027-01-12', 91.46 * L, 1.82 * L, 24, D(59205328, 'a2fa478dc2582459f4182d5706049e50'), 'Everything in one: cleaning, garden, round-the-clock watch, newspapers, linen and cooking.'),
];
export const TENDERS = ALL.filter((t) => t.close >= READ);
/* State portals. The address is the state's own; "from abroad" ones may not open outside India. */
export const PORTALS = [
  ['All India', 'GeM bids', 'https://bidplus.gem.gov.in/all-bids'], ['All India', 'Indian Railways (IREPS)', 'https://www.ireps.gov.in/'], ['All India', 'Central portal (CPPP)', 'https://eprocure.gov.in/eprocure/app'],
  ['Andhra Pradesh', '', 'https://tender.apeprocurement.gov.in/'], ['Assam', '', 'https://assamtenders.gov.in/'], ['Bihar', '', 'https://eproc2.bihar.gov.in/'], ['Gujarat', '', 'https://tender.nprocure.com/'],
  ['Karnataka', '', 'https://kppp.karnataka.gov.in/'], ['Kerala', '', 'https://etenders.kerala.gov.in/'], ['Madhya Pradesh', '', 'https://mptenders.gov.in/'], ['Maharashtra', '', 'https://mahatenders.gov.in/'],
  ['Odisha', '', 'https://tendersodisha.gov.in/'], ['Punjab', '', 'https://eproc.punjab.gov.in/'], ['Rajasthan', '', 'https://eproc.rajasthan.gov.in/'], ['Tamil Nadu', '', 'https://tntenders.gov.in/'],
  ['Telangana', '', 'https://tender.telangana.gov.in/'], ['Uttar Pradesh', '', 'https://etender.up.nic.in/'], ['West Bengal', '', 'https://wbtenders.gov.in/'],
];
/* ₹ the way a tender says it */
export const money = (n) => !n ? 'in the paper' : n >= C ? '₹' + +(n / C).toFixed(2) + ' crore' : n >= L ? '₹' + +(n / L).toFixed(2) + ' lakh' : '₹' + Math.round(n).toLocaleString('en-IN');
/* The deposit on railway works: 2% up to ₹1 crore, then ₹2 lakh and ½% of the rest, at most ₹1 crore (GCC). */
export const emdOf = (v) => v <= C ? v * 0.02 : Math.min(C, 2 * L + (v - C) * 0.005);
for (const t of ALL) {
  if (!KINDS[t.k] || !(t.close > t.open) || !/^https:\/\/www\.tenderdetail\.com\/Indian-Tenders\/TenderNotice\/\d+\/[0-9a-f]{32}$/.test(t.url)) throw new Error('tender ' + t.no);
  if (t.v && t.e && !/^RLDA/.test(t.no) && Math.abs(emdOf(t.v) - t.e) > 2100) throw new Error('deposit does not fit the value: ' + t.no);
}
if (new Set(ALL.map((t) => t.no)).size !== ALL.length) throw new Error('a tender twice');
