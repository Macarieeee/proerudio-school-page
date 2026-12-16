import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import heroImage640w from '@/assets/optimized/ecd670f0585798-640w.webp';
import heroImage1280w from '@/assets/optimized/ecd670f0585798-1280w.webp';
import { ContentHeading } from '@/components/ContentPresentation';
import { BookOpen as ContentBookOpenIcon } from 'lucide-react';
import EventWelcome from '@/components/EventWelcome';
import heroImage from '@/assets/optimized/ecd670f0585798-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';


export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" srcSet={`${heroImage640w} 640w, ${heroImage1280w} 1280w, ${heroImage} 1920w`} sizes="100vw" src={heroImage} alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
      <div className={"absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20"}></div>
      <div className={"container relative mx-auto max-w-6xl px-4 py-20 md:py-24"}>
        <a className={"mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80"} href={"/"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-left h-4 w-4"}>
            <path d={"m12 19-7-7 7-7"}></path>
            <path d={"M19 12H5"}></path>
          </svg>
          {"Pagina principală"}
        </a>
        {" "}<p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Pro Erudio · School of English"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          {"Bring a friend week"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content event-page event-theme-blue min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-blue">
<section className={"mobile-page-intro"} aria-label={"Bring a friend week"}>
        <img loading="lazy" src={"/media/699b5ac1e778a8c8830b.webp"} alt={"Bring a friend week"} decoding={"async"} />
        <h1>
          {"Bring a friend week"}
        </h1>
      </section>

<figure className={"original-intro-image"}>
                              <div>

                              </div>
                            </figure>

<EventWelcome event="bring-a-friend-week" />
<section className="event-section" id="event-content">

<ContentHeading as="h2" data-heading-style="h3" icon={ContentBookOpenIcon}>
                                {"Prietenii prietenilor noștri sunt și prietenii noștri"}
                              </ContentHeading>
<p>
                                <span>
                                  {"Ai prieteni care vor să ne cunoască? Minunat!"}
                                  <br />
                                  {"\nÎn ultima săptămână de școală ai din partea noastră "}
                                  <span>
                                    {"invitații gratuite!"}
                                  </span>
                                  <br />
                                  {"\nCâte? Câte dorești, dar doar câte una pentru fiecare prieten!"}
                                </span>
                              </p>
</section>

<section className="event-section">
<ContentHeading as="h3" icon={ContentBookOpenIcon}>
                                        {"Ce trebuie să faci?"}
                                      </ContentHeading>
<p className="event-participation">
                                        <span>
                                          {"Ce trebuie să faci? Nimic dificil. Doar să ne trimiți "}
                                          <span>
                                            {"un SMS"}
                                          </span>
                                          {" (0771 753 323) în care să ne anunți că dorești să inviți un prieten și noi îți vom spune când poate să vină. Dacă vrei să fie neapărat cu tine în grupă, te rugăm să ne anunți repede fiindcă, știi bine, "}
                                          <span>
                                            {"locurile sunt limitate în săli"}
                                          </span>
                                          {" și se ocupă în ordinea înscrierilor. Dacă este flexibil sau de altă vârstă și acceptă să participe la curs alături de copii necunoscuți, tot ce avem nevoie este să știm "}
                                          <span>
                                            {"numele și vârsta prietenului"}
                                          </span>
                                          {", iar noi îți vom transmite ora/ziua la care să vină la curs."}
                                          <br />
                                        </span>
                                      </p>
<p className="event-participation">
                                        <span>
                                          <span>
                                            <strong>
                                              {"BONUS!"}
                                            </strong>
                                          </span>
                                          {" Prietenii prietenilor noștri au "}
                                          <span>
                                            {"prioritate la înscrieri"}
                                          </span>
                                          {", în sensul că nu mai este nevoie să aștepte luna septembrie pentru a se înscrie, ci o pot face imediat după cursul la care au participat. Iar tu câștigi popularitate și recunoștința prietenului."}
                                          <br />
                                          <span>
                                            <strong>
                                              {"Important!"}
                                            </strong>
                                          </span>
                                          <span>
                                            {"Nu este nevoie de testare de nivel"}
                                          </span>
                                          {" pentru ca prietenii voștri să beneficieze de o invitație și nici nu sunt obligați să răspundă la lecție. Sunt musafiri și ne dorim să se simtă relaxați!"}
                                          <br />
                                        </span>
                                      </p>
</section>
</article>
  </ContentPageLayout>;
}
