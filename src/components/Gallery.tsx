import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { gallery } from "@/lib/data";

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-[76px] px-7 py-24">
      <div className="mb-11">
        <SectionHeading kicker="The Work" title="Gallery of Cuts" />
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3.5">
        {gallery.map((g) => (
          <div
            key={g.label}
            className="relative aspect-[4/5] overflow-hidden rounded border border-gold/14 bg-[#241d16]"
          >
            <Image
              src={g.img}
              alt={g.label}
              fill
              loading="lazy"
              sizes="(min-width: 1280px) 280px, (min-width: 640px) 33vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(23,19,15,.92))]" />
            <span className="absolute right-3.5 bottom-3 left-3.5 font-bebas text-[22px] tracking-[.03em] text-cream">
              {g.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
