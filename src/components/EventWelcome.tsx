import { ArrowDown, BookOpen, ClipboardCheck, Gift, Ghost, Music, Palette, Sun, UsersRound } from 'lucide-react';
import introductions from '@/data/event-intros.json';

const icons = { book: BookOpen, exam: ClipboardCheck, gift: Gift, ghost: Ghost, music: Music, craft: Palette, sun: Sun, friends: UsersRound };

type Props = { event: keyof typeof introductions };

export default function EventWelcome({ event }: Props) {
  const { icon, label, title, highlight, description, action } = introductions[event];
  const Icon = icons[icon as keyof typeof icons];
  return <section className="event-welcome event-intro-card" aria-labelledby="event-intro-title">
    <Icon className="event-intro-decoration" aria-hidden="true" strokeWidth={1.5} />
    <div className="event-intro-copy">
      <span className="event-intro-label"><Icon aria-hidden="true" />{label}</span>
      <h2 id="event-intro-title">{title}<span>{highlight}</span></h2>
      <p>{description}</p>
      <a className="event-intro-action" href="#event-content">{action}<ArrowDown aria-hidden="true" /></a>
    </div>
  </section>;
}
