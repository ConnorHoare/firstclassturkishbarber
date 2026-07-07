export default function SectionHeading({
  kicker,
  title,
  size = "lg",
}: {
  kicker: string;
  title: string;
  size?: "lg" | "sm";
}) {
  return (
    <div>
      <div className="mb-3 text-xs font-bold tracking-[.34em] text-gold uppercase">{kicker}</div>
      <h2
        className={
          "font-bebas leading-[.92] " +
          (size === "lg" ? "text-[clamp(42px,6vw,74px)]" : "text-[clamp(38px,5vw,62px)]")
        }
      >
        {title}
      </h2>
    </div>
  );
}
