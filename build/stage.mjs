/* The home page's lit railway: which trains run on it, from the app's own timetable.
   node build/stage.mjs ../ne-construction-erp command-net.json   → assets/stage.json
   (command-net.json is what the office page gets from /mp-api/command-net: the lines and the cities.)
   The trains, their days, stops and hours are the real timetable; the company and its people are made up. */
import fs from 'node:fs';
const D = JSON.parse(fs.readFileSync(process.argv[2] + '/manpower-app/www/ne-trains-crawled.json', 'utf8')), N = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const WANT = [['20503', 6], ['20505', 6], ['15959', 5], ['12423', 7], ['12424', 7], ['15657', 5], ['15658', 5], ['12505', 6], ['12506', 6], ['12509', 5], ['15631', 5], ['13175', 5], ['13176', 5], ['12507', 5], ['15909', 6], ['15910', 6], ['22501', 5], ['12345', 6], ['12346', 6], ['12067', 4], ['14037', 5], ['15960', 5]];
const r2 = (n) => Math.round(n * 100) / 100, r3 = (n) => Math.round(n * 1000) / 1000;
const runs = WANT.map(([no, crew]) => { const t = D.TRAINS.find((x) => x.no === no); if (!t || !t.dep) { console.log('not in the timetable:', no); return null; }
  return { no, crew, days: t.runs ? t.runs.split(',').map((d) => 'SunMonTueWedThuFriSat'.indexOf(d) / 3) : null, dep: (+t.dep.slice(0, 2)) * 60 + (+t.dep.slice(3)), h: r2(t.hours), route: t.stops.filter((s) => D.STATIONS[s.c] && D.STATIONS[s.c][1] != null).map((s) => [r2(D.STATIONS[s.c][1]), r2(D.STATIONS[s.c][2]), r3(s.h / t.hours)]) }; }).filter(Boolean);
const sites = [['Dibrugarh station', 27.47, 94.94, 14, 9], ['Riverside bridge', 26.62, 92.8, 34, 4], ['Guwahati depot', 26.18, 91.75, 18, 11], ['Barak Valley highway', 24.83, 92.79, 28, 3], ['New Jalpaiguri', 26.68, 88.44, 12, 7], ['Howrah yard', 22.58, 88.33, 11, 6]];
fs.writeFileSync(new URL('../assets/stage.json', import.meta.url), JSON.stringify({ net: { pts: N.pts.map((p) => [r2(p[0]), r2(p[1])]), lines: N.lines.map((l) => [l[0], l[1]]), places: N.places }, runs, sites }));
console.log(runs.length, 'trains');
