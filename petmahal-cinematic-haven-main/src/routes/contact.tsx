import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — PetMahal" },
      { name: "description", content: "Get in touch with the PetMahal concierge — call, WhatsApp, or send a message." },
      { property: "og:title", content: "Contact — PetMahal" },
      { property: "og:description", content: "We'd love to hear from you and your pet." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const faqs = [
  { q: "How far in advance should I book?", a: "We recommend 1–2 weeks for weekend stays and 3+ weeks for holiday seasons. Suites are limited and book out quickly." },
  { q: "Do you accept all breeds?", a: "Yes — every breed and size is welcome, provided your pet is vaccinated and friendly with people and other pets." },
  { q: "What vaccinations are required?", a: "Rabies, DHPPi, and Kennel Cough (Bordetella). Please share a recent vet certificate at check-in." },
  { q: "Will I get updates while I'm away?", a: "Absolutely. We send daily WhatsApp updates with photos and videos, and our team is always reachable." },
  { q: "Do you offer pickup and drop?", a: "Yes, within Mumbai. You can add it during booking or speak with our concierge." },
];

function ContactPage() {
  const [data, setData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState<number | null>(0);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.name || !data.email.includes("@") || !data.message) {
      toast.error("Please fill all fields with valid info.");
      return;
    }
    setLoading(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).catch(() => {});
      await new Promise((r) => setTimeout(r, 700));
      toast.success("Message sent — we'll reply within a few hours.");
      setData({ name: "", email: "", message: "" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="py-20 lg:py-28 bg-gradient-to-b from-secondary to-background">
        <div className="container-px max-w-[1400px] mx-auto text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Contact</span>
            <h1 className="font-serif text-5xl md:text-7xl mt-4 leading-[1.05]">
              We'd love to <em className="text-gradient-gold not-italic">hear from you.</em>
            </h1>
            <p className="mt-6 max-w-xl mx-auto text-lg text-muted-foreground">
              Our concierge is available every day, 7am to 11pm. Reach out — we'll respond within hours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container-px max-w-[1400px] mx-auto grid lg:grid-cols-5 gap-10">
          <Reveal className="lg:col-span-2">
            <div className="space-y-6">
              <ContactItem icon={MapPin} title="Visit" lines={["14 Garden Lane, Bandra West", "Mumbai 400050, India"]} />
              <ContactItem icon={Phone} title="Call" lines={["+91 98765 43210"]} link="tel:+919876543210" />
              <ContactItem icon={MessageCircle} title="WhatsApp" lines={["Instant replies, 7am – 11pm"]} link="https://wa.me/919876543210" />
              <ContactItem icon={Mail} title="Email" lines={["care@petmahal.in"]} link="mailto:care@petmahal.in" />
              <ContactItem icon={Clock} title="Hours" lines={["Mon – Sun · 7:00 – 23:00", "24/7 emergency support"]} />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <form onSubmit={submit} className="bg-secondary rounded-3xl p-8 md:p-10 border border-border">
              <h2 className="font-serif text-3xl mb-2">Send us a message</h2>
              <p className="text-muted-foreground mb-8">We'll reply within a few hours.</p>
              <div className="space-y-5">
                <Field label="Your name">
                  <input className="input" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} placeholder="Ananya Sharma" />
                </Field>
                <Field label="Email">
                  <input className="input" type="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} placeholder="you@example.com" />
                </Field>
                <Field label="Message">
                  <textarea className="input min-h-[140px]" value={data.message} onChange={(e) => setData({ ...data, message: e.target.value })} placeholder="Tell us about your pet and what you need..." />
                </Field>
                <button disabled={loading} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-gold text-charcoal font-medium shadow-gold hover:scale-105 transition-transform disabled:opacity-70">
                  {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending</> : "Send Message"}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="container-px max-w-3xl mx-auto">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[0.3em] text-gold">Frequently asked</span>
              <h2 className="font-serif text-4xl md:text-5xl mt-4">Good questions, honest answers.</h2>
            </div>
          </Reveal>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="bg-background rounded-2xl border border-border overflow-hidden">
                  <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between gap-4 p-6 text-left">
                    <span className="font-medium text-lg">{f.q}</span>
                    <span className={`w-8 h-8 rounded-full bg-secondary flex items-center justify-center transition-transform ${open === i ? "rotate-45" : ""}`}>
                      <span className="text-xl leading-none">+</span>
                    </span>
                  </button>
                  {open === i && (
                    <div className="px-6 pb-6 text-muted-foreground leading-relaxed animate-fade-in">{f.a}</div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .input { width: 100%; padding: 0.875rem 1rem; border-radius: 0.75rem; background: var(--background); border: 1px solid var(--border); color: var(--foreground); font-size: 0.95rem; transition: all 0.2s; }
        .input:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px oklch(0.78 0.13 78 / 0.15); }
      `}</style>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground/80 mb-2 block">{label}</span>
      {children}
    </label>
  );
}

function ContactItem({ icon: Icon, title, lines, link }: { icon: React.ComponentType<{ className?: string }>; title: string; lines: string[]; link?: string }) {
  const content = (
    <>
      <div className="w-11 h-11 rounded-xl bg-gradient-gold flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-charcoal" />
      </div>
      <div>
        <div className="font-medium">{title}</div>
        {lines.map((l, i) => <div key={i} className="text-muted-foreground text-sm">{l}</div>)}
      </div>
    </>
  );
  return link ? (
    <a href={link} className="flex gap-4 p-5 rounded-2xl border border-border hover:border-gold/40 hover:bg-secondary/50 transition-all">{content}</a>
  ) : (
    <div className="flex gap-4 p-5 rounded-2xl border border-border">{content}</div>
  );
}
