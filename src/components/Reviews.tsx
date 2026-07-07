import SectionHeading from "./SectionHeading";
import { reviews } from "@/lib/data";

export default function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-[76px] px-7 py-24">
      <div className="mb-11 flex flex-wrap items-end justify-between gap-5">
        <SectionHeading kicker="Word on the High Street" title="5-Star Reviews" />
        <div className="flex items-center gap-3.5">
          <span className="font-bebas text-[52px] leading-none text-gold-light">5.0</span>
          <div>
            <div className="text-base tracking-[.1em] text-gold-lighter">★★★★★</div>
            <div className="text-xs tracking-[.06em] text-brown">Rated by 1,000+ locals</div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[18px]">
        {reviews.map((r) => (
          <div
            key={r.name}
            className="flex flex-col gap-3.5 rounded-md border border-gold/16 bg-ink-3 px-6 py-[26px]"
          >
            <span className="text-[15px] tracking-[.1em] text-gold-lighter">★★★★★</span>
            <p className="font-cormorant text-xl leading-[1.45] text-cream-quote italic">
              &ldquo;{r.quote}&rdquo;
            </p>
            <div className="mt-auto flex items-center gap-3">
              <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-ink-5 font-bebas text-base text-gold-light">
                {r.initial}
              </span>
              <span className="text-sm font-semibold">
                {r.name}
                <span className="block text-xs font-normal text-brown">{r.meta}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
