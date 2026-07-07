import SectionHeading from "./SectionHeading";

const hours = [
  { day: "Monday – Friday", time: "9:00 – 19:00" },
  { day: "Saturday", time: "8:00 – 18:00" },
  { day: "Sunday", time: "10:00 – 16:00" },
];

export default function Visit() {
  return (
    <section id="visit" className="scroll-mt-[76px] border-t border-gold/16 bg-ink-2 px-7 py-24">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-11">
        <div>
          <div className="mb-[26px]">
            <SectionHeading kicker="Find Us" title="Visit the Shop" size="sm" />
          </div>
          <div className="flex flex-col gap-[22px]">
            <div>
              <div className="mb-[5px] text-[11px] tracking-[.16em] text-brown uppercase">
                Address
              </div>
              <div className="text-[17px] leading-relaxed">
                61 High Street, Cosham
                <br />
                Portsmouth, PO6 3AX
              </div>
            </div>
            <div>
              <div className="mb-[5px] text-[11px] tracking-[.16em] text-brown uppercase">
                Call / Text
              </div>
              <a href="tel:+442392376731" className="text-[17px]">
                023 9237 6731
              </a>
            </div>
            <div>
              <div className="mb-2 text-[11px] tracking-[.16em] text-brown uppercase">
                Opening Hours
              </div>
              <div className="flex max-w-[320px] flex-col gap-[7px] text-[15px]">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between">
                    <span>{h.day}</span>
                    <span className="text-gold-light">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <a
              href="#book"
              className="inline-block self-start rounded-sm bg-gold px-7 py-[15px] text-[13px] font-bold tracking-[.12em] text-ink uppercase hover:bg-gold-lighter"
            >
              Book Your Chair
            </a>
          </div>
        </div>

        <div className="relative min-h-[380px] overflow-hidden rounded-md border border-gold/20">
          <iframe
            title="Map to First Class Turkish Barber, 61 High St, Cosham, Portsmouth PO6 3AX"
            src="https://www.google.com/maps?q=First+Class+Turkish+Barber,+61+High+St,+Cosham,+Portsmouth+PO6+3AX&output=embed"
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
