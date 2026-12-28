/**
 * Camera brands beyond the big five: Hasselblad, Leica, Olympus / OM System, Pentax, Ricoh, Sigma,
 * Blackmagic, RED, ARRI, Kinefinity, Z CAM, Phase One, Samsung and Kodak.
 * Everything here is marked `verify`: check the maker's spec page before relying on a number.
 */
import { cam as base, R, type CamIn } from './build';

const cam = (i: CamIn) => base({ verify: true, ...i });

const FHD = '1920x1080';
const HD = '1280x720';
const UHD = '3840x2160';
const DCI = '4096x2160';
const NONE = ['—'];
const FACE = ['Face'];
const EYE = ['Face / Eye'];
const H26 = ['H.264', 'H.265'];
const FAST = `Full HD|${FHD}|${R.fhd120}`;
const FHD60 = `Full HD|${FHD}|${R.all60}`;
const MF_RF = ['Manual focus (rangefinder)', 0, 10, NONE] as CamIn['af'];
/** Stills-only bodies: an empty mode list, shown as "No video". */
const STILLS: CamIn['v'] = { codecs: ['None (stills only)'], rec: 'No video recording', m: [] };
const P_X = ['USB-C', 'Wi-Fi', 'Bluetooth'];
const P_AV = ['USB-C', 'Micro HDMI', 'Mic in', 'Headphone out', 'Wi-Fi', 'Bluetooth'];
const P_PRO = ['USB-C', 'Full-size HDMI', 'Mic in', 'Headphone out', 'Wi-Fi', 'Bluetooth'];
const P_CINE = ['SDI', 'Timecode', 'Genlock', 'Headphone out', 'Ethernet'];
const P_BMD = ['USB-C (SSD recording)', 'Full-size HDMI', 'Mini XLR', 'Mic in', 'Headphone out', 'Bluetooth'];
const OLY_SUBJ = ['Human (eye/face)', 'Birds', 'Dogs / cats', 'Cars / bikes', 'Trains', 'Planes'];

const hasselblad = [
  cam({
    id: 'hasselblad-x1d', brand: 'Hasselblad', model: 'X1D-50c', year: 2016, price: 8995, mount: 'Hasselblad XCD', type: 'Mirrorless', seg: 'Medium format', look: 'medium',
    s: ['Medium Format', 50, 'CMOS (43.8×32.9mm)'], iso: [100, 25600], fps: [2.3, 0], sh: '1/2000 (leaf)', rawBits: 16,
    af: ['Contrast-detect, 35 points', 35, 25, NONE], vaf: 5,
    v: { codecs: ['H.264'], m: [`Full HD|${FHD}|25,30`] },
    vf: 'EVF 2.36 0.8', scr: '3.0" 920k-dot fixed touch', g: 725, seal: true, slots: ['SD', 'SD'], bat: '3200 mAh', ports: ['USB 3.0', 'Mini HDMI', 'Mic in', 'Headphone out', 'Wi-Fi'],
    hl: ['The first mirrorless medium-format camera', 'Lens-shutter flash sync at any speed'],
  }),
  cam({
    id: 'hasselblad-h6d-100c', brand: 'Hasselblad', model: 'H6D-100c', year: 2016, price: 32995, mount: 'Hasselblad H', type: 'DSLR', seg: 'Medium format studio', look: 'medium',
    s: ['Medium Format', 100, 'CMOS (53.4×40mm)', 0.65], iso: [64, 12800], fps: [1.5, 0], sh: '1/2000 (leaf)', rawBits: 16,
    af: ['True Focus II, single cross-type', 1, 25, NONE], vaf: 0,
    v: { codecs: ['Hasselblad RAW', 'H.264'], raw: 'Hasselblad RAW (UHD)', m: [`4K UHD RAW|${UHD}|25|1.1|12:raw`, `Full HD|${FHD}|25,30`] },
    vf: 'OVF 0.8 100', scr: '3.0" 920k-dot fixed touch', g: 2130, slots: ['CFast', 'SD'], bat: '2900 mAh', ports: ['USB-C', 'Mini HDMI', 'Mic in', 'Headphone out', 'Wi-Fi'],
    hl: ['Full 645-size 100MP sensor', 'Modular studio system'],
  }),
  cam({
    id: 'hasselblad-x1d-ii', brand: 'Hasselblad', model: 'X1D II 50C', year: 2019, price: 5750, mount: 'Hasselblad XCD', type: 'Mirrorless', seg: 'Medium format', look: 'medium',
    s: ['Medium Format', 50, 'CMOS (43.8×32.9mm)'], iso: [100, 25600], fps: [2.7, 0], sh: '1/2000 (leaf)', rawBits: 16,
    af: ['Contrast-detect, 117 points', 117, 32, FACE], vaf: 8,
    v: { codecs: ['H.264'], m: ['2.7K|2720x1530|25,30', `Full HD|${FHD}|25,30`] },
    vf: 'EVF 3.69 0.87', scr: '3.6" 2.36M-dot fixed touch', g: 766, seal: true, slots: ['SD UHS-II', 'SD UHS-II'], bat: '3200 mAh', ports: ['USB-C', 'Mic in', 'Headphone out', 'Wi-Fi'],
    hl: ['Cheaper, quicker X1D', 'Beautifully simple touch menus'],
  }),
  cam({
    id: 'hasselblad-907x-50c', brand: 'Hasselblad', model: '907X 50C', year: 2020, price: 6399, mount: 'Hasselblad XCD', type: 'Mirrorless', seg: 'Modular medium format', look: 'medium',
    s: ['Medium Format', 50, 'CMOS (43.8×32.9mm)'], iso: [100, 25600], fps: [2.7, 0], sh: '1/2000 (leaf)', rawBits: 16,
    af: ['Contrast-detect, 117 points', 117, 32, FACE], vaf: 8,
    v: { codecs: ['H.264'], m: ['2.7K|2720x1530|25,30', `Full HD|${FHD}|25,30`] },
    scr: '3.2" 2.36M-dot tilt touch', g: 740, slots: ['SD UHS-II', 'SD UHS-II'], bat: '3200 mAh', ports: ['USB-C', 'Mic in', 'Headphone out', 'Wi-Fi'],
    hl: ['Digital back also fits classic V-system bodies', 'Waist-level shooting'],
  }),
  cam({
    id: 'hasselblad-x2d', brand: 'Hasselblad', model: 'X2D 100C', year: 2022, price: 8199, mount: 'Hasselblad XCD', type: 'Mirrorless', seg: 'Medium format', look: 'medium',
    s: ['Medium Format', 100, 'BSI CMOS (43.8×32.9mm)'], iso: [64, 25600], fps: [3.3, 0], sh: '1/4000 (leaf)', rawBits: 16,
    af: ['Phase + contrast, 294 zones', 294, 48, FACE], vaf: 0, ibis: 7, v: STILLS,
    vf: 'EVF 5.76 1.0', scr: '3.6" 2.36M-dot tilt touch', g: 895, seal: true, slots: ['1TB internal SSD', 'CFexpress B'], bat: '3400 mAh', ports: P_X,
    hl: ['100MP with 7-stop stabilisation', '1TB of storage built in'],
  }),
  cam({
    id: 'hasselblad-907x-100c', brand: 'Hasselblad', model: '907X & CFV 100C', short: '907X 100C', year: 2024, price: 8199, mount: 'Hasselblad XCD', type: 'Mirrorless', seg: 'Modular medium format', look: 'medium',
    s: ['Medium Format', 100, 'BSI CMOS (43.8×32.9mm)'], iso: [64, 25600], fps: [3.3, 0], sh: '1/4000 (leaf), 1/6000 (e)', rawBits: 16,
    af: ['Phase + contrast, 294 zones', 294, 48, FACE], vaf: 0, v: STILLS,
    scr: '3.2" 2.36M-dot tilt touch', g: 620, slots: ['1TB internal SSD', 'CFexpress B'], bat: '3400 mAh', ports: P_X,
    hl: ['100MP back for modern and 1957-onward bodies', 'Retro waist-level design'],
  }),
  cam({
    id: 'hasselblad-x2d-ii', brand: 'Hasselblad', model: 'X2D II 100C', year: 2025, price: 7399, mount: 'Hasselblad XCD', type: 'Mirrorless', seg: 'Medium format', look: 'medium',
    s: ['Medium Format', 100, 'BSI CMOS (43.8×32.9mm)'], iso: [50, 25600], fps: [3, 0], sh: '1/4000 (leaf), 1/6000 (e)', rawBits: 16,
    af: ['Phase detect + LiDAR, 425 zones', 425, 64, ['People', 'Animals', 'Vehicles']], vaf: 0, ibis: 8, v: STILLS,
    vf: 'EVF 5.76 1.0', scr: '3.6" 2.36M-dot OLED tilt touch', g: 840, seal: true, slots: ['1TB internal SSD', 'CFexpress B'], bat: '3400 mAh', ports: P_X,
    hl: ['First Hasselblad with continuous autofocus', 'Rated 10 stops at the centre, 8 at the edges'],
  }),
];

