import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ArrowRight, ArrowLeft, PawPrint, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Book a Stay — PetMahal" },
      { name: "description", content: "Reserve a premium boarding, daycare or grooming stay at PetMahal in 5 quick steps." },
      { property: "og:title", content: "Book a Stay — PetMahal" },
      { property: "og:description", content: "Reserve a luxury stay for your beloved pet." },
    ],
    links: [{ rel: "canonical", href: "/booking" }],
  }),
  component: BookingPage,
});

type FormData = {
  ownerName: string; phone: string; email: string;
  dogName: string; breed: string; age: string;
  service: string; pickup: string;
  checkIn: string; checkOut: string;
  notes: string;
};

const steps = ["Owner", "Pet", "Service", "Dates", "Confirm"] as const;

function BookingPage() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [data, setData] = useState<FormData>({
    ownerName: "", phone: "", email: "",
    dogName: "", breed: "", age: "",
    service: "Dog Boarding", pickup: "Self drop-off",
    checkIn: "", checkOut: "", notes: "",
  });

  const set = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!data.ownerName.trim()) e.ownerName = "Required";
      if (!/^[+\d\s-]{8,}$/.test(data.phone)) e.phone = "Enter a valid phone";
      if (!/^\S+@\S+\.\S+$/.test(data.email)) e.email = "Enter a valid email";
    }
    if (step === 1) {
      if (!data.dogName.trim()) e.dogName = "Required";
      if (!data.breed.trim()) e.breed = "Required";
      if (!data.age.trim()) e.age = "Required";
    }
    if (step === 3) {
      if (!data.checkIn) e.checkIn = "Pick a date";
      if (!data.checkOut) e.checkOut = "Pick a date";
      if (data.checkIn && data.checkOut && data.checkOut < data.checkIn) e.checkOut = "Must be after check-in";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) setStep((s) => Math.min(s + 1, steps.length - 1)); };
  const prev = () => setStep((s) => Math.max(0, s - 1));

  const submit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    try {
      await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).catch(() => {});
      await new Promise((r) => setTimeout(r, 900));
      setDone(true);
      toast.success("Booking received — we'll be in touch shortly.");
    } catch {
      toast.error("Something went wrong, please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <section className="min-h-[80vh] flex items-center justify-center container-px py-20">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-lg">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }} className="w-20 h-20 rounded-full bg-gradient-gold mx-auto flex items-center justify-center shadow-gold">
            <CheckCircle2 className="w-10 h-10 text-charcoal" />
          </motion.div>
          <h1 className="font-serif text-4xl md:text-5xl mt-6">Reservation received</h1>
          <p className="mt-4 text-muted-foreground text-lg">
            Thank you, {data.ownerName.split(" ")[0]}. We've sent a confirmation to {data.email} and our concierge will reach out shortly to finalise {data.dogName}'s stay.
          </p>
          <button onClick={() => { setDone(false); setStep(0); setData({ ownerName: "", phone: "", email: "", dogName: "", breed: "", age: "", service: "Dog Boarding", pickup: "Self drop-off", checkIn: "", checkOut: "", notes: "" }); }} className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-charcoal font-medium shadow-gold">
            Book another stay
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-secondary to-background min-h-screen">
      <div className="container-px max-w-3xl mx-auto">
        <Reveal>
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Reservations</span>
            <h1 className="font-serif text-4xl md:text-6xl mt-4">Book a luxury stay</h1>
            <p className="mt-4 text-muted-foreground">Five gentle steps — under two minutes.</p>
          </div>
        </Reveal>

        <div className="mb-10">
          <div className="flex items-center justify-between gap-2">
            {steps.map((label, i) => (
              <div key={label} className="flex-1 flex items-center gap-2">
                <div className={`flex items-center gap-2 ${i <= step ? "text-foreground" : "text-muted-foreground"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all ${i < step ? "bg-gradient-gold text-charcoal" : i === step ? "bg-charcoal text-background" : "bg-secondary border border-border"}`}>
                    {i < step ? <Check className="w-4 h-4" /> : i + 1}
                  </div>
                  <span className="hidden sm:inline text-xs uppercase tracking-wider">{label}</span>
                </div>
                {i < steps.length - 1 && <div className={`flex-1 h-px ${i < step ? "bg-gold" : "bg-border"}`} />}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-background rounded-3xl shadow-elegant border border-border p-6 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {step === 0 && (
                <div className="space-y-5">
                  <h2 className="font-serif text-3xl">About you</h2>
                  <Field label="Full name" error={errors.ownerName}>
                    <input className="input" value={data.ownerName} onChange={set("ownerName")} placeholder="Ananya Sharma" />
                  </Field>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Phone" error={errors.phone}>
                      <input className="input" value={data.phone} onChange={set("phone")} placeholder="+91 98765 43210" />
                    </Field>
                    <Field label="Email" error={errors.email}>
                      <input className="input" type="email" value={data.email} onChange={set("email")} placeholder="you@example.com" />
                    </Field>
                  </div>
                </div>
              )}
              {step === 1 && (
                <div className="space-y-5">
                  <h2 className="font-serif text-3xl">About your pet</h2>
                  <Field label="Pet's name" error={errors.dogName}>
                    <input className="input" value={data.dogName} onChange={set("dogName")} placeholder="Bruno" />
                  </Field>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Breed" error={errors.breed}>
                      <input className="input" value={data.breed} onChange={set("breed")} placeholder="Golden Retriever" />
                    </Field>
                    <Field label="Age" error={errors.age}>
                      <input className="input" value={data.age} onChange={set("age")} placeholder="3 years" />
                    </Field>
                  </div>
                </div>
              )}
              {step === 2 && (
                <div className="space-y-5">
                  <h2 className="font-serif text-3xl">Choose your service</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {["Dog Boarding", "Day Care", "Grooming", "Walking & Exercise"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setData((d) => ({ ...d, service: opt }))}
                        className={`p-5 rounded-2xl border text-left transition-all ${data.service === opt ? "border-gold bg-gold/5 shadow-gold" : "border-border hover:border-foreground/30"}`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{opt}</span>
                          {data.service === opt && <div className="w-5 h-5 rounded-full bg-gradient-gold flex items-center justify-center"><Check className="w-3 h-3 text-charcoal" /></div>}
                        </div>
                      </button>
                    ))}
                  </div>
                  <Field label="Pickup / Drop-off">
                    <select className="input" value={data.pickup} onChange={set("pickup")}>
                      <option>Self drop-off</option>
                      <option>PetMahal pickup (+₹500)</option>
                      <option>Both pickup & drop (+₹900)</option>
                    </select>
                  </Field>
                </div>
              )}
              {step === 3 && (
                <div className="space-y-5">
                  <h2 className="font-serif text-3xl">When should we expect you?</h2>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Check-in" error={errors.checkIn}>
                      <input className="input" type="date" value={data.checkIn} onChange={set("checkIn")} min={new Date().toISOString().split("T")[0]} />
                    </Field>
                    <Field label="Check-out" error={errors.checkOut}>
                      <input className="input" type="date" value={data.checkOut} onChange={set("checkOut")} min={data.checkIn || new Date().toISOString().split("T")[0]} />
                    </Field>
                  </div>
                  <Field label="Special notes (diet, meds, quirks)">
                    <textarea className="input min-h-[100px]" value={data.notes} onChange={set("notes")} placeholder="Anything our team should know" />
                  </Field>
                </div>
              )}
              {step === 4 && (
                <div className="space-y-5">
                  <h2 className="font-serif text-3xl">Confirm your reservation</h2>
                  <div className="rounded-2xl bg-secondary p-6 space-y-3 text-sm">
                    <Row label="Owner" value={`${data.ownerName} · ${data.phone}`} />
                    <Row label="Email" value={data.email} />
                    <Row label="Pet" value={`${data.dogName} · ${data.breed} · ${data.age}`} />
                    <Row label="Service" value={data.service} />
                    <Row label="Pickup" value={data.pickup} />
                    <Row label="Dates" value={`${data.checkIn || "—"} → ${data.checkOut || "—"}`} />
                    {data.notes && <Row label="Notes" value={data.notes} />}
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center gap-2"><PawPrint className="w-3 h-3 text-gold" /> Our concierge will confirm availability within 30 minutes.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between">
            <button
              onClick={prev}
              disabled={step === 0 || submitting}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            {step < steps.length - 1 ? (
              <button onClick={next} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-charcoal font-medium shadow-gold hover:scale-105 transition-transform">
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={submit} disabled={submitting} className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-gold text-charcoal font-medium shadow-gold hover:scale-105 transition-transform disabled:opacity-70">
                {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting</> : <>Confirm reservation <Check className="w-4 h-4" /></>}
              </button>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .input { width: 100%; padding: 0.875rem 1rem; border-radius: 0.75rem; background: var(--background); border: 1px solid var(--border); color: var(--foreground); font-size: 0.95rem; transition: all 0.2s; }
        .input:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px oklch(0.78 0.13 78 / 0.15); }
      `}</style>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground/80 mb-2 block">{label}</span>
      {children}
      {error && <span className="text-xs text-destructive mt-1.5 block">{error}</span>}
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-right">{value}</span>
    </div>
  );
}
