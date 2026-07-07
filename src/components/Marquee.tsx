const items = [
  "SKIN FADES",
  "HOT TOWEL SHAVES",
  "BEARD SCULPTING",
  "KIDS CUTS",
  "WALK-INS WELCOME",
];

export default function Marquee() {
  const track = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-ink bg-gold text-ink whitespace-nowrap">
      <div className="inline-block animate-marquee py-[11px] font-bebas text-xl tracking-[.12em]">
        {track.map((label, i) => (
          <span key={i} className="px-[26px]">
            {label}
            {i < track.length - 1 ? " ✦" : ""}
          </span>
        ))}
      </div>
    </div>
  );
}
