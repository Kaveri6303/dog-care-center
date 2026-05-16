import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import boardingImg from "@/assets/service-boarding.jpg";
import daycareImg from "@/assets/service-daycare.jpg";
import groomingImg from "@/assets/service-grooming.jpg";
import walkingImg from "@/assets/service-walking.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g4 from "@/assets/gallery-4.jpg";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Journal — PetMahal" },
      { name: "description", content: "Stories, guides and rituals from the PetMahal journal — premium pet care, written with care." },
      { property: "og:title", content: "Journal — PetMahal" },
      { property: "og:description", content: "Stories and rituals from the PetMahal journal." },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

const posts = [
  { img: boardingImg, tag: "Boarding", title: "How we designed the perfect boarding suite", read: "5 min", date: "May 2, 2026" },
  { img: groomingImg, tag: "Grooming", title: "The spa ritual every breed deserves", read: "4 min", date: "Apr 18, 2026" },
  { img: walkingImg, tag: "Wellness", title: "Why structured walks change your dog's mood", read: "6 min", date: "Apr 1, 2026" },
  { img: daycareImg, tag: "Daycare", title: "Reading your pet's energy: a caretaker's guide", read: "7 min", date: "Mar 12, 2026" },
  { img: g1, tag: "Sleep", title: "The science of a good night for your pet", read: "5 min", date: "Feb 28, 2026" },
  { img: g4, tag: "Stories", title: "Bruno's first stay — a journal", read: "3 min", date: "Feb 12, 2026" },
];

function BlogPage() {
  const [featured, ...rest] = posts;
  return (
    <>
      <section className="py-20 lg:py-28 bg-gradient-to-b from-secondary to-background">
        <div className="container-px max-w-[1400px] mx-auto text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Journal</span>
            <h1 className="font-serif text-5xl md:text-7xl mt-4 leading-[1.05]">
              Notes on <em className="text-gradient-gold not-italic">premium pet care.</em>
            </h1>
            <p className="mt-6 max-w-xl mx-auto text-lg text-muted-foreground">
              Stories, guides and quiet rituals — written by the people who live with pets every day.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container-px max-w-[1400px] mx-auto">
          <Reveal>
            <Link to="/blog" className="group grid lg:grid-cols-2 gap-10 items-center bg-secondary rounded-3xl overflow-hidden shadow-elegant">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden">
                <img src={featured.img} alt={featured.title} width={1024} height={768} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              </div>
              <div className="p-8 lg:p-12">
                <span className="text-xs uppercase tracking-[0.3em] text-gold">{featured.tag} · Featured</span>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mt-4 leading-tight">{featured.title}</h2>
                <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{featured.date}</span>
                  <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                  <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {featured.read} read</span>
                </div>
                <span className="inline-flex mt-8 items-center gap-2 text-sm font-medium group-hover:text-gold transition-colors">
                  Read article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 bg-background">
        <div className="container-px max-w-[1400px] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <Link to="/blog" className="group block">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5">
                  <img src={p.img} alt={p.title} width={1024} height={768} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                </div>
                <span className="text-xs uppercase tracking-[0.25em] text-gold">{p.tag}</span>
                <h3 className="font-serif text-2xl mt-2 leading-tight group-hover:text-gold transition-colors">{p.title}</h3>
                <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{p.date}</span>
                  <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                  <span>{p.read} read</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