const leica = [
  cam({
    id: 'leica-q', brand: 'Leica', model: 'Q (Typ 116)', short: 'Q', year: 2015, price: 4250, mount: 'Fixed 28mm f/1.7', type: 'Compact', seg: 'Premium full-frame compact', look: 'rangefinder',
    s: ['Full Frame', 24.2, 'CMOS'], iso: [100, 50000], fps: [10, 10], sh: '1/2000, 1/16000 (e)',
    af: ['Contrast-detect, 49 points', 49, 50, FACE], vaf: 30,
    v: { codecs: ['H.264'], m: [`Full HD|${FHD}|30,60`] },
    vf: 'EVF 3.68', scr: '3.0" 1.04M-dot fixed touch', g: 640, slots: ['SD'], bat: 'BP-DC12', ports: ['Micro USB', 'Micro HDMI', 'Wi-Fi'],
    hl: ['The camera that made full-frame compacts cool', 'Very fast 28mm f/1.7 lens'],
  }),
  cam({
    id: 'leica-sl', brand: 'Leica', model: 'SL (Typ 601)', short: 'SL', year: 2015, price: 7450, mount: 'Leica L', type: 'Mirrorless', seg: 'Full-frame pro', look: 'pro',
    s: ['Full Frame', 24, 'CMOS'], iso: [50, 50000], fps: [11, 11], sh: '1/8000',
    af: ['Contrast-detect, 49 points', 49, 50, FACE], vaf: 35,
    v: { log: ['V-Log L'], codecs: ['H.264'], ext: '10-bit 4:2:2 over HDMI', m: [`DCI 4K|${DCI}|24|1.5||Super 35 crop`, `4K UHD|${UHD}|25,30|1.5||Super 35 crop`, FAST] },
    vf: 'EVF 4.4 0.8', scr: '2.95" 1.04M-dot fixed touch', g: 847, seal: true, slots: ['SD UHS-II', 'SD'], bat: 'BP-SCL4', ports: ['USB 3.0', 'Full-size HDMI', 'Mic / headphone (adapter)', 'Wi-Fi'],
    hl: ['Started the L-mount alliance', 'Milled from a block of aluminium'],
  }),
  cam({
    id: 'leica-m10', brand: 'Leica', model: 'M10', year: 2017, price: 6595, mount: 'Leica M', type: 'Mirrorless', seg: 'Rangefinder', look: 'rangefinder',
    s: ['Full Frame', 24, 'CMOS'], iso: [100, 50000], fps: [5, 0], af: MF_RF, vaf: 0, v: STILLS,
    vf: 'OVF 0.73', scr: '3.0" 1.04M-dot fixed', g: 660, seal: true, slots: ['SD'], bat: 'BP-SCL5', ports: ['Wi-Fi'],
    hl: ['As slim as a film M', 'Physical ISO dial'],
  }),
  cam({
    id: 'leica-cl', brand: 'Leica', model: 'CL', year: 2017, price: 2795, mount: 'Leica L', type: 'Mirrorless', seg: 'APS-C', look: 'rangefinder',
    s: ['APS-C', 24, 'CMOS'], iso: [100, 50000], fps: [10, 10], sh: '1/8000, 1/25000 (e)',
    af: ['Contrast-detect, 49 points', 49, 50, FACE], vaf: 35,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|30`, `Full HD|${FHD}|30,60`] },
    vf: 'EVF 2.36 0.74', scr: '3.0" 1.04M-dot fixed touch', g: 403, slots: ['SD UHS-II'], bat: 'BP-DC12', ports: ['Wi-Fi'],
    hl: ['Small L-mount body with a viewfinder', 'Discontinued: buy used'],
  }),
  cam({
    id: 'leica-d-lux-7', brand: 'Leica', model: 'D-Lux 7', year: 2018, price: 1195, mount: 'Fixed 24-75mm eq. f/1.7-2.8', type: 'Compact', seg: 'Premium compact',
    s: ['4/3', 17, 'CMOS', 2.2], iso: [200, 25600], fps: [11, 11], sh: '1/4000, 1/16000 (e)',
    af: ['DFD contrast-detect, 49 points', 49, 55, EYE], vaf: 45,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|${R.cine}|1.2`, FHD60] },
    vf: 'EVF 2.76 0.7', scr: '3.0" 1.24M-dot fixed touch', g: 392, slots: ['SD'], bat: 'BP-DC15', ports: ['USB-C', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['Leica take on the Lumix LX100 II', 'Bright zoom in a small body'],
  }),
  cam({
    id: 'leica-q2', brand: 'Leica', model: 'Q2', year: 2019, price: 4995, mount: 'Fixed 28mm f/1.7', type: 'Compact', seg: 'Premium full-frame compact', look: 'rangefinder',
    s: ['Full Frame', 47.3, 'CMOS'], iso: [50, 50000], fps: [10, 20], sh: '1/2000, 1/40000 (e)',
    af: ['Contrast-detect, 225 points', 225, 58, FACE], vaf: 38,
    v: { codecs: ['H.264'], m: [`DCI 4K|${DCI}|24`, `4K UHD|${UHD}|25,30`, FAST] },
    vf: 'EVF 3.68 0.76', scr: '3.0" 1.04M-dot fixed touch', g: 718, seal: true, slots: ['SD UHS-II'], bat: 'BP-SCL4', ports: ['Wi-Fi', 'Bluetooth'],
    hl: ['47MP lets you crop to 75mm', 'Weather-sealed'],
  }),
  cam({
    id: 'leica-sl2', brand: 'Leica', model: 'SL2', year: 2019, price: 5995, mount: 'Leica L', type: 'Mirrorless', seg: 'Full-frame high-res', look: 'pro',
    s: ['Full Frame', 47.3, 'CMOS'], iso: [50, 50000], fps: [10, 20], sh: '1/8000, 1/40000 (e)', shift: 187,
    af: ['DFD contrast-detect, 225 points', 225, 60, EYE], vaf: 42, ibis: 5.5,
    v: { log: ['L-Log', 'HLG'], codecs: H26, bit: 10, ch: '4:2:2', m: [`5K 4:3|4992x3744|${R.cine}|1|10:420`, `4K UHD|${UHD}|${R.cine}`, `4K60 (S35)|${UHD}|50,60|1.5|8:420`, `Full HD|${FHD}|${R.fhd120},180`] },
    vf: 'EVF 5.76 0.78', scr: '3.2" 2.1M-dot fixed touch', g: 835, seal: true, slots: ['SD UHS-II', 'SD UHS-II'], bat: 'BP-SCL4', ports: P_PRO,
    hl: ['IP54 rated metal body', '187MP multishot'],
  }),
  cam({
    id: 'leica-m10-r', brand: 'Leica', model: 'M10-R', year: 2020, price: 8295, mount: 'Leica M', type: 'Mirrorless', seg: 'Rangefinder', look: 'rangefinder',
    s: ['Full Frame', 40.9, 'CMOS'], iso: [100, 50000], fps: [4.5, 0], af: MF_RF, vaf: 0, v: STILLS,
    vf: 'OVF 0.73', scr: '3.0" 1.04M-dot fixed touch', g: 660, seal: true, slots: ['SD'], bat: 'BP-SCL5', ports: ['Wi-Fi'],
    hl: ['40MP version of the M10', 'Near-silent shutter'],
  }),
  cam({
    id: 'leica-s3', brand: 'Leica', model: 'S3', year: 2020, price: 18995, mount: 'Leica S', type: 'DSLR', seg: 'Medium format', look: 'medium',
    s: ['Medium Format', 64, 'CMOS (45×30mm)', 0.8], iso: [100, 50000], fps: [3, 0], rawBits: 16,
    af: ['Single central cross-type', 1, 22, NONE], vaf: 5,
    v: { codecs: ['H.264'], m: [`DCI 4K|${DCI}|24`, `Full HD|${FHD}|24,25,30`] },
    vf: 'OVF 0.87 98', scr: '3.0" 921k-dot fixed', g: 1260, seal: true, slots: ['CF', 'SD'], bat: 'BP-PRO1', ports: ['USB 3.0', 'Mini HDMI', 'Mic in', 'Wi-Fi'],
    hl: ['Medium-format SLR handling', 'Wide 3:2 sensor'],
  }),
  cam({
    id: 'leica-sl2-s', brand: 'Leica', model: 'SL2-S', year: 2020, price: 4895, mount: 'Leica L', type: 'Mirrorless', seg: 'Full-frame hybrid', look: 'pro',
    s: ['Full Frame', 24.6, 'BSI CMOS'], iso: [50, 100000], fps: [9, 25], sh: '1/8000, 1/16000 (e)', shift: 96,
    af: ['DFD contrast-detect, 225 points', 225, 62, EYE], vaf: 45, ibis: 5.5,
    v: { log: ['L-Log', 'HLG'], codecs: H26, bit: 10, ch: '4:2:2', ext: 'RAW over HDMI', og: true, unl: true, rec: 'Unlimited', m: [`6K 3:2 open gate|5888x3920|24|1|10:420`, `4K UHD|${UHD}|${R.cine}`, `4K60 (S35)|${UHD}|50,60|1.5|10:420`, `Full HD|${FHD}|${R.fhd120},180`] },
    vf: 'EVF 5.76 0.78', scr: '3.2" 2.1M-dot fixed touch', g: 850, seal: true, slots: ['SD UHS-II', 'SD UHS-II'], bat: 'BP-SCL4', ports: P_PRO,
    hl: ['The video and low-light SL2', 'Tough IP54 body'],
  }),
  cam({
    id: 'leica-m11', brand: 'Leica', model: 'M11', year: 2022, price: 8995, mount: 'Leica M', type: 'Mirrorless', seg: 'Rangefinder', look: 'rangefinder',
    s: ['Full Frame', 60.3, 'BSI CMOS'], iso: [64, 50000], fps: [4.5, 0], sh: '1/4000, 1/16000 (e)', af: MF_RF, vaf: 0, v: STILLS,
    vf: 'OVF 0.73', scr: '2.95" 2.33M-dot fixed touch', g: 530, seal: true, slots: ['64GB internal', 'SD UHS-II'], bat: 'BP-SCL7', ports: P_X,
    hl: ['Choose 60, 36 or 18MP RAW', 'Black version is only 530 g'],
  }),
  cam({
    id: 'leica-m11-mono', brand: 'Leica', model: 'M11 Monochrom', year: 2023, price: 9195, mount: 'Leica M', type: 'Mirrorless', seg: 'Black-and-white rangefinder', look: 'rangefinder',
    s: ['Full Frame', 60.3, 'BSI CMOS (monochrome)'], iso: [125, 200000], fps: [4.5, 0], sh: '1/4000, 1/16000 (e)', af: MF_RF, vaf: 0, v: STILLS,
    vf: 'OVF 0.73', scr: '2.95" 2.33M-dot fixed touch', g: 542, seal: true, slots: ['256GB internal', 'SD UHS-II'], bat: 'BP-SCL7', ports: P_X,
    hl: ['Shoots only black and white', 'Superb high-ISO detail'],
  }),
  cam({
    id: 'leica-m11-p', brand: 'Leica', model: 'M11-P', year: 2023, price: 9195, mount: 'Leica M', type: 'Mirrorless', seg: 'Rangefinder', look: 'rangefinder',
    s: ['Full Frame', 60.3, 'BSI CMOS'], iso: [64, 50000], fps: [4.5, 0], sh: '1/4000, 1/16000 (e)', af: MF_RF, vaf: 0, v: STILLS,
    vf: 'OVF 0.73', scr: '2.95" 2.33M-dot fixed touch', g: 530, seal: true, slots: ['256GB internal', 'SD UHS-II'], bat: 'BP-SCL7', ports: P_X,
    hl: ['First camera with Content Credentials built in', 'No red dot on the front'],
  }),
  cam({
    id: 'leica-q3', brand: 'Leica', model: 'Q3', year: 2023, price: 5995, mount: 'Fixed 28mm f/1.7', type: 'Compact', seg: 'Premium full-frame compact', look: 'rangefinder',
    s: ['Full Frame', 60.3, 'BSI CMOS'], iso: [50, 100000], fps: [7, 15], sh: '1/2000, 1/16000 (e)',
    af: ['Hybrid phase detect + DFD, 315 points', 315, 72, ['People (eye/face/body)', 'Animals']], vaf: 58,
    v: { log: ['L-Log', 'HLG'], codecs: ['H.264', 'H.265', 'ProRes 422 HQ (1080p)'], bit: 10, ch: '4:2:2', m: [`8K|7680x4320|${R.cine}|1.26|10:420`, `4K UHD|${UHD}|${R.all60}`, FAST] },
    vf: 'EVF 5.76 0.79', scr: '3.0" 1.84M-dot tilt touch', g: 743, seal: true, slots: ['SD UHS-II'], bat: 'BP-SCL6', ports: ['USB-C', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['60MP with phase-detect AF and 8K', 'Tilting screen at last'],
  }),
  cam({
    id: 'leica-sl3', brand: 'Leica', model: 'SL3', year: 2024, price: 6995, mount: 'Leica L', type: 'Mirrorless', seg: 'Full-frame high-res', look: 'pro',
    s: ['Full Frame', 60.3, 'BSI CMOS'], iso: [50, 100000], fps: [7, 15], sh: '1/8000, 1/16000 (e)',
    af: ['Hybrid phase detect, 315 points', 315, 74, ['People (eye/face/body)', 'Animals']], vaf: 62, ibis: 5,
    v: { log: ['L-Log', 'HLG'], codecs: ['H.264', 'H.265', 'ProRes 422 HQ'], bit: 10, ch: '4:2:2', ext: 'RAW over HDMI', unl: true, rec: 'Unlimited', m: [`8K|8192x4320|${R.cine}|1.17|10:420`, `4K UHD|${UHD}|${R.all60}`, FAST] },
    vf: 'EVF 5.76 0.78', scr: '3.2" 2.33M-dot tilt touch', g: 853, seal: true, slots: ['CFexpress B', 'SD UHS-II'], bat: 'BP-SCL6', ports: P_PRO,
    hl: ['60MP and 8K in an IP54 body', 'First SL with a tilting screen'],
  }),
  cam({
    id: 'leica-d-lux-8', brand: 'Leica', model: 'D-Lux 8', year: 2024, price: 1595, mount: 'Fixed 24-75mm eq. f/1.7-2.8', type: 'Compact', seg: 'Premium compact',
    s: ['4/3', 17, 'CMOS', 2.2], iso: [100, 25000], fps: [11, 11], sh: '1/4000, 1/16000 (e)',
    af: ['DFD contrast-detect, 49 points', 49, 55, EYE], vaf: 45,
    v: { codecs: ['H.264'], bit: 8, ch: '4:2:0', m: [`4K UHD|${UHD}|24,30|1.26`, `Full HD|${FHD}|30,60`] },
    vf: 'EVF 2.36 0.74', scr: '3.0" 1.84M-dot fixed touch', g: 397, slots: ['SD UHS-II'], bat: 'BP-DC15', ports: ['USB-C', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['Cheapest way into a new Leica', 'Same clean menus as the Q3'],
  }),
  cam({
    id: 'leica-q3-43', brand: 'Leica', model: 'Q3 43', year: 2024, price: 6895, mount: 'Fixed 43mm f/2 APO', type: 'Compact', seg: 'Premium full-frame compact', look: 'rangefinder',
    s: ['Full Frame', 60.3, 'BSI CMOS'], iso: [50, 100000], fps: [7, 15], sh: '1/2000, 1/16000 (e)',
    af: ['Hybrid phase detect + DFD, 315 points', 315, 72, ['People (eye/face/body)', 'Animals']], vaf: 58,
    v: { log: ['L-Log', 'HLG'], codecs: ['H.264', 'H.265', 'ProRes 422 HQ (1080p)'], bit: 10, ch: '4:2:2', m: [`8K|7680x4320|${R.cine}|1.26|10:420`, `4K UHD|${UHD}|${R.all60}`, FAST] },
    vf: 'EVF 5.76 0.79', scr: '3.0" 1.84M-dot tilt touch', g: 772, seal: true, slots: ['SD UHS-II'], bat: 'BP-SCL6', ports: ['USB-C', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['Natural 43mm view instead of wide 28mm', 'APO lens is astonishingly sharp'],
  }),
  cam({
    id: 'leica-sl3-s', brand: 'Leica', model: 'SL3-S', year: 2025, price: 5295, mount: 'Leica L', type: 'Mirrorless', seg: 'Full-frame hybrid', look: 'pro',
    s: ['Full Frame', 24.6, 'BSI CMOS'], iso: [50, 200000], fps: [7, 30], sh: '1/8000, 1/16000 (e)', shift: 96,
    af: ['Hybrid phase detect, 779 points', 779, 78, ['People (eye/face/body)', 'Animals']], vaf: 70, ibis: 5,
    v: { log: ['L-Log', 'HLG'], codecs: ['ProRes 422 HQ', 'H.264', 'H.265'], bit: 10, ch: '4:2:2', ext: 'RAW 5.9K over HDMI', og: true, unl: true, rec: 'Unlimited', m: [`6K 3:2 open gate|5952x3968|${R.cine}|1|10:420`, `5.9K|5888x3312|${R.cine}`, `4K UHD|${UHD}|${R.cine}`, `4K60 (S35)|${UHD}|50,60|1.5`, FAST] },
    vf: 'EVF 5.76 0.78', scr: '3.2" 2.33M-dot tilt touch', g: 852, seal: true, slots: ['CFexpress B', 'SD UHS-II'], bat: 'BP-SCL6', ports: P_PRO,
    hl: ['30 fps bursts with autofocus', 'Records to an SSD'],
  }),
  cam({
    id: 'leica-m-ev1', brand: 'Leica', model: 'M EV1', year: 2025, price: 8995, mount: 'Leica M', type: 'Mirrorless', seg: 'M-mount with EVF', look: 'rangefinder',
    s: ['Full Frame', 60.3, 'BSI CMOS'], iso: [64, 50000], fps: [4.5, 0], sh: '1/4000, 1/16000 (e)', af: ['Manual focus (peaking / magnify)', 0, 12, NONE], vaf: 0, v: STILLS,
    vf: 'EVF 5.76 0.76', scr: '2.95" 2.33M-dot fixed touch', g: 495, seal: true, slots: ['64GB internal', 'SD UHS-II'], bat: 'BP-SCL7', ports: P_X,
    hl: ['First M with an electronic viewfinder', 'Easier focusing for very fast or wide lenses'],
  }),
  cam({
    id: 'leica-q3-mono', brand: 'Leica', model: 'Q3 Monochrom', year: 2025, price: 7790, mount: 'Fixed 28mm f/1.7', type: 'Compact', seg: 'Black-and-white compact', look: 'rangefinder',
    s: ['Full Frame', 60.3, 'BSI CMOS (monochrome)'], iso: [100, 200000], fps: [5, 15], sh: '1/2000, 1/16000 (e)',
    af: ['DFD contrast-detect', 315, 62, ['People (eye/face/body)', 'Animals']], vaf: 48,
    v: { log: ['L-Log'], codecs: ['H.264', 'H.265', 'ProRes 422 HQ (1080p)'], bit: 10, ch: '4:2:2', m: [`8K|7680x4320|${R.cine}|1.26|10:420`, `4K UHD|${UHD}|${R.all60}`, FAST] },
    vf: 'EVF 5.76 0.79', scr: '3.0" 1.84M-dot tilt touch', g: 746, seal: true, slots: ['SD UHS-II'], bat: 'BP-SCL6', ports: ['USB-C', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['Q3 that only sees black and white', 'Extra-clean high ISO'],
  }),
  cam({
    id: 'leica-sl3-p', brand: 'Leica', model: 'SL3-P', year: 2026, price: 6690, mount: 'Leica L', type: 'Mirrorless', seg: 'Full-frame flagship', look: 'pro',
    s: ['Full Frame', 44.9, 'BSI CMOS'], iso: [50, 200000], fps: [7, 40], sh: '1/8000, 1/16000 (e)', shift: 176,
    af: ['Hybrid phase detect, 819 points', 819, 84, ['People (eye/face/body)', 'Animals']], vaf: 76, ibis: 5,
    v: { log: ['L-Log', 'HLG'], codecs: ['ProRes 422 HQ', 'H.264', 'H.265'], bit: 10, ch: '4:2:2', ext: 'RAW over HDMI (8K)', og: true, m: [`8K open gate|8064x5376|24|1|10:420`, `7.2K open gate|7200x4800|25,30|1.12|10:420`, `8K DCI|8128x4288|${R.cine}|1|10:420`, `6K|5888x3312|${R.all60}|1|10:420`, `DCI 4K / UHD|${DCI}|${R.all60}`, `DCI 4K / UHD|${DCI}|100,120|1.1|10:420`, FAST] },
    vf: 'EVF 5.76 0.78', scr: '3.2" 2.33M-dot tilt touch', g: 852, seal: true, slots: ['CFexpress B', 'SD UHS-II'], bat: 'BP-SCL6', ports: P_PRO,
    hl: ['Fastest Leica yet: 40 fps bursts', '8K open-gate video'],
  }),
  cam({
    id: 'leica-q3-43-mono', brand: 'Leica', model: 'Q3 43 Monochrom', year: 2026, price: 8500, mount: 'Fixed 43mm f/2 APO', type: 'Compact', seg: 'Black-and-white compact', look: 'rangefinder',
    s: ['Full Frame', 60.3, 'BSI CMOS (monochrome)'], iso: [100, 200000], fps: [5, 15], sh: '1/2000, 1/16000 (e)',
    af: ['DFD contrast-detect', 315, 62, ['People (eye/face/body)', 'Animals']], vaf: 48,
    v: { log: ['L-Log'], codecs: H26, bit: 10, ch: '4:2:2', m: [`8K|7680x4320|${R.cine}|1.26|10:420`, `4K UHD|${UHD}|${R.all60}`, FAST] },
    vf: 'EVF 5.76 0.79', scr: '3.0" 1.84M-dot tilt touch', g: 793, seal: true, slots: ['SD UHS-II'], bat: 'BP-SCL6', ports: P_X,
    hl: ['Black-and-white sensor with the 43mm APO lens', 'Launched December 2026'],
  }),
];

const olympus = [
  cam({
    id: 'olympus-em5', brand: 'Olympus', model: 'OM-D E-M5', short: 'E-M5', year: 2012, price: 999, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Enthusiast', look: 'retro',
    s: ['Micro Four Thirds', 16.1, 'CMOS'], iso: [200, 25600], fps: [9, 9], rawBits: 12,
    af: ['Contrast-detect, 35 points', 35, 48, FACE], vaf: 30, ibis: 5,
    v: { codecs: ['H.264'], m: [`Full HD|${FHD}|30`, `HD|${HD}|30`] },
    vf: 'EVF 1.44 0.58', scr: '3.0" 610k-dot OLED tilt touch', g: 425, seal: true, slots: ['SD'], bat: 'BLN-1', ports: ['USB', 'Micro HDMI'],
    hl: ['The first 5-axis stabilised camera', 'Weather-sealed and tiny'],
  }),
  cam({
    id: 'olympus-em1', brand: 'Olympus', model: 'OM-D E-M1', short: 'E-M1', year: 2013, price: 1399, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Pro', look: 'mirrorless',
    s: ['Micro Four Thirds', 16.3, 'CMOS'], iso: [200, 25600, '100–25,600'], fps: [10, 11], sh: '1/8000', rawBits: 12,
    af: ['Hybrid, 81 contrast / 37 phase', 81, 56, EYE], vaf: 35, ibis: 5,
    v: { codecs: ['H.264'], m: [`Full HD|${FHD}|${R.cine}`] },
    vf: 'EVF 2.36 0.74', scr: '3.0" 1.04M-dot tilt touch', g: 497, seal: true, slots: ['SD'], bat: 'BLN-1', ports: ['USB', 'Micro HDMI', 'Mic in', 'Wi-Fi'],
    hl: ['Pro body with a big viewfinder', 'Great used value'],
  }),
  cam({
    id: 'olympus-em5-ii', brand: 'Olympus', model: 'OM-D E-M5 Mark II', short: 'E-M5 II', year: 2015, price: 1099, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Enthusiast', look: 'retro',
    s: ['Micro Four Thirds', 16.1, 'CMOS'], iso: [200, 25600, '100–25,600'], fps: [10, 11], sh: '1/8000, 1/16000 (e)', shift: 40, rawBits: 12,
    af: ['Contrast-detect, 81 points', 81, 54, EYE], vaf: 32, ibis: 5,
    v: { codecs: ['H.264'], m: [FHD60] },
    vf: 'EVF 2.36 0.74', scr: '3.0" 1.04M-dot vari-angle touch', g: 469, seal: true, slots: ['SD UHS-II'], bat: 'BLN-1', ports: ['USB', 'Micro HDMI', 'Mic in', 'Wi-Fi'],
    hl: ['40MP high-res mode on a tripod', 'Sealed and stabilised for little money'],
  }),
  cam({
    id: 'olympus-em10-ii', brand: 'Olympus', model: 'OM-D E-M10 Mark II', short: 'E-M10 II', year: 2015, price: 649, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Entry', look: 'retro',
    s: ['Micro Four Thirds', 16.1, 'CMOS'], iso: [200, 25600, '100–25,600'], fps: [8.5, 11], sh: '1/4000, 1/16000 (e)', rawBits: 12,
    af: ['Contrast-detect, 81 points', 81, 52, EYE], vaf: 30, ibis: 4,
    v: { codecs: ['H.264'], m: [FHD60] },
    vf: 'EVF 2.36 0.62', scr: '3.0" 1.04M-dot tilt touch', g: 390, slots: ['SD UHS-II'], bat: 'BLS-50', ports: ['USB', 'Micro HDMI', 'Wi-Fi'],
    hl: ['Stabilised beginner body', 'Lovely metal dials'],
  }),
  cam({
    id: 'olympus-pen-f', brand: 'Olympus', model: 'PEN-F', year: 2016, price: 1199, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Street', look: 'rangefinder',
    s: ['Micro Four Thirds', 20.3, 'CMOS'], iso: [200, 25600, '80–25,600'], fps: [10, 20], sh: '1/8000, 1/16000 (e)', shift: 50, rawBits: 12,
    af: ['Contrast-detect, 81 points', 81, 55, EYE], vaf: 32, ibis: 5,
    v: { codecs: ['H.264'], m: [FHD60] },
    vf: 'EVF 2.36 0.62', scr: '3.0" 1.04M-dot vari-angle touch', g: 427, slots: ['SD UHS-II'], bat: 'BLN-1', ports: ['USB', 'Micro HDMI', 'Wi-Fi'],
    hl: ['Gorgeous 1960s styling', 'Film-look dial on the front'],
  }),
  cam({
    id: 'olympus-em1-ii', brand: 'Olympus', model: 'OM-D E-M1 Mark II', short: 'E-M1 II', year: 2016, price: 1999, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Pro', look: 'mirrorless',
    s: ['Micro Four Thirds', 20.4, 'CMOS'], iso: [200, 25600, '64–25,600'], fps: [15, 60], pre: true, sh: '1/8000, 1/32000 (e)', shift: 50, rawBits: 12,
    af: ['121-point cross-type phase detect', 121, 72, EYE], vaf: 55, ibis: 5.5,
    v: { log: ['OM-Log400 (firmware)'], codecs: ['H.264'], m: [`DCI 4K|${DCI}|24|1.05`, `4K UHD|${UHD}|${R.cine}|1.1`, FHD60] },
    vf: 'EVF 2.36 0.74', scr: '3.0" 1.04M-dot vari-angle touch', g: 574, seal: true, slots: ['SD UHS-II', 'SD'], bat: 'BLH-1', ports: P_AV,
    hl: ['60 fps bursts with pre-capture', 'Hand-held wildlife favourite'],
  }),
  cam({
    id: 'olympus-em10-iii', brand: 'Olympus', model: 'OM-D E-M10 Mark III', short: 'E-M10 III', year: 2017, price: 649, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Entry', look: 'retro',
    s: ['Micro Four Thirds', 16.1, 'CMOS'], iso: [200, 25600, '100–25,600'], fps: [8.6, 8.6], sh: '1/4000, 1/16000 (e)', rawBits: 12,
    af: ['Contrast-detect, 121 points', 121, 54, EYE], vaf: 34, ibis: 4,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|${R.cine}|1.1`, `Full HD|${FHD}|${R.all60},120`] },
    vf: 'EVF 2.36 0.62', scr: '3.0" 1.04M-dot tilt touch', g: 410, slots: ['SD UHS-II'], bat: 'BLS-50', ports: ['USB', 'Micro HDMI', 'Wi-Fi'],
    hl: ['Beginner body with stabilised 4K', 'No mic input'],
  }),
  cam({
    id: 'olympus-em1x', brand: 'Olympus', model: 'OM-D E-M1X', short: 'E-M1X', year: 2019, price: 2999, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Pro sport', look: 'pro',
    s: ['Micro Four Thirds', 20.4, 'CMOS'], iso: [200, 25600, '64–25,600'], fps: [15, 60], pre: true, sh: '1/8000, 1/32000 (e)', shift: 80, rawBits: 12,
    af: ['121-point cross-type phase detect', 121, 76, ['Human (eye/face)', 'Planes', 'Trains', 'Motorsport', 'Birds (firmware)']], vaf: 58, ibis: 7,
    v: { log: ['OM-Log400'], codecs: ['H.264'], m: [`DCI 4K|${DCI}|24|1.05`, `4K UHD|${UHD}|${R.cine}|1.1`, `Full HD|${FHD}|${R.all60},120`] },
    vf: 'EVF 2.36 0.83', scr: '3.0" 1.04M-dot vari-angle touch', g: 997, seal: true, slots: ['SD UHS-II', 'SD UHS-II'], bat: '2× BLH-1', ports: P_AV,
    hl: ['Built-in grip with two batteries', 'Hand-held 50MP high-res shots'],
  }),
  cam({
    id: 'olympus-em5-iii', brand: 'Olympus', model: 'OM-D E-M5 Mark III', short: 'E-M5 III', year: 2019, price: 1199, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Enthusiast', look: 'retro',
    s: ['Micro Four Thirds', 20.4, 'CMOS'], iso: [200, 25600, '64–25,600'], fps: [10, 30], pre: true, sh: '1/8000, 1/32000 (e)', shift: 50, rawBits: 12,
    af: ['121-point cross-type phase detect', 121, 72, EYE], vaf: 55, ibis: 5.5,
    v: { codecs: ['H.264'], m: [`DCI 4K|${DCI}|24|1.05`, `4K UHD|${UHD}|${R.cine}|1.1`, `Full HD|${FHD}|${R.all60},120`] },
    vf: 'EVF 2.36 0.69', scr: '3.0" 1.04M-dot vari-angle touch', g: 414, seal: true, slots: ['SD UHS-II'], bat: 'BLS-50', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['E-M1 II power at 414 g', 'Ideal hiking camera'],
  }),
  cam({
    id: 'olympus-tg6', brand: 'Olympus', model: 'Tough TG-6', short: 'TG-6', year: 2019, price: 449, mount: 'Fixed 25-100mm eq. f/2-4.9', type: 'Compact', seg: 'Waterproof compact',
    s: ['1/2.3-inch', 12, 'BSI CMOS', 5.6], iso: [100, 12800], fps: [20, 20], pre: true, sh: '1/2000', rawBits: 12,
    af: ['Contrast-detect, 25 points', 25, 38, FACE], vaf: 28, wp: 15,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|30`, `Full HD|${FHD}|30,60,120`] },
    scr: '3.0" 1.04M-dot fixed', g: 253, seal: true, slots: ['SD'], bat: 'LI-92B', ports: ['USB', 'Micro HDMI', 'Wi-Fi'],
    hl: ['Waterproof to 15 m, crushproof', 'Amazing macro mode'],
  }),
  cam({
    id: 'olympus-em1-iii', brand: 'Olympus', model: 'OM-D E-M1 Mark III', short: 'E-M1 III', year: 2020, price: 1799, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Pro', look: 'mirrorless',
    s: ['Micro Four Thirds', 20.4, 'CMOS'], iso: [200, 25600, '64–25,600'], fps: [15, 60], pre: true, sh: '1/8000, 1/32000 (e)', shift: 80, rawBits: 12,
    af: ['121-point cross-type phase detect', 121, 75, EYE], vaf: 58, ibis: 7,
    v: { log: ['OM-Log400'], codecs: ['H.264'], m: [`DCI 4K|${DCI}|24|1.05`, `4K UHD|${UHD}|${R.cine}|1.1`, `Full HD|${FHD}|${R.all60},120`] },
    vf: 'EVF 2.36 0.74', scr: '3.0" 1.04M-dot vari-angle touch', g: 580, seal: true, slots: ['SD UHS-II', 'SD'], bat: 'BLH-1', ports: P_AV,
    hl: ['Live ND without filters', 'Starry-sky autofocus'],
  }),
  cam({
    id: 'olympus-em10-iv', brand: 'Olympus', model: 'OM-D E-M10 Mark IV', short: 'E-M10 IV', year: 2020, price: 699, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Entry', look: 'retro',
    s: ['Micro Four Thirds', 20.3, 'CMOS'], iso: [200, 25600, '100–25,600'], fps: [8.7, 15], sh: '1/4000, 1/16000 (e)', rawBits: 12,
    af: ['Contrast-detect, 121 points', 121, 57, EYE], vaf: 36, ibis: 4.5,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|${R.cine}|1.1`, `Full HD|${FHD}|${R.all60},120`] },
    vf: 'EVF 2.36 0.62', scr: '3.0" 1.04M-dot flip-down touch', g: 383, slots: ['SD UHS-II'], bat: 'BLS-50', ports: ['Micro USB', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['Flip-down selfie screen', 'Great first camera'],
  }),
  cam({
    id: 'olympus-ep7', brand: 'Olympus', model: 'PEN E-P7', short: 'E-P7', year: 2021, price: 799, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Entry', look: 'rangefinder',
    s: ['Micro Four Thirds', 20.3, 'CMOS'], iso: [200, 25600, '100–25,600'], fps: [8.7, 15], sh: '1/4000, 1/16000 (e)', rawBits: 12,
    af: ['Contrast-detect, 121 points', 121, 57, EYE], vaf: 36, ibis: 4.5,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|${R.cine}|1.1`, `Full HD|${FHD}|${R.all60},120`] },
    scr: '3.0" 1.04M-dot flip-down touch', g: 337, slots: ['SD UHS-II'], bat: 'BLS-50', ports: ['Micro USB', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['Stylish and light', 'Never officially sold in the US'],
  }),
];

