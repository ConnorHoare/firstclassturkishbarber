import Image from "next/image";

const stats = [
  { value: "61", label: "High St, Cosham" },
  { value: "6", label: "Days a week" },
  { value: "1,000+", label: "Happy regulars" },
];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <Image
        src="/images/hero.png"
        alt="Barber giving a fade at First Class Turkish Barber"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_45%,transparent_0%,rgba(23,19,15,.35)_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,19,15,.94)_0%,rgba(23,19,15,.7)_46%,rgba(23,19,15,.28)_100%)]" />

      <div className="relative  max-w-[760px] animate-fade-up px-7 pt-[120px] pb-[60px]">
        <div className="mb-[26px] inline-flex items-center gap-2.5 rounded-full border border-gold/40 px-4 py-1.5">
          <span className="text-[13px] tracking-[.1em] text-gold-lighter">★★★★★</span>
          <span className="text-xs font-semibold tracking-[.16em] text-cream-dim uppercase">
            Rated 5.0 · Cosham, Portsmouth
          </span>
        </div>

        <h1 className="font-bebas text-[clamp(56px,9vw,116px)] leading-[.9] tracking-[.01em]">
          SHARP CUTS.
          <br />
          <span className="text-gold-light">TURKISH</span> CRAFT.
        </h1>

        <p className="mt-6 mb-2 max-w-[540px] font-cormorant text-[clamp(20px,2.6vw,28px)] text-cream-soft italic">
          A proper barber&apos;s chair on Cosham High Street — precision fades, hot-towel shaves
          and beard sculpting, done right every time.
        </p>

        <div className="mt-[34px] flex flex-wrap gap-3.5">
          <a
            href="#book"
            className="rounded-sm bg-gold px-[30px] py-4 text-[13px] font-bold tracking-[.12em] text-ink uppercase hover:bg-gold-lighter"
          >
            Book an Appointment
          </a>
          <a
            href="#services"
            className="rounded-sm border border-gold/50 px-[30px] py-4 text-[13px] font-bold tracking-[.12em] text-cream uppercase hover:bg-gold/12"
          >
            View Services
          </a>
        </div>

        <div className="mt-[46px] flex flex-wrap gap-[34px]">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-bebas text-[34px] leading-none text-gold-light">{s.value}</div>
              <div className="text-[11px] tracking-[.16em] text-brown-light uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
