import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  Shield, Heart, Sparkles, PawPrint, Stethoscope, MessageSquareHeart,
  ShieldCheck, Phone, ArrowRight, Star, Quote,
} from "lucide-react";
import heroImg from "@/assets/hero-dogs.jpg";
import boardingImg from "@/assets/service-boarding.jpg";
import daycareImg from "@/assets/service-daycare.jpg";
import groomingImg from "@/assets/service-grooming.jpg";
import walkingImg from "@/assets/service-walking.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";
import { Particles } from "@/components/Particles";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PetMahal — A Home Away From Home For Your Beloved Pets" },
      { name: "description", content: "Luxury pet boarding, daycare, grooming and personalised care in a safe, loving, premium environment." },
      { property: "og:title", content: "PetMahal — Luxury Pet Boarding & Care" },
      { property: "og:description", content: "A Home Away From Home For Your Beloved Pets." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <Trust />
      <Stats />
      <Gallery />
      <TestimonialsPreview />
      <CtaBand />
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen min-h-[720px] w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={heroImg}
          alt="Dogs playing in a luxury garden kennel at golden hour"
          width={1920}
          height={1280}
          className="w-full h-[120%] object-cover"
        />
      </motion.div>
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <Particles count={22} />

      <motion.div style={{ opacity }} className="relative z-10 h-full flex flex-col items-center justify-center text-center container-px max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span className="text-xs uppercase tracking-[0.3em] text-background/90">Luxury Pet Boarding & Care</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-background text-5xl md:text-7xl lg:text-8xl leading-[1.05] max-w-5xl"
        >
          A Home Away From Home<br />
          For Your <em className="text-gradient-gold not-italic">Beloved Pets</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-8 max-w-2xl text-background/80 text-lg md:text-xl leading-relaxed"
        >
          Luxury boarding, daycare, grooming, and personalised pet care in a safe, loving,
          premium environment crafted for the ones you love most.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-10 flex flex-wrap gap-3 justify-center"
        >
          <Link
            to="/booking"
            className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-gold text-charcoal font-medium shadow-gold hover:scale-105 transition-transform"
          >
            Book a Stay
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full glass text-background font-medium hover:bg-white/15 transition-colors"
          >
            Our Services
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/20 text-background font-medium hover:bg-white/10 transition-colors"
          >
            Contact Us
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-background/60 text-xs uppercase tracking-[0.3em] flex flex-col items-center gap-3"
        >
          <span>Scroll</span>
          <span className="w-px h-10 bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function Marquee() {
  const items = ["24/7 Supervision", "Vet On Call", "Daily WhatsApp Updates", "Climate-Controlled Suites", "Trained Caretakers", "Hygienic Spaces", "Secure Play Areas"];
  return (
    <section className="py-8 border-y border-border bg-secondary overflow-hidden">
      <div className="flex gap-12 animate-[shimmer_60s_linear_infinite] whitespace-nowrap" style={{ animation: "marquee 35s linear infinite" }}>
        <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
        {[...items, ...items, ...items].map((it, i) => (
          <span key={i} className="inline-flex items-center gap-3 font-serif text-xl text-charcoal/70">
            <PawPrint className="w-4 h-4 text-gold" /> {it}
          </span>
        ))}
      </div>
    </section>
  );
}

const services = [
  { title: "Dog Boarding", desc: "Plush private suites with climate control, ortho beds and 24/7 supervision.", img: boardingImg },
  { title: "Day Care", desc: "Joyful supervised play, socialisation and structured rest through the day.", img: daycareImg },
  { title: "Grooming", desc: "Spa-grade bathing, styling and pampering by certified groomers.", img: groomingImg },
  { title: "Walking & Exercise", desc: "Curated walks and enrichment crafted to your pet's energy and breed.", img: walkingImg },
];

