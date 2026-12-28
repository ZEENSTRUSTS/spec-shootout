import { ACTION_TYPES, type CamType, type Camera, type Drone, type Gimbal, type Product } from '../data/types';
import { colourRank } from './specRows';
import { canShoot, filmingOnly, focusKind, hasCamera, isCinema, isSealed, logName, resLabel, scoresFor, SENSOR_SCORE, takesPhotos, vfLabel, vfScore, videoStats } from './scoring';

export type Priority = 'hybrid' | 'photo' | 'video' | 'flight';

export interface Point {
  text: string;
  weight: number; // rough importance, used for ordering
}

export interface Verdict {
  level: 'strong' | 'upgrade' | 'side' | 'down';
  title: string;
  summary: string;
  /** points gained or lost; null when the two can't be scored against each other */
  delta: number | null;
  gains: Point[];
  losses: Point[];
  notes: string[];
}

const fmtPrice = (n: number) => `$${n.toLocaleString('en-US')}`;

function push(gains: Point[], losses: Point[], better: boolean | null, text: string, weight: number) {
  if (better === null) return;
  (better ? gains : losses).push({ text, weight });
}

const A_TYPE: Record<CamType, string> = {
  Mirrorless: 'a mirrorless camera',
  DSLR: 'a DSLR',
  Cinema: 'a cinema camera',
  Compact: 'a compact camera',
  Action: 'an action camera',
  '360': 'a 360 camera',
  'Pocket gimbal': 'a pocket gimbal camera',
};

