/**
 * Second round of gap-fillers: late-2026 releases and missing compacts / cinema bodies from the big five,
 * action cameras from smaller brands, every non-DJI drone, and more gimbal makers.
 * Everything here is marked `verify`: check the maker's spec page before relying on a number.
 */
import { cam as camBase, drone as droneBase, R, type CamIn, type DroneIn } from './build';
import type { Gimbal } from './types';

const cam = (i: CamIn) => camBase({ verify: true, ...i });
const drone = (i: DroneIn) => droneBase({ verify: true, ...i });

const FHD = '1920x1080';
const HD = '1280x720';
const UHD = '3840x2160';
const DCI = '4096x2160';
const K27 = '2720x1530';
const NONE = ['—'];
const FACE = ['Face'];
const EYE = ['Face / Eye'];
const H26 = ['H.264', 'H.265'];
const FAST = `Full HD|${FHD}|${R.fhd120}`;
const FHD60 = `Full HD|${FHD}|${R.all60}`;
const P_X = ['USB-C', 'Wi-Fi', 'Bluetooth'];
const P_C = ['USB-C', 'Micro HDMI', 'Mic in', 'Headphone out', 'Wi-Fi', 'Bluetooth'];
const P_PRO = ['USB-C', 'Full-size HDMI', 'Mic in', 'Headphone out', 'Wi-Fi', 'Bluetooth'];
const SUBJ = ['People (eye/face/head/body)', 'Animals', 'Birds', 'Vehicles', 'Planes', 'Trains'];

