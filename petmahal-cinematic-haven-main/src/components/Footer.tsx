import { Link } from "@tanstack/react-router";
import { PawPrint, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    setLoading(true);
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      }).catch(() => {});
      toast.success("Welcome to the PetMahal family");
      setEmail("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-charcoal text-background/85 pt-24 pb-10">
      <div className="container-px max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2 max-w-md">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                <PawPrint className="w-5 h-5 text-charcoal" />
              </div>
              <div>
                <div className="font-serif text-xl text-background">PetMahal</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-gold">Luxury Pet Care</div>
              </div>
            </Link>
            <p className="text-background/65 leading-relaxed mb-6">
              A sanctuary where pets are treated like royalty. Premium boarding, daycare, grooming
              and personalised care, crafted with love in the heart of India.
            </p>
            <form onSubmit={subscribe} className="flex gap-2 max-w-sm">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 px-4 py-3 rounded-full bg-white/5 border border-white/10 text-background placeholder:text-background/40 focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-3 rounded-full bg-gradient-gold text-charcoal font-medium text-sm hover:scale-105 transition-transform disabled:opacity-60"
              >
                {loading ? "..." : "Join"}
              </button>
            </form>
          </div>

          <div>
            <h4 className="font-serif text-background text-lg mb-5">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/services" className="hover:text-gold transition-colors">Services</Link></li>
              <li><Link to="/booking" className="hover:text-gold transition-colors">Book a Stay</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors">Our Story</Link></li>
              <li><Link to="/testimonials" className="hover:text-gold transition-colors">Testimonials</Link></li>
              <li><Link to="/blog" className="hover:text-gold transition-colors">Journal</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-background text-lg mb-5">Visit Us</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" /> 14 Garden Lane, Bandra West, Mumbai 400050</li>
              <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-gold shrink-0" /> +91 98765 43210</li>
              <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-gold shrink-0" /> care@petmahal.in</li>
            </ul>
            <div className="flex gap-3 mt-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-charcoal hover:border-gold transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-background/50">
          <p>© {new Date().getFullYear()} PetMahal. Crafted with love for every paw.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
            <a href="#" className="hover:text-gold">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