/** `film`: the comparison is about filming only, so photo-only differences are left out. */
function cameraDiffs(a: Camera, b: Camera, gains: Point[], losses: Point[], notes: string[], film: boolean) {
  const stills = !film && takesPhotos(a) && takesPhotos(b);
  const ratio = b.sensor.mp / a.sensor.mp;
  if (stills && (ratio >= 1.15 || ratio <= 0.87))
    push(gains, losses, ratio > 1, `${b.sensor.mp}MP vs ${a.sensor.mp}MP resolution`, Math.abs(ratio - 1) * 10);
  if (a.sensor.size !== b.sensor.size)
    push(gains, losses, SENSOR_SCORE[b.sensor.size] > SENSOR_SCORE[a.sensor.size], `${b.sensor.size} sensor (from ${a.sensor.size})`, 8);
  if (/stacked|global/i.test(b.sensor.type) && !/stacked|global/i.test(a.sensor.type))
    gains.push({ text: `${b.sensor.type} — faster readout, less rolling shutter`, weight: 6 });
  if (/stacked|global/i.test(a.sensor.type) && !/stacked|global/i.test(b.sensor.type))
    losses.push({ text: /global/i.test(a.sensor.type) ? 'Loses the global shutter: fast movement can skew again' : 'Loses the stacked sensor: more rolling shutter', weight: 5 });

  if (!a.ibis && b.ibis) gains.push({ text: `Gains ${b.ibis.stops}-stop in-body stabilization`, weight: 8 });
  else if (a.ibis && !b.ibis) losses.push({ text: 'No in-body stabilization', weight: 8 });
  else if (a.ibis && b.ibis && Math.abs(b.ibis.stops - a.ibis.stops) >= 1)
    push(gains, losses, b.ibis.stops > a.ibis.stops, `IBIS ${b.ibis.stops} vs ${a.ibis.stops} stops`, 3);

  if (takesPhotos(a) !== takesPhotos(b))
    push(gains, losses, takesPhotos(b), takesPhotos(b) ? `Takes photos too (${b.sensor.mp}MP)` : 'Built for filming, not for photos', 9);
  if (stills && Math.abs(b.photo.eFps - a.photo.eFps) >= 5)
    push(gains, losses, b.photo.eFps > a.photo.eFps, `${b.photo.eFps} fps burst vs ${a.photo.eFps} fps`, Math.min(7, Math.abs(b.photo.eFps - a.photo.eFps) / 4));
  if (stills && b.photo.preCapture !== a.photo.preCapture)
    push(gains, losses, b.photo.preCapture, b.photo.preCapture ? 'Adds pre-capture (buffers shots before you press)' : 'No pre-capture', 4);
  // fixed-focus and manual cameras have no autofocus to rate, so say what they do instead
  const ka = focusKind(a);
  const kb = focusKind(b);
  if (ka !== kb) {
    if (kb === 'manual') losses.push({ text: 'Manual focus only', weight: 7 });
    else if (kb === 'auto') gains.push({ text: `Autofocus (${b.af.system})`, weight: 7 });
    else notes.push(`The ${b.model} has fixed focus: nearly everything is sharp, but backgrounds don’t blur.`);
  }
  const bothAuto = ka === 'auto' && kb === 'auto';
  if (stills && bothAuto && Math.abs(b.af.score - a.af.score) >= 3)
    push(gains, losses, b.af.score > a.af.score, b.af.score > a.af.score ? `Better subject-detection AF (${b.af.subjects.length} subject types)` : 'Older / weaker autofocus', Math.abs(b.af.score - a.af.score) / 2);

  const fa = a.body.vf;
  const fb = b.body.vf;
  if (!fa && fb) gains.push({ text: `Adds a viewfinder (${vfLabel(fb)})`, weight: 6 });
  else if (fa && !fb) losses.push({ text: 'No viewfinder', weight: 6 });
  else if (fa && fb && fa.kind !== fb.kind)
    notes.push(`Viewfinder changes from ${vfLabel(fa)} to ${vfLabel(fb)}${fb.kind === 'EVF' ? ' — you see exposure before you shoot' : ''}.`);
  else if (fa && fb && Math.abs(vfScore(fb) - vfScore(fa)) >= 8)
    push(gains, losses, vfScore(fb) > vfScore(fa), `Viewfinder: ${vfLabel(fb)} vs ${vfLabel(fa)}`, 2);
  if (bothAuto && Math.abs(b.af.video - a.af.video) >= 10)
    push(gains, losses, b.af.video > a.af.video, b.af.video > a.af.video ? 'Much more reliable autofocus while filming' : 'Weaker autofocus while filming', Math.abs(b.af.video - a.af.video) / 6);
  if (a.type !== b.type) notes.push(`Switching from ${A_TYPE[a.type]} to ${A_TYPE[b.type]}.`);

  const va = videoStats(a.video.modes);
  const vb = videoStats(b.video.modes);
  if (vb.maxWidth !== va.maxWidth && Math.abs(vb.maxWidth - va.maxWidth) > 300)
    push(gains, losses, vb.maxWidth > va.maxWidth, `Max video ${resLabel(vb.maxWidth)} vs ${resLabel(va.maxWidth)}`, 6);
  // "4K or larger", so a camera that films its whole sensor in 6K or 8K isn't told it can't do uncropped 4K
  if (vb.fullWidth !== va.fullWidth)
    push(
      gains,
      losses,
      vb.fullWidth > va.fullWidth,
      !vb.fullWidth ? 'No uncropped 4K' : !va.fullWidth ? `Uncropped 4K or larger, up to ${vb.fullWidth} fps` : `Uncropped 4K or larger at ${vb.fullWidth} fps vs ${va.fullWidth} fps`,
      6,
    );
  // a crop of up to 1.05× is the full width for all practical purposes
  const crop = (c: number | null) => (c == null ? 9 : c <= 1.05 ? 1 : c);
  const ca60 = crop(va.crop60);
  const cb60 = crop(vb.crop60);
  if (ca60 !== cb60) {
    const fmt = (c: number) => (c === 1 ? 'no crop' : `a ${c}× crop`);
    push(gains, losses, cb60 < ca60, cb60 === 9 ? 'No 4K60' : ca60 === 9 ? `Adds 4K60 with ${fmt(cb60)}` : `4K60 with ${fmt(cb60)} instead of ${fmt(ca60)}`, 5);
  }
  if (!!b.video.intRaw !== !!a.video.intRaw)
    push(gains, losses, !!b.video.intRaw, b.video.intRaw ? `Internal RAW video: ${b.video.intRaw}` : 'Loses internal RAW video', 6);
  // cameras that only record RAW are covered by the internal RAW line above
  if (a.video.modes.length && b.video.modes.length && a.video.chroma !== 'RAW' && b.video.chroma !== 'RAW') {
    const sa = colourRank(a);
    const sb = colourRank(b);
    if (sa !== sb) push(gains, losses, sb > sa, `${b.video.maxBit}-bit ${b.video.chroma} vs ${a.video.maxBit}-bit ${a.video.chroma}`, 3);
  }
  const logA = logName(a.video.log);
  const logB = logName(b.video.log);
  if (!logA !== !logB) push(gains, losses, !!logB, logB ? `Adds Log profile (${logB})` : 'No Log profile', 5);
  if (a.video.openGate !== b.video.openGate) push(gains, losses, b.video.openGate, b.video.openGate ? 'Open-gate recording (reframe for vertical)' : 'No open gate', 3);
  if (a.video.unlimited !== b.video.unlimited)
    push(gains, losses, b.video.unlimited, b.video.unlimited ? `Recording: ${b.video.recLimit}` : `Recording limit: ${b.video.recLimit}`, 3);
  if (vb.slowMo !== va.slowMo) push(gains, losses, vb.slowMo > va.slowMo, `Slow motion up to ${vb.slowMo || vb.maxFps} fps vs ${va.slowMo || va.maxFps} fps`, 2);
  // popular specific formats people ask about
  for (const [tier, fps, label] of [
    ['4K', 24, '4K 24p'],
    ['4K', 30, '4K 30p'],
    ['4K', 60, '4K 60p'],
    ['4K', 120, '4K 120p'],
    ['FHD', 120, '1080p 120'],
  ] as const) {
    const ca = canShoot(a, tier, fps);
    const cb = canShoot(b, tier, fps);
    if (!ca && cb) gains.push({ text: `Can shoot ${label}${cb.crop > 1.05 ? ` (${cb.crop}× crop)` : ' uncropped'}`, weight: 3 });
    else if (ca && !cb) losses.push({ text: `Can’t shoot ${label}`, weight: 3 });
  }

  const dw = b.body.weight - a.body.weight;
  if (Math.abs(dw) >= 80) push(gains, losses, dw < 0, `${Math.abs(dw)}g ${dw < 0 ? 'lighter' : 'heavier'}`, Math.abs(dw) / 100);
  const sealA = isSealed(a);
  const sealB = isSealed(b);
  if (sealA != null && sealB != null && sealA !== sealB) push(gains, losses, sealB, sealB ? (b.waterproof ? `Waterproof to ${b.waterproof} m` : 'Weather sealed') : 'Not weather sealed', 3);
  if (a.body.slots.length !== b.body.slots.length)
    push(gains, losses, b.body.slots.length > a.body.slots.length, b.body.slots.length > 1 ? 'Dual card slots (backup recording)' : 'Single card slot', 3);

  const fixedA = /^fixed/i.test(a.mount);
  const fixedB = /^fixed/i.test(b.mount);
  if (fixedB && !fixedA) notes.push(`The ${b.model} has a built-in lens, so your current lenses won’t fit.`);
  else if (fixedA && !fixedB) notes.push(`The ${b.model} uses interchangeable lenses (${b.mount}), so budget for at least one.`);
  else if (!fixedA && a.mount !== b.mount) notes.push(`Different mount (${a.mount} → ${b.mount}): budget for new lenses or an adapter.`);
  if (a.body.battery !== b.body.battery) notes.push(`Different battery (${b.body.battery}) — your spares won't carry over.`);
}

