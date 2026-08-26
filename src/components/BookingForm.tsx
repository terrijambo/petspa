"use client";

import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Bath,
  Check,
  Copy,
  Phone,
  Scissors,
  Sparkles,
} from "lucide-react";
import { BUSINESS, BOOKING_SERVICES, COAT_TYPES, TIME_WINDOWS } from "@/lib/site";

const FLAGS = [
  { id: "first", label: "First groom" },
  { id: "senior", label: "Senior dog" },
  { id: "nervous", label: "Nervous about grooming" },
  { id: "matted", label: "Coat is matted" },
] as const;

const ICONS = { scissors: Scissors, bath: Bath, sparkles: Sparkles } as const;

/**
 * An appointment *request*, not a booking — the salon confirms everything by
 * phone, which is how they actually work ("by appointment only").
 *
 * There is no backend and no published email address for the business, so on
 * submit the form assembles the request into a message the owner can read out
 * or paste, rather than posting it somewhere it would be silently lost. If a
 * real inbox or form endpoint is added later, `BUSINESS.email` is the only
 * thing that needs to change — see CLIENT-QUESTIONS.md.
 */
export function BookingForm() {
  type ServiceId = (typeof BOOKING_SERVICES)[number]["id"];
  const [service, setService] = useState<ServiceId>(BOOKING_SERVICES[0].id);
  const [flags, setFlags] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [data, setData] = useState<Record<string, string>>({});

  const toggleFlag = (id: string) =>
    setFlags((v) => (v.includes(id) ? v.filter((f) => f !== id) : [...v, id]));

  const summary = useMemo(() => {
    const svc = BOOKING_SERVICES.find((s) => s.id === service);
    const lines = [
      `Appointment request — ${svc?.name ?? ""}`,
      "",
      `Owner:    ${data.owner || "—"}`,
      `Phone:    ${data.phone || "—"}`,
      data.email ? `Email:    ${data.email}` : "",
      "",
      `Dog:      ${data.pet || "—"}`,
      `Breed:    ${data.breed || "—"}`,
      `Coat:     ${data.coat || "—"}`,
      "",
      `Preferred: ${data.date || "—"}${data.window ? ` · ${data.window}` : ""}`,
      flags.length ? `Notes:    ${flags.map((f) => FLAGS.find((x) => x.id === f)?.label).join(", ")}` : "",
      data.notes ? `\n${data.notes}` : "",
    ];
    return lines.filter((l) => l !== "").join("\n");
  }, [service, data, flags]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setData(Object.fromEntries([...fd.entries()].map(([k, v]) => [k, String(v)])));
    setSent(true);
    requestAnimationFrame(() =>
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  if (sent) {
    return (
      <div
        ref={formRef as unknown as React.RefObject<HTMLDivElement>}
        className="rounded-3xl bg-white p-8 shadow-lift ring-1 ring-plum-ink/5 sm:p-10"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-plum-mist px-3.5 py-1.5 text-[0.62rem] font-bold tracking-[0.16em] uppercase text-plum">
          <Check size={13} strokeWidth={3} />
          Ready to send
        </span>

        <h2 className="mt-6 font-display text-[clamp(1.7rem,3.4vw,2.4rem)] leading-tight tracking-tight">
          One call and you&rsquo;re booked.
        </h2>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft text-pretty">
          The salon books by phone, so nothing is reserved until you speak to
          them. Here are your details — call and read them out, or copy them
          across.
        </p>

        <pre className="mt-7 overflow-x-auto rounded-2xl bg-sand p-5 font-sans text-[0.82rem] leading-relaxed whitespace-pre-wrap text-ink">
          {summary}
        </pre>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2.5 rounded-full bg-plum px-6 py-3.5 text-sm font-bold tracking-wide text-cream transition hover:bg-plum-deep"
          >
            <Phone size={15} strokeWidth={2.5} />
            Call {BUSINESS.phone}
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2.5 rounded-full border border-plum/25 px-6 py-3.5 text-sm font-bold tracking-wide text-plum transition hover:border-plum"
          >
            {copied ? <Check size={15} strokeWidth={2.6} /> : <Copy size={15} />}
            {copied ? "Copied" : "Copy details"}
          </button>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="inline-flex items-center px-3 py-3.5 text-sm font-medium text-ink-soft underline underline-offset-4 transition hover:text-plum"
          >
            Edit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      className="rounded-3xl bg-white p-6 shadow-lift ring-1 ring-plum-ink/5 sm:p-9"
    >
      <p className="text-[0.62rem] font-bold tracking-[0.19em] uppercase text-plum-soft">
        New request
      </p>
      <h2 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.1rem)] tracking-tight">
        Appointment details
      </h2>

      {/* ------------------------------------------------------- service */}
      <fieldset className="mt-7">
        <legend className="sr-only">Which service?</legend>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {BOOKING_SERVICES.map((s) => {
            const Icon = ICONS[s.icon];
            const on = service === s.id;
            return (
              <label
                key={s.id}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${
                  on
                    ? "border-plum bg-plum text-cream"
                    : "border-plum-ink/10 bg-cream hover:border-plum/40"
                }`}
              >
                <input
                  type="radio"
                  name="service"
                  value={s.name}
                  checked={on}
                  onChange={() => setService(s.id)}
                  className="sr-only"
                />
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${
                    on ? "bg-cream/15 text-cream" : "bg-plum-mist text-plum"
                  }`}
                >
                  <Icon size={17} strokeWidth={2} />
                </span>
                <span className="leading-tight">
                  <span className="block text-[0.86rem] font-bold">{s.name}</span>
                  <span className={`block text-[0.7rem] ${on ? "text-cream/65" : "text-ink-soft"}`}>
                    {s.blurb}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* --------------------------------------------------------- owner */}
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        <Field label="Your name" name="owner" required autoComplete="name" />
        <Field label="Phone" name="phone" type="tel" required autoComplete="tel" placeholder="(802) 555-0123" />
        <Field label="Email" name="email" type="email" autoComplete="email" optional />
      </div>

      {/* ----------------------------------------------------------- dog */}
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Field label="Dog's name" name="pet" required />
        <Field label="Breed / size" name="breed" placeholder="Goldendoodle, 55 lb" />
        <Select label="Coat" name="coat" options={COAT_TYPES} />
      </div>

      {/* ---------------------------------------------------------- when */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Preferred date" name="date" type="date" />
        <Select label="Preferred time" name="window" options={TIME_WINDOWS} />
      </div>

      {/* --------------------------------------------------------- flags */}
      <fieldset className="mt-6">
        <legend className="mb-2.5 block text-[0.68rem] font-bold tracking-[0.14em] uppercase text-ink-soft">
          Anything we should know?
        </legend>
        <div className="flex flex-wrap gap-2">
          {FLAGS.map((f) => {
            const on = flags.includes(f.id);
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => toggleFlag(f.id)}
                aria-pressed={on}
                className={`rounded-full border px-4 py-2 text-[0.78rem] font-medium transition ${
                  on
                    ? "border-gold-deep bg-gold-deep text-cream"
                    : "border-plum-ink/15 text-ink-soft hover:border-plum hover:text-plum"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6">
        <label
          htmlFor="notes"
          className="mb-1.5 block text-[0.68rem] font-bold tracking-[0.14em] uppercase text-ink-soft"
        >
          Care notes <span className="font-medium normal-case opacity-60">— optional</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Allergies, the cut you have in mind, how they feel about the dryer…"
          className="w-full resize-y rounded-2xl border border-plum-ink/12 bg-cream px-4 py-3 text-sm outline-none transition placeholder:text-ink-soft/50 focus:border-plum focus:ring-2 focus:ring-plum/15"
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="group inline-flex items-center gap-2.5 rounded-full bg-plum px-7 py-4 text-sm font-bold tracking-wide text-cream transition hover:bg-plum-deep"
        >
          Review request
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </button>
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex items-center gap-2.5 rounded-full border border-plum/25 px-6 py-4 text-sm font-bold tracking-wide text-plum transition hover:border-plum"
        >
          <Phone size={15} strokeWidth={2.4} />
          Call instead
        </a>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-ink-soft text-pretty">
        Nothing is reserved until the salon confirms it with you by phone.
      </p>
    </form>
  );
}

/* --------------------------------------------------------------- fields --- */

function Field({
  label,
  name,
  type = "text",
  required,
  optional,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  optional?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-[0.68rem] font-bold tracking-[0.14em] uppercase text-ink-soft"
      >
        {label}
        {optional && <span className="font-medium normal-case opacity-60"> — optional</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-plum-ink/12 bg-cream px-4 py-3 text-sm outline-none transition placeholder:text-ink-soft/50 focus:border-plum focus:ring-2 focus:ring-plum/15"
      />
    </div>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: readonly string[];
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-[0.68rem] font-bold tracking-[0.14em] uppercase text-ink-soft"
      >
        {label}
      </label>
      <select
        id={name}
        name={name}
        defaultValue=""
        className="w-full rounded-xl border border-plum-ink/12 bg-cream px-4 py-3 text-sm outline-none transition focus:border-plum focus:ring-2 focus:ring-plum/15"
      >
        <option value="">Not sure</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
