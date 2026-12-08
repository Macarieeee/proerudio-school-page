import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Search } from "lucide-react";
import cambridgeGoldImage from "@/assets/CambridgeGold.png";
import cambridgeGold2026Image from "@/assets/Pro-Erudio-Gold-Certificate-2026-2027.png";

const certificates = [
  { image: cambridgeGoldImage, title: 'Cambridge GOLD 2025–2026' },
  { image: cambridgeGold2026Image, title: 'Cambridge GOLD 2026–2027' },
];

const AboutUsSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              GOLD PREPARATION CENTER din 2025
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
              Suntem Centru de Pregătire GOLD pentru examenele Cambridge cu ajutorul partenerilor noștri de la
              EECentre (European Examinations Center), iar prin parteneriatul cu Fundația Study Abroad Advising
              Centre susținem tinerii pentru continuarea studiilor în străinătate.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link to="/cine-suntem/">Citește mai multe</Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {certificates.map(certificate => <Dialog key={certificate.title}>
            <DialogTrigger asChild>
              <button
                className="group relative min-w-0 rounded-2xl border border-border bg-background px-3 pb-4 pt-16 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 sm:px-5"
                aria-label={`Mărește certificatul ${certificate.title}`}
              >
                <span className="absolute right-3 top-3 flex items-center gap-2 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-lg">
                  <Search className="h-4 w-4" />
                  Mărește
                </span>
                <span className="flex aspect-[3/4] items-center justify-center">
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-3 block text-sm font-semibold text-foreground">{certificate.title}</span>
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-[96vw] border-0 bg-transparent p-0 shadow-none">
              <DialogTitle className="sr-only">
                {certificate.title}
              </DialogTitle>
              <DialogDescription className="sr-only">
                Imagine mărită cu badge-ul Cambridge English GOLD Preparation Centre.
              </DialogDescription>
              <div className="flex h-[88vh] w-[96vw] items-center justify-center rounded-2xl bg-background p-4 shadow-2xl sm:p-8">
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </DialogContent>
          </Dialog>)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