const om = [
  cam({
    id: 'om-1', brand: 'OM System', model: 'OM-1', year: 2022, price: 2199, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Pro wildlife', look: 'mirrorless',
    s: ['Micro Four Thirds', 20.4, 'Stacked BSI CMOS'], iso: [200, 25600, '80–102,400'], fps: [10, 120], pre: true, sh: '1/8000, 1/32000 (e)', shift: 80, rawBits: 12,
    af: ['Cross Quad Pixel AF, 1053 points', 1053, 84, OLY_SUBJ], vaf: 68, ibis: 7,
    v: { log: ['OM-Log400', 'HLG'], codecs: H26, bit: 10, ch: '4:2:0', ext: '12-bit ProRes RAW over HDMI', unl: true, rec: 'Unlimited', m: [`DCI 4K / UHD|${DCI}|${R.all60}`, `Full HD|${FHD}|${R.fhd120},200,240`] },
    vf: 'EVF 5.76 0.83', scr: '3.0" 1.62M-dot vari-angle touch', g: 599, seal: true, slots: ['SD UHS-II', 'SD UHS-II'], bat: 'BLX-1', ports: P_AV,
    hl: ['IP53 rated', '50 fps with full autofocus'],
  }),
  cam({
    id: 'om-5', brand: 'OM System', model: 'OM-5', year: 2022, price: 1199, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Enthusiast', look: 'retro',
    s: ['Micro Four Thirds', 20.4, 'CMOS'], iso: [200, 25600, '64–25,600'], fps: [10, 30], pre: true, sh: '1/8000, 1/32000 (e)', shift: 80, rawBits: 12,
    af: ['121-point cross-type phase detect', 121, 73, EYE], vaf: 56, ibis: 6.5,
    v: { log: ['OM-Log400'], codecs: ['H.264'], unl: true, rec: 'Unlimited', m: [`DCI 4K|${DCI}|24|1.05`, `4K UHD|${UHD}|${R.cine}|1.1`, `Full HD|${FHD}|${R.all60},120`] },
    vf: 'EVF 2.36 0.69', scr: '3.0" 1.04M-dot vari-angle touch', g: 414, seal: true, slots: ['SD UHS-II'], bat: 'BLS-50', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['IP53 sealing at 414 g', 'Hand-held 50MP mode'],
  }),
  cam({
    id: 'om-tg7', brand: 'OM System', model: 'Tough TG-7', short: 'TG-7', year: 2023, price: 549, mount: 'Fixed 25-100mm eq. f/2-4.9', type: 'Compact', seg: 'Waterproof compact',
    s: ['1/2.3-inch', 12, 'BSI CMOS', 5.6], iso: [100, 12800], fps: [20, 20], pre: true, sh: '1/2000', rawBits: 12,
    af: ['Contrast-detect, 25 points', 25, 38, FACE], vaf: 28, wp: 15,
    v: { codecs: ['H.264'], m: [`4K UHD|${UHD}|30`, `Full HD|${FHD}|30,60,120`] },
    scr: '3.0" 1.04M-dot fixed', g: 249, seal: true, slots: ['SD'], bat: 'LI-92B', ports: ['USB-C', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['Dive, drop and freeze proof', 'Now with USB-C and vertical video'],
  }),
  cam({
    id: 'om-1-ii', brand: 'OM System', model: 'OM-1 Mark II', short: 'OM-1 II', year: 2024, price: 2399, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Pro wildlife', look: 'mirrorless',
    s: ['Micro Four Thirds', 20.4, 'Stacked BSI CMOS'], iso: [200, 25600, '80–102,400'], fps: [10, 120], pre: true, sh: '1/8000, 1/32000 (e)', shift: 80, rawBits: 14,
    af: ['Cross Quad Pixel AF, 1053 points', 1053, 86, OLY_SUBJ], vaf: 70, ibis: 8,
    v: { log: ['OM-Log400', 'HLG'], codecs: H26, bit: 10, ch: '4:2:0', ext: '12-bit ProRes RAW over HDMI', unl: true, rec: 'Unlimited', m: [`DCI 4K / UHD|${DCI}|${R.all60}`, `Full HD|${FHD}|${R.fhd120},200,240`] },
    vf: 'EVF 5.76 0.83', scr: '3.0" 1.62M-dot vari-angle touch', g: 599, seal: true, slots: ['SD UHS-II', 'SD UHS-II'], bat: 'BLX-1', ports: P_AV,
    hl: ['Built-in graduated ND', 'Twice the buffer of the OM-1'],
  }),
  cam({
    id: 'om-3', brand: 'OM System', model: 'OM-3', year: 2025, price: 1999, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Retro enthusiast', look: 'retro',
    s: ['Micro Four Thirds', 20.4, 'Stacked BSI CMOS'], iso: [200, 25600, '80–102,400'], fps: [6, 120], pre: true, sh: '1/8000, 1/32000 (e)', shift: 80, rawBits: 14,
    af: ['Cross Quad Pixel AF, 1053 points', 1053, 85, OLY_SUBJ], vaf: 70, ibis: 7.5,
    v: { log: ['OM-Log400', 'HLG'], codecs: H26, bit: 10, ch: '4:2:0', ext: '12-bit ProRes RAW over HDMI', unl: true, rec: 'Unlimited', m: [`DCI 4K / UHD|${DCI}|${R.all60}`, `Full HD|${FHD}|${R.fhd120},200,240`] },
    vf: 'EVF 2.36 0.69', scr: '3.0" 1.62M-dot vari-angle touch', g: 496, seal: true, slots: ['SD UHS-II'], bat: 'BLX-1', ports: P_AV,
    hl: ['OM-1 II speed in a classic OM film body', 'Dedicated computational button'],
  }),
  cam({
    id: 'om-5-ii', brand: 'OM System', model: 'OM-5 Mark II', short: 'OM-5 II', year: 2025, price: 1299, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Enthusiast', look: 'retro',
    s: ['Micro Four Thirds', 20.4, 'CMOS'], iso: [200, 25600, '64–25,600'], fps: [10, 30], pre: true, sh: '1/8000, 1/32000 (e)', shift: 80, rawBits: 12,
    af: ['121-point cross-type phase detect', 121, 73, EYE], vaf: 56, ibis: 6.5,
    v: { log: ['OM-Log400', 'OM-Cinema'], codecs: ['H.264'], unl: true, rec: 'Unlimited', m: [`DCI 4K|${DCI}|24|1.05`, `4K UHD|${UHD}|${R.cine}|1.1`, `Full HD|${FHD}|${R.all60},120`] },
    vf: 'EVF 2.36 0.69', scr: '3.0" 1.04M-dot vari-angle touch', g: 418, seal: true, slots: ['SD UHS-II'], bat: 'BLS-50', ports: ['USB-C', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['Finally USB-C', 'Better grip, same tiny size'],
  }),
  cam({
    id: 'om-pen', brand: 'OM System', model: 'PEN', year: 2026, price: 999, mount: 'Micro Four Thirds', type: 'Mirrorless', seg: 'Everyday / street', look: 'rangefinder',
    s: ['Micro Four Thirds', 20.4, 'CMOS'], iso: [200, 25600, '64–25,600'], fps: [10, 30], sh: '1/4000', rawBits: 12,
    af: ['Hybrid phase detect', 121, 70, EYE], vaf: 54, ibis: 5,
    v: { log: ['OM-Log400'], codecs: ['H.264'], bit: 8, ch: '4:2:0', m: [`DCI 4K|${DCI}|24|1.05`, `4K UHD|${UHD}|${R.cine}|1.1`, `Full HD|${FHD}|${R.all60}`] },
    vf: 'EVF 2.36 0.55', scr: '3.0" 1.04M-dot vari-angle touch', g: 393, seal: true, slots: ['SD UHS-I'], bat: 'BLS-7', ports: ['USB-C', 'Micro HDMI', 'Mic in', 'Wi-Fi', 'Bluetooth'],
    hl: ['The PEN returns, now with a viewfinder', 'IPX1 splash resistance'],
  }),
];

const pentaxRicoh = [
  cam({
    id: 'pentax-k5-ii', brand: 'Pentax', model: 'K-5 II', year: 2012, price: 1199, mount: 'Pentax K', type: 'DSLR', seg: 'Enthusiast',
    s: ['APS-C', 16.3, 'CMOS'], iso: [100, 12800, '80–51,200'], fps: [7, 7], sh: '1/8000',
    af: ['SAFOX X, 11 points', 11, 50], vaf: 10, ibis: 4,
    v: { codecs: ['Motion JPEG'], rec: '25 min', m: [`Full HD|${FHD}|25`, `HD|${HD}|${R.cine}`] },
    vf: 'OVF 0.92 100', scr: '3.0" 921k-dot fixed', g: 760, seal: true, slots: ['SD'], bat: 'D-LI90', ports: ['USB', 'Mini HDMI', 'Mic in'],
    hl: ['Metal, sealed and cheap used', 'Focuses in near darkness'],
  }),
  cam({
    id: 'pentax-k3', brand: 'Pentax', model: 'K-3', year: 2013, price: 1299, mount: 'Pentax K', type: 'DSLR', seg: 'Enthusiast',
    s: ['APS-C', 24.4, 'CMOS'], iso: [100, 51200], fps: [8.3, 8.3], sh: '1/8000',
    af: ['SAFOX 11, 27 points (25 cross)', 27, 58], vaf: 12, ibis: 3.5,
    v: { codecs: ['H.264'], rec: '25 min', m: [`Full HD|${FHD}|${R.cine}`, `HD|${HD}|50,60`] },
    vf: 'OVF 0.95 100', scr: '3.2" 1.04M-dot fixed', g: 800, seal: true, slots: ['SD', 'SD'], bat: 'D-LI90', ports: ['USB 3.0', 'Micro HDMI', 'Mic in', 'Headphone out'],
    hl: ['Switchable anti-aliasing trick', 'Dual slots and a tank-like build'],
  }),
  cam({
    id: 'pentax-645z', brand: 'Pentax', model: '645Z', year: 2014, price: 8499, mount: 'Pentax 645', type: 'DSLR', seg: 'Medium format', look: 'medium',
    s: ['Medium Format', 51.4, 'CMOS (43.8×32.8mm)'], iso: [100, 204800], fps: [3, 3],
    af: ['SAFOX 11, 27 points (25 cross)', 27, 45], vaf: 8,
    v: { codecs: ['H.264'], rec: '25 min', m: [`Full HD|${FHD}|${R.cine}`] },
    vf: 'OVF 0.85 98', scr: '3.2" 1.04M-dot tilt', g: 1550, seal: true, slots: ['SD', 'SD'], bat: 'D-LI90', ports: ['USB 3.0', 'Micro HDMI', 'Mic in'],
    hl: ['Made CMOS medium format affordable', 'Works with decades of 645 lenses'],
  }),
  cam({
    id: 'pentax-k1', brand: 'Pentax', model: 'K-1', year: 2016, price: 1799, mount: 'Pentax K', type: 'DSLR', seg: 'Full frame', look: 'dslr-pro',
    s: ['Full Frame', 36.4, 'CMOS'], iso: [100, 204800], fps: [4.4, 4.4], sh: '1/8000', shift: 36,
    af: ['SAFOX 12, 33 points (25 cross)', 33, 60], vaf: 12, ibis: 5,
    v: { codecs: ['H.264'], rec: '25 min', m: [`Full HD|${FHD}|${R.cine}`, `HD|${HD}|50,60`] },
    vf: 'OVF 0.7 100', scr: '3.2" 1.04M-dot flexible tilt', g: 1010, seal: true, slots: ['SD', 'SD'], bat: 'D-LI90', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Headphone out', 'Wi-Fi'],
    hl: ['Astrotracer follows the stars without a mount', 'Superb value for landscapes'],
  }),
  cam({
    id: 'pentax-k70', brand: 'Pentax', model: 'K-70', year: 2016, price: 649, mount: 'Pentax K', type: 'DSLR', seg: 'Entry',
    s: ['APS-C', 24.2, 'CMOS'], iso: [100, 102400], fps: [6, 6], sh: '1/6000', shift: 24,
    af: ['SAFOX X, 11 points + hybrid live view', 11, 50], vaf: 25, ibis: 4.5,
    v: { codecs: ['H.264'], rec: '25 min', m: [`Full HD|${FHD}|${R.cine}`, `HD|${HD}|50,60`] },
    vf: 'OVF 0.95 100', scr: '3.0" 921k-dot vari-angle', g: 688, seal: true, slots: ['SD'], bat: 'D-LI109', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Wi-Fi'],
    hl: ['Weather sealing at an entry price', '100% viewfinder'],
  }),
  cam({
    id: 'pentax-kp', brand: 'Pentax', model: 'KP', year: 2017, price: 1099, mount: 'Pentax K', type: 'DSLR', seg: 'Enthusiast',
    s: ['APS-C', 24.3, 'CMOS'], iso: [100, 819200], fps: [7, 7], sh: '1/6000, 1/24000 (e)', shift: 24,
    af: ['SAFOX 11, 27 points (25 cross)', 27, 58], vaf: 22, ibis: 5,
    v: { codecs: ['H.264'], rec: '25 min', m: [`Full HD|${FHD}|${R.cine}`, `HD|${HD}|50,60`] },
    vf: 'OVF 0.95 100', scr: '3.0" 921k-dot tilt', g: 703, seal: true, slots: ['SD'], bat: 'D-LI109', ports: ['Micro USB', 'Mic in', 'Wi-Fi'],
    hl: ['Slim body with swappable grips', 'ISO up to 819,200'],
  }),
  cam({
    id: 'pentax-k1-ii', brand: 'Pentax', model: 'K-1 Mark II', short: 'K-1 II', year: 2018, price: 1999, mount: 'Pentax K', type: 'DSLR', seg: 'Full frame', look: 'dslr-pro',
    s: ['Full Frame', 36.4, 'CMOS'], iso: [100, 819200], fps: [4.4, 4.4], sh: '1/8000', shift: 36,
    af: ['SAFOX 12, 33 points (25 cross)', 33, 62], vaf: 12, ibis: 5,
    v: { codecs: ['H.264'], rec: '25 min', m: [`Full HD|${FHD}|${R.cine}`, `HD|${HD}|50,60`] },
    vf: 'OVF 0.7 100', scr: '3.2" 1.04M-dot flexible tilt', g: 1010, seal: true, slots: ['SD', 'SD'], bat: 'D-LI90', ports: ['Micro USB', 'Micro HDMI', 'Mic in', 'Headphone out', 'Wi-Fi'],
    hl: ['Hand-held pixel shift', 'Pentax’s full-frame DSLR'],
  }),
  cam({
    id: 'pentax-k3-iii', brand: 'Pentax', model: 'K-3 Mark III', short: 'K-3 III', year: 2021, price: 1999, mount: 'Pentax K', type: 'DSLR', seg: 'APS-C flagship',
    s: ['APS-C', 25.7, 'BSI CMOS'], iso: [100, 1600000], fps: [12, 12], sh: '1/8000', shift: 26,
    af: ['SAFOX 13, 101 points (25 cross)', 101, 70, EYE], vaf: 30, ibis: 5.5,
    v: { codecs: ['H.264'], rec: '25 min', m: [`4K UHD|${UHD}|24,30`, `Full HD|${FHD}|24,30,60`] },
    vf: 'OVF 1.05 100', scr: '3.2" 1.62M-dot fixed touch', g: 820, seal: true, slots: ['SD UHS-II', 'SD'], bat: 'D-LI90', ports: P_AV,
    hl: ['The best APS-C optical viewfinder ever', 'A modern DSLR for DSLR lovers'],
  }),
  cam({
    id: 'pentax-kf', brand: 'Pentax', model: 'KF', year: 2022, price: 849, mount: 'Pentax K', type: 'DSLR', seg: 'Entry',
    s: ['APS-C', 24.2, 'CMOS'], iso: [100, 102400], fps: [6, 6], sh: '1/6000', shift: 24,
    af: ['SAFOX X, 11 points + hybrid live view', 11, 50], vaf: 25, ibis: 4.5,
    v: { codecs: ['H.264'], rec: '25 min', m: [`Full HD|${FHD}|${R.cine}`, `HD|${HD}|50,60`] },
    vf: 'OVF 0.95 100', scr: '3.0" 1.04M-dot vari-angle', g: 684, seal: true, slots: ['SD'], bat: 'D-LI109', ports: ['Micro USB', 'Mic in', 'Wi-Fi'],
    hl: ['Refreshed K-70', 'One of the last new DSLRs'],
  }),
  cam({
    id: 'pentax-k3-iii-mono', brand: 'Pentax', model: 'K-3 Mark III Monochrome', short: 'K-3 III Mono', year: 2023, price: 2199, mount: 'Pentax K', type: 'DSLR', seg: 'Black-and-white DSLR',
    s: ['APS-C', 25.7, 'BSI CMOS (monochrome)'], iso: [200, 1600000], fps: [12, 12], sh: '1/8000', shift: 26,
    af: ['SAFOX 13, 101 points (25 cross)', 101, 68], vaf: 30, ibis: 5.5,
    v: { codecs: ['H.264'], rec: '25 min', m: [`4K UHD|${UHD}|24,30`, `Full HD|${FHD}|24,30,60`] },
    vf: 'OVF 1.05 100', scr: '3.2" 1.62M-dot fixed touch', g: 820, seal: true, slots: ['SD UHS-II', 'SD'], bat: 'D-LI90', ports: P_AV,
    hl: ['The only black-and-white DSLR', 'A fraction of the Leica price'],
  }),
  cam({
    id: 'ricoh-gr-ii', brand: 'Ricoh', model: 'GR II', year: 2015, price: 799, mount: 'Fixed 28mm eq. f/2.8', type: 'Compact', seg: 'Street compact',
    s: ['APS-C', 16.2, 'CMOS'], iso: [100, 25600], fps: [4, 4], af: ['Contrast-detect, 9 points', 9, 40, FACE], vaf: 18,
    v: { codecs: ['H.264'], rec: '25 min', m: [`Full HD|${FHD}|${R.cine}`, `HD|${HD}|50,60`] },
    scr: '3.0" 1.23M-dot fixed', g: 251, slots: ['SD'], bat: 'DB-65', ports: ['USB', 'Micro HDMI', 'Wi-Fi'],
    hl: ['Pocketable APS-C with a flash', 'Snap focus for street work'],
  }),
  cam({
    id: 'ricoh-gr-iii', brand: 'Ricoh', model: 'GR III', year: 2019, price: 899, mount: 'Fixed 28mm eq. f/2.8', type: 'Compact', seg: 'Street compact',
    s: ['APS-C', 24.2, 'CMOS'], iso: [100, 102400], fps: [4, 4], af: ['Hybrid phase + contrast', 9, 52, EYE], vaf: 25, ibis: 4,
    v: { codecs: ['H.264'], rec: '25 min', m: [`Full HD|${FHD}|24,30,60`] },
    scr: '3.0" 1.04M-dot fixed touch', g: 257, slots: ['2GB internal', 'SD UHS-I'], bat: 'DB-110', ports: P_X,
    hl: ['Stabilised APS-C that fits a jeans pocket', 'Cult street-photography tool'],
  }),
  cam({
    id: 'ricoh-gr-iiix', brand: 'Ricoh', model: 'GR IIIx', year: 2021, price: 999, mount: 'Fixed 40mm eq. f/2.8', type: 'Compact', seg: 'Street compact',
    s: ['APS-C', 24.2, 'CMOS'], iso: [100, 102400], fps: [4, 4], af: ['Hybrid phase + contrast', 9, 53, EYE], vaf: 25, ibis: 4,
    v: { codecs: ['H.264'], rec: '25 min', m: [`Full HD|${FHD}|24,30,60`] },
    scr: '3.0" 1.04M-dot fixed touch', g: 262, slots: ['2GB internal', 'SD UHS-I'], bat: 'DB-110', ports: P_X,
    hl: ['The GR III with a natural 40mm view', 'Better for people and food'],
  }),
  cam({
    id: 'ricoh-gr-iv', brand: 'Ricoh', model: 'GR IV', year: 2025, price: 1499, mount: 'Fixed 28mm eq. f/2.8', type: 'Compact', seg: 'Street compact',
    s: ['APS-C', 25.7, 'BSI CMOS'], iso: [100, 204800], fps: [4, 4], af: ['Hybrid phase + contrast', 9, 60, EYE], vaf: 30, ibis: 6,
    v: { codecs: ['H.264'], rec: '25 min / 4GB', m: [`Full HD|${FHD}|24,30,60`] },
    scr: '3.0" 1.04M-dot fixed touch', g: 262, slots: ['53GB internal', 'microSD'], bat: 'DB-120', ports: P_X,
    hl: ['New lens, new sensor, 6-stop stabilisation', '53GB of storage built in'],
  }),
  cam({
    id: 'ricoh-gr-iv-mono', brand: 'Ricoh', model: 'GR IV Monochrome', short: 'GR IV Mono', year: 2026, price: 2199, mount: 'Fixed 28mm eq. f/2.8', type: 'Compact', seg: 'Black-and-white compact',
    s: ['APS-C', 25.7, 'BSI CMOS (monochrome)'], iso: [160, 409600], fps: [4, 4], sh: '1/4000, 1/16000 (e)', af: ['Hybrid phase + contrast', 9, 58, EYE], vaf: 28, ibis: 6,
    v: { codecs: ['H.264'], rec: '25 min / 4GB', m: [`Full HD|${FHD}|24,30,60`] },
    scr: '3.0" 1.04M-dot fixed touch', g: 262, slots: ['53GB internal', 'microSD'], bat: 'DB-120', ports: P_X,
    hl: ['True black-and-white sensor in a pocket', 'Built-in red filter'],
  }),
];

const sigma = [
  cam({
    id: 'sigma-sd-quattro-h', brand: 'Sigma', model: 'sd Quattro H', year: 2016, price: 1199, mount: 'Sigma SA', type: 'Mirrorless', seg: 'Studio / landscape',
    s: ['APS-C', 25.7, 'Foveon X3 Quattro (APS-H)', 1.3], iso: [100, 6400], fps: [3.8, 3.8], af: ['Phase + contrast, 9 points', 9, 28, FACE], vaf: 0, v: STILLS,
    vf: 'EVF 2.36 0.96', scr: '3.0" 1.62M-dot fixed', g: 635, seal: true, slots: ['SD'], bat: 'BP-61', ports: ['USB 3.0', 'Mini HDMI'],
    hl: ['Foveon sensor reads full colour at every pixel', 'Slow, but stunning at ISO 100'],
  }),
  cam({
    id: 'sigma-fp', brand: 'Sigma', model: 'fp', year: 2019, price: 1899, mount: 'Leica L', type: 'Mirrorless', seg: 'Modular hybrid', look: 'compact',
    s: ['Full Frame', 24.6, 'BSI CMOS'], iso: [100, 25600, '6–102,400'], fps: [null, 18], noMech: true, sh: '1/8000 (e)',
    af: ['Contrast-detect, 49 points', 49, 42, EYE], vaf: 28,
    v: { codecs: ['CinemaDNG', 'H.264'], bit: 8, ch: '4:2:0', raw: 'CinemaDNG (12-bit to SSD)', ext: 'ProRes RAW / BRAW over HDMI', rec: '2 h', m: [`4K UHD CinemaDNG|${UHD}|${R.cine}|1|12:raw|12-bit needs a USB SSD`, `4K UHD|${UHD}|${R.cine}`, `Full HD|${FHD}|${R.all60},100,120`] },
    scr: '3.15" 2.1M-dot fixed touch', g: 422, seal: true, slots: ['SD UHS-II'], bat: 'BP-51', ports: ['USB-C (SSD recording)', 'Micro HDMI', 'Mic in', 'Bluetooth'],
    hl: ['Tiny full-frame body with RAW video', 'Great as a director’s viewfinder'],
  }),
  cam({
    id: 'sigma-fp-l', brand: 'Sigma', model: 'fp L', year: 2021, price: 2499, mount: 'Leica L', type: 'Mirrorless', seg: 'Modular high-res', look: 'compact',
    s: ['Full Frame', 61, 'BSI CMOS'], iso: [100, 25600, '6–102,400'], fps: [null, 10], noMech: true, sh: '1/8000 (e)',
    af: ['Hybrid phase detect, 49 points', 49, 52, EYE], vaf: 38,
    v: { codecs: ['CinemaDNG', 'H.264'], raw: 'CinemaDNG (12-bit to SSD)', ext: 'ProRes RAW / BRAW over HDMI', rec: '2 h', m: [`4K UHD CinemaDNG|${UHD}|${R.cine}|1|12:raw|12-bit needs a USB SSD`, `4K UHD|${UHD}|${R.cine}`, `Full HD|${FHD}|${R.all60},100,120`] },
    scr: '3.15" 2.1M-dot fixed touch', g: 427, seal: true, slots: ['SD UHS-II'], bat: 'BP-51', ports: ['USB-C (SSD recording)', 'Micro HDMI', 'Mic in', 'Bluetooth'],
    hl: ['61MP in the smallest full-frame body', 'Clip-on EVF available'],
  }),
  cam({
    id: 'sigma-bf', brand: 'Sigma', model: 'BF', year: 2025, price: 1999, mount: 'Leica L', type: 'Mirrorless', seg: 'Design / everyday', look: 'compact',
    s: ['Full Frame', 24.6, 'BSI CMOS'], iso: [100, 102400, '6–102,400'], fps: [null, 18], noMech: true, sh: '1/25600 (e)',
    af: ['Hybrid phase detect', 49, 68, ['Human (eye/face)', 'Dogs / cats']], vaf: 55,
    v: { log: ['L-Log'], codecs: H26, bit: 10, ch: '4:2:0', rec: '2 h', m: [`6K|6016x3384|${R.cine}`, `4K UHD|${UHD}|${R.cine}`, `Full HD|${FHD}|${R.all60},100,120`] },
    scr: '3.15" 2.1M-dot fixed touch', g: 446, seal: true, slots: ['230GB internal'], bat: 'BP-81', ports: ['USB-C', 'Bluetooth'],
    hl: ['Carved from one block of aluminium', 'No card slot: 230GB built in'],
  }),
  cam({
    id: 'sigma-fp2', brand: 'Sigma', model: 'FP2', year: 2026, price: 2199, mount: 'Leica L', type: 'Mirrorless', seg: 'Modular hybrid', look: 'compact',
    s: ['Full Frame', 24.5, 'Partially stacked CMOS'], iso: [100, 102400, '6–102,400; 320 / 2,500 dual base'], fps: [null, 20], noMech: true, sh: '1/25600 (e)',
    af: ['Hybrid phase detect', 779, 76, ['People', 'Animals', 'Birds']], vaf: 66,
    v: { log: ['L-Log'], codecs: ['ProRes RAW HQ', 'ProRes RAW', 'H.264', 'H.265'], bit: 10, ch: '4:2:2', raw: 'ProRes RAW 12-bit (to USB SSD)', og: true, rec: '2 h', m: [`6K open gate RAW|6048x4032|${R.cine}|1|12:raw|Needs a USB SSD`, `6K|6048x3404|${R.all60}`, `4K UHD|${UHD}|${R.all60}`, `4K HFR|${UHD}|100,120|1.5`, FAST] },
    scr: '3.15" 2.1M-dot tilt touch', g: 460, seal: true, slots: ['70GB internal', 'SD UHS-II'], bat: 'BP-91', ports: ['USB-C ×2', 'Full-size HDMI', 'Mic in', 'Headphone out', 'Wi-Fi', 'Bluetooth'],
    hl: ['6K open gate RAW from a pocket body', '32-bit float audio'],
  }),
];

const AF_BMD = ['One-push contrast AF', 1, 15, NONE] as CamIn['af'];
const blackmagic = [
  cam({
    id: 'bmd-pocket', brand: 'Blackmagic', model: 'Pocket Cinema Camera', short: 'BMPCC', year: 2013, price: 995, mount: 'Micro Four Thirds', type: 'Cinema', seg: 'Budget cinema', look: 'compact',
    s: ['1-inch', 2.1, 'CMOS (Super 16)', 2.88], iso: [200, 1600], fps: [null, 0], noMech: true, af: AF_BMD, vaf: 8,
    v: { log: ['Blackmagic Film'], codecs: ['CinemaDNG', 'ProRes 422 HQ'], bit: 10, ch: '4:2:2', raw: 'CinemaDNG (lossless)', unl: true, rec: 'Until card full', m: [`Full HD RAW|${FHD}|${R.cine}|1|12:raw`, `Full HD ProRes|${FHD}|${R.cine}`] },
    scr: '3.5" fixed', g: 355, slots: ['SD UHS-I'], bat: 'EN-EL20', ports: ['LANC', 'Micro HDMI', 'Mic in', 'Headphone out'],
    hl: ['Famous filmic Super 16 look', 'Cheap cult classic'],
  }),
  cam({
    id: 'bmd-pocket-4k', brand: 'Blackmagic', model: 'Pocket Cinema Camera 4K', short: 'BMPCC 4K', year: 2018, price: 1295, mount: 'Micro Four Thirds', type: 'Cinema', seg: 'Budget cinema',
    s: ['Micro Four Thirds', 8.8, 'CMOS (18.96×10mm)', 1.9], iso: [100, 25600, '400 / 3200 dual native'], fps: [null, 0], noMech: true, af: AF_BMD, vaf: 12,
    v: { log: ['Blackmagic Film Gen 5'], codecs: ['Blackmagic RAW', 'ProRes 422 HQ / 422 / LT'], bit: 10, ch: '4:2:2', raw: 'Blackmagic RAW 12-bit', unl: true, rec: 'Until media full', m: [`DCI 4K|${DCI}|${R.all60}|1|12:raw`, `4K UHD|${UHD}|${R.all60}|1.07|12:raw`, `Full HD (window)|${FHD}|${R.fhd120}|2.13|12:raw`] },
    scr: '5.0" 1080p fixed touch', g: 680, slots: ['CFast 2.0', 'SD UHS-II'], bat: 'LP-E6', ports: P_BMD,
    hl: ['Real 12-bit RAW for beginner money', 'Comes with DaVinci Resolve Studio'],
  }),
  cam({
    id: 'bmd-pocket-6k', brand: 'Blackmagic', model: 'Pocket Cinema Camera 6K', short: 'BMPCC 6K', year: 2019, price: 2495, mount: 'Canon EF', type: 'Cinema', seg: 'Compact cinema',
    s: ['Super 35', 21.2, 'CMOS (23.1×12.99mm)', 1.56], iso: [100, 25600, '400 / 3200 dual native'], fps: [null, 0], noMech: true, af: AF_BMD, vaf: 12,
    v: { log: ['Blackmagic Film Gen 5'], codecs: ['Blackmagic RAW', 'ProRes 422 HQ / 422 / LT'], bit: 10, ch: '4:2:2', raw: 'Blackmagic RAW 12-bit', unl: true, rec: 'Until media full', m: [`6K|6144x3456|24,25,30,50|1|12:raw`, `6K 2.4:1|6144x2560|${R.all60}|1|12:raw`, `4K ProRes|${UHD}|${R.all60}`, `2.8K (window)|2868x1512|${R.fhd120}|2.14|12:raw`] },
    scr: '5.0" 1080p fixed touch', g: 898, slots: ['CFast 2.0', 'SD UHS-II'], bat: 'LP-E6', ports: P_BMD,
    hl: ['6K RAW with cheap Canon EF lenses', 'No stabilisation or continuous AF'],
  }),
  cam({
    id: 'bmd-ursa-g2', brand: 'Blackmagic', model: 'URSA Mini Pro 4.6K G2', short: 'URSA 4.6K G2', year: 2019, price: 5995, mount: 'EF / PL / F / B4', type: 'Cinema', seg: 'Production cinema',
    s: ['Super 35', 11.9, 'CMOS (25.34×14.25mm)', 1.42], iso: [200, 3200], fps: [null, 0], noMech: true, af: AF_BMD, vaf: 10,
    v: { log: ['Blackmagic Film'], codecs: ['Blackmagic RAW', 'ProRes 4444 XQ / 422 HQ'], bit: 12, ch: '4:4:4', raw: 'Blackmagic RAW 12-bit', unl: true, rec: 'Until media full', m: [`4.6K|4608x2592|${R.all60},100,120|1|12:raw`, `4K UHD|${UHD}|${R.all60},100,120|1.2|12:raw`, `Full HD (window)|${FHD}|${R.fhd240}|2.4|12:raw`] },
    scr: '4.0" flip-out touch', g: 2310, slots: ['CFast ×2', 'SD UHS-II ×2'], bat: 'V-mount', ports: ['12G-SDI', 'XLR ×2', 'Timecode', 'USB-C (SSD recording)', 'Headphone out'],
    hl: ['Built-in ND filters', '300 fps in 1080p window'],
  }),
  cam({
    id: 'bmd-ursa-12k', brand: 'Blackmagic', model: 'URSA Mini Pro 12K', short: 'URSA 12K', year: 2020, price: 5995, mount: 'PL / EF / F', type: 'Cinema', seg: 'Production cinema',
    s: ['Super 35', 79.6, 'RGBW CMOS (27.03×14.25mm)', 1.33], iso: [125, 3200, '800 native'], fps: [null, 0], noMech: true, af: AF_BMD, vaf: 10,
    v: { log: ['Blackmagic Film Gen 5'], codecs: ['Blackmagic RAW'], bit: 12, ch: 'RAW', raw: 'Blackmagic RAW 12-bit', unl: true, rec: 'Until media full', m: [`12K|12288x6480|${R.all60}|1|12:raw`, `8K|8192x4320|${R.all60},100,120|1|12:raw`, `DCI 4K|${DCI}|${R.all60},100,120|1|12:raw`, `4K (S16)|${DCI}|200,240|3|12:raw`] },
    scr: '4.0" flip-out touch', g: 2550, slots: ['CFast ×2', 'SD UHS-II ×2'], bat: 'V-mount', ports: ['12G-SDI', 'XLR ×2', 'Timecode', 'USB-C (SSD recording)', 'Headphone out'],
    hl: ['12K RAW you can edit on a laptop', 'Uses the full sensor in 4K and 8K'],
  }),
  cam({
    id: 'bmd-pocket-6k-pro', brand: 'Blackmagic', model: 'Pocket Cinema Camera 6K Pro', short: 'BMPCC 6K Pro', year: 2021, price: 2495, mount: 'Canon EF', type: 'Cinema', seg: 'Compact cinema',
    s: ['Super 35', 21.2, 'CMOS (23.1×12.99mm)', 1.56], iso: [100, 25600, '400 / 3200 dual native'], fps: [null, 0], noMech: true, af: AF_BMD, vaf: 12,
    v: { log: ['Blackmagic Film Gen 5'], codecs: ['Blackmagic RAW', 'ProRes 422 HQ / 422 / LT'], bit: 10, ch: '4:2:2', raw: 'Blackmagic RAW 12-bit', unl: true, rec: 'Until media full', m: [`6K|6144x3456|24,25,30,50|1|12:raw`, `6K 2.4:1|6144x2560|${R.all60}|1|12:raw`, `4K ProRes|${UHD}|${R.all60}`, `2.8K (window)|2868x1512|${R.fhd120}|2.14|12:raw`] },
    scr: '5.0" 1500-nit tilt touch', g: 1238, slots: ['CFast 2.0', 'SD UHS-II'], bat: 'NP-F570', ports: P_BMD,
    hl: ['Built-in 2/4/6-stop ND filters', 'Bright tilting screen'],
  }),
  cam({
    id: 'bmd-pocket-6k-g2', brand: 'Blackmagic', model: 'Pocket Cinema Camera 6K G2', short: 'BMPCC 6K G2', year: 2022, price: 1995, mount: 'Canon EF', type: 'Cinema', seg: 'Compact cinema',
    s: ['Super 35', 21.2, 'CMOS (23.1×12.99mm)', 1.56], iso: [100, 25600, '400 / 3200 dual native'], fps: [null, 0], noMech: true, af: AF_BMD, vaf: 12,
    v: { log: ['Blackmagic Film Gen 5'], codecs: ['Blackmagic RAW', 'ProRes 422 HQ / 422 / LT'], bit: 10, ch: '4:2:2', raw: 'Blackmagic RAW 12-bit', unl: true, rec: 'Until media full', m: [`6K|6144x3456|24,25,30,50|1|12:raw`, `6K 2.4:1|6144x2560|${R.all60}|1|12:raw`, `4K ProRes|${UHD}|${R.all60}`, `2.8K (window)|2868x1512|${R.fhd120}|2.14|12:raw`] },
    scr: '5.0" 1080p tilt touch', g: 1156, slots: ['CFast 2.0', 'SD UHS-II'], bat: 'NP-F570', ports: P_BMD,
    hl: ['Tilting screen and bigger battery', 'Best-value 6K cinema body'],
  }),
  cam({
    id: 'bmd-cc6k', brand: 'Blackmagic', model: 'Cinema Camera 6K', short: 'BMCC 6K', year: 2023, price: 2595, mount: 'Leica L', type: 'Cinema', seg: 'Full-frame cinema',
    s: ['Full Frame', 24.4, 'CMOS (36×24mm)'], iso: [100, 25600, '400 / 3200 dual native'], fps: [null, 0], noMech: true, af: AF_BMD, vaf: 14,
    v: { log: ['Blackmagic Film Gen 5'], codecs: ['Blackmagic RAW', 'H.264 proxy'], bit: 12, ch: 'RAW', raw: 'Blackmagic RAW 12-bit', og: true, unl: true, rec: 'Until media full', m: [`6K 3:2 open gate|6048x4032|${R.cine}|1|12:raw`, `6K DCI|6048x3200|${R.all60}|1|12:raw`, `4K (S35)|${DCI}|${R.all60}|1.48|12:raw`, `Full HD|1920x1080|${R.fhd120}|3|12:raw`] },
    scr: '5.0" 1500-nit tilt touch', g: 1200, slots: ['CFexpress B'], bat: 'NP-F570', ports: P_BMD,
    hl: ['Full-frame open gate RAW', 'Cut to $1,595 in September 2026'],
  }),
  cam({
    id: 'bmd-pyxis-6k', brand: 'Blackmagic', model: 'PYXIS 6K', year: 2024, price: 2995, mount: 'L / EF / PL', type: 'Cinema', seg: 'Full-frame cinema box',
    s: ['Full Frame', 24.4, 'CMOS (36×24mm)'], iso: [100, 25600, '400 / 3200 dual native'], fps: [null, 0], noMech: true, af: ['Continuous AF, face + object tracking (L-mount)', 1, 35, ['Face']], vaf: 35,
    v: { log: ['Blackmagic Film Gen 5'], codecs: ['Blackmagic RAW', 'H.264 proxy'], bit: 12, ch: 'RAW', raw: 'Blackmagic RAW 12-bit', og: true, unl: true, rec: 'Until media full', m: [`6K 3:2 open gate|6048x4032|${R.cine}|1|12:raw`, `6K DCI|6048x3200|${R.cine},48|1|12:raw`, `6K 2.4:1|6048x2520|${R.all60}|1|12:raw`, `4K (S35)|${DCI}|${R.all60}|1.48|12:raw`, `Full HD|${FHD}|${R.fhd120}|3.15|12:raw`] },
    scr: '4.0" side touch', g: 1500, slots: ['CFexpress B', 'CFexpress B'], bat: 'BP-U', ports: ['12G-SDI', 'USB-C (SSD recording)', 'Mini XLR', 'Mic in', 'Headphone out', 'Ethernet'],
    hl: ['Box body with mounting points everywhere', 'SDI and Ethernet built in'],
  }),
  cam({
    id: 'bmd-ursa-cine-12k', brand: 'Blackmagic', model: 'URSA Cine 12K LF', short: 'URSA Cine 12K', year: 2024, price: 14995, mount: 'PL / LPL / EF / Hasselblad', type: 'Cinema', seg: 'High-end cinema',
    s: ['Full Frame', 98.8, 'RGBW CMOS (35.64×23.32mm)'], iso: [200, 3200, '800 native'], fps: [null, 0], noMech: true, af: AF_BMD, vaf: 14,
    v: { log: ['Blackmagic Film Gen 5'], codecs: ['Blackmagic RAW'], bit: 12, ch: 'RAW', raw: 'Blackmagic RAW 12-bit', og: true, unl: true, rec: 'Until media full', m: [`12K 3:2 open gate|12288x8040|${R.all60}|1|12:raw`, `12K 17:9|12288x6480|100|1|12:raw`, `12K 2.4:1|12288x5112|100,120|1|12:raw`, `8K 3:2 open gate|8192x5360|${R.all60},100,120|1|12:raw`, `4K 3:2 open gate|4096x2680|${R.all60},100,120|1|12:raw`, `4K 2.4:1|4096x1704|200,224|1|12:raw`] },
    scr: 'Dual 5" HDR touch + assist screen', g: 3950, slots: ['8TB Media Module', 'CFexpress (adapter)'], bat: 'B-mount', ports: [...P_CINE, 'XLR', '10G Ethernet'],
    hl: ['16 stops of dynamic range', '8TB of storage in the box'],
  }),
  cam({
    id: 'bmd-pyxis-12k', brand: 'Blackmagic', model: 'PYXIS 12K', year: 2025, price: 4995, mount: 'L / EF / PL', type: 'Cinema', seg: 'Full-frame cinema box',
    s: ['Full Frame', 98.8, 'RGBW CMOS (35.64×23.32mm)'], iso: [200, 3200, '800 native'], fps: [null, 0], noMech: true, af: AF_BMD, vaf: 14,
    v: { log: ['Blackmagic Film Gen 5'], codecs: ['Blackmagic RAW'], bit: 12, ch: 'RAW', raw: 'Blackmagic RAW 12-bit', og: true, unl: true, rec: 'Until media full', m: [`12K 3:2 open gate|12288x8040|${R.cine}|1|12:raw`, `12K 17:9|12288x6480|${R.cine},50|1|12:raw`, `12K 2.4:1|12288x5112|${R.all60}|1|12:raw`, `8K|8192x4320|${R.all60},90|1|12:raw`, `DCI 4K|${DCI}|${R.all60},90|1|12:raw`, `4K 2.4:1|4096x1704|100,112|1|12:raw`] },
    scr: '4.0" side touch', g: 1600, slots: ['CFexpress B', 'CFexpress B'], bat: 'BP-U', ports: ['12G-SDI', 'USB-C (SSD recording)', 'Mini XLR', 'Mic in', 'Headphone out', '10G Ethernet'],
    hl: ['URSA Cine sensor in a small box', '16 stops of dynamic range'],
  }),
];

const RED_AF = ['Phase detect AF (RF lenses)', 1, 45, FACE] as CamIn['af'];
const red = [
  cam({
    id: 'red-komodo', brand: 'RED', model: 'KOMODO 6K', short: 'KOMODO', year: 2020, price: 5995, mount: 'Canon RF', type: 'Cinema', seg: 'Compact cinema',
    s: ['Super 35', 19.9, 'Global shutter CMOS (27.03×14.26mm)', 1.33], iso: [250, 12800, '800 recommended'], fps: [null, 0], noMech: true, af: RED_AF, vaf: 40,
    v: { log: ['Log3G10'], codecs: ['REDCODE RAW (R3D)'], bit: 16, ch: 'RAW', raw: 'REDCODE RAW 16-bit', unl: true, rec: 'Until media full', m: [`6K 17:9|6144x3240|24,25,30|1|16:raw`, `5K|5120x2700|24,25,30,48|1.2|16:raw`, `4K|${DCI}|${R.all60}|1.5|16:raw`, `2K|2048x1080|${R.fhd120}|3|16:raw`] },
    scr: '2.9" top touch', g: 952, slots: ['CFast 2.0'], bat: 'Dual BP-9xx', ports: ['12G-SDI', 'Mic in', 'Headphone out', 'Wi-Fi'],
    hl: ['Global shutter: no wobble at all', 'Favourite crash and gimbal cam'],
  }),
  cam({
    id: 'red-vraptor', brand: 'RED', model: 'V-RAPTOR 8K VV', short: 'V-RAPTOR', year: 2021, price: 24500, mount: 'Canon RF', type: 'Cinema', seg: 'High-end cinema',
    s: ['Full Frame', 35.4, 'CMOS (40.96×21.6mm)', 0.88], iso: [250, 12800, '800 recommended'], fps: [null, 0], noMech: true, af: RED_AF, vaf: 38,
    v: { log: ['Log3G10'], codecs: ['REDCODE RAW (R3D)'], bit: 16, ch: 'RAW', raw: 'REDCODE RAW 16-bit', unl: true, rec: 'Until media full', m: [`8K 17:9|8192x4320|${R.all60},100,120|1|16:raw`, `6K (S35)|6144x3240|${R.all60},100,120,160|1.33|16:raw`, `4K|${DCI}|${R.all60},100,120,240|2|16:raw`] },
    scr: 'External (DSMC3 touch 7")', g: 1810, slots: ['CFexpress B'], bat: 'V-mount', ports: ['12G-SDI ×2', 'Mic in', 'Headphone out', 'USB-C', 'Wi-Fi'],
    hl: ['8K at 120 fps', '17+ stops claimed'],
  }),
  cam({
    id: 'red-komodo-x', brand: 'RED', model: 'KOMODO-X', year: 2023, price: 9995, mount: 'Canon RF', type: 'Cinema', seg: 'Compact cinema',
    s: ['Super 35', 19.9, 'Global shutter CMOS (27.03×14.26mm)', 1.33], iso: [250, 12800, '800 recommended'], fps: [null, 0], noMech: true, af: RED_AF, vaf: 42,
    v: { log: ['Log3G10'], codecs: ['REDCODE RAW (R3D)'], bit: 16, ch: 'RAW', raw: 'REDCODE RAW 16-bit', unl: true, rec: 'Until media full', m: [`6K 17:9|6144x3240|${R.all60},80|1|16:raw`, `5K|5120x2700|${R.all60}|1.2|16:raw`, `4K|${DCI}|${R.all60},100,120|1.5|16:raw`, `2K|2048x1080|${R.fhd240}|3|16:raw`] },
    scr: '2.9" top touch', g: 1190, slots: ['CFexpress B'], bat: 'V-mount', ports: ['12G-SDI', 'Mic in', 'Headphone out', 'USB-C', 'Wi-Fi'],
    hl: ['Twice the KOMODO frame rates', 'Global shutter 6K80'],
  }),
  cam({
    id: 'red-vraptor-x', brand: 'RED', model: 'V-RAPTOR [X] 8K VV', short: 'V-RAPTOR [X]', year: 2024, price: 29995, mount: 'Canon RF', type: 'Cinema', seg: 'High-end cinema',
    s: ['Full Frame', 35.4, 'Global shutter CMOS (40.96×21.6mm)', 0.88], iso: [250, 12800, '800 recommended'], fps: [null, 0], noMech: true, af: RED_AF, vaf: 42,
    v: { log: ['Log3G10'], codecs: ['REDCODE RAW (R3D)', 'ProRes 4444 XQ / 422 HQ (4K)'], bit: 16, ch: 'RAW', raw: 'REDCODE RAW 16-bit', unl: true, rec: 'Until media full', m: [`8K 17:9|8192x4320|${R.all60},100,120|1|16:raw`, `6K (S35)|6144x3240|${R.all60},100,120,160|1.33|16:raw`, `4K|${DCI}|${R.all60},100,120,240|2|16:raw`, `2K|2048x1080|480|4|16:raw`] },
    scr: 'External (DSMC3 touch 7")', g: 1830, slots: ['CFexpress B'], bat: 'Micro V-mount', ports: ['12G-SDI ×2', '5-pin audio (48V)', 'Headphone out', 'USB-C', 'Wi-Fi'],
    hl: ['Large-format global shutter', 'Made for LED-wall stages'],
  }),
];

const arri = [
  cam({
    id: 'arri-amira', brand: 'ARRI', model: 'AMIRA', year: 2014, price: 40000, mount: 'PL / EF / B4', type: 'Cinema', seg: 'Documentary cinema',
    s: ['Super 35', 5.9, 'ALEV III CMOS (28.25×18.17mm)', 1.27], iso: [160, 3200, '800 base'], fps: [null, 0], noMech: true, af: ['Manual focus', 0, 10, NONE], vaf: 10,
    v: { log: ['Log C3'], codecs: ['ProRes 4444 / 422 HQ'], bit: 12, ch: '4:4:4', unl: true, rec: 'Until media full', m: [`4K UHD|${UHD}|${R.all60}|1||Scaled up from 3.2K in camera`, `3.2K|3200x1800|${R.all60}|1`, `2K|2048x1152|${R.fhd120},200|1`] },
    scr: 'MVF-1 viewfinder + 3.2" LCD', g: 4100, slots: ['CFast 2.0', 'CFast 2.0'], bat: 'V-mount', ports: [...P_CINE, 'XLR'],
    hl: ['Shoulder-ready ALEXA picture', 'Built-in ND filters'],
  }),
  cam({
    id: 'arri-alexa-mini', brand: 'ARRI', model: 'ALEXA Mini', year: 2015, price: 45000, mount: 'PL / EF', type: 'Cinema', seg: 'Hollywood cinema',
    s: ['Super 35', 7.4, 'ALEV III CMOS (28.25×18.17mm)', 1.27], iso: [160, 3200, '800 base'], fps: [null, 0], noMech: true, af: ['Manual focus', 0, 10, NONE], vaf: 10,
    v: { log: ['Log C3'], codecs: ['ARRIRAW', 'ProRes 4444 XQ / 422 HQ'], bit: 12, ch: '4:4:4', raw: 'ARRIRAW 12-bit', og: true, unl: true, rec: 'Until media full', m: [`3.4K open gate|3424x2202|${R.cine}|1|12:raw`, `4K UHD|${UHD}|${R.all60}|1||Scaled up from 3.2K in camera`, `3.2K|3200x1800|${R.all60}|1`, `2K|2048x1152|${R.fhd120},200|1`] },
    scr: 'External monitor / MVF-1', g: 2300, slots: ['CFast 2.0'], bat: 'V-mount', ports: P_CINE,
    hl: ['The most-used A-camera of its era', 'Small enough for gimbals and drones'],
  }),
  cam({
    id: 'arri-alexa-mini-lf', brand: 'ARRI', model: 'ALEXA Mini LF', year: 2019, price: 58000, mount: 'LPL / PL', type: 'Cinema', seg: 'Hollywood cinema',
    s: ['Full Frame', 13.8, 'ALEV III A2X CMOS (36.7×25.54mm)', 0.98], iso: [160, 3200, '800 base'], fps: [null, 0], noMech: true, af: ['Manual focus', 0, 10, NONE], vaf: 10,
    v: { log: ['Log C3'], codecs: ['ARRIRAW', 'ProRes 4444 XQ / 422 HQ'], bit: 12, ch: '4:4:4', raw: 'ARRIRAW 12-bit', og: true, unl: true, rec: 'Until media full', m: [`4.5K open gate|4448x3096|${R.cine}|1|12:raw`, `4K UHD|${UHD}|${R.all60}|1.16`, `2K|2048x1152|${R.all60}|1`] },
    scr: 'MVF-2 viewfinder + 4" LCD', g: 2600, slots: ['Codex Compact Drive'], bat: 'B-mount', ports: P_CINE,
    hl: ['Shot Dune, 1917 and many Oscar winners', 'Large-format depth'],
  }),
  cam({
    id: 'arri-alexa-35', brand: 'ARRI', model: 'ALEXA 35', year: 2022, price: 75000, mount: 'LPL / PL', type: 'Cinema', seg: 'Hollywood cinema',
    s: ['Super 35', 15.5, 'ALEV 4 CMOS (27.99×19.22mm)', 1.29], iso: [160, 6400, '800 base'], fps: [null, 0], noMech: true, af: ['Manual focus', 0, 10, NONE], vaf: 10,
    v: { log: ['Log C4'], codecs: ['ARRIRAW', 'ProRes 4444 XQ / 422 HQ'], bit: 12, ch: '4:4:4', raw: 'ARRIRAW 13-bit', og: true, unl: true, rec: 'Until media full', m: [`4.6K open gate|4608x3164|${R.all60},75|1|13:raw`, `4K|${DCI}|${R.all60},100,120|1.12|12:444`, `2K|2048x1152|${R.fhd120}|1|12:444`] },
    scr: 'MVF-2 viewfinder + 4" LCD', g: 2900, slots: ['Codex Compact Drive'], bat: 'B-mount', ports: P_CINE,
    hl: ['17 stops: the dynamic range benchmark', 'ARRI Textures baked into the image'],
  }),
];

const others = [
  cam({
    id: 'zcam-e2', brand: 'Z CAM', model: 'E2', year: 2018, price: 1999, mount: 'Micro Four Thirds', type: 'Cinema', seg: 'Compact cinema box',
    s: ['Micro Four Thirds', 10.3, 'CMOS'], iso: [100, 25600, '500 / 2500 dual native'], fps: [null, 0], noMech: true, af: ['Contrast-detect', 1, 25, FACE], vaf: 18,
    v: { log: ['Z-Log2', 'HLG'], codecs: ['ProRes 422 HQ', 'H.265', 'ZRAW'], bit: 10, ch: '4:2:2', raw: 'ZRAW 12-bit', og: true, unl: true, rec: 'Until media full', m: [`4K 4:3 open gate|3696x2772|${R.all60}|1`, `DCI 4K|${DCI}|${R.all60},100,120,160|1`, `Full HD|${FHD}|${R.fhd240}|1`] },
    scr: 'Status LCD only', g: 771, slots: ['CFast 2.0'], bat: 'NP-F', ports: ['Full-size HDMI', 'USB-C (SSD recording)', 'Mic in', 'Headphone out', 'Ethernet', 'Wi-Fi'],
    hl: ['4K at 160 fps for little money', 'Controls fully over the network'],
  }),
  cam({
    id: 'zcam-e2-f6', brand: 'Z CAM', model: 'E2-F6', year: 2019, price: 4995, mount: 'EF / PL / MFT / M', type: 'Cinema', seg: 'Full-frame cinema box',
    s: ['Full Frame', 24, 'CMOS (37.09×24.75mm)'], iso: [100, 51200, '400 / 2500 dual native'], fps: [null, 0], noMech: true, af: ['Contrast-detect', 1, 25, FACE], vaf: 18,
    v: { log: ['Z-Log2', 'HLG'], codecs: ['ProRes 422 HQ', 'H.265', 'ZRAW'], bit: 10, ch: '4:2:2', raw: 'ZRAW 12-bit', og: true, unl: true, rec: 'Until media full', m: [`6K 3:2 open gate|6064x4040|${R.cine}|1`, `6K|6064x3196|${R.all60}|1`, `4K UHD|${UHD}|${R.all60},100,120|1`] },
    scr: 'Status LCD only', g: 940, slots: ['CFast 2.0'], bat: 'NP-F', ports: ['Full-size HDMI', 'USB-C (SSD recording)', 'Mic in', 'Ethernet', 'Wi-Fi'],
    hl: ['Full-frame 6K60 in a tiny cube', 'Swappable lens mounts'],
  }),
  cam({
    id: 'kinefinity-edge-8k', brand: 'Kinefinity', model: 'MAVO Edge 8K', year: 2021, price: 11999, mount: 'KineMOUNT (PL / EF / E adapters)', type: 'Cinema', seg: 'High-end cinema',
    s: ['Full Frame', 45, 'CMOS (36×24mm)'], iso: [200, 12800, '800 / 3200 dual base'], fps: [null, 0], noMech: true, af: ['Manual focus', 0, 10, NONE], vaf: 10,
    v: { log: ['KineLOG3'], codecs: ['ProRes 4444 / 422 HQ'], bit: 12, ch: '4:4:4', og: true, unl: true, rec: 'Until media full', m: [`8K 3:2 open gate|8192x5456|${R.all60}|1`, `8K|8192x4320|${R.all60},75|1`, `4K|${DCI}|${R.all60},100,120|1`] },
    scr: '3.1" side touch', g: 1800, slots: ['KineMAG Nano', 'KineMAG Nano'], bat: 'V-mount', ports: ['SDI', 'XLR ×2', 'Timecode', 'Genlock', 'USB-C'],
    hl: ['8K open gate in ProRes', 'Built-in electronic ND'],
  }),
  cam({
    id: 'kinefinity-vista', brand: 'Kinefinity', model: 'Vista', year: 2026, price: 2499, mount: 'KineMOUNT / E / PL', type: 'Cinema', seg: 'Compact full-frame cinema',
    s: ['Full Frame', 24, 'CMOS (36×24mm)'], iso: [250, 20480, '800 / 5,120 dual base'], fps: [null, 0], noMech: true, af: ['Manual focus', 0, 10, NONE], vaf: 10,
    v: { log: ['KineLOG3'], codecs: ['ProRes 422 HQ / 422 / LT', 'H.265'], bit: 10, ch: '4:2:2', og: true, unl: true, rec: 'Until media full', m: [`6K 3:2 open gate|6016x3984|${R.cine}|1`, `6K 17:9|6016x3172|${R.cine},50|1`, `6K 2.4:1|6016x2520|${R.all60}|1`, `DCI 4K / UHD|${DCI}|${R.cine},50|1||Oversampled from 6K`, `4K S35 crop|${DCI}|60,92|1.47`, `4K 2.4:1 S35 crop|4096x1600|100,120|1.47`, `2K S16 crop|2048x1080|${R.fhd120},178|2.94`] },
    scr: '4" 6:5 OLED flip touch', g: 700, slots: ['220GB internal SSD', 'CFexpress B'], bat: 'GripBAT 2Si (NP-F550 type)', ports: ['Full-size HDMI ×2', 'USB-C ×2', 'Mic in', 'Headphone out', 'Wi-Fi', 'Bluetooth'],
    hl: ['Palm-sized full-frame open gate', 'Reviewers measured weak exposure latitude'],
  }),
  cam({
    id: 'phaseone-iq4', brand: 'Phase One', model: 'XF IQ4 150MP', short: 'IQ4 150MP', year: 2018, price: 51990, mount: 'Phase One / Mamiya 645', type: 'DSLR', seg: 'Medium format studio', look: 'medium',
    s: ['Medium Format', 151, 'BSI CMOS (53.4×40mm)', 0.65], iso: [50, 25600], fps: [1.4, 0], rawBits: 16, af: ['HAP-2 hybrid, centre point', 1, 25, NONE], vaf: 0, v: STILLS,
    vf: 'OVF 0.8 97', scr: '3.2" 1.15M-dot fixed touch', g: 2350, slots: ['XQD', 'SD'], bat: 'IQ battery ×2', ports: ['USB-C', 'Ethernet', 'Wi-Fi'],
    hl: ['151MP: the most detail money can buy', 'For studios, museums and archives'],
  }),
  cam({
    id: 'samsung-nx1', brand: 'Samsung', model: 'NX1', year: 2014, price: 1499, mount: 'Samsung NX', type: 'Mirrorless', seg: 'APS-C flagship',
    s: ['APS-C', 28.2, 'BSI CMOS'], iso: [100, 25600, '100–51,200'], fps: [15, 15], sh: '1/8000',
    af: ['Hybrid, 205 phase points', 205, 70, EYE], vaf: 50,
    v: { codecs: ['H.265'], m: [`DCI 4K|${DCI}|24`, `4K UHD|${UHD}|24,25,30|1.08`, `Full HD|${FHD}|${R.fhd120}`] },
    vf: 'EVF 2.36 0.68', scr: '3.0" 1.04M-dot OLED tilt touch', g: 550, seal: true, slots: ['SD UHS-II'], bat: 'BP1900', ports: ['USB 3.0', 'Micro HDMI', 'Mic in', 'Headphone out', 'Wi-Fi', 'Bluetooth'],
    hl: ['Years ahead of its time', 'System is discontinued: few lenses'],
  }),
  cam({
    id: 'samsung-nx500', brand: 'Samsung', model: 'NX500', year: 2015, price: 799, mount: 'Samsung NX', type: 'Mirrorless', seg: 'Compact enthusiast', look: 'rangefinder',
    s: ['APS-C', 28.2, 'BSI CMOS'], iso: [100, 25600, '100–51,200'], fps: [9, 9], sh: '1/6000',
    af: ['Hybrid, 205 phase points', 205, 66, EYE], vaf: 46,
    v: { codecs: ['H.265'], m: [`DCI 4K|${DCI}|24|1.68`, `4K UHD|${UHD}|24,25,30|1.68`, FHD60] },
    scr: '3.0" 1.04M-dot OLED flip-up touch', g: 292, slots: ['SD UHS-I'], bat: 'BP1130', ports: ['USB', 'Micro HDMI', 'Wi-Fi', 'Bluetooth'],
    hl: ['NX1 sensor in a tiny body', 'Discontinued system'],
  }),
  cam({
    id: 'kodak-az528', brand: 'Kodak', model: 'PIXPRO AZ528', short: 'AZ528', year: 2018, price: 299, mount: 'Fixed 24-1248mm eq. (52× zoom)', type: 'Compact', seg: 'Budget superzoom', look: 'bridge',
    s: ['1/2.3-inch', 16, 'BSI CMOS', 5.6], iso: [100, 3200], fps: [6, 6], sh: '1/2000', rawBits: 8, af: ['Contrast-detect, 25 points', 25, 25, FACE], vaf: 15,
    v: { codecs: ['H.264'], m: [`Full HD|${FHD}|30,60`, `HD|${HD}|30,60,120`] },
    vf: 'EVF 0.92', scr: '3.0" 460k-dot fixed', g: 588, slots: ['SD'], bat: 'LB-070', ports: ['Micro USB', 'Micro HDMI', 'Wi-Fi'],
    hl: ['Huge zoom for very little money', 'JPEG only'],
  }),
  cam({
    id: 'kodak-fz55', brand: 'Kodak', model: 'PIXPRO FZ55', short: 'FZ55', year: 2021, price: 129, mount: 'Fixed 28-140mm eq. (5× zoom)', type: 'Compact', seg: 'Budget point-and-shoot',
    s: ['1/2.3-inch', 16, 'CMOS', 5.6], iso: [100, 3200], fps: [3, 3], sh: '1/2000', rawBits: 8, af: ['Contrast-detect', 9, 20, FACE], vaf: 12,
    v: { codecs: ['H.264'], m: [`Full HD|${FHD}|30`, `HD|${HD}|30,60`] },
    scr: '2.7" 230k-dot fixed', g: 125, slots: ['SD'], bat: 'LB-012', ports: ['Micro USB'],
    hl: ['Best-selling cheap retro-look compact', 'JPEG only, simple to use'],
  }),
];

export const brandCameras = [...hasselblad, ...leica, ...olympus, ...om, ...pentaxRicoh, ...sigma, ...blackmagic, ...red, ...arri, ...others];
