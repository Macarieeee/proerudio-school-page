import { BookOpen, Pencil, Sparkles, Music, Sun, Rocket, Palette, Compass } from 'lucide-react';

const sets = {
  study: [BookOpen, Pencil, Sparkles],
  play: [Music, Palette],
  explore: [Compass, Rocket],
  sunshine: [Sun, Sparkles],
};

export default function FriendlyDoodles({ theme, flip = false }: { theme: keyof typeof sets; flip?: boolean }) {
  return <div aria-hidden="true" className={`school-doodles ${flip ? 'school-doodles-end' : ''}`}>
    {sets[theme].map((Icon, index) => <span key={index}><Icon /></span>)}
    <svg viewBox="0 0 120 48" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path pathLength="1" d={flip
        ? 'M4 23 Q35 57 65 34 C90 12 57 1 50 18 C42 38 86 37 113 6 M90 9 L113 6 L108 27'
        : 'M4 30 C20 -6 28 56 46 25 S69 49 89 21 Q101 8 116 15'} />
    </svg>
  </div>;
}
