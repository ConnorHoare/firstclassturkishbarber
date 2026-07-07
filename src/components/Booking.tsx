"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";
import { services, barbers, allSlots } from "@/lib/data";

const DOWS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const STEP_LABELS = ["Service", "Barber", "Date & Time", "Details"];

const PILL = "flex items-center justify-between gap-2.5 rounded text-left px-[15px] py-3.5 transition-colors";
const PILL_ON = "bg-gold/14 border border-gold";
const PILL_OFF = "bg-ink border border-gold/20";

function todayIso(offset: number) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return {
    iso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
    dow: DOWS[d.getDay()],
    dom: String(d.getDate()),
    mon: MONTHS[d.getMonth()],
  };
}

export default function Booking() {
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [barberId, setBarberId] = useState("any");
  const [dateIso, setDateIso] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [ref, setRef] = useState("");

  const svc = services.find((s) => s.id === serviceId) ?? null;
  const brb = barbers.find((b) => b.id === barberId) ?? barbers[0];

  const days = Array.from({ length: 14 }, (_, i) => todayIso(i));
  const dayIdx = dateIso ? days.findIndex((d) => d.iso === dateIso) : -1;

  const canNext =
    step === 1 ? !!serviceId :
    step === 2 ? true :
    step === 3 ? !!(dateIso && time) :
    !!(name.trim() && phone.trim());

  function next() {
    if (!canNext) return;
    if (step < 4) setStep(step + 1);
    else {
      setRef("FC-" + Math.floor(1000 + Math.random() * 9000));
      setSubmitted(true);
    }
  }
  function back() {
    if (step > 1) setStep(step - 1);
  }
  function reset() {
    setStep(1);
    setServiceId(null);
    setBarberId("any");
    setDateIso(null);
    setTime(null);
    setName("");
    setPhone("");
    setNotes("");
    setSubmitted(false);
    setRef("");
  }

  let sumWhen = "—";
  if (dateIso) {
    const d = new Date(dateIso + "T00:00");
    const dn = DOWS[d.getDay()];
    const dow = dn[0] + dn.slice(1).toLowerCase();
    sumWhen = `${dow} ${d.getDate()} ${MONTHS[d.getMonth()]}` + (time ? ` · ${time}` : "");
  }
  const sumService = svc ? svc.name : "Not selected";
  const sumBarber = brb.name;
  const sumPrice = svc ? `£${svc.price}` : "—";
  const setColor = (v: boolean) => (v ? "text-cream" : "text-brown-darker italic font-normal");

  return (
    <section
      id="book"
      className="scroll-mt-[60px] border-y border-gold/16 bg-ink-2 px-7 py-[90px]"
    >
      <div className="mb-[46px] text-center">
        <SectionHeading kicker="Reserve Your Chair" title="Book an Appointment" />
      </div>

      <div className="mx-auto max-w-[1080px] overflow-hidden rounded-md border border-gold/20 bg-ink-3">
        {submitted ? (
          <div className="animate-fade-up px-8 py-16 text-center">
            <div className="mx-auto mb-6 flex h-[74px] w-[74px] items-center justify-center rounded-full bg-gold text-[38px] text-ink">
              ✓
            </div>
            <h3 className="font-bebas text-[46px] tracking-[.02em]">You&apos;re Booked In</h3>
            <p className="mb-[30px] font-cormorant text-xl text-cream-dim italic">
              See you soon at 61 High Street — booking ref{" "}
              <span className="font-barlow text-gold-lighter not-italic">{ref}</span>
            </p>
            <div className="mx-auto flex max-w-[420px] flex-col gap-3.5 rounded border border-gold/20 bg-ink px-[26px] py-6 text-left">
              <Row label="Service" value={sumService} />
              <Row label="Barber" value={sumBarber} />
              <Row label="When" value={sumWhen} />
              <Row label="Name" value={name} />
              <div className="h-px bg-gold/20" />
              <div className="flex items-center justify-between">
                <span className="text-brown">Pay in shop</span>
                <span className="font-bebas text-[30px] text-gold-light">{sumPrice}</span>
              </div>
            </div>
            <p className="mt-6 text-[13px] text-brown">
              A text confirmation would be sent to your phone. Need to change it? Call 023 9237
              6731.
            </p>
            <button
              onClick={reset}
              className="mt-[26px] cursor-pointer rounded-sm border border-gold/50 px-[26px] py-3 text-xs font-bold tracking-[.12em] text-cream uppercase"
            >
              Make Another Booking
            </button>
          </div>
        ) : (
          <div>
            <div className="flex border-b border-gold/18">
              {STEP_LABELS.map((label, i) => {
                const n = i + 1;
                const active = step === n;
                const done = step > n;
                return (
                  <button
                    key={label}
                    onClick={done ? () => setStep(n) : undefined}
                    className={
                      "flex flex-1 items-center justify-center gap-2.5 border-b-2 px-2 py-4 " +
                      (active ? "border-gold text-cream" : done ? "cursor-pointer border-transparent text-cream-dim" : "border-transparent text-brown-darker")
                    }
                  >
                    <span
                      className={
                        "flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold " +
                        (active || done ? "bg-gold text-ink" : "bg-ink-5 text-brown")
                      }
                    >
                      {String(n).padStart(2, "0")}
                    </span>
                    <span className="text-xs font-semibold tracking-[.14em] uppercase">{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_320px]">
              <div className="min-h-[380px] px-[34px] pt-[34px] pb-[30px]">
                {step === 1 && (
                  <div className="animate-fade-up">
                    <h3 className="mb-1 font-bebas text-3xl tracking-[.03em]">Choose your service</h3>
                    <p className="mb-[22px] text-sm text-brown">
                      Pick what you&apos;re after — you can add extras in the shop.
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {services.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => setServiceId(s.id)}
                          className={PILL + " " + (serviceId === s.id ? PILL_ON : PILL_OFF)}
                        >
                          <span className="flex flex-col text-left">
                            <span className="text-[15px] font-semibold">{s.name}</span>
                            <span className="text-xs text-brown">{s.dur}</span>
                          </span>
                          <span className="font-bebas text-[23px] text-gold-light">£{s.price}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="animate-fade-up">
                    <h3 className="mb-1 font-bebas text-3xl tracking-[.03em]">Choose your barber</h3>
                    <p className="mb-[22px] text-sm text-brown">
                      Got a favourite? Or let us match you with whoever&apos;s free.
                    </p>
                    <div className="flex flex-col gap-3">
                      {barbers.map((b) => {
                        const sel = barberId === b.id;
                        return (
                          <button
                            key={b.id}
                            onClick={() => setBarberId(b.id)}
                            className={PILL + " " + (sel ? PILL_ON : PILL_OFF)}
                          >
                            <span className="flex h-[46px] w-[46px] flex-none items-center justify-center rounded-full bg-ink-5 bg-[repeating-linear-gradient(120deg,rgba(200,162,77,.14)_0_2px,transparent_2px_8px)] font-bebas text-lg text-gold-light">
                              {b.initial}
                            </span>
                            <span className="flex flex-1 flex-col text-left">
                              <span className="text-[15px] font-semibold">{b.name}</span>
                              <span className="text-xs text-brown">{b.role}</span>
                            </span>
                            <span className={"flex-none text-lg text-gold " + (sel ? "" : "opacity-0")}>✓</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="animate-fade-up">
                    <h3 className="mb-1 font-bebas text-3xl tracking-[.03em]">Pick a date &amp; time</h3>
                    <p className="mb-[18px] text-sm text-brown">Live availability for the next two weeks.</p>
                    <div className="mb-[22px] flex gap-2.5 overflow-x-auto pb-2.5">
                      {days.map((d) => {
                        const sel = dateIso === d.iso;
                        return (
                          <button
                            key={d.iso}
                            onClick={() => {
                              setDateIso(d.iso);
                              setTime(null);
                            }}
                            className={
                              "flex w-[62px] flex-none flex-col items-center gap-[3px] rounded py-2.5 " +
                              (sel ? "bg-gold text-ink border border-gold" : "bg-ink text-cream border border-gold/20")
                            }
                          >
                            <span className="text-[10px] tracking-[.14em] text-brown">{d.dow}</span>
                            <span className="font-bebas text-2xl leading-none">{d.dom}</span>
                            <span className="text-[10px] tracking-[.1em] text-brown">{d.mon}</span>
                          </button>
                        );
                      })}
                    </div>

                    {dateIso ? (
                      <div>
                        <div className="mb-3 text-xs tracking-[.16em] text-brown uppercase">
                          Available times
                        </div>
                        <div className="grid grid-cols-[repeat(auto-fill,minmax(78px,1fr))] gap-2.5">
                          {allSlots.map((t, si) => {
                            const avail = ((dayIdx * 7 + si * 3) % 5) !== 0;
                            const sel = time === t;
                            return (
                              <button
                                key={t}
                                disabled={!avail}
                                onClick={avail ? () => setTime(t) : undefined}
                                className={
                                  "rounded py-2.5 text-center text-sm font-semibold border " +
                                  (!avail
                                    ? "bg-ink-4 text-brown-darker border-gold/8 line-through cursor-not-allowed"
                                    : sel
                                      ? "bg-gold text-ink border-gold cursor-pointer"
                                      : "bg-ink text-cream border-gold/22 cursor-pointer")
                                }
                              >
                                {t}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <p className="mt-1.5 font-cormorant text-lg text-brown italic">
                        Select a day above to see open slots.
                      </p>
                    )}
                  </div>
                )}

                {step === 4 && (
                  <div className="animate-fade-up">
                    <h3 className="mb-1 font-bebas text-3xl tracking-[.03em]">Your details</h3>
                    <p className="mb-[22px] text-sm text-brown">
                      We&apos;ll send a confirmation and a reminder.
                    </p>
                    <div className="flex max-w-[440px] flex-col gap-4">
                      <Field label="Full name">
                        <input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. James Carter"
                          className="rounded border border-gold/28 bg-ink px-3.5 py-3 text-[15px] text-cream normal-case"
                        />
                      </Field>
                      <Field label="Mobile number">
                        <input
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="07…"
                          className="rounded border border-gold/28 bg-ink px-3.5 py-3 text-[15px] text-cream normal-case"
                        />
                      </Field>
                      <Field label={<>Notes for your barber <span className="text-[10px] normal-case opacity-60">(optional)</span></>}>
                        <textarea
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          rows={2}
                          placeholder="e.g. number 2 on the sides, scissor on top"
                          className="resize-y rounded border border-gold/28 bg-ink px-3.5 py-3 text-[15px] text-cream normal-case"
                        />
                      </Field>
                    </div>
                  </div>
                )}

                <div className="mt-[30px] flex items-center justify-between border-t border-gold/15 pt-[22px]">
                  <button
                    onClick={back}
                    className={
                      "rounded-sm border border-gold/30 px-5 py-3 text-[13px] font-semibold tracking-[.08em] text-cream-dim cursor-pointer " +
                      (step === 1 ? "invisible" : "")
                    }
                  >
                    ← Back
                  </button>
                  <button
                    onClick={next}
                    className={
                      "rounded-sm px-[30px] py-3.5 text-[13px] font-bold tracking-[.12em] uppercase " +
                      (canNext ? "bg-gold text-ink cursor-pointer" : "bg-ink-5 text-brown-darker cursor-not-allowed")
                    }
                  >
                    {step < 4 ? "Continue →" : "Confirm Booking"}
                  </button>
                </div>
              </div>

              <aside className="flex flex-col border-t border-gold/18 bg-ink-4 px-[26px] py-[30px] md:border-t-0 md:border-l">
                <div className="mb-5 font-bebas text-[22px] tracking-[.04em] text-gold-light">
                  Your Booking
                </div>
                <div className="flex flex-1 flex-col gap-4">
                  <Summary label="Service" value={sumService} className={setColor(!!svc)} />
                  <Summary label="Barber" value={sumBarber} className={setColor(true)} />
                  <Summary label="When" value={sumWhen} className={setColor(!!dateIso)} />
                </div>
                <div className="mt-[18px] flex items-center justify-between border-t border-gold/20 pt-4">
                  <span className="text-xs tracking-[.14em] text-brown uppercase">Total</span>
                  <span className="font-bebas text-[32px] text-gold-light">{sumPrice}</span>
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-brown-dark">
                  No deposit needed — pay in the shop by card or cash.
                </p>
              </aside>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Field({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-xs tracking-[.12em] text-brown uppercase">
      {label}
      {children}
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-brown">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

function Summary({ label, value, className }: { label: string; value: string; className: string }) {
  return (
    <div>
      <div className="mb-[3px] text-[11px] tracking-[.14em] text-brown uppercase">{label}</div>
      <div className={"font-semibold " + className}>{value}</div>
    </div>
  );
}
