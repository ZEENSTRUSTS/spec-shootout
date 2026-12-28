import type { CSSProperties } from 'react';

/** Official brand logos, bundled with the site. `x.svg` is for light backgrounds; `x-dark.svg`, where one exists, for dark. */
const FILES = import.meta.glob('../assets/logos/*.svg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const fileOf = (name: string) => FILES[`../assets/logos/${name}.svg`];

/** Width ÷ height of each logo. Sizing goes by area, so a long wordmark and a square badge look equally big. */
const RATIO: Record<string, number> = {
  Canon: 4.78,
  Sony: 5.68,
  Nikon: 1.15,
  Fujifilm: 5.96,
  Panasonic: 6.53,
  DJI: 1.7,
  GoPro: 3.2,
  Insta360: 5.29,
  Zhiyun: 1,
  Hohem: 4.99,
  Hasselblad: 12.79,
  Leica: 1,
  'OM System': 8.69,
  Pentax: 5.17,
  Ricoh: 5.48,
  Sigma: 4.25,
  Blackmagic: 2.88,
  RED: 4.07,
  ARRI: 3.41,
  Samsung: 6.32,
  Garmin: 6.97,
  SJCAM: 4.25,
  Kandao: 6.54,
  FIMI: 2.98,
  Antigravity: 14.31,
  HoverAir: 6.63,
  Autel: 3.37,
  Parrot: 3.96,
  Skydio: 1.12,
  Freefly: 11.98,
  AKASO: 7.05,
  Yuneec: 6.52,
  Potensic: 4.18,
  Kinefinity: 5.34,
  'Holy Stone': 2.58,
  'Z CAM': 4.06,
  FeiyuTech: 3.71,
  Olympus: 5.28,
  Kodak: 7.24,
  AOCHUAN: 1.31,
  Manfrotto: 6.32,
  Moza: 1.11,
};

export const BRAND_COLOR: Record<string, string> = {
  Canon: '#e0201b',
  Sony: '#f2f2f2',
  Nikon: '#ffd400',
  Fujifilm: '#2fb36c',
  Panasonic: '#3b82f6',
  DJI: '#9fb3c8',
  GoPro: '#00a8e1',
  Insta360: '#ffcc33',
  Zhiyun: '#ff3b3b',
  Moza: '#e8e8e8',
  FeiyuTech: '#ff7a1a',
  Hohem: '#22c3e6',
  Hasselblad: '#d9a066',
  Leica: '#e20612',
  Olympus: '#4a8fe7',
  'OM System': '#5b9dff',
  Pentax: '#3fae6a',
  Ricoh: '#e4574c',
  Sigma: '#d8dde3',
  Blackmagic: '#f08a24',
  RED: '#ff2d2d',
  ARRI: '#4aa3ff',
  'Z CAM': '#f2b134',
  Kinefinity: '#e6e6e6',
  'Phase One': '#c9b48a',
  Samsung: '#5b86ff',
  Kodak: '#ffb700',
  Garmin: '#36a9e1',
  SJCAM: '#ff8a3d',
  AKASO: '#ff6a2b',
  Kandao: '#7ad0ff',
  FIMI: '#ff9d2e',
  Antigravity: '#b6ff5c',
  HoverAir: '#8ee3ff',
  Autel: '#ff7a1a',
  Potensic: '#5fc9f8',
  'Holy Stone': '#6fd08c',
  Parrot: '#2fd1c5',
  Skydio: '#7fa8ff',
  Yuneec: '#ffa23a',
  Freefly: '#ff5c5c',
  Manfrotto: '#f04b45',
  AOCHUAN: '#a7b8ff',
};

export const BRAND_TAGLINE: Record<string, string> = {
  Canon: 'From the 60D that started DSLR filmmaking to the Cinema EOS line.',
  Sony: 'The brand that made full-frame mirrorless mainstream — Alpha, FX and RX.',
  Nikon: 'Legendary F-mount DSLRs through to the Z-mount and RED-powered cinema.',
  Fujifilm: 'Film simulations, real dials and medium format GFX.',
  Panasonic: 'Lumix: the video-first GH line and full-frame L-mount.',
  DJI: 'Drones, pocket gimbal cameras, action cams and Ronin gimbals.',
  GoPro: 'The action camera that defined the category.',
  Insta360: '360° and action cameras built for reframing, plus Flow phone gimbals.',
  Zhiyun: 'Crane, Weebill and Smooth gimbals for cameras and phones.',
  Moza: 'Air and AirCross camera gimbals plus Mini phone gimbals.',
  FeiyuTech: 'Budget-friendly AK and SCORP camera gimbals and Vimble phone gimbals.',
  Hohem: 'iSteady phone and camera gimbals with built-in AI tracking.',
  Hasselblad: 'Swedish medium format: the X, 907X and H systems.',
  Leica: 'M rangefinders, the full-frame Q compacts and the SL system.',
  Olympus: 'OM-D, PEN and Tough, before the brand became OM System in 2021.',
  'OM System': 'Small, sealed Micro Four Thirds bodies for the outdoors.',
  Pentax: 'Tough DSLRs with stabilisation built into the body.',
  Ricoh: 'GR street compacts and THETA 360 cameras.',
  Sigma: 'Tiny full-frame L-mount bodies and the Foveon sensor.',
  Blackmagic: 'Affordable RAW cinema: Pocket, PYXIS and URSA.',
  RED: 'REDCODE RAW cinema cameras, from KOMODO to V-RAPTOR.',
  ARRI: 'The ALEXA cameras behind most big films.',
  'Z CAM': 'Compact cinema boxes with swappable mounts.',
  Kinefinity: 'Full-frame open-gate cinema cameras in ProRes.',
  'Phase One': 'The highest-resolution studio systems made.',
  Samsung: 'The short-lived NX mirrorless system.',
  Kodak: 'PIXPRO budget compacts and superzooms.',
  Garmin: 'VIRB action cameras with GPS and sensor overlays.',
  SJCAM: 'Budget action cameras.',
  AKASO: 'Budget action cameras with the accessories in the box.',
  Kandao: 'QooCam 360 cameras.',
  FIMI: 'Good-value drones and the PALM pocket camera.',
  Antigravity: 'The 360° drone you fly through goggles.',
  HoverAir: 'Palm-launched drones that film you by themselves.',
  Autel: 'EVO drones: the closest rival to DJI.',
  Potensic: 'Beginner drones with real gimbals.',
  'Holy Stone': 'Low-cost first drones.',
  Parrot: 'French drones, from Bebop to the 4G ANAFI Ai.',
  Skydio: 'American drones that dodge obstacles on their own.',
  Yuneec: 'Typhoon and Mantis drones.',
  Freefly: 'MōVI gimbals and heavy-duty American drones.',
  Manfrotto: 'Gimbals from the tripod maker.',
  AOCHUAN: 'Low-cost phone gimbals.',
};

/** Logos with fine lettering need a little more room to stay readable. */
const BOOST: Record<string, number> = { Blackmagic: 1.45, 'Holy Stone': 1.3, FeiyuTech: 1.25, Autel: 1.15, Kodak: 1.15 };

/** A brand's official logo. A brand without a logo file is set in type instead. */
export function BrandLogo({ brand, size = 'md' }: { brand: string; size?: 'xs' | 'sm' | 'md' | 'xl' }) {
  const id = brand.toLowerCase().replace(/ /g, '-');
  const src = (size === 'xl' && fileOf(`${id}-dark`)) || fileOf(id); // the xl logo sits on the dark brand header
  if (!src)
    return (
      <span className={`wordmark wordmark-${size}`} style={{ ['--brand' as string]: BRAND_COLOR[brand] }}>
        {brand}
      </span>
    );
  const ratio = RATIO[brand] ?? 4;
  return <img className={`logo-img logo-${size}`} src={src} alt={brand} style={{ '--rw': (Math.sqrt(ratio) * (BOOST[brand] ?? 1)).toFixed(3), aspectRatio: ratio } as CSSProperties} />;
}
