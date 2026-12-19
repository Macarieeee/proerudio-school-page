import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ArticleIntroduction } from '@/components/ContentPresentation';
import { Camera as ContentCameraIcon } from 'lucide-react';
import { getPageImage } from "@/lib/page-images";
import SchoolYearArchive from '@/components/SchoolYearArchive';
import ContentPageLayout from '@/components/ContentPageLayout';
import heroImage from '@/assets/galerii-foto.jpg';

type GalleryCardImageProps = {
  path: string;
  width: number;
  height: number;
  srcSet?: string;
};

function GalleryCardImage({ path, width, height, srcSet }: GalleryCardImageProps) {
  return (
    <ResponsivePhoto variant="card"
      src={getPageImage(path)}
      srcSet={srcSet?.replace(/\/media\//g, `${import.meta.env.BASE_URL}media/`)}
      sizes={srcSet ? '(min-width: 1280px) 260px, (min-width: 768px) 38vw, calc(100vw - 48px)' : undefined}
      width={width}
      height={height}
      alt=""
      loading="lazy"
      decoding="async"
      className="absolute inset-0 -z-10 !m-0 !h-full w-full !rounded-none !border-0 object-cover !shadow-none"
    />
  );
}

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className={"absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20"}></div>
      <div className={"container relative mx-auto max-w-6xl px-4 py-20 md:py-24"}>
        <a className={"mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80"} href={"/"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-left h-4 w-4"}>
            <path d={"m12 19-7-7 7-7"}></path>
            <path d={"M19 12H5"}></path>
          </svg>
          {"Pagina principală"}
        </a>
        <p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Pro Erudio · School of English"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          <strong>File de poveste</strong>
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-purple">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"File de poveste"}>

        <h1>
          {"File de poveste"}
        </h1>
      </section>
      <ArticleIntroduction title={"File de poveste"} label={"File de poveste"} icon={ContentCameraIcon}><p>Descoperă în imagini activitățile Pro Erudio: momente de la cursurile de limba engleză, ateliere de artă, teatru și dezvoltare personală, evenimente și tabere.</p></ArticleIntroduction>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"703"}></div>
          <section>
            <div>
              <div>
                <div>
                  <div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <div className={"related-content-grid"} id={"card-grid-0"}>
                              <a href="/ziua-certificatelor-cambridge/" className="related-content-card">
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/ziua-certificatelor-cambridge/" width={1200} height={480} />
                                  <h3>Ziua certificatelor Cambridge</h3>
                                </div>
                                <div className="related-content-body">
                                  <span className="related-content-badge">File de poveste</span>
                                  <p>Elevii sărbătoresc alături de familii și profesori primirea certificatelor Cambridge.</p>
                                  <span className="related-content-action">Citește articolul <span aria-hidden="true">→</span></span>
                                </div>
                              </a>
                              <a href="/atelierul-lui-mos-craciun/" className="related-content-card">
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/atelierul-lui-mos-craciun/" width={1200} height={628} />
                                  <h3>Atelierul lui Moș Crăciun – ediția 2017</h3>
                                </div>
                                <div className="related-content-body">
                                  <span className="related-content-badge">File de poveste</span>
                                  <p>Descoperă ce au creat copiii la atelierele din decembrie 2017.</p>
                                  <span className="related-content-action">Citește articolul <span aria-hidden="true">→</span></span>
                                </div>
                              </a>
<a href={"/atelier-de-dansuri-de-craciun/"} className={"related-content-card"}>
                                        <div className="related-content-media isolate">
                                          <GalleryCardImage path="/atelier-de-dansuri-de-craciun/" width={1920} height={1080} srcSet="/media/aa52d5e233b1b176a7d3.webp 300w, /media/c07c577b4a08ef8314df.webp 480w, /media/055044822be044695d88.webp 640w, /media/1a615c98ed0ba05b4f53.webp 768w" />
                                          <h3>
                                            {"Atelierul de dansuri de Crăciun"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>{"File de poveste"}</span>
                                          <p>{"Citește despre atelierul de sărbători pentru copii, cu cântece de Crăciun, coregrafii, dans și jocuri."}</p>
                                          <span className={"related-content-action"}>
                                            {"Citește articolul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
<a href={"/mos-nicolae-vine-cu-surprize-la-pro-erudio/"} className={"related-content-card"}>
                                        <div className="related-content-media isolate">
                                          <GalleryCardImage path="/mos-nicolae-vine-cu-surprize-la-pro-erudio/" width={1200} height={628} srcSet="/media/3fdfa2640b4f6bc18c38.webp 640w" />
                                          <h3>
                                            {"Moș Nicolae vine cu surprize la Pro Erudio"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>{"File de poveste"}</span>
                                          <p>{"Cadourile de Moș Nicolae se întâlnesc cu bucuria conversației în limba engleză, într-o activitate de sărbătoare pentru cursanți."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi detaliile"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
<a href={"/atelier-de-dansuri-populare/"} className={"related-content-card"}>
                                        <div className="related-content-media isolate">
                                          <GalleryCardImage path="/atelier-de-dansuri-populare/" width={1920} height={1080} />
                                          <h3>
                                            {"Atelierul de dansuri populare"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>{"File de poveste"}</span>
                                          <p>{"Descoperă atelierul de dansuri tradiționale românești, cu demonstrații, exerciții de mișcare și o horă a prieteniei."}</p>
                                          <span className={"related-content-action"}>
                                            {"Citește articolul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>



                              <a href={"/parinti-informati-copii-motivati-galerie-foto/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/parinti-informati-copii-motivati-galerie-foto/" width={1024} height={480} srcSet="/media/ad193ca82139fa649841.webp 300w, /media/8fe4950843e55f1afe31.webp 640w, /media/6e3995f28c46f6665fb0.webp 768w" />
                                  <h3>
                                    {"Părinți informați, copii motivați – Galerie foto"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Vezi imagini de la atelierul pentru părinți organizat de Pro Erudio împreună cu Train Your Mind."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/storytime-5-6-ani-galerie-foto/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/storytime-5-6-ani-galerie-foto/" width={1200} height={480} srcSet="/media/5eff1def71d1f5680135.webp 300w, /media/203784908d6b1f85181e.webp 640w, /media/793c117fb85ea81525e3.webp 768w" />
                                  <h3>
                                    <strong>{"Storytime"}</strong>{" (5 - 6 ani) – Galerie foto"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Imagini de la cursul Storytime, unde copiii de 5–6 ani au ascultat povești și au învățat engleza prin joc."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/playday-la-pro-erudio/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/playday-la-pro-erudio/" width={1200} height={480} srcSet="/media/863fd7ed46ca1c18b818.webp 300w, /media/ee5ecaf1c2f44d16f7d8.webp 640w, /media/cd311b890116ddce748f.webp 768w" />
                                  <h3>
                                    {"Playday la Pro Erudio"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Retrăiește în fotografii prima sesiune Playday, cu activități, jocuri și momente de petrecere pentru copii."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/storytime-13-24-iulie/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/storytime-13-24-iulie/" width={1200} height={480} srcSet="/media/dfa3f37a49ad1fd868d9.webp 300w, /media/adaa193dc4bbe8c1ab9b.webp 640w, /media/d07c19d70f1ca6c3ff22.webp 768w" />
                                  <h3>
                                    {"Curs de vară de limba engleză "}<strong>{"STORYTIME"}</strong>{" – (8 - 10 ani)"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Arhivă Storytime pentru copii de 8–10 ani: povești în engleză, jocuri de vocabular, teatru și o galerie foto."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/jurnalul-unui-pusti/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/jurnalul-unui-pusti/" width={904} height={469} srcSet="/media/f906f6ced0aef6a013fb.webp 300w, /media/f8013df43911b4d75078.webp 640w, /media/d7e02a162c20e6df55b6.webp 768w" />
                                  <h3>
                                    {"Jurnalul unui puști"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Citește povestea întâlnirii copiilor din grupul de teatru Pro Erudio cu autorul seriei Jurnalul unui puști."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/distractie-la-caldurica/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/distractie-la-caldurica/" width={1200} height={480} srcSet="/media/cc551005b17a02c99ab6.webp 300w, /media/5b8b0b0239b4f4a970d5.webp 640w, /media/a0e399a4d89f531fcea4.webp 768w" />
                                  <h3>
                                    {"Distracție la căldurică"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Arhiva foto a întâlnirii Distracție la căldurică, cu activități și jocuri pentru copii într-o zi de iarnă."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/halloween-party-2015/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/halloween-party-2015/" width={1200} height={480} srcSet="/media/994e43b662e1a9bdfe15.webp 300w, /media/b937d570280ff64b0965.webp 640w, /media/ccf113e834fb3fd12e8e.webp 768w" />
                                  <h3>
                                    {"Halloween Party 2015"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Privește imagini de la petrecerea de Halloween din 2015: costume, dovleci, fantome și jocuri pentru copii."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara-in-limba-engleza-cinematics-sesiunea-1/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/cursuri-de-vara-in-limba-engleza-cinematics-sesiunea-1/" width={1200} height={480} srcSet="/media/60868b44748bae195249.webp 300w, /media/f4279ec3e25970c15690.webp 640w, /media/024fd9dc2e52f4286e27.webp 768w" />
                                  <h3>
                                    {"Cursuri de vară în limba engleză "}<strong>{"Cinematics"}</strong>{" – sesiunea 1"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Citește despre prima sesiune Cinematics, dedicată începuturilor filmului, primelor proiecții și discuțiilor în limba engleză."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/puppet-theatre-13-24-iulie/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/puppet-theatre-13-24-iulie/" width={1200} height={480} srcSet="/media/3ebb7b056471d9a5b9b1.webp 300w, /media/7f61766b89420c9b50f4.webp 640w, /media/be374abbf3860eaee485.webp 768w" />
                                  <h3>
                                    {"Curs de vară de limba engleză "}<strong>{"PUPPET THEATRE"}</strong>{" (4 - 6 ani)"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Arhivă Puppet Theatre: copiii de 4–6 ani au exersat engleza prin jocuri, cântece și reprezentații cu marionete."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/storytime-6-8-ani-galerie-foto/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/storytime-6-8-ani-galerie-foto/" width={1200} height={480} srcSet="/media/c27211a3db57b85d15ff.webp 300w, /media/ef9e18fefe5ba25c5c2c.webp 640w, /media/47c0d57dc6ee6fbc7f22.webp 768w" />
                                  <h3>
                                    {"Curs de vară de limba engleză "}<strong>{"STORYTIME"}</strong>{" (6 - 8 ani)"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Descoperă imagini cu copiii de 6–8 ani de la Storytime, unde au citit povești, au interpretat roluri și s-au jucat în engleză."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/christmas-is-coming/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/christmas-is-coming/" width={1200} height={480} srcSet="/media/2d05d2500e5375c4fb64.webp 300w, /media/4fbb0f72b9c5912aa28e.webp 640w, /media/62bf3a3851df5052020b.webp 768w" />
                                  <h3>
                                    {"Christmas is coming…"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Arhivă de Crăciun cu pregătirile copiilor pentru sărbătoare, de la brad și decorațiuni la activitățile de grup."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/halloween-party-2016/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/halloween-party-2016/" width={1200} height={628} srcSet="/media/74e0e4c67be4ff3bba7d.webp 300w, /media/a537fbd17ea224f5bf07.webp 640w, /media/0d1e9f7ebbaf39041666.webp 768w" />
                                  <h3>
                                    {"Halloween Party 2016"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Revino în atmosfera petrecerii tematice de Halloween din 2016 prin fotografii și impresii de la eveniment."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/petreceri-halloween-2017/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/petreceri-halloween-2017/" width={1200} height={628} srcSet="/media/e55d0028e3922dee1b4a.webp 300w, /media/fd2be360f7f223dc3756.webp 640w, /media/120ad6c64dc7d1a4ecfb.webp 768w" />
                                  <h3>
                                    {"Petreceri Halloween 2017"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Descoperă imagini și momente de la cele patru petreceri de Halloween organizate de Pro Erudio în 2017."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/atelierele-lui-mos-craciun-9-si-10-decembrie-2017/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/atelierele-lui-mos-craciun-9-si-10-decembrie-2017/" width={1200} height={628} srcSet="/media/499eb88dba002079d06c.webp 300w, /media/8bc244009b750158cbec.webp 640w, /media/6d6e90b662b1896d5b50.webp 768w" />
                                  <h3>
                                    {"Atelierele lui Moș Crăciun (9 și 10 decembrie 2017)"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Galerie foto de la atelierele lui Moș Crăciun din decembrie 2017, cu globuri pictate și activități de sărbători."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/conversatie-cu-profesor-nativ-englez-cadoul-meu-de-mos-nicolae/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <GalleryCardImage path="/conversatie-cu-profesor-nativ-englez-cadoul-meu-de-mos-nicolae/" width={1200} height={480} srcSet="/media/dad8e508ba453fb81ad9.webp 300w, /media/aedb07e4e59dbb552212.webp 640w, /media/ed482002ec0686179036.webp 768w" />
                                  <h3>
                                    {"Conversație cu profesor nativ englez – Cadoul meu de Moș Nicolae"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Articole"}
                                  </span>
                                  <p>{"Citește povestea primei conversații cu un profesor nativ de engleză, primită în dar de Moș Nicolae."}</p>
                                  <span className={"related-content-action"}>
                                    {"Citește articolul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>

                            </div>
                            <div className={"card-grid-more"}>
                              <button type={"button"} className={"grid-more-button"} aria-controls={"card-grid-0"} aria-expanded={"false"} data-expand-card-grid={"true"}>
                                {"Vezi mai mult"}
                              </button>
                            </div>
                          </div>
                          <div>
                            <div className={"related-content-grid"}>




                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section>
            <div>
              <div>
                <div></div>
              </div>
            </div>
          </section>
        </div>
      </div>
      <SchoolYearArchive />
    </article>
  </ContentPageLayout>;
}
