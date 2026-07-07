import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { team } from "@/lib/data";

export default function Team() {
  return (
    <section id="team" className="scroll-mt-[76px] border-t border-gold/16 bg-ink-2 px-7 py-24">
      <div className="mb-12 text-center">
        <SectionHeading kicker="The Chairs" title="Meet the Barbers" />
      </div>
      <div className="mx-auto grid max-w-[1000px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[22px]">
        {team.map((t) => (
          <div key={t.name} className="text-center">
            <div className="relative mb-4 aspect-square overflow-hidden rounded border border-gold/16 bg-[#241d16]">
              <Image
                src={t.img}
                alt={t.name}
                fill
                loading="lazy"
                sizes="(min-width: 1000px) 235px, 45vw"
                className="object-cover object-[center_28%]"
              />
            </div>
            <div className="font-bebas text-[28px] tracking-[.03em]">{t.name}</div>
            <div className="mb-1.5 text-xs font-semibold tracking-[.1em] text-gold uppercase">
              {t.role}
            </div>
            <div className="text-[13px] leading-relaxed text-cream-dimmer">{t.bio}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
