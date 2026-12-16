import { useFriendlyReveal } from '@/hooks/useFriendlyReveal';
import OriginalCourse from '@/pages/curs-de-limba-engleza-join-us-in-englishland';
import '@/styles/friendly-home.css';
import '@/styles/friendly-course.css';

/** Shared course content keeps both presentations in sync. */
export default function FriendlyEnglishland() {
  const content = useFriendlyReveal<HTMLDivElement>('.school-doodles, .page-content h2, .page-content ul:not([class]) > li, .photo-gallery, .course-details-panel');
  return <div ref={content} className="friendly-home friendly-course"><OriginalCourse friendly /></div>;
}
