import SectionHeading from "./SectionHeading";
import { menu } from "@/lib/data";

type MenuItem = { name: string; suffix?: string; note: string; price: number };

function MenuGroup({ title, items }: { title: string; items: MenuItem[] }) {
  return (
    <div>
      <div className="mb-[22px] flex items-center gap-3.5">
        <span className="font-bebas text-[26px] tracking-[.04em] text-gold-light">{title}</span>
        <span className="h-px flex-1 bg-gold/25" />
      </div>
      <div className="flex flex-col gap-5">
        {items.map((item) => (
          <div key={item.name} className="flex items-baseline gap-2.5">
            <span className="text-[17px] font-semibold">
              {item.name}{" "}
              {item.suffix && <span className="text-xs text-brown">{item.suffix}</span>}
              <span className="block text-[13px] font-normal text-brown">{item.note}</span>
            </span>
            <span className="-translate-y-1 flex-1 border-b border-dotted border-gold/30" />
            <span className="font-bebas text-2xl text-gold-light">£{item.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="scroll-mt-[76px] px-7 py-24">
      <div className="mb-[52px] flex flex-wrap items-end justify-between gap-6">
        <SectionHeading kicker="The Menu" title="Cuts, Shaves & Beards" />
        <p className="max-w-[340px] font-cormorant text-xl text-cream-dimmer italic">
          Every service includes a consultation, a clean neck-shave finish and a bit of proper
          conversation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-14 gap-y-10 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
        <MenuGroup title="Haircuts" items={menu.Haircuts} />
        <div className="flex flex-col gap-[34px]">
          <MenuGroup title="Beard & Shave" items={menu["Beard & Shave"]} />
          <MenuGroup title="Combos & Extras" items={menu["Combos & Extras"]} />
        </div>
      </div>

      <div className="mt-14 text-center">
        <a
          href="#book"
          className="inline-block rounded-sm bg-gold px-[34px] py-4 text-[13px] font-bold tracking-[.12em] text-ink uppercase hover:bg-gold-lighter"
        >
          Book Your Service →
        </a>
      </div>
    </section>
  );
}
