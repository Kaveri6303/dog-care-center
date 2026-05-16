import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import boardingImg from "@/assets/service-boarding.jpg";
import daycareImg from "@/assets/service-daycare.jpg";
import groomingImg from "@/assets/service-grooming.jpg";
import walkingImg from "@/assets/service-walking.jpg";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — PetMahal" },
      { name: "description", content: "Luxury boarding, daycare, grooming and walking services at PetMahal." },
      { property: "og:title", content: "Services — PetMahal" },
      { property: "og:description", content: "Crafted services for the ones you love most." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  {
    title: "Dog Boarding",
    tagline: "Five-star stays for your best friend.",
    desc: "Plush private suites, ortho-grade bedding, climate control and round-the-clock supervision. Curated meal plans, structured rest and daily WhatsApp updates from their day.",
    img: boardingImg,
    bullets: ["Private climate-controlled suites", "Ortho beds & plush linens", "Curated nutrition plans", "24/7 trained caretakers"],
  },
  {
    title: "Day Care",
    tagline: "Joyful days, peaceful evenings.",
    desc: "Supervised group play, enrichment activities and structured rest cycles tailored to each pet's temperament and energy. Perfect for working pet parents.",
    img: daycareImg,
    bullets: ["Temperament-matched play groups", "Enrichment & training", "Structured rest cycles", "Same-day photo updates"],
  },
  {
    title: "Grooming",
    tagline: "Spa-grade pampering.",
    desc: "Hand-finished bathing, breed-specific styling and signature spa treatments by certified groomers using premium, pet-safe products.",
    img: groomingImg,
    bullets: ["Breed-specific styling", "Hypoallergenic products", "De-shedding & coat care", "Nail, ear & dental care"],
  },
  {
    title: "Walking & Exercise",
    tagline: "Energy, in the right amounts.",
    desc: "Personalised walks and exercise programmes that respect your pet's age, breed and energy. Solo or small-group walks led by trained handlers.",
    img: walkingImg,
    bullets: ["Solo & small-group walks", "GPS-tracked routes", "Trained, vetted handlers", "Custom enrichment plans"],
  },
];

function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-secondary to-background py-20 lg:py-28">
        <div className="container-px max-w-[1400px] mx-auto text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Our Services</span>
            <h1 className="font-serif text-5xl md:text-7xl mt-4 leading-[1.05] max-w-4xl mx-auto">
              Hospitality, <em className="text-gradient-gold not-italic">reimagined</em> for pets.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              Every detail at PetMahal — from the architecture of our suites to the temperature of
              their water — is crafted around one principle: pets deserve the very best.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-background">
        <div className="container-px max-w-[1400px] mx-auto space-y-24">
          {services.map((s, i) => {
            const reverse = i % 2 === 1;
            return (
              <Reveal key={s.title}>
                <div className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
                  <div className="rounded-3xl overflow-hidden shadow-elegant aspect-[5/4]">
                    <img src={s.img} alt={s.title} width={1024} height={768} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-[0.3em] text-gold">{`0${i + 1} · ${s.tagline}`}</span>
                    <h2 className="font-serif text-4xl md:text-5xl mt-4">{s.title}</h2>
                    <p className="mt-5 text-muted-foreground text-lg leading-relaxed">{s.desc}</p>
                    <ul className="mt-8 grid sm:grid-cols-2 gap-3">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-foreground/90">
                          <div className="w-5 h-5 rounded-full bg-gradient-gold flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-charcoal" />
                          </div>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/booking" className="inline-flex mt-8 items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-charcoal font-medium shadow-gold hover:scale-105 transition-transform">
                      Book {s.title} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
