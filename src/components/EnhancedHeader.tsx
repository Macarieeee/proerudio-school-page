import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Mail, Phone, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import teamMembers from "@/data/team-members.json";
import events from "@/data/events.json";
import { findPageByFolder } from "@/lib/site-routes";
import logoImage from "@/assets/ProErudioSchoolofEnglish.svg";

import { DesktopNavigation, MobileNavigation, type Child, type Item } from "@/components/SchoolNavigation";
import "@/styles/school-navigation.css";
const c = (label: string, to: string): Child => ({ label, to });
const nestedEntries: Record<string, Child[]> = {
  '/echipa-pro-erudio/': teamMembers,
};

const navigation: Item[] = [
  { label: "Pro Erudio", to: "/", children: [c("Echipa Pro Erudio", "/echipa-pro-erudio/"), c("Teste de limba engleză", "/test-de-plasare/"), c("Înscriere la cursurile din 2026", "/inscriere-cursuri-pro-erudio/"), c("Înscriere la cursurile de vară", "/inscriere-cursuri-pentru-copii-si-adolescenti/"), c("Fă o faptă bună", "/fa-o-fapta-buna/"), c("Dă valoare diplomelor tale", "/da-valoare-diplomelor-tale/"), c("File de poveste", "/file-de-poveste/"), c("Articole Pro Erudio", "/articole-pro-erudio/")] },
  { label: "Cursuri de limba engleză", to: "/cursuri-de-limba-engleza-pentru-copii-si-adolescenti/", sections: [
    { title: "Cursuri pentru copii de 4 - 11 ani", items: [c("Curs de limba engleză – JOIN US IN ENGLISHLAND", "/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-in-englishland/"), c("Curs de limba engleză – JOIN US FOR ENGLISH", "/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-for-english/")] },
    { title: "Cursuri pentru copii de 12 - 19 ani", items: [c("Curs de limba engleză Head For Key/Preliminary", "/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ketpet/"), c("Curs de limba engleză HEAD FOR FCE/CAE/CPE", "/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-fce-cae-cpe/"), c("Curs de limba engleză HEAD FOR IELTS", "/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ielts/"), c("Curs de limba engleză pentru tineri HEAD FOR TOEFL", "/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-pentru-tineri-head-for-toefl/")] },
    { title: "Pregătire examene Cambridge", items: [c("Modul opțional de pregătire pentru examenele Cambridge English", "/modul-optional-de-pregatire-pentru-examenele-cambridge-english/"), c("Cambridge Mock Tests", "/cambridge-mock-tests/"), c("Cursuri interactive cu profesori internaționali", "/cursuri-de-weekend-in-limba-engleza/cursuri-interactive-de-conversatie-cu-profesori-internationali/")] },
  ] },
  { label: "Alte cursuri pentru copii", to: "/alte-cursuri-pentru-copii/", children: [c("Cursuri de limba germană", "/alte-cursuri-pentru-copii/cursuri-de-limba-germana-pentru-copii-si-adolescenti/"), c("Curs de limba franceză", "/parler-francais-cest-cool/"), c("Descoperă Magia Dansului!", "/descopera-magia-dansului/"), c("Curs de limba japoneză", "/cursuri-de-limba-japoneza-pentru-copii/")] },
  { label: "Cursuri de vară", to: "/cursuri-de-vara/", sections: [
    { title: "Cursuri vară – nivel A1 și A2", items: [c("Storytime! (Copii de 4 - 7 ani)", "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/"), c("Storytime! (Copii de 8 - 11 ani)", "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-8-11-ani/"), c("Animal Kingdom (Copii de 8 - 11 ani)", "/animal-kingdom/"), c("English Summer Courses (Copii de 5 - 13 ani)", "/english-summer-courses/"), c("A World Of Words (6 - 8 ani)", "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words/"), c("Summer Fun with My Favourite Teacher", "/summer-fun-with-my-favourite-teacher/")] },
    { title: "Cursuri vară – nivel A2 și B1", items: [c("English through Songs (Copii de 9 - 12 ani)", "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/"), c("Be DRAMAtic! (Copii de 9 - 12 ani)", "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/"), c("A World Of Words 2 (9 - 12 ani)", "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words-2/"), c("Editors’ Club (10 - 13 ani)", "/cursuri-de-vara/editors-club/")] },
    { title: "Cursuri vară – nivel B1 și B2", items: [c("ENGLISH SUMMER BOOST – Pregătire pentru examenele Cambridge", "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-summer-boost/"), c("Find your voice (Copii de 13 - 18 ani)", "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-over-a-glass-of-lemonade-copii-13-18-ani/"), c("Cinematics (Copii de 13 - 18 ani)", "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/cinematics-copii-13-18-ani/")] },
    { title: "Cursuri vară – alte limbi străine", items: [c("Sprechen Sie Deutsch? – Copii 5 - 8 ani", "/cursuri-de-vara/cursuri-de-vara-in-limba-germana/sprechen-sie-deutsch-copii-5-8-ani/"), c("Sprechen und Schreiben Sie Deutsch – Copii 9 - 13 ani", "/cursuri-de-vara/cursuri-de-vara-in-limba-germana/sprechen-sie-deutsch-copii-9-13-ani/"), c("Apprendre en s’amusant (Copii de 10 - 13 ani)", "/apprendre-en-samusant/"), c("Hola Spaniola! (Copii de 9 - 14 ani)", "/cursuri-de-vara/alte-cursuri-de-vara/hola-spaniola/"), c("Japonia Cool – Introducere în limba și cultura japoneză", "/cursuri-de-vara/alte-cursuri-de-vara/japonia-cool/")] },
    { title: "Dezvoltare personală", items: [c("Happy Confident Me", "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/happy-confident-me/"), c("Emoțiile contează", "/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/curs-de-dezvoltare-emotionala-cu-psiholog/"), c("Arts and Crafts", "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/arts-and-crafts/"), c("Călătorie în jurul lumii în pași de dans!", "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/calatorie-in-pasi-de-dans/")] },
  ] },
  { label: "Evenimente", to: "/evenimente/", align: "end", children: events.flatMap(event => {
    const page = findPageByFolder(event.folder);
    return page ? [c(event.title, page.path)] : [];
  }) },
  { label: "Tabere", to: "https://tabere.proerudio.ro", align: "end", children: [c("Tabere de vară", "https://tabere.proerudio.ro"), c("Jurnale de tabără – foto & video", "https://tabere.proerudio.ro/jurnale")] },
  { label: "Contact", to: "/contact/", align: "end" },
];

