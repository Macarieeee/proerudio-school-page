import { Link } from "react-router-dom";
import { Languages, Music, Palmtree, Sparkles } from "lucide-react";

const PersonalDevelopmentSection = () => {
  const courses = [
    {
      icon: Sparkles,
      title: "Educație completă",
      description:
        "Cursuri de limbi străine și activități care dezvoltă calitățile native, echilibrul emoțional și valorile estetice și morale.",
      color: "bg-brand-cyan",
      href: "/cine-suntem/",
    },
    {
      icon: Music,
      title: "Cursuri de dans",
      description:
        "Cursurile pentru copii de 5–9 ani completează oferta noastră educațională, contribuind prin mișcare și expresie artistică la dezvoltarea coordonării, creativității și încrederii în sine a copiilor.",
      color: "bg-primary",
      href: "/descopera-magia-dansului/",
    },
    {
      icon: Languages,
      title: "Wieso nicht?",
      description:
        "Cursuri de limba germană pentru copii și adolescenți (4–16 ani), o provocare pentru cei care cred că germana este greu accesibilă copiilor.",
      color: "bg-secondary",
      href: "/alte-cursuri-pentru-copii/cursuri-de-limba-germana-pentru-copii-si-adolescenti/",
    },
    {
      icon: Palmtree,
      title: "Cursuri de vară",
      description:
        "Programe pentru copii și adolescenți, gândite pe module, pentru vacanțe active cu accent pe dezvoltarea abilităților de comunicare și lucru în echipă.",
      color: "bg-brand-cyan",
      href: "/cursuri-de-vara/",
    },
  ];

  return (
    <section className="pt-10 pb-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Educație pentru viață
          </h2>
          <p className="text-muted-foreground max-w-4xl mx-auto text-lg leading-relaxed">
            Pe lângă limba engleză, oferim cursuri și activități care contribuie la dezvoltarea armonioasă a copiilor:
            cursuri de alte limbi străine (germană, japoneză, franceză), cursuri de inițiere în lumea dansului,
            cursuri de vară și tabere de limba engleză în România și Marea Britanie.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <Link
              key={index}
              to={course.href}
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-[300px] hover:-translate-y-2"
            >
              <div className={`absolute inset-0 ${course.color} opacity-90`} />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
              <div className="relative h-full flex flex-col items-center justify-center p-6 text-background text-center">
                <div className="w-16 h-16 rounded-full bg-background/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <course.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{course.title}</h3>
                <p className="text-background/90 text-sm leading-relaxed">
                  {course.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PersonalDevelopmentSection;
