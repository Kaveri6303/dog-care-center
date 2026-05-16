export function Particles({ count = 18 }: { count?: number }) {
  const items = Array.from({ length: count });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {items.map((_, i) => {
        const size = 2 + Math.random() * 4;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 6;
        const dur = 6 + Math.random() * 8;
        return (
          <span
            key={i}
            className="particle absolute rounded-full bg-gold/50"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: `${top}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${dur}s`,
              filter: "blur(0.5px)",
              boxShadow: "0 0 12px var(--gold)",
            }}
          />
        );
      })}
    </div>
  );
}