const EnhancedHeader = () => {
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const updateHeight = () => document.documentElement.style.setProperty('--site-header-height', `${header.getBoundingClientRect().height}px`);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--site-header-height');
    };
  }, []);
  return <header ref={headerRef} className="site-header fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b">
    <a className="school-skip-link" href="#continut-principal" tabIndex={0} onClick={event => {
      const main = document.querySelector<HTMLElement>('main');
      if (!main) return;
      event.preventDefault();
      main.tabIndex = -1;
      main.focus({ preventScroll: true });
      main.scrollIntoView();
    }}>Sari la conținut</a>
    <div className="school-header-contact bg-muted/50 py-2 text-sm"><div className="w-full px-4 xl:px-8 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2 text-muted-foreground"><span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary animate-pulse" />Program cursuri: luni–vineri, 08:00–20:00</span></div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground"><a href="https://wa.me/40771753323" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 whitespace-nowrap hover:text-primary transition-colors"><Phone className="w-4 h-4" aria-hidden="true" /><span>0771.753.323</span></a>
            <a href="mailto:office@proerudio.ro" className="flex items-center gap-1 hover:text-primary transition-colors"><Mail className="w-4 h-4" /><span>office@proerudio.ro</span></a><div className="flex items-center gap-2">
        <a href="https://www.facebook.com/proerudio?locale=ro_RO" target="_blank" rel="noopener noreferrer" aria-label="Facebook Pro Erudio"><Facebook className="w-4 h-4 hover:text-primary transition-colors" /></a>
        <a href="https://www.instagram.com/pro_erudio/" target="_blank" rel="noopener noreferrer" aria-label="Instagram Pro Erudio"><Instagram className="w-4 h-4 hover:text-primary transition-colors" /></a>
        <a href="https://www.youtube.com/@ProerudioRo" target="_blank" rel="noopener noreferrer" aria-label="YouTube Pro Erudio"><Youtube className="w-4 h-4 hover:text-primary transition-colors" /></a>
      </div></div>
    </div></div>
    <div className="school-header-row">
      <Link to="/" className="school-header-brand">
        <img src={logoImage} alt="Pro Erudio School of English" width={210} height={64} />
      </Link>
      <DesktopNavigation navigation={navigation} nestedEntries={nestedEntries} />
      <Button asChild className="school-header-register">
        <Link to="/inscriere-cursuri-pro-erudio/">Înscrie-te</Link>
      </Button>
      <MobileNavigation navigation={navigation} nestedEntries={nestedEntries} />
    </div>
  </header>;
};

export default EnhancedHeader;
