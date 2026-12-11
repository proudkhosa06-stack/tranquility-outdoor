import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, MapPin, Menu, MessageCircle, Phone, Star, X } from "lucide-react";
import {
  FIRE,
  MAPS,
  OCCASIONS,
  PARTIES,
  PLACE,
  PLATES,
  SERVICES,
  TIMES,
  VOICES,
  WAYS,
  functionMessage,
  tableMessage,
  whatsappLink,
  type FireItem,
  type OccasionId,
  type ServiceId,
} from "@/lib/place";

const NAV = [
  { href: "#table", label: "The table" },
  { href: "#catering", label: "Catering" },
  { href: "#reserve", label: "Book" },
  { href: "#visit", label: "Visit" },
];

function todayIso() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export function HomePage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-sand text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-sand"
      >
        Skip to content
      </a>
      <Header open={open} setOpen={setOpen} />
      <main id="content" className="pb-16 lg:pb-0">
        <Hero />
        <Ways />
        <Plates />
        <Catering />
        <Reserve />
        <Voices />
        <Visit />
      </main>
      <Footer />
      <Dock />
    </div>
  );
}

function Header({ open, setOpen }: { open: boolean; setOpen: (next: boolean) => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-sand/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <a href="#content" className="nav-link group flex items-baseline gap-3">
          <span className="font-display text-xl tracking-tight">Tranquility</span>
          <span className="hidden text-xs tracking-widest text-stone uppercase sm:inline">
            Malamulele
          </span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="nav-link text-sm text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`tel:+${PLACE.phoneE164}`} className="btn btn-line hidden sm:inline-flex">
            <Phone className="size-4" aria-hidden />
            {PLACE.phoneDisplay}
          </a>
          <a
            href={whatsappLink("Avuxeni Tranquility. I would like to talk about a table or a function.")}
            className="btn btn-ink hidden sm:inline-flex"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <button
            type="button"
            className="btn btn-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-line bg-sand px-5 py-4 lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link flex h-12 items-center border-b border-line text-lg"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section className="grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12">
      <div className="order-2 flex flex-col justify-between px-5 py-12 lg:order-1 lg:col-span-5 lg:px-10 lg:py-16">
        <div className="mx-auto flex w-full max-w-xl flex-col lg:mx-0">
          <p className="text-xs tracking-widest text-clay uppercase">Avuxeni · Rixile Street</p>
          <h1 className="mt-4 font-display text-5xl leading-none text-ink md:text-6xl">
            A table in the open air.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink">
            African food, fish, and the grill. Eaten outside, taken home, or cooked for the
            gathering — from one kitchen in Malamulele.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#reserve" className="btn btn-ink">
              Hold a table
            </a>
            <a href="#catering" className="btn btn-line">
              Plan a function
            </a>
          </div>
        </div>
        <dl className="mx-auto mt-12 flex w-full max-w-xl flex-wrap gap-x-8 gap-y-5 border-t border-line pt-6 lg:mx-0">
          <div>
            <dt className="text-xs tracking-widest text-stone uppercase">Guests</dt>
            <dd className="mt-1 font-display text-3xl tabular-nums">{PLACE.rating}</dd>
            <dd className="text-sm text-stone">{PLACE.reviews} reviews</dd>
          </div>
          <div>
            <dt className="text-xs tracking-widest text-stone uppercase">A plate</dt>
            <dd className="mt-1 font-display text-3xl">{PLACE.priceUsual}</dd>
            <dd className="text-sm text-stone">most visits</dd>
          </div>
          <div>
            <dt className="text-xs tracking-widest text-stone uppercase">Access</dt>
            <dd className="mt-1 font-display text-3xl">Reachable</dd>
            <dd className="text-sm text-stone">by wheelchair</dd>
          </div>
        </dl>
      </div>
      <div className="order-1 min-h-[52vh] lg:order-2 lg:col-span-7">
        <img
          src="/photos/shade.jpg"
          alt="Outdoor tables under a deep tree canopy in late afternoon light"
          width={1792}
          height={1008}
          className="h-full min-h-[52vh] w-full object-cover"
        />
      </div>
    </section>
  );
}