/** What changes in the pictures. Only meaningful when both drones have a camera. */
function droneCameraDiffs(a: Drone, b: Drone, gains: Point[], losses: Point[]) {
  const ma = a.cameras[0];
  const mb = b.cameras[0];
  if (ma.sensor !== mb.sensor)
    push(gains, losses, SENSOR_SCORE[mb.sensor] > SENSOR_SCORE[ma.sensor], `${mb.sensor} main sensor vs ${ma.sensor}`, 8);
  if (mb.mp !== ma.mp && Math.abs(mb.mp / ma.mp - 1) > 0.15) push(gains, losses, mb.mp > ma.mp, `${mb.mp}MP vs ${ma.mp}MP photos`, 3);
  if (b.cameras.length !== a.cameras.length)
    push(gains, losses, b.cameras.length > a.cameras.length, `${b.cameras.length} cameras vs ${a.cameras.length} (${b.cameras.map((c) => c.focal).join(' / ')})`, 7);
  const va = videoStats(a.video.modes);
  const vb = videoStats(b.video.modes);
  if (Math.abs(vb.maxWidth - va.maxWidth) > 300) push(gains, losses, vb.maxWidth > va.maxWidth, `Max video ${resLabel(vb.maxWidth)} vs ${resLabel(va.maxWidth)}`, 6);
  if (vb.any4k !== va.any4k)
    push(gains, losses, vb.any4k > va.any4k, vb.any4k && va.any4k ? `4K up to ${vb.any4k} fps vs ${va.any4k} fps` : vb.any4k ? `4K video, up to ${vb.any4k} fps` : 'No 4K video', 4);
  const pa = a.video.codecs.some((c) => /ProRes|DNG|RAW/i.test(c));
  const pb = b.video.codecs.some((c) => /ProRes|DNG|RAW/i.test(c));
  if (pa !== pb) push(gains, losses, pb, pb ? 'Pro codecs (ProRes / RAW)' : 'No ProRes / RAW', 4);
  if (a.video.vertical !== b.video.vertical) push(gains, losses, b.video.vertical, b.video.vertical ? 'True vertical shooting' : 'No true vertical', 3);
  if (a.photo.raw !== b.photo.raw) push(gains, losses, b.photo.raw, b.photo.raw ? 'RAW (DNG) photos' : 'No RAW photos', 3);
}

