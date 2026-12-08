import { Award, BookOpen, BriefcaseBusiness, CalendarDays, Camera, ClipboardCheck, Compass, Gift, GraduationCap, Sprout, Info, Languages, Leaf, MapPin, MessageCircle, Music, Palette, PawPrint, PencilLine, Puzzle, Sparkles, Sun, Target, Tent, Theater, UsersRound, Video, Wallet, type LucideIcon } from 'lucide-react';

export const normalizeContentText = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

export function contentTopic(folder: string, isProfile = false): { icon: LucideIcon; theme: string; label: string } {
  if (isProfile || folder === 'echipa-pro-erudio' || folder === 'cine-suntem') return { icon: UsersRound, theme: 'teal', label: 'Profesorii Pro Erudio' };
  if (/structura-anului-scolar/.test(folder)) return { icon: CalendarDays, theme: 'blue', label: 'Calendar școlar' };
  if (/jurnal-de-tabara|british-camps.*ziua|tabara.*ziua/.test(folder)) return { icon: Compass, theme: 'green', label: 'Jurnal de tabără' };
  if (/tabar|dublin/.test(folder)) return { icon: Tent, theme: 'green', label: 'Tabere și experiențe' };
  if (/galerii|galerie/.test(folder)) return { icon: Camera, theme: 'purple', label: 'File de poveste' };
  if (/certificatelor|diplomelor/.test(folder)) return { icon: Award, theme: 'green', label: 'Reușite Pro Erudio' };
  if (/mos-nicolae|mos-craciun|christmas|fapta-buna/.test(folder)) return { icon: Gift, theme: 'green', label: 'Bucuria de a dărui' };
  if (/inscriere/.test(folder)) return { icon: PencilLine, theme: 'blue', label: 'Înscrieri Pro Erudio' };
  if (/cambridge|exams|examene|head-for-|test-de-plasare/.test(folder)) return { icon: ClipboardCheck, theme: 'blue', label: 'Pregătire și evaluare' };
  if (/dans|songs/.test(folder)) return { icon: Music, theme: 'purple', label: 'Muzică și mișcare' };
  if (/cinematics/.test(folder)) return { icon: Video, theme: 'purple', label: 'Povești pe ecran' };
  if (/teatru|puppet|dramatic|act-out/.test(folder)) return { icon: Theater, theme: 'purple', label: 'Teatru și expresivitate' };
  if (/animal/.test(folder)) return { icon: PawPrint, theme: 'green', label: 'Lumea animalelor' };
  if (/earth/.test(folder)) return { icon: Leaf, theme: 'green', label: 'Explorăm natura' };
  if (/pict|creioane|arta|craft|style-up|cutiuta/.test(folder)) return { icon: Palette, theme: 'purple', label: 'Ateliere creative' };
  if (/emotion|inteligentei|dezvoltare-personala|confident|beautiful|leaders|copii-fericiti|copilul-asculta/.test(folder)) return { icon: Sprout, theme: 'purple', label: 'Dezvoltare și încredere' };
  if (/storytime|reading|poveste|lectura|jurnalul-unui-pusti|geschichten/.test(folder)) return { icon: BookOpen, theme: 'teal', label: 'Lectură și povești' };
  if (/world-of-words/.test(folder)) return { icon: MessageCircle, theme: 'teal', label: 'Conversație și comunicare' };
  if (/editors|writers/.test(folder)) return { icon: PencilLine, theme: 'teal', label: 'Cuvinte și creativitate' };
  if (/conversatie|speak-up|lemonade/.test(folder)) return { icon: MessageCircle, theme: 'teal', label: 'Conversație în limba engleză' };
  if (/sah|gam|jocul|funny/.test(folder)) return { icon: Puzzle, theme: 'teal', label: 'Învățare prin joacă' };
  if (/vara|summer|playday/.test(folder)) return { icon: Sun, theme: 'teal', label: 'Experiențe de vacanță' };
  if (/curs|englishland|francais|deutsch|spaniola|japonia/.test(folder)) return { icon: Languages, theme: 'blue', label: 'Cursuri Pro Erudio' };
  return { icon: BookOpen, theme: 'blue', label: 'Idei și povești Pro Erudio' };
}

export function headingIcon(text: string): LucideIcon | undefined {
  const label = normalizeContentText(text);
  if (/world of words|comunicare|conversatie|dezbatere/.test(label)) return MessageCircle;
  if (/curs.*limb|limba engleza|limba germana|limba franceza|limba spaniola/.test(label)) return Languages;
  if (/anului scolar|an scolar|calendar/.test(label)) return CalendarDays;
  if (/fotograf|imagini|galeri|momente de la|amintiri/.test(label)) return Camera;
  if (/tax[ae]|tarif|plata|pret|abonament|cost[au]/.test(label)) return Wallet;
  if (/inscrier|inscri|cum particip|rezerv/.test(label)) return PencilLine;
  if (/program|calendar|vacant|sambata|duminica|perioad|cand |orar|modul\s*\d|semestr/.test(label)) return CalendarDays;
  if (/unde |sediu|locati|adresa/.test(label)) return MapPin;
  if (/cui |pentru cine|varst|participanti|grupe|pentru copii|pentru cei mici/.test(label)) return UsersRound;
  if (/obiectiv|ne propunem|rezultat|abilitat|competent|ce castiga/.test(label)) return Target;
  if (/examen|cambridge|ielts|toefl|test|simular/.test(label)) return ClipboardCheck;
  if (/diplom|certificat/.test(label)) return Award;
  if (/experienta profesionala/.test(label)) return BriefcaseBusiness;
  if (/formare|studii|dezvoltare profesionala/.test(label)) return GraduationCap;
  if (/profesor|echipa|trainer/.test(label)) return GraduationCap;
  if (/contact|email|telefon|intrebari/.test(label)) return MessageCircle;
  if (/^important\b|^atentie\b|conditii|detalii organizatorice/.test(label)) return Info;
  if (/dans|muzic|cantec/.test(label)) return Music;
  if (/teatru|personaj|roluri/.test(label)) return Theater;
  if (/creativ|creatie|culo|desen/.test(label)) return Palette;
  if (/joc|joaca/.test(label)) return Puzzle;
  if (/emoti|incredere|relati/.test(label)) return Sprout;
  if (/de ce|avantaj|benefici|ce ne face/.test(label)) return Sparkles;
  if (/invat|lect|povest|materiale|pregat|ce vom face|ce facem|activitat/.test(label)) return BookOpen;
  return undefined;
}
