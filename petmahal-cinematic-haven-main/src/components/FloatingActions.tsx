import { Link, useLocation } from "@tanstack/react-router";
import { MessageCircle, CalendarHeart } from "lucide-react";
import { useEffect, useState } from "react";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onBooking = location.pathname === "/booking";

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end">
      <a
        href="https://wa.me/919876543210?text=Hi%20PetMahal%2C%20I%27d%20like%20to%20book%20a%20stay"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25D366] shadow-elegant flex items-center justify-center text-white hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
      {!onBooking && visible && (
        <Link
          to="/booking"
          className="inline-flex items-center gap-2 px-5 h-12 rounded-full bg-gradient-gold text-charcoal font-medium shadow-gold hover:scale-105 transition-transform animate-fade-in"
        >
          <CalendarHeart className="w-4 h-4" />
          Book a Stay
        </Link>
      )}
    </div>
  );
}
