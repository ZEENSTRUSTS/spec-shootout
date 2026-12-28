import {
  Backpack, Banknote, Camera, Clapperboard, Crown, Drone, Feather, Film, Globe, LayoutGrid, Luggage, Mountain, Package, Recycle, Rocket, RectangleHorizontal,
  Rows3, Scale, Search, Shuffle, Smartphone, Smile, Sprout, Star, Target, Timer, Trophy, Video, Waves, Columns3, Wrench, Zap, type LucideIcon,
} from 'lucide-react';

/** The data files mark things with emoji; the site draws them as one consistent set of line icons. */
const MAP: Record<string, LucideIcon> = {
  '📷': Camera, '🎬': Clapperboard, '🔀': Shuffle, '🎒': Backpack, '🛸': Drone,
  '🌱': Sprout, '🚀': Rocket, '🎯': Target, '⭐': Star, '🏆': Trophy, '👑': Crown,
  '💵': Banknote, '🧳': Luggage, '🏔️': Mountain, '🎞️': Film, '⚡': Zap, '🌍': Globe, '🏄': Waves, '🤳': Smartphone, '🙂': Smile,
  '⚖️': Scale, '♻️': Recycle, '📦': Package, '🪶': Feather, '🎥': Video, '🛠️': Wrench,
  '⏱': Timer, '⌕': Search, '▭': RectangleHorizontal, '▦': LayoutGrid, '☰': Rows3, '◫': Columns3,
};

export function Glyph({ of, size = 22 }: { of: string; size?: number }) {
  // "💵💵" means two notes: draw one icon per emoji
  const n = of.startsWith('💵') ? of.split('💵').length - 1 : 1;
  const I = MAP[n > 1 ? '💵' : of];
  if (!I) return <>{of}</>;
  return (
    <span className="glyph" style={{ display: 'inline-flex', gap: 3 }} aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <I key={i} size={size} strokeWidth={1.6} />
      ))}
    </span>
  );
}