function droneDiffs(a: Drone, b: Drone, gains: Point[], losses: Point[], notes: string[]) {
  if (hasCamera(a) && hasCamera(b)) droneCameraDiffs(a, b, gains, losses);
  else if (hasCamera(a) !== hasCamera(b)) push(gains, losses, hasCamera(b), hasCamera(b) ? 'Has its own camera' : 'No camera of its own: it lifts yours', 12);

  const fa = a.flight;
  const fb = b.flight;
  if (Math.abs(fb.time - fa.time) >= 4) push(gains, losses, fb.time > fa.time, `${fb.time} min flight time vs ${fa.time} min`, Math.abs(fb.time - fa.time) / 3);
  if (Math.abs(fb.rangeKm - fa.rangeKm) >= 3) push(gains, losses, fb.rangeKm > fa.rangeKm, `${fb.rangeKm} km range vs ${fa.rangeKm} km`, 3);
  const ob = { 'omni-lidar': 4, omni: 3, forward: 2, downward: 1 };
  if (fa.obstacle !== fb.obstacle) push(gains, losses, ob[fb.obstacle] > ob[fa.obstacle], `Obstacle sensing: ${fb.obstacleText}`, 6);
  if (fa.sub250 !== fb.sub250)
    push(gains, losses, fb.sub250, fb.sub250 ? 'Under 250 g — lighter registration rules in many regions' : 'Over 250 g — may need registration / licensing', 5);
  if (Math.abs(fb.wind - fa.wind) >= 1) push(gains, losses, fb.wind > fa.wind, `Handles ${fb.wind} m/s wind vs ${fa.wind} m/s`, 2);
  notes.push('Check local drone rules: weight class and remote-ID requirements differ by country.');
}

function gimbalDiffs(a: Gimbal, b: Gimbal, gains: Point[], losses: Point[], notes: string[]) {
  const kg = (x: number) => (x < 1 ? `${Math.round(x * 1000)} g` : `${x} kg`);
  if (a.payload !== b.payload) push(gains, losses, b.payload > a.payload, `Payload ${kg(b.payload)} vs ${kg(a.payload)}`, 6);
  if (Math.abs(b.battery - a.battery) >= 1) push(gains, losses, b.battery > a.battery, `${b.battery} h battery vs ${a.battery} h`, 4);
  const dw = b.weight - a.weight;
  if (Math.abs(dw) >= 60) push(gains, losses, dw < 0, `${Math.abs(dw)} g ${dw < 0 ? 'lighter' : 'heavier'}`, 4);
  const lidar = (g: Gimbal) => /LiDAR/i.test(g.focus);
  if (lidar(a) !== lidar(b)) push(gains, losses, lidar(b), lidar(b) ? 'LiDAR autofocus for manual lenses' : 'No LiDAR focusing', 5);
  const trk = (g: Gimbal) => /module|transmitter|tracker/i.test(g.tracking);
  if (trk(a) !== trk(b)) push(gains, losses, trk(b), trk(b) ? `Subject tracking without the phone app (${b.tracking})` : 'Tracking needs the phone app', 5);
  const vert = (g: Gimbal) => /native/i.test(g.vertical);
  if (vert(a) !== vert(b)) push(gains, losses, vert(b), vert(b) ? 'Native vertical shooting' : 'No native vertical mode', 3);
  const newExtras = b.extras.filter((x) => !a.extras.includes(x));
  if (newExtras.length) gains.push({ text: `Adds: ${newExtras.join(', ')}`, weight: 2 });
  if (a.cls !== b.cls) notes.push(`These are different classes: a ${a.cls.toLowerCase()} gimbal vs a ${b.cls.toLowerCase()} gimbal.`);
}

