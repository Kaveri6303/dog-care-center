import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Award, Users, Leaf, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-dogs.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g3 from "@/assets/gallery-3.jpg";
import boardingImg from "@/assets/service-boarding.jpg";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — PetMahal" },
      { name: "description", content: "How PetMahal grew from a single love of dogs into India's premium pet hospitality brand." },
      { property: "og:title", content: "Our Story — PetMahal" },
      { property: "og:description", content: "Crafted with love. Run with precision." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const values = [
  { icon: Heart, title: "Love First", desc: "Every decision starts with the question: would we want this for our own pet?" },
  { icon: Award, title: "Uncompromising Standards", desc: "From hygiene to nutrition, we hold ourselves to hospitality-grade benchmarks." },
  { icon: Users, title: "Trained Family", desc: "Our caretakers are certified, background-verified, and obsessed with pets." },
  { icon: Leaf, title: "Calm by Design", desc: "Spaces, schedules and stimuli engineered to reduce stress and spark joy." },
];

function About() {
  return (
    <>
      <section className="relative h-[60vh] min-h-[460px] overflow-hidden">
        <img src={heroImg} alt="PetMahal" width={1920} height={1280} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/55" />
        <div className="relative h-full flex items-end pb-16 container-px max-w-[1400px] mx-auto text-background">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Our Story</span>
            <h1 className="font-serif text-5xl md:text-7xl mt-4 leading-tight max-w-3xl">
              Born from a love that<br />refused to compromise.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container-px max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="rounded-3xl overflow-hidden shadow-elegant aspect-[4/5]">
              <img src={g1} alt="Pet at PetMahal" width={800} height={1024} loading="lazy" className="w-full h-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Who we are</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 leading-tight">A sanctuary, not a kennel.</h2>
            <div className="mt-6 space-y-5 text-foreground/85 text-lg leading-relaxed">
              <p>PetMahal began with a simple, stubborn belief — that pets deserve the same warmth, dignity and luxury we crave for ourselves.</p>
              <p>What started as a single boarding suite in Mumbai has grown into India's most loved premium pet hospitality brand, trusted by thousands of pet parents across the country.</p>
              <p>Today, every PetMahal location is a sanctuary — designed by architects, run by certified caretakers, and guarded by trained veterinarians, around the clock.</p>
            </div>
            <Link to="/services" className="inline-flex mt-8 items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-charcoal font-medium shadow-gold hover:scale-105 transition-transform">
              Explore our services <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="container-px max-w-[1400px] mx-auto">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[0.3em] text-gold">Our Values</span>
              <h2 className="font-serif text-4xl md:text-5xl mt-4">The principles behind every wag.</h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="bg-background p-8 rounded-2xl border border-border h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-charcoal" />
                  </div>
                  <h3 className="font-serif text-2xl mb-2">{title}</h3>
                  <p className="text-muted-foreground">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container-px max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-10">
          <Reveal><img src={boardingImg} alt="Luxury suite" width={1024} height={768} loading="lazy" className="rounded-3xl w-full h-full object-cover shadow-elegant aspect-[4/3]" /></Reveal>
          <Reveal delay={0.1}><img src={g3} alt="Play area" width={1024} height={1024} loading="lazy" className="rounded-3xl w-full h-full object-cover shadow-elegant aspect-[4/3]" /></Reveal>
        </div>
      </section>
    </>
  );
}