function Ways() {
  return (
    <section className="border-t border-line bg-foam">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 md:grid-cols-4 md:py-20">
        {WAYS.map((way, index) => (
          <article key={way.title}>
            <p className="font-display text-sm text-clay tabular-nums">0{index + 1}</p>
            <h2 className="mt-3 font-display text-2xl">{way.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-stone">{way.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Plates() {
  return (
    <section id="table" className="bg-sand">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="text-xs tracking-widest text-clay uppercase">The table</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">What people order by name.</h2>
          <p className="mt-5 text-lg leading-relaxed">
            The board changes with the day. These three are the ones guests write down. African
            plates sit beside them — pap, stew, and whatever the kitchen has on. Ask before you
            come; we would rather tell you than print a price we cannot keep.
          </p>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {PLATES.map((plate) => (
            <article key={plate.name} className="flex flex-col">
              <img
                src={plate.image}
                alt={plate.alt}
                width={1728}
                height={1152}
                className="mt-5 aspect-3/2 w-full object-cover"
              />
              <p className="mt-5 text-xs tracking-widest text-clay uppercase">{plate.kicker}</p>
              <h3 className="mt-2 font-display text-3xl">{plate.name}</h3>
              <p className="mt-3 leading-relaxed text-stone">{plate.copy}</p>
            </article>
          ))}
        </div>
        <p className="mt-12 max-w-xl border-t border-line pt-6 text-sm leading-relaxed text-stone">
          Most plates land between {PLACE.priceUsual}. A fuller order, especially on delivery, runs
          toward {PLACE.priceFull}. Takeaway, delivery, and the outdoor tables — call{" "}
          <a className="text-ink underline" href={`tel:+${PLACE.phoneE164}`}>
            {PLACE.phoneDisplay}
          </a>{" "}
          for what the fire has today.
        </p>
      </div>
    </section>
  );
}

function Catering() {
  const [live, setLive] = useState(false);
  const [name, setName] = useState("");
  const [occasion, setOccasion] = useState<OccasionId>("wedding");
  const [service, setService] = useState<ServiceId>("travel");
  const [guests, setGuests] = useState(80);
  const [date, setDate] = useState("");
  const [fire, setFire] = useState<FireItem[]>(["Ribs", "Fish", "Pap & veg"]);
  const [note, setNote] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("tranquility-function");
      if (raw) {
        const saved = JSON.parse(raw) as Partial<{
          name: string;
          occasion: OccasionId;
          service: ServiceId;
          guests: number;
          date: string;
          fire: FireItem[];
          note: string;
        }>;
        if (saved.name) setName(saved.name);
        if (saved.occasion) setOccasion(saved.occasion);
        if (saved.service) setService(saved.service);
        if (typeof saved.guests === "number") setGuests(saved.guests);
        if (saved.date) setDate(saved.date);
        if (saved.fire) setFire(saved.fire);
        if (saved.note) setNote(saved.note);
      }
    } catch {
      /* ignore a bad draft */
    }
    setLive(true);
  }, []);

  useEffect(() => {
    if (!live) return;
    localStorage.setItem(
      "tranquility-function",
      JSON.stringify({ name, occasion, service, guests, date, fire, note }),
    );
  }, [live, name, occasion, service, guests, date, fire, note]);

  const message = useMemo(
    () => functionMessage({ name, occasion, service, guests, date, fire, note }),
    [name, occasion, service, guests, date, fire, note],
  );

  const occasionLabel = OCCASIONS.find((item) => item.id === occasion)?.label;
  const serviceLabel = SERVICES.find((item) => item.id === service)?.label;
  const ready = name.trim().length > 1 && date.length > 0;

  function toggleFire(item: FireItem) {
    setFire((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item],
    );
  }

  return (
    <section id="catering" className="border-t border-line bg-foam">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs tracking-widest text-clay uppercase">Catering</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Tell the kitchen about the day.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            No package menu with invented numbers. Build the brief — occasion, place, how many,
            what must be on the table — and send it on WhatsApp. Tranquility replies with a real
            quote.
          </p>
          <img
            src="/photos/catering.jpg"
            alt="Catering staff setting a long outdoor buffet under a stretch tent"
            width={1792}
            height={1008}
            className="mt-8 aspect-video w-full object-cover"
          />

          <fieldset className="mt-10">
            <legend className="text-xs tracking-widest text-stone uppercase">Occasion</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {OCCASIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="chip"
                  aria-pressed={occasion === item.id}
                  onClick={() => setOccasion(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-stone">
              {OCCASIONS.find((item) => item.id === occasion)?.line}
            </p>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-xs tracking-widest text-stone uppercase">How it is served</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {SERVICES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="chip h-auto flex-col items-start px-4 py-3 text-left"
                  aria-pressed={service === item.id}
                  onClick={() => setService(item.id)}
                >
                  <span className="block font-medium">{item.label}</span>
                  <span className="mt-1 block text-sm opacity-80">{item.line}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-8">
            <div className="flex items-end justify-between">
              <label htmlFor="guests" className="text-xs tracking-widest text-stone uppercase">
                Guests
              </label>
              <span className="font-display text-4xl tabular-nums">{guests}</span>
            </div>
            <input
              id="guests"
              type="range"
              min={20}
              max={400}
              step={10}
              value={guests}
              onChange={(event) => setGuests(Number(event.target.value))}
              className="mt-3"
            />
            <div className="mt-2 flex justify-between text-xs text-stone">
              <span>20</span>
              <span>400</span>
            </div>
          </div>

          <fieldset className="mt-8">
            <legend className="text-xs tracking-widest text-stone uppercase">Must be on the table</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {FIRE.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="chip"
                  aria-pressed={fire.includes(item)}
                  onClick={() => toggleFire(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs tracking-widest text-stone uppercase">Your name</span>
              <input
                className="field"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                placeholder="Who should we reply to"
              />
            </label>
            <label className="block">
              <span className="text-xs tracking-widest text-stone uppercase">Date</span>
              <input
                className="field"
                type="date"
                min={todayIso()}
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />
            </label>
          </div>
          <label className="mt-6 block">
            <span className="text-xs tracking-widest text-stone uppercase">Anything else</span>
            <textarea
              className="field min-h-24 py-3"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Venue, time, dietary needs, a quiet request"
            />
          </label>
        </div>

        <aside className="lg:col-span-5">
          <div className="border border-line bg-sand p-6 lg:sticky lg:top-24">
            <p className="text-xs tracking-widest text-clay uppercase">Kitchen ticket</p>
            <h3 className="mt-3 font-display text-3xl">{occasionLabel}</h3>
            <p className="mt-2 text-stone">
              {serviceLabel} · {guests} guests
            </p>
            <dl className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-stone">Date</dt>
                <dd className="text-right">
                  {date
                    ? new Date(date + "T12:00:00").toLocaleDateString("en-ZA", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "Still open"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-stone">From</dt>
                <dd>{name.trim() || "—"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-stone">On the table</dt>
                <dd className="max-w-[14rem] text-right">
                  {fire.length ? fire.join(" · ") : "Kitchen’s choice"}
                </dd>
              </div>
            </dl>
            {note.trim() ? (
              <p className="mt-4 text-sm leading-relaxed text-stone">{note.trim()}</p>
            ) : null}
            <a
              href={ready ? whatsappLink(message) : undefined}
              aria-disabled={!ready}
              target="_blank"
              rel="noreferrer"
              className={`btn btn-ink mt-8 w-full ${ready ? "" : "pointer-events-none opacity-40"}`}
            >
              <MessageCircle className="size-4" aria-hidden />
              Send on WhatsApp
            </a>
            <p className="mt-3 text-sm leading-relaxed text-stone">
              {ready
                ? "This opens WhatsApp with the brief. Nothing is booked until the kitchen replies."
                : name.trim().length > 1
                  ? "Add the date. The brief stays on this phone until you send it."
                  : date
                    ? "Add your name. The brief stays on this phone until you send it."
                    : "Add your name and a date. The brief stays on this phone until you send it."}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Reserve() {
  const [live, setLive] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState<string>("13:00");
  const [party, setParty] = useState<number>(2);
  const [note, setNote] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("tranquility-table");
      if (raw) {
        const saved = JSON.parse(raw) as Partial<{
          name: string;
          date: string;
          time: string;
          party: number;
          note: string;
        }>;
        if (saved.name) setName(saved.name);
        if (saved.date) setDate(saved.date);
        if (saved.time) setTime(saved.time);
        if (typeof saved.party === "number") setParty(saved.party);
        if (saved.note) setNote(saved.note);
      }
    } catch {
      /* ignore a bad draft */
    }
    setLive(true);
  }, []);

  useEffect(() => {
    if (!live) return;
    localStorage.setItem(
      "tranquility-table",
      JSON.stringify({ name, date, time, party, note }),
    );
  }, [live, name, date, time, party, note]);

  const message = tableMessage({ name, date, time, party, note });
  const ready = name.trim().length > 1 && date.length > 0;

  return (
    <section id="reserve" className="on-shade bg-shade text-sand">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <p className="text-xs tracking-widest text-clay uppercase">A table</p>
          <h2 className="mt-3 font-display text-4xl text-sand md:text-5xl">
            Hold a seat in the shade.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-sand/80">
            Lunch into the early evening. We do not publish a clock we cannot keep — for a crowd,
            a Sunday, or anything past a couple of plates, send the request and wait for a yes.
          </p>
          <img
            src="/photos/table.jpg"
            alt="An empty wooden table set for one under tree shade"
            width={1728}
            height={1152}
            className="mt-8 aspect-3/2 w-full object-cover"
          />
        </div>
        <form
          className="flex flex-col"
          onSubmit={(event) => {
            event.preventDefault();
            if (!ready) return;
            window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
          }}
        >
          <label className="block">
            <span className="text-xs tracking-widest text-sand/70 uppercase">Name</span>
            <input
              className="field"
              value={name}
              required
              autoComplete="name"
              onChange={(event) => setName(event.target.value)}
              placeholder="The name on the table"
            />
          </label>
          <label className="mt-6 block">
            <span className="text-xs tracking-widest text-sand/70 uppercase">Date</span>
            <input
              className="field"
              type="date"
              required
              min={todayIso()}
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </label>
          <fieldset className="mt-8">
            <legend className="text-xs tracking-widest text-sand/70 uppercase">Time</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {TIMES.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  className="chip tabular-nums"
                  aria-pressed={time === slot}
                  onClick={() => setTime(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-8">
            <legend className="text-xs tracking-widest text-sand/70 uppercase">Party</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {PARTIES.map((count) => (
                <button
                  key={count}
                  type="button"
                  className="chip min-w-12 tabular-nums"
                  aria-pressed={party === count}
                  onClick={() => setParty(count)}
                >
                  {count}
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-sand/70">
              More than twelve? Use the function brief — the kitchen plans those differently.
            </p>
          </fieldset>
          <label className="mt-6 block">
            <span className="text-xs tracking-widest text-sand/70 uppercase">Note</span>
            <textarea
              className="field min-h-24 py-3"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="A different time, a high chair, takeaway instead"
            />
          </label>
          <button type="submit" className="btn btn-sand mt-8" disabled={!ready}>
            <MessageCircle className="size-4" aria-hidden />
            Request on WhatsApp
          </button>
          <p className="mt-3 text-sm text-sand/70">
            Outdoor seating. A request, not a confirmation — Tranquility answers on{" "}
            {PLACE.phoneDisplay}.
          </p>
        </form>
      </div>
    </section>
  );
}

function Voices() {
  const [lead, ...rest] = VOICES;
  return (
    <section className="bg-sand">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-widest text-clay uppercase">In their words</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              {PLACE.rating} from {PLACE.reviews} reviews.
            </h2>
          </div>
          <div className="flex gap-1" aria-label="Rated 4.7 out of 5">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="size-4 fill-clay text-clay" aria-hidden />
            ))}
          </div>
        </div>
        <figure className="mt-12 max-w-3xl">
          <blockquote className="font-display text-3xl leading-snug md:text-4xl">
            “{lead.quote}”
          </blockquote>
          <figcaption className="mt-5 text-sm text-stone">
            {lead.name} · {lead.when}
          </figcaption>
        </figure>
        <div className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-3">
          {rest.map((voice) => (
            <figure key={voice.name}>
              <blockquote className="leading-relaxed">“{voice.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-stone">
                {voice.name} · {voice.when}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="border-t border-line bg-foam">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="text-xs tracking-widest text-clay uppercase">Visit</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Rixile Street.</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed">
            {PLACE.town}, {PLACE.code}. {PLACE.region}. Outdoor tables, takeaway, and delivery.
            The rooms are reachable if you use a wheelchair.
          </p>
          <address className="mt-8 not-italic">
            <p className="flex items-start gap-3">
              <MapPin className="mt-1 size-4 text-clay" aria-hidden />
              <span>
                {PLACE.street}
                <br />
                {PLACE.town}, {PLACE.code}
              </span>
            </p>
            <p className="mt-4 flex items-center gap-3">
              <Phone className="size-4 text-clay" aria-hidden />
              <a className="underline" href={`tel:+${PLACE.phoneE164}`}>
                {PLACE.phoneDisplay}
              </a>
            </p>
          </address>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={MAPS} className="btn btn-ink" target="_blank" rel="noreferrer">
              Directions
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a
              href={whatsappLink("Avuxeni Tranquility. Are you open for a table today?")}
              className="btn btn-line"
              target="_blank"
              rel="noreferrer"
            >
              Ask if the kitchen is on
            </a>
          </div>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-stone">
            Lunch through the early evening. Message first if you are travelling in, bringing a
            group, or need the kitchen on a Sunday.
          </p>
        </div>
        <div className="min-h-80 overflow-hidden border border-line bg-sand">
          <iframe
            title="Map of Rixile Street, Malamulele"
            src="https://maps.google.com/maps?q=Rixile%20Street%20Malamulele%200982&z=15&output=embed"
            className="h-full min-h-80 w-full border-0 grayscale"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink pb-24 text-sand lg:pb-0">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-2xl">Tranquility</p>
          <p className="mt-2 text-sm text-sand/70">
            {PLACE.legal}
            <br />
            {PLACE.street}, {PLACE.town}, {PLACE.code}
          </p>
        </div>
        <p className="text-sm text-sand/70">Outdoor restaurant & catering</p>
      </div>
    </footer>
  );
}

function Dock() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-sand/15 bg-shade text-sand lg:hidden"
    >
      <div className="grid grid-cols-3 pb-[env(safe-area-inset-bottom)]">
        <a href={`tel:+${PLACE.phoneE164}`} className="flex h-14 items-center justify-center gap-2 text-sm">
          <Phone className="size-4" aria-hidden />
          Call
        </a>
        <a href="#reserve" className="flex h-14 items-center justify-center text-sm">
          Book
        </a>
        <a
          href={whatsappLink("Avuxeni Tranquility.")}
          target="_blank"
          rel="noreferrer"
          className="flex h-14 items-center justify-center gap-2 text-sm"
        >
          <MessageCircle className="size-4" aria-hidden />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