/** `film` can be forced on when the pair is part of a bigger line-up that is compared on filming. */
export function verdict(current: Product, target: Product, priority: Priority, film = priority !== 'photo' && filmingOnly([current, target])): Verdict {
  const sa = scoresFor(current);
  const sb = scoresFor(target);
  const gains: Point[] = [];
  const losses: Point[] = [];
  const notes: string[] = [];
  const cine = [current, target].filter(isCinema);
  if (film && cine.length) notes.push(cine.length === 2 ? 'Both are cinema cameras, so this compares filming only.' : `The ${cine[0].model} is a cinema camera, so this compares filming only. Photos aren’t counted.`);

  if (current.kind === 'camera' && target.kind === 'camera') cameraDiffs(current, target, gains, losses, notes, film);
  if (current.kind === 'drone' && target.kind === 'drone') droneDiffs(current, target, gains, losses, notes);
  if (current.kind === 'gimbal' && target.kind === 'gimbal') gimbalDiffs(current, target, gains, losses, notes);

  const weighted = (s: typeof sa) => {
    if (film) return s.video;
    switch (priority) {
      case 'photo':
        return s.photo * 0.75 + s.video * 0.25;
      case 'video':
        return s.photo * 0.25 + s.video * 0.75;
      case 'flight':
        return (s.flight ?? s.overall) * 0.6 + s.overall * 0.4;
      default:
        return s.overall;
    }
  };
  const delta = Math.round(weighted(sb) - weighted(sa));

  const yearGap = target.year - current.year;
  if (yearGap > 0) notes.push(`${yearGap} year${yearGap > 1 ? 's' : ''} newer generation.`);
  if (yearGap < 0) notes.push(`${-yearGap} year${yearGap < -1 ? 's' : ''} older — may be cheaper used, but nearer end of firmware support.`);
  const dp = target.price - current.price;
  if (dp !== 0) notes.push(`Launch price ${dp > 0 ? 'higher' : 'lower'} by ${fmtPrice(Math.abs(dp))} (${fmtPrice(target.price)} vs ${fmtPrice(current.price)}).`);

  gains.sort((x, y) => y.weight - x.weight);
  losses.sort((x, y) => y.weight - x.weight);

  const focus = film ? 'filming' : { hybrid: 'all-round use', photo: 'photos', video: 'video', flight: 'flying' }[priority];
  const pts = (n: number) => `${n} point${Math.abs(n) === 1 ? '' : 's'}`;
  const name = target.model;

  // Asked about photos, but a cinema camera without a photo mode has no photo score to compare
  const noPhotos = (p: Product) => p.kind === 'camera' && !takesPhotos(p);
  if (priority === 'photo' && (noPhotos(current) || noPhotos(target))) {
    const both = noPhotos(current) && noPhotos(target);
    const [level, title, summary]: [Verdict['level'], string, string] = both
      ? ['side', 'Neither is a photo camera', 'Both are built for filming, so there is no photo score to compare. Pick “Video” to compare them on filming.']
      : noPhotos(target)
        ? ['down', 'Not a photo camera', `The ${name} is built for filming and isn’t scored on photos. For photos, the ${current.model} is the better tool.`]
        : ['strong', 'Strong upgrade for photos', `The ${current.model} is built for filming and isn’t scored on photos, so the ${name} is the clear choice for photos.`];
    return { level, title, summary, delta: null, gains, losses, notes };
  }

  // A pocket-sized camera and a film-set camera do different jobs, however the points fall
  const small = (p: Product) => p.kind === 'camera' && (ACTION_TYPES.includes(p.type) || p.type === 'Compact');
  const apart = (isCinema(current) && small(target)) || (small(current) && isCinema(target));
  const apartTip = isCinema(target) ? 'It’s made for film crews, so check the size, price and lenses before you switch.' : 'It does a different job, so check it suits the way you work.';
  let level: Verdict['level'];
  let title: string;
  let summary: string;
  if (delta >= 12) {
    level = 'strong';
    title = apart ? 'Films much better, but it’s a different kind of camera' : 'Strong upgrade — go for it';
    summary = apart
      ? `The ${name} scores ${pts(delta)} higher for filming. ${apartTip}`
      : `The ${name} is a big step up for ${focus} (+${pts(delta)}).`;
  } else if (delta >= 5) {
    level = 'upgrade';
    title = apart ? 'Films better, but it’s a different kind of camera' : 'Worthwhile upgrade';
    summary = apart ? `The ${name} scores ${pts(delta)} higher for filming. ${apartTip}` : `A clear improvement for ${focus} (+${pts(delta)}). Worth it if the gains below match how you shoot.`;
  } else if (delta > -3) {
    level = 'side';
    title = 'Sidegrade — probably skip';
    summary = `${delta === 0 ? `They score the same for ${focus}.` : `Only ${delta > 0 ? '+' : '−'}${pts(Math.abs(delta))} for ${focus}.`} Switch only if a specific feature below is a must-have.`;
  } else {
    level = 'down';
    title = 'Step down — the first one is better';
    summary = `The ${name} scores ${pts(-delta)} lower for ${focus}. The ${current.model} is the better tool.`;
  }
  if (level !== 'down' && dp > 0 && delta > 0 && dp / delta > 250 && level !== 'strong')
    summary += ` Note: you'd pay roughly ${fmtPrice(Math.round(dp / delta))} per point gained.`;

  return { level, title, summary, delta, gains, losses, notes };
}