function Services() {
  return (
    <section className="py-28 bg-background">
      <div className="container-px max-w-[1400px] mx-auto">
        <Reveal>
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Our Services</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mt-4 leading-tight">
              Crafted for the<br />ones you love most.
            </h2>
            <p className="text-muted-foreground mt-6 text-lg">
              Every service at PetMahal is designed around one belief — your pet deserves the same
              warmth, care and luxury you give them at home.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <div className="group relative h-[460px] rounded-3xl overflow-hidden shadow-elegant">
                <img src={s.img} alt={s.title} width={1024} height={768} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
                <div className="absolute inset-0 p-8 lg:p-10 flex flex-col justify-end text-background">
                  <h3 className="font-serif text-3xl lg:text-4xl mb-3">{s.title}</h3>
                  <p className="text-background/80 max-w-md mb-6">{s.desc}</p>
                  <Link to="/booking" className="inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full bg-gradient-gold text-charcoal text-sm font-medium hover:scale-105 transition-transform">
                    Book Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const trustItems = [
  { icon: Shield, title: "24/7 Supervision", desc: "Trained caretakers awake around the clock." },
  { icon: Stethoscope, title: "Vet On Call", desc: "Licensed veterinarians a moment away." },
  { icon: MessageSquareHeart, title: "Daily WhatsApp Updates", desc: "Photos, videos and notes from their day." },
  { icon: Sparkles, title: "Hygienic Spaces", desc: "Hospital-grade sanitisation, twice daily." },
  { icon: PawPrint, title: "Secure Play Areas", desc: "Enclosed luxury gardens for safe play." },
  { icon: Heart, title: "Emergency Support", desc: "Rapid response with partner clinics." },
];

function Trust() {
  return (
    <section className="py-28 bg-secondary relative overflow-hidden">
      <div className="container-px max-w-[1400px] mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Why PetMahal</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4">Built on trust. Run with love.</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {trustItems.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="group p-8 rounded-2xl bg-background border border-border hover:border-gold/40 hover:shadow-elegant transition-all h-full">
                <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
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
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      onViewportEnter={() => {
        const el = ref.current; if (!el) return;
        const duration = 1600; const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(to * eased).toLocaleString() + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }}
    >0{suffix}</motion.span>
  );
}

function Stats() {
  const stats = [
    { v: 12000, s: "+", label: "Happy stays" },
    { v: 4800, s: "+", label: "Pet parents" },
    { v: 99, s: "%", label: "Return rate" },
    { v: 7, s: "yrs", label: "Of care" },
  ];
  return (
    <section className="py-24 bg-charcoal text-background relative overflow-hidden">
      <Particles count={12} />
      <div className="container-px max-w-[1400px] mx-auto relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((st, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="text-center">
                <div className="font-serif text-5xl md:text-6xl text-gradient-gold">
                  <CountUp to={st.v} suffix={st.s} />
                </div>
                <div className="mt-3 text-sm uppercase tracking-[0.25em] text-background/60">{st.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="py-28 bg-background">
      <div className="container-px max-w-[1400px] mx-auto">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-gold">Moments</span>
              <h2 className="font-serif text-4xl md:text-5xl mt-4">A glimpse inside PetMahal.</h2>
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 text-sm font-medium hover:text-gold transition-colors">
              See our story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          <Reveal><img src={g1} alt="Puppy resting" width={800} height={1024} loading="lazy" className="rounded-2xl w-full h-full object-cover aspect-[3/4] hover:scale-[1.02] transition-transform duration-700" /></Reveal>
          <Reveal delay={0.1} className="md:row-span-2"><img src={g3} alt="Dogs playing" width={1024} height={1024} loading="lazy" className="rounded-2xl w-full h-full object-cover aspect-square md:aspect-[3/5] hover:scale-[1.02] transition-transform duration-700" /></Reveal>
          <Reveal delay={0.2}><img src={g4} alt="Happy dog portrait" width={800} height={1024} loading="lazy" className="rounded-2xl w-full h-full object-cover aspect-[3/4] hover:scale-[1.02] transition-transform duration-700" /></Reveal>
          <Reveal delay={0.3} className="md:row-span-2"><img src={boardingImg} alt="Luxury suite" width={1024} height={768} loading="lazy" className="rounded-2xl w-full h-full object-cover aspect-square md:aspect-[3/5] hover:scale-[1.02] transition-transform duration-700" /></Reveal>
          <Reveal delay={0.15}><img src={g2} alt="Feeding time" width={1024} height={768} loading="lazy" className="rounded-2xl w-full h-full object-cover aspect-square hover:scale-[1.02] transition-transform duration-700" /></Reveal>
          <Reveal delay={0.25}><img src={walkingImg} alt="Walking" width={1024} height={768} loading="lazy" className="rounded-2xl w-full h-full object-cover aspect-square hover:scale-[1.02] transition-transform duration-700" /></Reveal>
        </div>
      </div>
    </section>
  );
}

const reviews = [
  { name: "Ananya Sharma", role: "Coco's mom", img: t1, text: "PetMahal felt like a five-star resort for Coco. The daily updates and the way she ran back smiling — I knew she'd been loved.", rating: 5 },
  { name: "Rohan Mehta", role: "Simba's dad", img: t2, text: "Spotless, warm, and so professional. Simba is fussy with new places, yet he settled in within minutes. Exceptional team.", rating: 5 },
  { name: "Priya Iyer", role: "Bruno's mom", img: t3, text: "Booking was effortless, the staff treated Bruno like family, and the suite was straight out of a magazine. We'll never go elsewhere.", rating: 5 },
];

function TestimonialsPreview() {
  return (
    <section className="py-28 bg-secondary">
      <div className="container-px max-w-[1400px] mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Loved by pet parents</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4">Stories from our family.</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <div className="bg-background p-8 rounded-3xl shadow-soft border border-border h-full flex flex-col">
                <Quote className="w-8 h-8 text-gold mb-4" />
                <p className="text-foreground/90 leading-relaxed flex-1">"{r.text}"</p>
                <div className="mt-6 flex items-center gap-4">
                  <img src={r.img} alt={r.name} width={56} height={56} loading="lazy" className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <div className="font-medium">{r.name}</div>
                    <div className="text-sm text-muted-foreground">{r.role}</div>
                    <div className="flex gap-0.5 mt-1">{Array.from({ length: r.rating }).map((_, k) => <Star key={k} className="w-3 h-3 fill-gold text-gold" />)}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/testimonials" className="inline-flex items-center gap-2 text-sm font-medium hover:text-gold transition-colors">
            Read more stories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="relative py-32 overflow-hidden">
      <img src={heroImg} alt="" width={1920} height={1280} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-charcoal/75" />
      <Particles count={14} />
      <div className="container-px max-w-[1400px] mx-auto relative text-center text-background">
        <Reveal>
          <ShieldCheck className="w-12 h-12 text-gold mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-6xl max-w-3xl mx-auto leading-tight">
            Reserve your pet's <em className="text-gradient-gold not-italic">luxury stay</em> today.
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-background/80 text-lg">
            Suites are limited and book out weeks in advance. Secure your dates now.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <Link to="/booking" className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-gold text-charcoal font-medium shadow-gold hover:scale-105 transition-transform">
              Book a Stay <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+919876543210" className="inline-flex items-center gap-2 px-7 py-4 rounded-full glass text-background font-medium hover:bg-white/15">
              <Phone className="w-4 h-4" /> Call +91 98765 43210
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
