const links = [
  { href: "#services", label: "Services" },
  { href: "#book", label: "Book" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gold/16 px-7 pt-14 pb-[34px]">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3 text-cream">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-gold font-bebas text-[19px] text-gold-light">
            FC
          </span>
          <span className="flex flex-col leading-[.95]">
            <span className="font-bebas text-[22px] tracking-[.06em]">FIRST CLASS</span>
            <span className="text-[9px] font-semibold tracking-[.42em] text-tan uppercase">
              Turkish Barber
            </span>
          </span>
        </a>
        <div className="flex gap-[26px] text-xs font-semibold tracking-[.14em] uppercase">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-cream-dim hover:text-gold-light">
              {l.label}
            </a>
          ))}
        </div>
        <div className="text-right text-[13px] text-brown">
          <div>61 High St, Cosham, Portsmouth PO6 3AX</div>
          <a href="tel:+442392376731" className="text-gold-light">
            023 9237 6731
          </a>
        </div>
      </div>
      <div className="mt-[34px] flex flex-wrap justify-between gap-2.5 border-t border-gold/10 pt-5 text-xs text-brown-dark">
        <span>© 2026 First Class Turkish Barber · Cosham, Portsmouth</span>
        <span className="font-cormorant text-[15px] italic">
          Walk-ins welcome · Card &amp; cash accepted
        </span>
      </div>
    </footer>
  );
}
