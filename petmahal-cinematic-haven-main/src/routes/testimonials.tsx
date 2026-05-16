import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — PetMahal" },
      { name: "description", content: "Stories from pet parents who trust PetMahal with the ones they love most." },
      { property: "og:title", content: "Testimonials — PetMahal" },
      { property: "og:description", content: "Stories of joy, trust and tail wags." },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsPage,
});

const reviews = [
  { name: "Ananya Sharma", role: "Coco's mom · Mumbai", img: t1, text: "PetMahal felt like a five-star resort for Coco. The daily updates and the way she ran back smiling — I knew she'd been loved every minute we were away.", rating: 5 },
  { name: "Rohan Mehta", role: "Simba's dad · Delhi", img: t2, text: "Spotless, warm, and so professional. Simba is fussy with new places, yet he settled in within minutes. The team treats him like their own.", rating: 5 },
  { name: "Priya Iyer", role: "Bruno's mom · Bangalore", img: t3, text: "Booking was effortless, the staff treated Bruno like family, and the suite was straight out of a magazine. We'll never go anywhere else.", rating: 5 },
  { name: "Karan Kapoor", role: "Whiskey's dad · Mumbai", img: t2, text: "Whiskey came back happier, calmer and even better behaved. The grooming was hand-finished and the WhatsApp updates kept us at ease.", rating: 5 },
  { name: "Meera Nair", role: "Luna's mom · Pune", img: t1, text: "I left Luna for ten days and didn't worry once. Photos every day, a vet always nearby, and a team that genuinely loves what they do.", rating: 5 },
  { name: "Aditya Rao", role: "Max's dad · Hyderabad", img: t2, text: "From the architecture to the attention to detail, this is hospitality reimagined for pets. Max is already asking when we go back.", rating: 5 },
];

function TestimonialsPage() {
  const [i, setI] = useState(0);
  const r = reviews[i];

  return (
    <>
      <section className="py-20 lg:py-28 bg-gradient-to-b from-secondary to-background">
        <div className="container-px max-w-[1400px] mx-auto text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Testimonials</span>
            <h1 className="font-serif text-5xl md:text-7xl mt-4 leading-[1.05] max-w-3xl mx-auto">
              Loved by <em className="text-gradient-gold not-italic">pet parents</em> across India.
            </h1>
            <div className="mt-6 flex items-center justify-center gap-1">
              {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="w-5 h-5 fill-gold text-gold" />)}
              <span className="ml-3 text-muted-foreground">4.9 average across 1,200+ reviews</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container-px max-w-4xl mx-auto">
          <div className="relative bg-secondary rounded-3xl p-8 md:p-14 shadow-elegant">
            <Quote className="w-12 h-12 text-gold absolute top-6 left-6 opacity-40" />
            <AnimatePresence mode="wait">
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <p className="font-serif text-2xl md:text-3xl leading-relaxed text-foreground/90">"{r.text}"</p>
                <div className="mt-10 flex flex-col items-center gap-3">
                  <img src={r.img} alt={r.name} width={72} height={72} className="w-18 h-18 rounded-full object-cover ring-4 ring-gold/30" />
                  <div>
                    <div className="font-medium text-lg">{r.name}</div>
                    <div className="text-sm text-muted-foreground">{r.role}</div>
                    <div className="flex gap-0.5 justify-center mt-2">{Array.from({ length: r.rating }).map((_, k) => <Star key={k} className="w-3.5 h-3.5 fill-gold text-gold" />)}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-center gap-4">
              <button aria-label="Previous" onClick={() => setI((p) => (p - 1 + reviews.length) % reviews.length)} className="w-11 h-11 rounded-full bg-background border border-border hover:border-gold flex items-center justify-center transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-1.5">
                {reviews.map((_, k) => (
                  <button key={k} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-gradient-gold" : "w-1.5 bg-border"}`} />
                ))}
              </div>
              <button aria-label="Next" onClick={() => setI((p) => (p + 1) % reviews.length)} className="w-11 h-11 rounded-full bg-background border border-border hover:border-gold flex items-center justify-center transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container-px max-w-[1400px] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((rv, k) => (
            <Reveal key={k} delay={(k % 3) * 0.08}>
              <div className="bg-background p-7 rounded-2xl border border-border h-full">
                <div className="flex gap-0.5 mb-4">{Array.from({ length: rv.rating }).map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-gold text-gold" />)}</div>
                <p className="text-foreground/85 leading-relaxed">"{rv.text}"</p>
                <div className="mt-5 flex items-center gap-3 pt-5 border-t border-border">
                  <img src={rv.img} alt={rv.name} width={44} height={44} className="w-11 h-11 rounded-full object-cover" />
                  <div>
                    <div className="font-medium text-sm">{rv.name}</div>
                    <div className="text-xs text-muted-foreground">{rv.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