export const bigFiveExtras = [
  /* ═════════════ Canon ═════════════ */
  cam({
    id: 'canon-g1x-iii', brand: 'Canon', model: 'PowerShot G1 X Mark III', short: 'G1 X III', year: 2017, price: 1299, mount: 'Fixed 24-72mm eq. f/2.8-5.6', type: 'Compact', seg: 'Premium compact',
    s: ['APS-C', 24.2, 'CMOS', 1.6], iso: [100, 25600], fps: [9, 9], sh: '1/2000 (leaf)', af: ['Dual Pixel CMOS AF', 49, 66, FACE], vaf: 66,
    v: { codecs: ['H.264'], m: [FHD60] },
    vf: 'EVF 2.36', scr: '3.0" 1.04M-dot vari-angle touch', g: 399, seal: true, slots: ['SD UHS-I'], bat: 'NB-13L', ports: ['Micro USB', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['APS-C sensor with a zoom in a pocket body', 'No 4K video'],
  }),
  cam({
    id: 'canon-sx70', brand: 'Canon', model: 'PowerShot SX70 HS', short: 'SX70 HS', year: 2018, price: 549, mount: 'Fixed 21-1365mm eq. (65× zoom)', type: 'Compact', seg: 'Superzoom', look: 'bridge',
    s: ['1/2.3-inch', 20.3, 'BSI CMOS', 5.6], iso: [100, 3200], fps: [10, 10], sh: '1/2000', af: ['Contrast-detect, 9 points', 9, 42, FACE], vaf: 35,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|25,30`, FHD60] },
    vf: 'EVF 2.36', scr: '3.0" 922k-dot vari-angle', g: 610, slots: ['SD'], bat: 'LP-E12', ports: ['USB', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['65× zoom for birds and the moon', 'Struggles in low light'],
  }),
  cam({
    id: 'canon-v10', brand: 'Canon', model: 'PowerShot V10', short: 'V10', year: 2023, price: 429, mount: 'Fixed 19mm eq. f/2.8', type: 'Compact', seg: 'Vlog compact',
    s: ['1-inch', 15.2, 'BSI stacked CMOS'], iso: [125, 12800], fps: [null, 0], noMech: true, sh: '1/2000', af: ['Contrast-detect', 31, 45, FACE], vaf: 45,
    v: { codecs: ['H.264'], rec: '1 h', m: [`4K UHD|${UHD}|${R.cine}|1.1`, FHD60] },
    scr: '2.0" flip-up touch', g: 211, slots: ['microSD'], bat: 'Built-in 1250 mAh', ports: ['USB-C', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['Pocket vlogger with its own stand', 'Can overheat in 4K'],
  }),
  cam({
    id: 'canon-r8ii', brand: 'Canon', model: 'EOS R8 Mark II', short: 'R8 II', year: 2026, price: 1899, mount: 'Canon RF', type: 'Mirrorless', seg: 'Enthusiast full frame',
    s: ['Full Frame', 24.2, 'CMOS'], iso: [100, 102400], fps: [6, 40], pre: true, sh: '1/4000, 1/16000 (e)', af: ['Dual Pixel CMOS AF II', 1053, 88, SUBJ.slice(0, 4)], vaf: 86, ibis: 7.5,
    v: { log: ['C-Log3', 'HDR PQ'], codecs: H26, bit: 10, ch: '4:2:2', rec: '6 h (2 h above 60p)', m: [`4K UHD|${UHD}|${R.all60}|1||Oversampled from 6K`, `Full HD|${FHD}|${R.fhd120},150,180`] },
    vf: 'EVF 2.36 0.7', scr: '3.0" 1.62M-dot vari-angle touch', g: 546, seal: true, slots: ['SD UHS-II'], bat: 'LP-E17', ports: P_C,
    hl: ['Adds stabilisation and an AF joystick', '499 g body only'],
  }),

  /* ═════════════ Sony ═════════════ */
  cam({
    id: 'sony-a99ii', brand: 'Sony', model: 'Alpha 99 II', short: 'a99 II', year: 2016, price: 3199, mount: 'Sony A', type: 'DSLR', seg: 'A-mount flagship', look: 'dslr-pro',
    s: ['Full Frame', 42.4, 'BSI CMOS'], iso: [100, 25600, '50–102,400'], fps: [12, 12], sh: '1/8000', af: ['Hybrid 79 + 399 points', 399, 76, EYE], vaf: 55, ibis: 4.5,
    v: { log: ['S-Log2', 'S-Log3'], codecs: ['XAVC S'], m: [`4K UHD|${UHD}|${R.cine}`, FAST] },
    vf: 'EVF 2.36 0.78', scr: '3.0" 1.23M-dot 3-way tilt', g: 849, seal: true, slots: ['SD', 'SD'], bat: 'NP-FM500H', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Headphone out', 'Wi-Fi', 'Bluetooth'],
    hl: ['The last great A-mount body', '42MP at 12 fps'],
  }),
  cam({
    id: 'sony-a77ii', brand: 'Sony', model: 'Alpha 77 II', short: 'a77 II', year: 2014, price: 1199, mount: 'Sony A', type: 'DSLR', seg: 'A-mount enthusiast',
    s: ['APS-C', 24.3, 'CMOS'], iso: [100, 25600, '50–25,600'], fps: [12, 12], sh: '1/8000', af: ['79-point phase detect (15 cross)', 79, 66, EYE], vaf: 48, ibis: 4.5,
    v: { codecs: ['XAVC S', 'AVCHD'], m: [`Full HD|${FHD}|${R.all60}`] },
    vf: 'EVF 2.36 0.71', scr: '3.0" 1.23M-dot 3-way tilt', g: 647, seal: true, slots: ['SD'], bat: 'NP-FM500H', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Wi-Fi'],
    hl: ['Translucent mirror gives live AF while shooting', 'Cheap used sport body'],
  }),
  cam({
    id: 'sony-rx1rii', brand: 'Sony', model: 'RX1R II', year: 2015, price: 3299, mount: 'Fixed 35mm f/2', type: 'Compact', seg: 'Premium full-frame compact',
    s: ['Full Frame', 42.4, 'BSI CMOS'], iso: [100, 25600, '50–102,400'], fps: [5, 5], sh: '1/4000 (leaf)', af: ['Hybrid, 399 phase points', 399, 64, EYE], vaf: 45,
    v: { log: ['S-Log2'], codecs: ['XAVC S'], m: [`Full HD|${FHD}|${R.all60},120`] },
    vf: 'EVF 2.36 0.74', scr: '3.0" 1.23M-dot tilt', g: 507, slots: ['SD'], bat: 'NP-BX1', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Wi-Fi'],
    hl: ['Pop-up viewfinder', 'World-first variable low-pass filter'],
  }),
  cam({
    id: 'sony-hx99', brand: 'Sony', model: 'Cyber-shot HX99', short: 'HX99', year: 2018, price: 449, mount: 'Fixed 24-720mm eq. (30× zoom)', type: 'Compact', seg: 'Travel zoom',
    s: ['1/2.3-inch', 18.2, 'BSI CMOS', 5.6], iso: [80, 6400], fps: [10, 10], sh: '1/2000', af: ['Contrast-detect', 25, 45, EYE], vaf: 35,
    v: { codecs: ['XAVC S'], m: [`4K UHD|${UHD}|25,30`, `Full HD|${FHD}|${R.all60},120`] },
    vf: 'EVF 0.64', scr: '3.0" 922k-dot 180° flip touch', g: 242, slots: ['microSD / M2'], bat: 'NP-BX1', ports: ['Micro USB', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['30× zoom in a shirt pocket', 'Pop-up viewfinder'],
  }),
  cam({
    id: 'sony-fx5', brand: 'Sony', model: 'FX5', year: 2026, price: 4899, mount: 'Sony E', type: 'Cinema', seg: 'Compact cinema', look: 'cinema',
    s: ['Full Frame', 16.6, 'Stacked Exmor RS'], iso: [80, 102400, 'Base 800 / 4,000 / 12,800'], fps: [null, 0], noMech: true, sh: '1/8000 (e)', af: ['Fast Hybrid AF (real-time recognition)', 759, 86, SUBJ.slice(0, 5)], vaf: 92, ibis: 5.5,
    v: { log: ['S-Log3', 'S-Cinetone', 'HLG'], codecs: ['X-OCN', 'XAVC HS', 'XAVC S-I'], bit: 10, ch: '4:2:2', raw: '16-bit X-OCN (5K60)', ext: 'RAW over HDMI', og: true, unl: true, rec: 'Unlimited', m: [`5K 3:2 open gate|4992x3328|${R.all60}|1|16:raw|5K120 is promised in firmware 2.0 (Aug 2027 or later)`, `4K UHD|${UHD}|${R.all60},100,120|1||4K240 is promised in firmware 2.0 (Aug 2027 or later)`, `Full HD|${FHD}|${R.fhd240}`] },
    scr: '3.5" 2.76M-dot touch', g: 734, seal: true, slots: ['CFexpress A / SD', 'CFexpress A / SD'], bat: 'NP-SA100', ports: ['Full-size HDMI', 'USB-C', 'XLR (top handle)', 'Timecode', 'Mic in', 'Headphone out', 'Ethernet', 'Wi-Fi'],
    hl: ['Internal 16-bit X-OCN and open gate', 'Venice-style colour in an FX3-sized body'],
  }),

  /* ═════════════ Nikon ═════════════ */
  cam({
    id: 'nikon-p1000', brand: 'Nikon', model: 'Coolpix P1000', short: 'P1000', year: 2018, price: 999, mount: 'Fixed 24-3000mm eq. (125× zoom)', type: 'Compact', seg: 'Extreme superzoom', look: 'bridge',
    s: ['1/2.3-inch', 16, 'BSI CMOS', 5.6], iso: [100, 6400], fps: [7, 7], af: ['Contrast-detect', 99, 40, FACE], vaf: 32,
    v: { codecs: ['H.264'], ext: 'Clean HDMI', m: [`4K UHD|${UHD}|25,30`, FHD60] },
    vf: 'EVF 2.36', scr: '3.2" 921k-dot vari-angle', g: 1415, slots: ['SD'], bat: 'EN-EL20a', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['3000mm: fills the frame with the moon', 'Needs good light'],
  }),
  cam({
    id: 'nikon-p950', brand: 'Nikon', model: 'Coolpix P950', short: 'P950', year: 2020, price: 799, mount: 'Fixed 24-2000mm eq. (83× zoom)', type: 'Compact', seg: 'Superzoom', look: 'bridge',
    s: ['1/2.3-inch', 16, 'BSI CMOS', 5.6], iso: [100, 6400], fps: [7, 7], af: ['Contrast-detect', 99, 41, FACE], vaf: 32,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|25,30`, FHD60] },
    vf: 'EVF 2.36', scr: '3.2" 921k-dot vari-angle', g: 1005, slots: ['SD'], bat: 'EN-EL20a', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['83× zoom that is easier to carry', 'Shoots RAW'],
  }),
  cam({
    id: 'nikon-p1100', brand: 'Nikon', model: 'Coolpix P1100', short: 'P1100', year: 2025, price: 1099, mount: 'Fixed 24-3000mm eq. (125× zoom)', type: 'Compact', seg: 'Extreme superzoom', look: 'bridge',
    s: ['1/2.3-inch', 16, 'BSI CMOS', 5.6], iso: [100, 6400], fps: [7, 7], af: ['Contrast-detect', 99, 41, FACE], vaf: 33,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|25,30`, `Full HD|${FHD}|25,30,50,60`] },
    vf: 'EVF 2.36', scr: '3.2" 921k-dot vari-angle', g: 1410, slots: ['SD'], bat: 'EN-EL20a', ports: ['USB-C', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['P1000 with USB-C and a new bird mode', 'Longest zoom you can buy'],
  }),
  cam({
    id: 'nikon-z5iic', brand: 'Nikon', model: 'Z5IIC', year: 2026, price: 1399, mount: 'Nikon Z', type: 'Mirrorless', seg: 'Creator full frame', look: 'compact',
    s: ['Full Frame', 24.5, 'BSI CMOS'], iso: [100, 64000, '50–204,800'], fps: [14, 30], pre: true, sh: '1/8000', shift: 96, af: ['Hybrid PDAF, 3D tracking', 273, 86, SUBJ], vaf: 80, ibis: 7.5,
    v: { log: ['N-Log', 'HLG'], codecs: ['N-RAW', 'H.264', 'H.265'], bit: 10, ch: '4:2:0', raw: 'N-RAW 12-bit', rec: '125 min', m: [`4K N-RAW|4032x2268|${R.cine}|1|12:raw`, `4K UHD|${UHD}|${R.cine}`, `4K60 (DX)|${UHD}|50,60|1.5`, FAST] },
    scr: '3.2" 1M-dot vari-angle touch', g: 620, seal: true, slots: ['SD UHS-II'], bat: 'EN-EL15c', ports: P_C,
    hl: ['Z5II without the viewfinder, $300 cheaper', 'Cheapest new full-frame Nikon'],
  }),
  cam({
    id: 'nikon-z70', brand: 'Nikon', model: 'Z70', year: 2026, price: 2199, mount: 'Nikon Z (DX)', type: 'Mirrorless', seg: 'APS-C flagship',
    s: ['APS-C', 41, 'BSI CMOS'], iso: [100, 25600, '50–51,200'], fps: [11, 30], pre: true, sh: '1/4000, 1/16000 (e)', af: ['Hybrid PDAF, 3D tracking', 459, 92, SUBJ], vaf: 88, ibis: 7.5,
    v: { log: ['N-Log', 'HLG'], codecs: ['N-RAW', 'ProRes RAW HQ', 'ProRes 422 HQ', 'H.265', 'H.264'], bit: 10, ch: '4:2:2', raw: '12-bit N-RAW (8K60) / ProRes RAW', rec: '125 min', m: [`8K N-RAW|7824x4400|${R.all60}|1|12:raw`, `8K UHD|7680x4320|${R.cine}|1|10:420|H.265`, `4K RAW|3912x2200|${R.all60}|1|12:raw|N-RAW or ProRes RAW`, `4K UHD|${UHD}|${R.all60}`, `4K UHD|${UHD}|${R.hi}|2.1|10:420|H.265 or N-RAW`, `Full HD|${FHD}|${R.all60}`, `Full HD|${FHD}|${R.hi}|1.3`] },
    vf: 'EVF 3.69 0.8', scr: '3.2" 1.04M-dot vari-angle touch', g: 682, seal: true, slots: ['CFexpress B / XQD', 'SD UHS-II'], bat: 'EN-EL15c', ports: P_C,
    hl: ['The long-awaited D500 successor', 'Internal 8K60 RAW on APS-C'],
  }),

  /* ═════════════ Fujifilm ═════════════ */
  cam({
    id: 'fujifilm-x70', brand: 'Fujifilm', model: 'X70', year: 2016, price: 699, mount: 'Fixed 28mm eq. f/2.8', type: 'Compact', seg: 'Street compact',
    s: ['APS-C', 16.3, 'X-Trans CMOS II'], iso: [200, 6400, '100–51,200'], fps: [8, 8], sh: '1/4000, 1/32000 (e)', af: ['Hybrid PDAF, 77 points', 77, 48, EYE], vaf: 28,
    v: { codecs: ['H.264'], m: [FHD60] },
    scr: '3.0" 1.04M-dot 180° flip touch', g: 340, slots: ['SD'], bat: 'NP-95', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Wi-Fi'],
    hl: ['Pocket X100 with a flip screen', 'Now a collector item'],
  }),
  cam({
    id: 'fujifilm-xf10', brand: 'Fujifilm', model: 'XF10', year: 2018, price: 499, mount: 'Fixed 28mm eq. f/2.8', type: 'Compact', seg: 'Street compact',
    s: ['APS-C', 24.2, 'CMOS'], iso: [200, 12800, '100–51,200'], fps: [6, 6], sh: '1/4000, 1/16000 (e)', af: ['Hybrid, 91 points', 91, 38, EYE], vaf: 20,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|15`, FHD60] },
    scr: '3.0" 1.04M-dot fixed touch', g: 279, slots: ['SD'], bat: 'NP-95', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['Cheapest pocket APS-C', 'Slow autofocus'],
  }),
  cam({
    id: 'fujifilm-x-half', brand: 'Fujifilm', model: 'X half', year: 2025, price: 849, mount: 'Fixed 32mm eq. f/2.8', type: 'Compact', seg: 'Fun / film-style', look: 'retro',
    s: ['1-inch', 17.7, 'BSI CMOS (vertical)'], iso: [200, 12800], fps: [null, 0], sh: '1/2000', rawBits: 8, af: ['Contrast detection', 1, 42, FACE], vaf: 18,
    v: { codecs: ['H.264'], m: ['Vertical 1080p|1080x1440|24,48'] },
    vf: 'OVF 0.38', scr: '2.4" vertical touch', g: 240, slots: ['SD'], bat: 'NP-W126S', ports: P_X,
    hl: ['Shoots vertical like a half-frame film camera', 'JPEG only, with film-camera mode'],
  }),
  cam({
    id: 'fujifilm-eterna-55', brand: 'Fujifilm', model: 'GFX ETERNA 55', short: 'ETERNA 55', year: 2025, price: 16499, mount: 'Fujifilm G / PL', type: 'Cinema', seg: 'Large-format cinema',
    s: ['Medium Format', 102, 'BSI CMOS (43.8×32.9mm)'], iso: [400, 12800, '100–25,600; 800 / 3,200 dual base'], fps: [null, 0], noMech: true, af: ['Hybrid PDAF', 425, 60, EYE], vaf: 60,
    v: { log: ['F-Log2', 'F-Log2 C'], codecs: ['ProRes 422 HQ / 422 / LT', 'H.265'], bit: 10, ch: '4:2:2', ext: 'RAW over HDMI', og: true, unl: true, rec: 'Until media full', m: [`4K 4:3 open gate|3840x2880|${R.cine},48|1`, `DCI 4K / UHD|${DCI}|${R.all60}|1`, `5.8K 2.39:1|5824x2436|${R.cine}|1`, `8K DCI|8192x4320|24|1.42`, `8K UHD|7680x4320|${R.cine}|1.52`, `Full HD|${FHD}|${R.fhd120}|1`] },
    scr: '5" detachable + side screens', g: 2000, slots: ['CFexpress B', 'SD UHS-II'], bat: 'NP-W235 / V-mount', ports: ['12G-SDI', 'Full-size HDMI', 'Mic in', 'Headphone out', 'Timecode', 'Genlock', 'Ethernet', 'USB-C'],
    hl: ['Fujifilm’s first cinema camera', 'Taller sensor than large-format cinema bodies'],
  }),
  cam({
    id: 'fujifilm-xt6', brand: 'Fujifilm', model: 'X-T6', year: 2026, price: 2099, mount: 'Fujifilm X', type: 'Mirrorless', seg: 'Enthusiast', look: 'retro',
    s: ['APS-C', 40.2, 'X-Trans CMOS (BSI)'], iso: [125, 12800, '64–51,200'], fps: [15, 20], pre: true, sh: '1/8000, 1/180000 (e)', af: ['Hybrid PDAF (X-Processor 6)', 425, 88, SUBJ], vaf: 80, ibis: 8,
    v: { log: ['F-Log', 'F-Log2', 'HLG'], codecs: H26, bit: 10, ch: '4:2:2', m: [`8K|7680x4320|${R.cine}`, `DCI 4K / UHD HQ|${DCI}|${R.cine}|1||Oversampled from 8K`, `DCI 4K / UHD|${DCI}|50,60|1.14`, `Full HD|${FHD}|${R.cine}|1`, `Full HD|${FHD}|50,60|1.14`, `Full HD|${FHD}|100,120,200,240|1.23`] },
    vf: 'EVF 3.69 0.8', scr: '3.0" 3-way tilt touch', g: 578, seal: true, slots: ['SD UHS-II', 'SD UHS-II'], bat: 'NP-W255', ports: ['USB-C', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['Autofocus that finally matches rivals', '8K video in classic X-T style'],
  }),

  /* ═════════════ Panasonic ═════════════ */
  cam({
    id: 'panasonic-eva1', brand: 'Panasonic', model: 'AU-EVA1', short: 'EVA1', year: 2017, price: 7495, mount: 'Canon EF', type: 'Cinema', seg: 'Cinema',
    s: ['Super 35', 17.2, 'CMOS (5.7K)', 1.45], iso: [200, 25600, '800 / 2500 dual native'], fps: [null, 0], noMech: true, af: ['One-shot AF', 1, 15, NONE], vaf: 10,
    v: { log: ['V-Log'], codecs: ['H.264 All-I 4:2:2', 'H.265'], bit: 10, ch: '4:2:2', ext: '5.7K RAW over SDI', unl: true, rec: 'Until media full', m: [`DCI 4K|${DCI}|${R.all60}|1`, `2K|2048x1080|${R.fhd240}|2`, '5.7K RAW|5720x3016|24,25,30|1|10:raw:ext'] },
    scr: '3.5" touch', g: 1200, slots: ['SD UHS-I', 'SD UHS-I'], bat: 'AG-VBR', ports: ['SDI', 'Full-size HDMI', 'XLR ×2', 'Timecode'],
    hl: ['Built-in ND and infrared night shooting', 'Bargain used cinema camera'],
  }),
  cam({
    id: 'panasonic-lx100ii', brand: 'Panasonic', model: 'Lumix LX100 II', short: 'LX100 II', year: 2018, price: 999, mount: 'Fixed 24-75mm eq. f/1.7-2.8', type: 'Compact', seg: 'Premium compact',
    s: ['4/3', 17, 'CMOS', 2.2], iso: [200, 25600], fps: [11, 11], sh: '1/4000, 1/16000 (e)', af: ['DFD contrast-detect, 49 points', 49, 55, EYE], vaf: 45,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|${R.cine}|1.2`, FHD60] },
    vf: 'EVF 2.76 0.7', scr: '3.0" 1.24M-dot fixed touch', g: 392, slots: ['SD'], bat: 'DMW-BLG10', ports: ['USB-C', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['Bright zoom and real dials', 'Shares its insides with the Leica D-Lux 7'],
  }),
  cam({
    id: 'panasonic-zs200', brand: 'Panasonic', model: 'Lumix ZS200 / TZ200', short: 'ZS200', year: 2018, price: 799, mount: 'Fixed 24-360mm eq. f/3.3-6.4', type: 'Compact', seg: 'Travel zoom',
    s: ['1-inch', 20.1, 'CMOS'], iso: [125, 12800], fps: [10, 10], sh: '1/2000, 1/16000 (e)', af: ['DFD contrast-detect, 49 points', 49, 54, EYE], vaf: 42,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|${R.cine}|1.5`, `Full HD|${FHD}|${R.all60},120`] },
    vf: 'EVF 2.33 0.53', scr: '3.0" 1.24M-dot fixed touch', g: 340, slots: ['SD'], bat: 'DMW-BLG10', ports: ['Micro USB', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['15× zoom with a 1-inch sensor', 'One-camera holidays'],
  }),
  cam({
    id: 'panasonic-fz1000ii', brand: 'Panasonic', model: 'Lumix FZ1000 II', short: 'FZ1000 II', year: 2019, price: 899, mount: 'Fixed 25-400mm eq. f/2.8-4', type: 'Compact', seg: 'Bridge', look: 'bridge',
    s: ['1-inch', 20.1, 'CMOS'], iso: [125, 12800], fps: [12, 12], sh: '1/4000, 1/16000 (e)', af: ['DFD contrast-detect, 49 points', 49, 58, EYE], vaf: 48,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|${R.cine}|1.4`, `Full HD|${FHD}|${R.all60},120`] },
    vf: 'EVF 2.36 0.74', scr: '3.0" 1.24M-dot vari-angle touch', g: 808, slots: ['SD UHS-I'], bat: 'DMW-BLC12', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['One bright 16× lens for everything', 'Good starter for family and wildlife'],
  }),
  cam({
    id: 'panasonic-bgh1', brand: 'Panasonic', model: 'Lumix BGH1', short: 'BGH1', year: 2020, price: 1999, mount: 'Micro Four Thirds', type: 'Cinema', seg: 'Cinema box',
    s: ['Micro Four Thirds', 10.2, 'CMOS'], iso: [160, 51200, 'Dual native'], fps: [null, 0], noMech: true, af: ['DFD contrast-detect', 225, 45, EYE], vaf: 45,
    v: { log: ['V-Log L', 'HLG'], codecs: H26, bit: 10, ch: '4:2:2', ext: 'ProRes RAW over HDMI', unl: true, rec: 'Unlimited', m: [`DCI 4K / UHD|${DCI}|${R.all60}`, `Full HD|${FHD}|${R.fhd240}`] },
    scr: 'No screen (external monitor)', g: 545, slots: ['SD UHS-II', 'SD UHS-II'], bat: 'AG-VBR', ports: ['SDI', 'Full-size HDMI', 'Timecode', 'Genlock', 'Ethernet (PoE+)', 'USB-C'],
    hl: ['GH5S brains in a cube', 'Runs over one Ethernet cable'],
  }),
  cam({
    id: 'panasonic-bs1h', brand: 'Panasonic', model: 'Lumix BS1H', short: 'BS1H', year: 2021, price: 3499, mount: 'Leica L', type: 'Cinema', seg: 'Full-frame cinema box',
    s: ['Full Frame', 24.2, 'CMOS'], iso: [100, 51200, 'Dual native'], fps: [null, 0], noMech: true, af: ['DFD contrast-detect', 225, 48, EYE], vaf: 48,
    v: { log: ['V-Log', 'HLG'], codecs: H26, bit: 10, ch: '4:2:2', ext: 'ProRes RAW / BRAW 5.9K', og: true, unl: true, rec: 'Unlimited', m: [`6K 3:2 open gate|5952x3968|24|1|10:420`, `5.9K|5888x3312|${R.cine}|1|10:420`, `DCI 4K / UHD|${DCI}|${R.cine}`, `4K60 (S35)|${DCI}|50,60|1.5|10:420`, FAST] },
    scr: 'No screen (external monitor)', g: 585, slots: ['SD UHS-II', 'SD UHS-II'], bat: 'AG-VBR', ports: ['SDI', 'Full-size HDMI', 'Timecode', 'Genlock', 'Ethernet (PoE+)', 'USB-C'],
    hl: ['S1H in a box for rigs and drones', 'Netflix approved'],
  }),
  cam({
    id: 'panasonic-shx1', brand: 'Panasonic', model: 'Lumix SHX1', short: 'SHX1', year: 2026, price: 4699, mount: 'Leica L', type: 'Cinema', seg: 'Compact cinema', look: 'cinema',
    s: ['Full Frame', 24.1, 'Partially stacked CMOS'], iso: [100, 51200, '50–204,800; dual native'], fps: [null, 0], noMech: true, af: ['Phase Hybrid AF', 779, 80, SUBJ.slice(0, 4)], vaf: 82, ibis: 8,
    v: { log: ['V-Log', 'HLG', 'ARRI LogC3'], codecs: ['ProRes RAW HQ', 'ProRes 422 HQ', 'H.265', 'H.264'], bit: 10, ch: '4:2:2', raw: '12-bit ProRes RAW HQ (BRAW to USB SSD)', og: true, unl: true, rec: 'Unlimited', m: [`6K 3:2 open gate|5952x3968|${R.cine}|1|10:420`, `5.1K 3:2 open gate|5088x3392|${R.all60}|1.17|10:420`, `5.8K ProRes RAW|5760x3040|${R.cine}|1|12:raw`, `DCI 4K / UHD|${DCI}|${R.all60}|1|10:422`, `4K UHD|${UHD}|100,120|1.24|10:420|DCI 4K: 1.17×`, FAST] },
    scr: 'Side touch monitor', g: 984, slots: ['CFexpress B', 'SD UHS-II'], bat: 'V-mount (plate built in)', ports: ['12G-SDI', 'Full-size HDMI', 'Timecode', 'XLR (optional handle)', 'Mic in', 'Headphone out', 'USB-C (SSD recording)', 'USB-C (power)'],
    hl: ['Lumix’s first cinema camera', 'Announced November 2026, ships January 2027'],
  }),
];

const EIS_OLD = { fps: [null, 0] as [null, number], noMech: true, sh: '1/8000 (e)', stab: 'eis' as const };
export const actionExtras = [
  cam({
    id: 'gopro-mission-1-pro-ils', brand: 'GoPro', model: 'Mission 1 Pro ILS', year: 2026, price: 699, mount: 'Micro Four Thirds', type: 'Action', seg: 'Interchangeable-lens action camera',
    s: ['1-inch', 50, 'CMOS'], iso: [25, 6400], ...EIS_OLD, sh: '1/16000 (e)', batt: 300, af: ['Manual focus lenses', 0, 12, NONE], vaf: 10,
    v: { log: ['GP-Log2', 'HLG'], codecs: ['H.265'], bit: 10, og: true, unl: true, rec: 'Until battery / card', m: [`8K|7680x4320|${R.all60}`, `8K Open Gate (4:3)|8192x6144|${R.cine}`, `4K (4:3)|4000x3000|${R.all60},100,120`, `4K UHD|${UHD}|${R.all60},100,120,200,240`, `Full HD|${FHD}|${R.fhd240},480,960|1||960 fps in 10-second bursts`] },
    scr: '2.59" OLED touch + 1.4" front', g: 197, slots: ['microSD'], bat: 'Enduro 2, 2150 mAh', ports: P_X,
    hl: ['A GoPro that takes real lenses', 'No autofocus at all'],
  }),
  cam({
    id: 'insta360-ace-pro-3', brand: 'Insta360', model: 'Ace Pro 3', year: 2026, price: 500, mount: 'Fixed 22mm eq. f/1.77-4 (14mm lens mod included)', type: 'Action', seg: 'Action camera',
    s: ['1/1.1-inch', 50, 'Square CMOS'], iso: [100, 6400], ...EIS_OLD, af: ['Autofocus (first Ace with AF)', 1, 60, FACE], wp: 20, batt: 300,
    v: { log: ['I-Log', 'Dolby Vision'], codecs: ['H.265'], bit: 10, unl: true, rec: 'Until battery / card', m: [`8K|7680x4320|${R.cine}|1|8:420`, `4K UHD|${UHD}|${R.all60},100,120`, `Full HD|${FHD}|${R.fhd240}`] },
    scr: '2.5" OLED flip touch + front', g: 161, slots: ['50GB internal', 'microSD'], bat: 'Removable 2250 mAh', ports: P_X,
    hl: ['Mechanical aperture and real autofocus', 'Greater China only so far; price converted from ¥3,298'],
  }),
  cam({
    id: 'insta360-luna-ultra', brand: 'Insta360', model: 'Luna Ultra', year: 2026, price: 769, mount: 'Dual: 20mm eq. f/1.8 + 60mm eq. f/2', type: 'Pocket gimbal', seg: 'Pocket gimbal camera',
    s: ['1-inch', 37, 'CMOS (main) + 1/1.3-inch tele'], iso: [100, 6400], fps: [null, 0], noMech: true, sh: '1/8000 (e)', af: ['PDAF + Deep Track', 1, 80, ['Face / subject tracking']], stab: 'gimbal',
    v: { log: ['I-Log', 'Dolby Vision'], codecs: ['H.265'], bit: 10, unl: true, rec: 'Until battery / storage', m: [`8K|7680x4320|${R.cine}|1||Main camera`, `4K UHD|${UHD}|${R.all60},100,120|1||Main camera`, `4K UHD (tele)|${UHD}|${R.all60}|3||Telephoto camera`, `Full HD|${FHD}|${R.fhd240}`] },
    scr: '2.0" detachable OLED touch', g: 233, slots: ['47GB internal', 'microSD'], bat: '1550 mAh', ports: P_X,
    hl: ['Two Leica lenses on a pocket gimbal', 'Screen detaches into a remote'],
  }),
  cam({
    id: 'insta360-luna-pro', brand: 'Insta360', model: 'Luna Pro', year: 2026, price: 599, mount: 'Fixed 20mm eq. f/1.8', type: 'Pocket gimbal', seg: 'Pocket gimbal camera',
    s: ['1-inch', 37, 'CMOS'], iso: [100, 6400], fps: [null, 0], noMech: true, sh: '1/8000 (e)', af: ['PDAF + Deep Track', 1, 79, ['Face / subject tracking']], stab: 'gimbal',
    v: { log: ['I-Log', 'Dolby Vision'], codecs: ['H.265'], bit: 10, unl: true, rec: 'Until battery / storage', m: [`8K|7680x4320|${R.cine}`, `4K UHD|${UHD}|${R.all60},100,120`, `Full HD|${FHD}|${R.fhd240}`] },
    scr: '2.0" detachable OLED touch', g: 215, slots: ['47GB internal', 'microSD'], bat: '1550 mAh', ports: P_X,
    hl: ['Luna Ultra’s main camera for less', '8K from a pocket gimbal'],
  }),
  cam({
    id: 'sony-x3000', brand: 'Sony', model: 'Action Cam FDR-X3000', short: 'FDR-X3000', year: 2016, price: 399, mount: 'Fixed 17mm eq. f/2.8', type: 'Action', seg: 'Action camera',
    s: ['1/2.3-inch', 8.2, 'BSI CMOS'], iso: [100, 3200], ...EIS_OLD, af: ['Fixed focus', 0, 30, NONE], wp: 0.5, batt: 115,
    v: { codecs: ['XAVC S'], unl: true, rec: 'Until battery / card', m: [`4K UHD|${UHD}|24,25,30`, `Full HD|${FHD}|${R.fhd120}`] },
    scr: 'Status LCD (live-view remote)', g: 114, slots: ['microSD'], bat: 'NP-BX1', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Wi-Fi'],
    hl: ['Optical stabilisation in an action cam', 'Waterproof only in its case'],
  }),
  cam({
    id: 'sony-rx0ii', brand: 'Sony', model: 'RX0 II', year: 2019, price: 699, mount: 'Fixed 24mm eq. f/4', type: 'Action', seg: 'Premium tiny camera',
    s: ['1-inch', 15.3, 'Stacked Exmor RS'], iso: [80, 12800], fps: [null, 16], noMech: true, sh: '1/32000 (e)', af: ['Contrast-detect, 25 points', 25, 48, EYE], vaf: 30, stab: 'eis', wp: 10, batt: 60,
    v: { log: ['S-Log2'], codecs: ['XAVC S'], ext: 'Clean 4K HDMI', m: [`4K UHD|${UHD}|24,25,30`, `Full HD|${FHD}|${R.fhd120},240`] },
    scr: '1.5" 180° flip', g: 132, slots: ['microSD'], bat: 'NP-BJ1', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['1-inch sensor in a waterproof cube', 'Crushproof to 200 kg'],
  }),
  cam({
    id: 'garmin-virb-ultra-30', brand: 'Garmin', model: 'VIRB Ultra 30', year: 2016, price: 499, mount: 'Fixed wide', type: 'Action', seg: 'Action camera',
    s: ['1/2.3-inch', 12, 'CMOS'], iso: [100, 6400], ...EIS_OLD, af: ['Fixed focus', 0, 28, NONE], wp: 40, batt: 75,
    v: { codecs: ['H.264'], unl: true, rec: 'Until battery / card', m: [`4K UHD|${UHD}|30`, `2.7K|2704x1520|30,60`, `Full HD|${FHD}|30,60,120`] },
    scr: '1.75" touch', g: 89, slots: ['microSD'], bat: '1250 mAh', ports: ['USB', 'Wi-Fi', 'Bluetooth', 'ANT+'],
    hl: ['Overlays speed, altitude and heart rate', 'Discontinued'],
  }),
  cam({
    id: 'sjcam-sj10-pro', brand: 'SJCAM', model: 'SJ10 Pro', year: 2020, price: 219, mount: 'Fixed 170° f/2.6', type: 'Action', seg: 'Budget action camera',
    s: ['1/2.3-inch', 12, 'CMOS'], iso: [100, 6400], ...EIS_OLD, af: ['Fixed focus', 0, 26, NONE], wp: 5, batt: 100,
    v: { codecs: H26, unl: true, rec: 'Until battery / card', m: [`4K UHD|${UHD}|24,30,60`, `2.7K|${K27}|30,60`, `Full HD|${FHD}|30,60,120`] },
    scr: '2.33" touch + front status', g: 125, slots: ['microSD'], bat: '1300 mAh', ports: ['USB-C', 'Wi-Fi', 'Mic (adapter)'],
    hl: ['4K60 on a budget', 'Waterproof without a case'],
  }),
  cam({
    id: 'sjcam-c300', brand: 'SJCAM', model: 'C300 Pocket', short: 'C300', year: 2023, price: 199, mount: 'Fixed 154°', type: 'Action', seg: 'Pocket action camera',
    s: ['1/2.3-inch', 12, 'CMOS'], iso: [100, 6400], ...EIS_OLD, af: ['Fixed focus', 0, 26, NONE], wp: 30, batt: 180,
    v: { codecs: H26, unl: true, rec: 'Until battery / card', m: [`4K UHD|${UHD}|30`, `2.7K|${K27}|30,60`, `Full HD|${FHD}|30,60,120`] },
    scr: '1.3" + 0.96" dual', g: 96, slots: ['microSD'], bat: '1000 mAh + battery grip', ports: ['USB-C', 'Wi-Fi', 'Bluetooth'],
    hl: ['Thumb camera with a clip-on battery handle', 'Very long run time for the price'],
  }),
  cam({
    id: 'akaso-brave-7', brand: 'AKASO', model: 'Brave 7', year: 2021, price: 169, mount: 'Fixed 170° f/2.8', type: 'Action', seg: 'Budget action camera',
    s: ['1/2.8-inch', 20, 'CMOS (interpolated)'], iso: [100, 3200], ...EIS_OLD, af: ['Fixed focus', 0, 24, NONE], wp: 10, batt: 90,
    v: { codecs: ['H.264'], unl: true, rec: 'Until battery / card', m: [`4K UHD|${UHD}|30`, `2.7K|${K27}|30`, `Full HD|${FHD}|30,60`] },
    scr: '2.0" touch + 1.4" front', g: 127, slots: ['microSD'], bat: '1350 mAh ×2', ports: ['USB-C', 'Micro HDMI', 'Wi-Fi'],
    hl: ['Front screen and spare battery in the box', 'Good first action camera'],
  }),
  cam({
    id: 'akaso-brave-8', brand: 'AKASO', model: 'Brave 8', year: 2022, price: 279, mount: 'Fixed wide', type: 'Action', seg: 'Budget action camera',
    s: ['1/2-inch', 48, 'Quad-Bayer CMOS'], iso: [100, 6400], ...EIS_OLD, af: ['Fixed focus', 0, 27, NONE], wp: 10, batt: 90,
    v: { codecs: H26, unl: true, rec: 'Until battery / card', m: [`4K UHD|${UHD}|30,60`, `2.7K|${K27}|30,60,120`, `Full HD|${FHD}|30,60,120,200`] },
    scr: '2.0" touch + front', g: 134, slots: ['microSD'], bat: '1550 mAh ×2', ports: ['USB-C', 'Wi-Fi', 'Bluetooth'],
    hl: ['48MP photos and 4K60', 'Charging hub usually included'],
  }),
  cam({
    id: 'ricoh-theta-sc2', brand: 'Ricoh', model: 'THETA SC2', year: 2019, price: 299, mount: 'Dual fisheye f/2', type: '360', seg: 'Entry 360 camera',
    s: ['1/2.3-inch', 14, 'Dual CMOS'], iso: [64, 3200], fps: [null, 0], noMech: true, sh: '1/25000 (e)', af: ['Fixed focus', 0, 26, NONE], stab: 'eis', batt: 60,
    v: { codecs: ['H.264'], rec: '3 min', m: ['4K 360°|3840x1920|30', '2K 360°|1920x960|30'] },
    scr: 'Status OLED', g: 104, slots: ['14GB internal'], bat: 'Built-in', ports: ['Micro USB', 'Wi-Fi', 'Bluetooth'],
    hl: ['The simplest 360 camera', 'Three-minute clips'],
  }),
  cam({
    id: 'ricoh-theta-z1', brand: 'Ricoh', model: 'THETA Z1', year: 2019, price: 999, mount: 'Dual fisheye f/2.1-5.6', type: '360', seg: 'Pro 360 photo camera',
    s: ['1-inch', 23, 'Dual BSI CMOS'], iso: [80, 6400], fps: [null, 0], noMech: true, sh: '1/25000 (e)', af: ['Fixed focus', 0, 28, NONE], stab: 'eis', batt: 60,
    v: { codecs: ['H.264'], rec: '5-25 min', m: ['4K 360°|3840x1920|30', '2K 360°|1920x960|30'] },
    scr: '0.93" OLED status', g: 182, slots: ['51GB internal'], bat: 'Built-in', ports: P_X,
    hl: ['Best 360 stills: 1-inch sensors and RAW', 'Loved for property tours'],
  }),
  cam({
    id: 'ricoh-theta-x', brand: 'Ricoh', model: 'THETA X', year: 2022, price: 799, mount: 'Dual fisheye f/2.4', type: '360', seg: '360 camera',
    s: ['1/2-inch', 60, 'Dual CMOS'], iso: [50, 3200], fps: [null, 0], noMech: true, sh: '1/16000 (e)', af: ['Fixed focus', 0, 30, NONE], stab: 'eis', batt: 30,
    v: { codecs: H26, rec: '25 min', m: ['5.7K 360°|5760x2880|30', '4K 360°|3840x1920|30,60', '8K 360° (low rate)|7680x3840|2,5,10'] },
    scr: '2.25" touch', g: 170, slots: ['46GB internal', 'microSD'], bat: 'DB-110', ports: P_X,
    hl: ['60MP 360 stills', 'Big touchscreen and swappable battery'],
  }),
  cam({
    id: 'kandao-qoocam-3', brand: 'Kandao', model: 'QooCam 3', year: 2023, price: 349, mount: 'Dual fisheye f/1.6', type: '360', seg: '360 camera',
    s: ['1/1.5-inch', 62, 'Dual CMOS'], iso: [100, 6400], fps: [null, 0], noMech: true, sh: '1/8000 (e)', af: ['Fixed focus', 0, 32, NONE], stab: 'eis', wp: 10, batt: 90,
    v: { codecs: H26, bit: 10, unl: true, rec: 'Until battery / card', m: ['5.7K 360°|5760x2880|24,25,30', '4K 360°|3840x1920|30,60', `4K single lens|${UHD}|30,60`] },
    scr: '1.8" touch', g: 247, slots: ['microSD'], bat: '1600 mAh', ports: P_X,
    hl: ['Bright f/1.6 lenses', 'Cheaper than the big names'],
  }),
  cam({
    id: 'kandao-qoocam-3-ultra', brand: 'Kandao', model: 'QooCam 3 Ultra', year: 2024, price: 599, mount: 'Dual fisheye f/1.6', type: '360', seg: '360 camera',
    s: ['1/1.7-inch', 96, 'Dual CMOS'], iso: [100, 6400], fps: [null, 0], noMech: true, sh: '1/6400 (e)', af: ['Fixed focus', 0, 32, NONE], stab: 'eis', wp: 10, batt: 50,
    v: { log: ['K-Log'], codecs: H26, bit: 10, unl: true, rec: 'Until battery / storage', m: ['8K 360°|7680x3840|24,25,30', '5.7K 360°|5760x2880|24,25,30,50,60', '4K 360°|3840x1920|100,120', '4K single-lens|3840x2160|24,25,30,50,60,100'] },
    scr: '1.8" touch', g: 336, slots: ['128GB internal', 'microSD'], bat: '2280 mAh', ports: P_X,
    hl: ['8K 360 with 10-bit colour', 'Fast charging and built-in GPS'],
  }),
  cam({
    id: 'feiyu-pocket-3', brand: 'FeiyuTech', model: 'Feiyu Pocket 3', short: 'Pocket 3', year: 2023, price: 349, mount: 'Fixed 130° f/2.5', type: 'Pocket gimbal', seg: 'Pocket gimbal camera',
    s: ['1/2.3-inch', 12, 'CMOS'], iso: [100, 6400], fps: [null, 0], noMech: true, sh: '1/8000 (e)', af: ['Fixed focus + AI tracking', 1, 40, ['Face / subject tracking']], stab: 'gimbal', batt: 180,
    v: { codecs: H26, unl: true, rec: 'Until battery / card', m: [`4K UHD|${UHD}|24,25,30,50,60`, `Full HD|${FHD}|${R.fhd120}`] },
    scr: '1.3" on detachable handle', g: 102, slots: ['microSD'], bat: 'Head + handle batteries', ports: P_X,
    hl: ['Camera head detaches from the handle', 'Wireless remote framing'],
  }),
  cam({
    id: 'fimi-palm-2', brand: 'FIMI', model: 'PALM 2', year: 2020, price: 199, mount: 'Fixed 128° f/2.2', type: 'Pocket gimbal', seg: 'Budget pocket gimbal',
    s: ['1/2.3-inch', 16, 'CMOS'], iso: [100, 3200], fps: [null, 0], noMech: true, sh: '1/8000 (e)', af: ['Contrast-detect + tracking', 1, 38, ['Face / subject tracking']], stab: 'gimbal', batt: 300,
    v: { codecs: H26, unl: true, rec: 'Until battery / card', m: [`4K UHD|${UHD}|25,30`, `2.7K|${K27}|30,60`, `Full HD|${FHD}|30,60,120`] },
    scr: '1.22" touch', g: 127, slots: ['microSD'], bat: '1000 mAh', ports: P_X,
    hl: ['Cheapest way into pocket gimbals', 'Wide lens for selfies'],
  }),
];

const NOLOG = { codecs: H26, bit: 8 };
export const otherDrones = [
  /* ═════════════ Antigravity / HoverAir ═════════════ */
  drone({
    id: 'antigravity-a1', brand: 'Antigravity', model: 'A1', year: 2025, price: 1599, seg: '360 drone', look: 'fpv', use: 'FPV',
    cams: [['Dual 360 lenses', '1/1.28-inch', 55, '360° (dual fisheye)', 'f/2.2', '8K30 360°']],
    v: { codecs: H26, bit: 8, mbps: 170, vertical: true, m: ['8K 360°|7680x3840|24,25,30|Dual 360 lenses', '5.2K 360°|5248x2624|24,25,30,50,60|Dual 360 lenses', '4K 360°|3840x1920|100|Dual 360 lenses'] },
    photo: [true, 'INSP / DNG', ['55MP 360°', 'HDR', 'Burst', 'AEB']],
    f: { min: 24, km: 10, tx: 'OmniLink 360 (goggles)', kmh: 58, wind: 10.7, obs: 'forward', obsText: 'Forward and downward vision', g: 249, storage: '20GB + microSD', gimbal: 'None: reframe in 360 afterwards' },
    hl: ['Films everything, choose the angle later', 'Drone is invisible in the footage; goggles included'],
  }),
  drone({
    id: 'hoverair-x1', brand: 'HoverAir', model: 'X1', year: 2023, price: 429, seg: 'Self-flying', look: 'flip',
    cams: [['Main', '1/2.8-inch', 12, '16mm', 'f/2.2', '2.7K30']],
    v: { codecs: H26, bit: 8, mbps: 50, vertical: true, m: ['2.7K|2704x1520|30|Main', `Full HD|${FHD}|30,60|Main`] },
    photo: [false, 'JPEG', ['12MP', 'Snapshot']],
    f: { min: 11, km: 0.03, tx: 'Wi-Fi to phone', kmh: 25, wind: 7.9, obs: 'downward', obsText: 'Downward vision only', g: 125, storage: '32GB internal', gimbal: '1-axis + EIS' },
    hl: ['Takes off from your palm, no controller', 'Folds like a book'],
  }),
  drone({
    id: 'hoverair-x1-pro', brand: 'HoverAir', model: 'X1 PRO', year: 2024, price: 499, seg: 'Self-flying', look: 'flip',
    cams: [['Main', '1/2-inch', 12, '17mm', 'f/2.8', '4K60']],
    v: { codecs: H26, bit: 8, mbps: 100, m: [`4K UHD|${UHD}|24,25,30,50,60|Main`, `2.7K vertical|1512x2688|24,25,30,50,60|Main|8:420|Cropped from the sensor`, `Full HD|${FHD}|24,25,30,50,60,100,120|Main`] },
    photo: [false, 'JPEG', ['12MP', 'Snapshot']],
    f: { min: 16, km: 0.5, tx: 'Wi-Fi (1 km with Beacon)', kmh: 42, wind: 10.7, obs: 'downward', obsText: 'Downward vision + rear collision detection', g: 192, storage: '32GB + microSD', gimbal: '2-axis + EIS' },
    hl: ['Follows skiers and cyclists hands-free', 'Fully caged propellers'],
  }),
  drone({
    id: 'hoverair-x1-promax', brand: 'HoverAir', model: 'X1 PROMAX', year: 2024, price: 699, seg: 'Self-flying', look: 'flip',
    cams: [['Main', '1/1.3-inch', 48, '16mm', 'f/2.55', '8K30']],
    v: { log: ['H-Log', 'HLG'], codecs: H26, bit: 10, mbps: 160, hdr: 'HLG', m: [`8K|7680x4320|24,25,30|Main|8:420`, `4K UHD|${UHD}|24,25,30,50,60,100,120|Main|10:420|10-bit up to 60p`, `4K vertical|2160x3840|24,25,30|Main|8:420|Cropped from the sensor`, `Full HD|${FHD}|24,25,30,50,60,100,120|Main`] },
    photo: [false, 'JPEG', ['48MP', 'Snapshot']],
    f: { min: 16, km: 0.5, tx: 'Wi-Fi (1 km with Beacon)', kmh: 42, wind: 10.7, obs: 'downward', obsText: 'Downward vision + rear collision detection', g: 192, storage: '64GB + microSD', gimbal: '2-axis + EIS' },
    hl: ['8K follow-me drone in your palm', 'Rear sensing while it films you'],
  }),
  drone({
    id: 'hoverair-aqua', brand: 'HoverAir', model: 'AQUA', year: 2025, price: 999, seg: 'Waterproof self-flying', look: 'mini',
    cams: [['Main', '1/1.28-inch', 12, '24mm', 'f/2.55', '4K100']],
    v: { log: ['H-Log', 'HLG'], codecs: H26, bit: 10, mbps: 160, hdr: 'HLG', m: [`4K UHD|${UHD}|24,25,30,50,60,100|Main`, `4K vertical|2160x3840|24,25,30|Main|10:420|Cropped from the sensor`, `Full HD|${FHD}|24,25,30,50,60,100|Main`] },
    photo: [true, 'JPEG / DNG', ['12MP']],
    f: { min: 23, km: 1, tx: 'Lighthouse wearable tracker', kmh: 54, wind: 17, obs: 'downward', obsText: 'Downward sensing only', g: 249, storage: '128GB internal', gimbal: '1-axis + EIS' },
    hl: ['Floats, and takes off from water', 'IP67: made for surf, kayak and foil'],
  }),

  /* ═════════════ Autel ═════════════ */
  drone({
    id: 'autel-evo-ii', brand: 'Autel', model: 'EVO II', year: 2020, price: 1495, seg: 'Prosumer', look: 'mavic',
    cams: [['Main', '1/2-inch', 48, '25.6mm', 'f/1.8', '8K25']],
    v: { log: ['A-Log'], codecs: H26, bit: 10, mbps: 120, hdr: '4K HDR', m: ['8K|7680x4320|24,25|Main', `6K|5760x3240|${R.cine}|Main`, `4K UHD|${UHD}|${R.all60}|Main`] },
    photo: [true, 'JPEG / DNG', ['48MP', 'AEB', 'HDR']],
    f: { min: 40, km: 9, tx: '2.4 GHz', kmh: 72, wind: 17, obs: 'omni', obsText: '12 vision sensors, all directions', g: 1127, storage: '8GB + microSD', gimbal: '3-axis mechanical' },
    hl: ['First folding drone with 8K', 'No geofencing'],
  }),
  drone({
    id: 'autel-evo-ii-pro', brand: 'Autel', model: 'EVO II Pro V3', short: 'EVO II Pro', year: 2022, price: 2099, seg: 'Prosumer', look: 'mavic',
    cams: [['Main', '1-inch', 20, '28.6mm', 'f/2.8–f/11', '6K30']],
    v: { log: ['A-Log'], codecs: H26, bit: 10, mbps: 120, hdr: '4K HDR', m: [`6K|5472x3076|${R.cine}|Main`, `4K UHD|${UHD}|${R.all60}|Main`, `Full HD|${FHD}|${R.fhd120}|Main`] },
    photo: [true, 'JPEG / DNG', ['20MP', 'AEB', 'HDR']],
    f: { min: 40, km: 15, tx: 'SkyLink 2.0', kmh: 72, wind: 17, obs: 'omni', obsText: '12 vision sensors, all directions', g: 1191, storage: '8GB + microSD', gimbal: '3-axis mechanical' },
    hl: ['1-inch sensor with variable aperture', 'Closest rival to the Mavic 2 Pro'],
  }),
  drone({
    id: 'autel-evo-nano-plus', brand: 'Autel', model: 'EVO Nano+', year: 2022, price: 949, seg: 'Sub-250 g', look: 'mini',
    cams: [['Main', '1/1.28-inch', 50, '23mm', 'f/1.9', '4K30']],
    v: { ...NOLOG, mbps: 100, hdr: '4K HDR', m: [`4K UHD|${UHD}|${R.cine}|Main`, '2.7K|2720x1530|24,25,30,50,60|Main', FHD60 + '|Main'] },
    photo: [true, 'JPEG / DNG', ['50MP', 'HDR', 'AEB']],
    f: { min: 28, km: 10, tx: 'SkyLink', kmh: 54, wind: 10.7, obs: 'forward', obsText: 'Forward, backward and downward', g: 249, storage: 'microSD', gimbal: '3-axis mechanical' },
    hl: ['Big sensor under 250 g', 'Comes in bright colours'],
  }),
  drone({
    id: 'autel-evo-lite-plus', brand: 'Autel', model: 'EVO Lite+', year: 2022, price: 1549, seg: 'Prosumer', look: 'air',
    cams: [['Main', '1-inch', 20, '29mm', 'f/2.8–f/11', '6K30']],
    v: { ...NOLOG, mbps: 120, hdr: '4K HDR', m: [`6K|5472x3076|${R.cine}|Main`, `4K UHD|${UHD}|${R.all60}|Main`, `Full HD|${FHD}|${R.fhd120}|Main`] },
    photo: [true, 'JPEG / DNG', ['20MP', 'HDR', 'AEB']],
    f: { min: 40, km: 12, tx: 'SkyLink', kmh: 68, wind: 14, obs: 'forward', obsText: 'Forward, backward and downward', g: 835, storage: '6GB + microSD', gimbal: '3-axis mechanical' },
    hl: ['1-inch camera with adjustable aperture', 'Strong night footage'],
  }),
  drone({
    id: 'autel-evo-max-4t', brand: 'Autel', model: 'EVO Max 4T', year: 2023, price: 8999, seg: 'Enterprise', look: 'mavic', use: 'Enterprise',
    cams: [['Wide', '1/1.28-inch', 50, '23mm', 'f/1.9', '4K30'], ['Zoom', '1/2-inch', 48, '64–234mm (10× optical)', 'f/2.8–4.8', '4K30'], ['Thermal', '1/2-inch', 0.3, '640×512', '—', '640p30']],
    v: { codecs: H26, bit: 8, mbps: 90, m: [`4K UHD|${UHD}|30|Wide`, `4K UHD|${UHD}|30|Zoom`, 'Thermal|640x512|30|Thermal'] },
    photo: [true, 'JPEG / DNG / R-JPEG', ['Laser rangefinder', 'Target tracking']],
    f: { min: 42, km: 20, tx: 'SkyLink 3.0', kmh: 83, wind: 12, obs: 'omni', obsText: 'Vision plus mmWave radar', g: 1620, storage: '128GB internal', gimbal: '3-axis mechanical' },
    hl: ['Radar sees wires and works in rain', 'Popular with police and rescue teams'],
  }),

  /* ═════════════ Potensic / FIMI / Holy Stone ═════════════ */
  drone({
    id: 'potensic-atom', brand: 'Potensic', model: 'ATOM', year: 2023, price: 300, seg: 'Budget sub-250 g', look: 'mini',
    cams: [['Main', '1/2.3-inch', 12, '26mm', 'f/2.2', '4K30']],
    v: { ...NOLOG, mbps: 40, m: [`4K UHD|${UHD}|30|Main`, `2.7K|${K27}|30|Main`, `Full HD|${FHD}|30,60|Main`] },
    photo: [true, 'JPEG / DNG', ['12MP']],
    f: { min: 32, km: 6, tx: 'PixSync 2.0', kmh: 58, wind: 10.7, obs: 'downward', obsText: 'Downward vision only', g: 249, storage: 'microSD', gimbal: '3-axis mechanical' },
    hl: ['Proper 3-axis gimbal for beginner money', 'Main rival to the DJI Mini 4K'],
  }),
  drone({
    id: 'potensic-atom-2', brand: 'Potensic', model: 'ATOM 2', year: 2025, price: 350, seg: 'Budget sub-250 g', look: 'mini',
    cams: [['Main', '1/2-inch', 48, '26mm', 'f/1.8', '4K30']],
    v: { ...NOLOG, mbps: 80, hdr: '4K HDR', m: [`4K UHD|${UHD}|24,25,30|Main`, `2.7K|${K27}|24,25,30|Main`, `Full HD|${FHD}|24,25,30,60,120|Main`] },
    photo: [true, 'JPEG / DNG', ['48MP', '12MP', 'AEB']],
    f: { min: 32, km: 10, tx: 'PixSync 4.0', kmh: 58, wind: 10.7, obs: 'downward', obsText: 'Downward vision only', g: 245, storage: 'microSD', gimbal: '3-axis mechanical' },
    hl: ['AI subject tracking on a budget', '1/2-inch sensor and 48MP photos'],
  }),
  drone({
    id: 'fimi-x8-se-2022', brand: 'FIMI', model: 'X8 SE 2022 V2', short: 'X8 SE', year: 2022, price: 500, seg: 'Mid-range', look: 'air',
    cams: [['Main', '1/2-inch', 48, '24mm', 'f/1.6', '4K30']],
    v: { codecs: H26, bit: 8, mbps: 100, hdr: 'HDR', m: [`4K UHD|${UHD}|${R.cine}|Main`, FHD60 + '|Main'] },
    photo: [true, 'JPEG / DNG', ['48MP', 'AEB']],
    f: { min: 35, km: 10, tx: 'RokLink', kmh: 65, wind: 10, obs: 'downward', obsText: 'Downward vision only', g: 768, storage: 'microSD', gimbal: '3-axis mechanical' },
    hl: ['Rainproof and good value', 'Can carry a megaphone or drop payload'],
  }),
  drone({
    id: 'fimi-x8-mini', brand: 'FIMI', model: 'X8 Mini', year: 2021, price: 400, seg: 'Sub-250 g', look: 'mini',
    cams: [['Main', '1/2.3-inch', 12, '26mm', 'f/2', '4K30']],
    v: { codecs: H26, bit: 8, mbps: 100, hdr: 'HDR', m: [`4K UHD|${UHD}|${R.cine}|Main`, FHD60 + '|Main'] },
    photo: [true, 'JPEG / DNG', ['12MP', 'AEB']],
    f: { min: 31, km: 8, tx: 'TDMA', kmh: 58, wind: 10, obs: 'downward', obsText: 'Downward vision only', g: 245, storage: 'microSD', gimbal: '3-axis mechanical' },
    hl: ['4K at 100 Mbps under 250 g', 'Two battery sizes'],
  }),
  drone({
    id: 'holystone-hs720g', brand: 'Holy Stone', model: 'HS720G', year: 2022, price: 340, seg: 'Beginner', look: 'air',
    cams: [['Main', '1/2.8-inch', 8, 'Wide', 'f/2.2', '4K30']],
    v: { codecs: ['H.264'], bit: 8, mbps: 30, m: [`4K UHD|${UHD}|30|Main`, `Full HD|${FHD}|60|Main`] },
    photo: [false, 'JPEG', ['8MP']],
    f: { min: 26, km: 1, tx: '5 GHz Wi-Fi', kmh: 36, wind: 8, obs: 'downward', obsText: 'Optical flow only', g: 495, storage: 'microSD', gimbal: '2-axis + EIS' },
    hl: ['Friendly first GPS drone', 'Two batteries in the box'],
  }),

  /* ═════════════ Parrot / Skydio ═════════════ */
  drone({
    id: 'parrot-bebop-2', brand: 'Parrot', model: 'Bebop 2', year: 2015, price: 549, seg: 'Classic', look: 'phantom',
    cams: [['Main', '1/2.3-inch', 14, 'Fisheye', 'f/2.3', '1080p30']],
    v: { codecs: ['H.264'], bit: 8, mbps: 25, m: [`Full HD|${FHD}|30|Main`, `HD|${HD}|60|Main`] },
    photo: [true, 'JPEG / DNG', ['14MP']],
    f: { min: 25, km: 2, tx: 'Wi-Fi (Skycontroller)', kmh: 60, wind: 10, obs: 'downward', obsText: 'Downward positioning only', g: 500, storage: '8GB internal', gimbal: 'None (digital 3-axis)' },
    hl: ['Light, soft and safe to crash', 'No mechanical gimbal'],
  }),
  drone({
    id: 'parrot-anafi', brand: 'Parrot', model: 'ANAFI', year: 2018, price: 699, seg: 'Compact', look: 'mavic',
    cams: [['Main', '1/2.3-inch', 21, '23mm', 'f/2.4', '4K30']],
    v: { log: ['P-Log'], codecs: H26, bit: 8, mbps: 100, hdr: '4K HDR10', m: [`DCI 4K|${DCI}|24|Main`, `4K UHD|${UHD}|${R.cine}|Main`, FHD60 + '|Main'] },
    photo: [true, 'JPEG / DNG', ['21MP', 'HDR', 'Bracketing']],
    f: { min: 25, km: 4, tx: 'Wi-Fi (Skycontroller 3)', kmh: 55, wind: 14, obs: 'downward', obsText: 'Downward vision only', g: 320, storage: 'microSD', gimbal: '2-axis + EIS (points straight up)' },
    hl: ['Camera can look straight up', '2.8× lossless zoom'],
  }),
  drone({
    id: 'parrot-anafi-ai', brand: 'Parrot', model: 'ANAFI Ai', year: 2021, price: 4500, seg: 'Enterprise', look: 'mavic', use: 'Enterprise',
    cams: [['Main', '1/2-inch', 48, '24mm', 'f/2', '4K60']],
    v: { log: ['P-Log'], codecs: H26, bit: 10, mbps: 200, hdr: 'HDR10', m: [`4K UHD|${UHD}|${R.all60}|Main`, `Full HD|${FHD}|${R.fhd120}|Main`] },
    photo: [true, 'JPEG / DNG', ['48MP', 'Photogrammetry']],
    f: { min: 32, km: 40, tx: '4G LTE + Wi-Fi', kmh: 61, wind: 12.7, obs: 'omni', obsText: 'Rotating stereo cameras', g: 898, storage: 'microSD', gimbal: '3-axis mechanical' },
    hl: ['Flies over 4G, so range follows coverage', 'Made for mapping'],
  }),
  drone({
    id: 'skydio-2-plus', brand: 'Skydio', model: 'Skydio 2+', short: '2+', year: 2022, price: 1099, seg: 'Self-flying', look: 'air',
    cams: [['Main', '1/2.3-inch', 12, '20mm', 'f/2.8', '4K60']],
    v: { codecs: H26, bit: 8, mbps: 100, hdr: 'HDR', m: [`4K UHD|${UHD}|24,30,48,60|Main`, `Full HD|${FHD}|30,60,120|Main`] },
    photo: [true, 'JPEG / DNG', ['12MP', 'HDR']],
    f: { min: 27, km: 6, tx: 'Wi-Fi (Controller / Beacon)', kmh: 58, wind: 11, obs: 'omni', obsText: 'Six 4K navigation cameras', g: 800, storage: 'microSD', gimbal: '3-axis mechanical' },
    hl: ['Best obstacle dodging of its time', 'Consumer sales have ended'],
  }),
  drone({
    id: 'skydio-x10', brand: 'Skydio', model: 'X10', year: 2023, price: 15000, seg: 'Enterprise', look: 'mavic', use: 'Enterprise',
    cams: [['Wide', '1-inch', 50, '20mm', 'f/2', '4K60'], ['Narrow', '1/1.7-inch', 64, '46mm', 'f/1.8', '4K60'], ['Telephoto', '1/2-inch', 48, '190mm', 'f/2.2', '4K30'], ['Thermal', '1/2-inch', 0.3, '640×512', 'f/1', '640p30']],
    v: { codecs: H26, bit: 8, mbps: 100, m: [`4K UHD|${UHD}|24,30,60|Wide`, `4K UHD|${UHD}|30,60|Narrow`, `4K UHD|${UHD}|30|Telephoto`, 'Thermal|640x512|30|Thermal'] },
    photo: [true, 'JPEG / DNG', ['64MP', '3D scan']],
    f: { min: 40, km: 12, tx: 'Skydio Connect (5G option)', kmh: 72, wind: 12.8, obs: 'omni', obsText: 'Six navigation cameras, works at night', g: 2110, storage: 'microSD', gimbal: '3-axis mechanical' },
    hl: ['Autonomous flying in the dark', 'Quote-based pricing: the figure is a rough guide'],
  }),

  /* ═════════════ Others ═════════════ */
  drone({
    id: 'gopro-karma', brand: 'GoPro', model: 'Karma', year: 2016, price: 799, seg: 'Classic', look: 'mavic',
    cams: [['HERO5 Black (sold separately)', '1/2.3-inch', 12, 'Wide', 'f/2.8', '4K30']],
    v: { codecs: ['H.264'], bit: 8, mbps: 60, m: [`4K UHD|${UHD}|24,25,30|HERO5 Black`, `Full HD|${FHD}|${R.fhd120}|HERO5 Black`] },
    photo: [true, 'JPEG / GPR RAW', ['12MP']],
    f: { min: 20, km: 3, tx: '2.4 GHz', kmh: 56, wind: 10, obs: 'downward', obsText: 'None', g: 1006, storage: 'microSD (in camera)', gimbal: '3-axis, detaches to a hand grip' },
    hl: ['Gimbal comes off to use by hand', 'GoPro’s only drone: discontinued in 2018'],
  }),
  drone({
    id: 'yuneec-typhoon-h-plus', brand: 'Yuneec', model: 'Typhoon H Plus', year: 2018, price: 1899, seg: 'Prosumer', look: 'inspire',
    cams: [['C23', '1-inch', 20, '23mm', 'f/3.2', '4K60']],
    v: { codecs: H26, bit: 8, mbps: 100, m: [`DCI 4K|${DCI}|24,25,30,48,50,60|C23`, `4K UHD|${UHD}|${R.all60}|C23`, `Full HD|${FHD}|${R.fhd120}|C23`] },
    photo: [true, 'JPEG / DNG', ['20MP', 'Burst', 'Panorama']],
    f: { min: 28, km: 1.6, tx: 'Wi-Fi (ST16S with screen)', kmh: 49, wind: 11, obs: 'forward', obsText: 'Front sonar (RealSense option)', g: 1995, storage: 'microSD', gimbal: '3-axis with 360° pan' },
    hl: ['Six rotors: can land with a motor out', 'Retracting legs, 360° camera'],
  }),
  drone({
    id: 'yuneec-mantis-q', brand: 'Yuneec', model: 'Mantis Q', year: 2018, price: 499, seg: 'Compact', look: 'mavic',
    cams: [['Main', '1/2.3-inch', 13, 'Wide', 'f/2.8', '4K30']],
    v: { codecs: ['H.264'], bit: 8, mbps: 60, m: [`4K UHD|${UHD}|30|Main`, `Full HD|${FHD}|30,60|Main`] },
    photo: [true, 'JPEG / DNG', ['13MP']],
    f: { min: 33, km: 1.5, tx: 'Wi-Fi', kmh: 72, wind: 10, obs: 'downward', obsText: 'Downward vision only', g: 480, storage: 'microSD', gimbal: '1-axis + EIS' },
    hl: ['Voice control', 'Cheap used, single-axis gimbal'],
  }),
  drone({
    id: 'sony-airpeak-s1', brand: 'Sony', model: 'Airpeak S1', year: 2021, price: 9000, seg: 'Cinema', look: 'inspire',
    cams: [['Sony Alpha body (sold separately)', 'Full Frame', 12.1, 'Interchangeable', 'Lens dependent', '4K120']],
    v: { log: ['S-Log3'], codecs: ['XAVC S-I', 'XAVC HS'], bit: 10, mbps: 600, m: [`4K UHD|${UHD}|${R.all60},100,120|Alpha body (a7S III)`, `Full HD|${FHD}|${R.fhd240}|Alpha body (a7S III)`] },
    photo: [true, 'ARW RAW / JPEG', ['Depends on camera']],
    f: { min: 22, km: 2, tx: '2.4 / 5.8 GHz dual operator', kmh: 90, wind: 20, obs: 'forward', obsText: 'Vision in five directions', g: 3090, storage: 'In camera', gimbal: 'Gremsy T3 3-axis' },
    hl: ['Flies a full-frame Alpha', 'Discontinued in 2025; flight time is without a payload'],
  }),
  drone({
    id: 'freefly-astro', brand: 'Freefly', model: 'Astro', year: 2021, price: 20000, seg: 'Industrial', look: 'inspire', use: 'Enterprise',
    cams: [['Sony a7R IV payload', 'Full Frame', 61, 'Interchangeable', 'Lens dependent', '4K30']],
    v: { log: ['S-Log3'], codecs: ['XAVC S'], bit: 8, mbps: 100, m: [`4K UHD|${UHD}|24,25,30|Sony a7R IV payload`] },
    photo: [true, 'ARW RAW / JPEG', ['61MP mapping']],
    f: { min: 37, km: 2, tx: 'Doodle Labs radio', kmh: 54, wind: 12, obs: 'downward', obsText: 'None as standard', g: 3250, storage: 'In camera', gimbal: '3-axis mapping gimbal' },
    hl: ['American-made survey drone', 'Quick-swap payloads; quote-based pricing'],
  }),
];

type G = Omit<Gimbal, 'kind' | 'short'> & { short?: string };
const g = (x: G): Gimbal => ({ kind: 'gimbal', verify: true, short: x.short ?? x.model, ...x });
export const gimbalExtras: Gimbal[] = [
  g({
    id: 'moza-aircross-2', brand: 'Moza', model: 'AirCross 2', year: 2020, price: 379, segment: 'Camera gimbal', cls: 'Camera',
    payload: 3.2, weight: 950, battery: 12, axes: 3, tracking: 'MasterEye phone tracking', focus: 'Focus motor (iFocus)',
    screen: '1.3" OLED', vertical: 'Native vertical mode', extras: ['Inception mode', 'Swappable batteries'], connectivity: 'Bluetooth',
    highlights: ['Carries 3.2 kg yet weighs under 1 kg', 'Good used value'],
  }),
  g({
    id: 'moza-air-2s', brand: 'Moza', model: 'Air 2S', year: 2020, price: 499, segment: 'Camera gimbal', cls: 'Camera',
    payload: 4.2, weight: 1600, battery: 20, axes: 3, tracking: 'MasterEye phone tracking', focus: 'Focus motor (iFocus)',
    screen: 'OLED', vertical: 'Via accessory', extras: ['Deadlocks', 'Object tracking', 'Time-lapse'], connectivity: 'Bluetooth',
    highlights: ['20-hour battery', 'Strong enough for cinema bodies'],
  }),
  g({
    id: 'feiyu-ak4500', brand: 'FeiyuTech', model: 'AK4500', year: 2019, price: 479, segment: 'Pro camera gimbal', cls: 'Camera',
    payload: 4.6, weight: 1670, battery: 12, axes: 3, tracking: 'None', focus: 'Focus motor V2',
    screen: 'LCD touch', vertical: 'Via accessory', extras: ['Remote control handle', 'Splash-proof'], connectivity: 'Bluetooth / 2.4 GHz',
    highlights: ['Lifts 4.6 kg on a budget', 'Remote handle included in some kits'],
  }),
  g({
    id: 'feiyu-scorp-mini', brand: 'FeiyuTech', model: 'SCORP Mini', year: 2022, price: 229, segment: 'Compact camera gimbal', cls: 'Camera',
    payload: 1.2, weight: 780, battery: 13, axes: 3, tracking: 'None', focus: 'Focus wheel (supported cameras)',
    screen: '1.3" OLED touch', vertical: 'Native vertical', extras: ['Phones, action cams and mirrorless', 'Hanging handle'], connectivity: 'Bluetooth',
    highlights: ['One gimbal for phone, GoPro and mirrorless', 'Underslung handle design'],
  }),
  g({
    id: 'feiyu-scorp-mini-2', brand: 'FeiyuTech', model: 'SCORP Mini 2', year: 2023, price: 269, segment: 'Compact camera gimbal', cls: 'Camera',
    payload: 1.2, weight: 800, battery: 11, axes: 3, tracking: 'Built-in AI tracking module', focus: 'Focus wheel (supported cameras)',
    screen: '1.3" OLED touch', vertical: 'Native vertical', extras: ['Gesture control', 'Phones, action cams and mirrorless'], connectivity: 'Bluetooth',
    highlights: ['Tracks you with any camera', 'No app needed'],
  }),
  g({
    id: 'insta360-flow-2', brand: 'Insta360', model: 'Flow 2', year: 2025, price: 109, segment: 'Phone gimbal', cls: 'Phone',
    payload: 0.3, weight: 348, battery: 10, axes: 3, tracking: 'Deep Track (AI tracking)', focus: 'Zoom / focus wheel',
    screen: 'No screen', vertical: 'Native rotate', extras: ['Built-in tripod', 'Built-in extension rod'], connectivity: 'Bluetooth, NFC',
    highlights: ['Cheaper version of the Flow 2 Pro', 'Tripod and selfie stick built in'],
  }),
  g({
    id: 'freefly-movi', brand: 'Freefly', model: 'Movi Cinema Robot', short: 'Movi', year: 2018, price: 299, segment: 'Phone gimbal', cls: 'Phone',
    payload: 0.27, weight: 670, battery: 8, axes: 3, tracking: 'ActiveTrack-style app tracking', focus: 'App control only',
    screen: 'No screen', vertical: 'Native rotate', extras: ['Majestic smoothing', 'Barrel roll', 'Stands on its own'], connectivity: 'Bluetooth',
    highlights: ['From the inventors of the handheld gimbal', 'Smooth but heavy; discontinued'],
  }),
  g({
    id: 'freefly-movi-pro', brand: 'Freefly', model: 'MōVI Pro', short: 'MōVI Pro', year: 2016, price: 6495, segment: 'Cinema gimbal', cls: 'Camera',
    payload: 6.8, weight: 3180, battery: 3, axes: 3, tracking: 'None (MIMIC remote)', focus: 'Focus / iris / zoom motors (FIZ)',
    screen: 'Status display', vertical: 'Via accessory', extras: ['Two-operator control', 'Car, crane and drone mounts', 'Hot-swap batteries'], connectivity: '2.4 GHz, Wi-Fi',
    highlights: ['Hollywood two-handed gimbal', 'Carries RED and ARRI Mini builds'],
  }),
  g({
    id: 'manfrotto-mvg220', brand: 'Manfrotto', model: 'MVG220', year: 2020, price: 349, segment: 'Compact camera gimbal', cls: 'Camera',
    payload: 2.2, weight: 1100, battery: 12, axes: 3, tracking: 'App tracking', focus: 'Focus control (supported cameras)',
    screen: '1.1" OLED', vertical: 'Via accessory', extras: ['Folds flat', 'Inception mode'], connectivity: 'Bluetooth',
    highlights: ['From the tripod specialists', 'For mirrorless bodies'],
  }),
  g({
    id: 'manfrotto-mvg460', brand: 'Manfrotto', model: 'MVG460', year: 2020, price: 499, segment: 'Camera gimbal', cls: 'Camera',
    payload: 4.6, weight: 1600, battery: 12, axes: 3, tracking: 'App tracking', focus: 'Follow-focus motor (Pro kit)',
    screen: 'LCD touch', vertical: 'Via accessory', extras: ['Detachable handle', 'Remote control'], connectivity: 'Bluetooth / 2.4 GHz',
    highlights: ['4.6 kg payload', 'Pro kit adds focus motor and handle'],
  }),
  g({
    id: 'aochuan-smart-xe', brand: 'AOCHUAN', model: 'Smart XE', year: 2022, price: 69, segment: 'Budget phone gimbal', cls: 'Phone',
    payload: 0.28, weight: 272, battery: 6, axes: 3, tracking: 'App AI tracking', focus: 'Zoom slider',
    screen: 'No screen', vertical: 'Native rotate', extras: ['Folds to pocket size', 'Fill-light version'], connectivity: 'Bluetooth',
    highlights: ['Very light and cheap', 'Good first phone gimbal'],
  }),
  g({
    id: 'aochuan-smart-x-pro', brand: 'AOCHUAN', model: 'Smart X Pro', year: 2021, price: 119, segment: 'Phone gimbal', cls: 'Phone',
    payload: 0.28, weight: 417, battery: 12, axes: 3, tracking: 'App AI tracking', focus: 'Zoom / focus wheel',
    screen: 'OLED status', vertical: 'Native rotate', extras: ['Magnetic fill light', 'Dolly-zoom mode', 'Extension rod'], connectivity: 'Bluetooth',
    highlights: ['Focus wheel and lights for the price', 'Works in portrait or landscape'],
  }),
];
