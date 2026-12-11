import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import {
  BOOKING_TIMES,
  BUSINESS,
  CATERING_DISHES,
  CATERING_PLACES,
  FACILITIES,
  FOOD,
  HOURS,
  HOURS_NOTE,
  LOGO,
  MAP_EMBED_URL,
  MENU,
  OCCASIONS,
  PHOTOS,
  RECOMMENDED_IN_REVIEWS,
  REVIEWS_URL,
  WRITE_REVIEW_URL,
  ownerReviews,
} from "@/lib/owner-content";
import {
  MAPS,
  PLACE,
  cateringMessage,
  closedOn,
  openStatus,
  restaurantSchema,
  tableMessage,
  whatsappLink,
} from "@/lib/place";

const NAV = [
  { href: "#table", label: "The table" },
  { href: "#menu", label: "Menu" },
  { href: "#catering", label: "Catering" },
  { href: "#reserve", label: "Book" },
  { href: "#visit", label: "Visit" },
];

const REL = "noopener noreferrer";

function todayIso() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function price(value: number | null) {
  return value === null ? "" : `R${value}`;
}

export function HomePage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-sand text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema()) }}
      />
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
        <MenuSection />
        <Catering />
        <Reserve />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <Dock />
    </div>
  );
}

function useOpenStatus() {
  // Computed after mount so the server and client render the same markup.
  const [status, setStatus] = useState<ReturnType<typeof openStatus>>(null);
  useEffect(() => {
    const tick = () => setStatus(openStatus());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}

function StatusBadge({ className = "" }: { className?: string }) {
  const status = useOpenStatus();
  if (!status) return null;
  return (
    <p
      className={`inline-flex items-center gap-2 text-sm font-medium ${className}`}
      role="status"
    >
      <span
        aria-hidden
        className={`size-2.5 rounded-full ${status.open ? "bg-emerald-600" : "bg-clay"}`}
      />
      {status.label}
    </p>
  );
}

function Header({ open, setOpen }: { open: boolean; setOpen: (next: boolean) => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-sand">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <a href="#content" className="nav-link group flex items-center gap-3">
          <img
            src={LOGO.src}
            alt={LOGO.alt}
            width={40}
            height={40}
            className="size-10 rounded-full border border-line bg-white"
          />
          <span className="flex items-baseline gap-3">
            <span className="font-display text-xl tracking-tight">{PLACE.name}</span>
            <span className="hidden text-xs tracking-widest text-stone uppercase sm:inline">
              Malamulele
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="nav-link text-sm text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-line hidden sm:inline-flex">
            <Phone className="size-4" aria-hidden />
            {PLACE.phoneDisplay}
          </a>
          <a
            href={whatsappLink("Avuxeni Tranquility. I would like to talk about a table or catering.")}
            className="btn btn-ink hidden sm:inline-flex"
            target="_blank"
            rel={REL}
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
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-sand px-5 py-4 lg:hidden"
        >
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
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="nav-link flex h-12 items-center gap-2 border-b border-line text-lg"
              onClick={() => setOpen(false)}
            >
              <Phone className="size-4" aria-hidden />
              Call {PLACE.phoneDisplay}
            </a>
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
            African dishes, ribs and wings, and pizza — eaten in the garden, taken home, or
            catered for your gathering. Rixile Street, Malamulele.
          </p>
          <StatusBadge className="mt-5" />
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#reserve" className="btn btn-ink">
              Hold a table
            </a>
            <a href="#menu" className="btn btn-line">
              See the menu
            </a>
          </div>
        </div>
        <dl className="mx-auto mt-12 flex w-full max-w-xl flex-wrap gap-x-8 gap-y-5 border-t border-line pt-6 lg:mx-0">
          <div>
            <dt className="text-xs tracking-widest text-stone uppercase">Google rating</dt>
            <dd className="mt-1 font-display text-3xl tabular-nums">{PLACE.rating} ★</dd>
            <dd className="text-sm text-stone">{PLACE.reviews} Google reviews</dd>
          </div>
          <div>
            <dt className="text-xs tracking-widest text-stone uppercase">Typical spend</dt>
            <dd className="mt-1 font-display text-3xl">{PLACE.priceUsual}</dd>
            <dd className="text-sm text-stone">per person</dd>
          </div>
          {FACILITIES.wheelchairAccess ? (
            <div>
              <dt className="text-xs tracking-widest text-stone uppercase">Access</dt>
              <dd className="mt-1 font-display text-3xl">Step-free</dd>
              <dd className="text-sm text-stone">wheelchair-accessible entrance</dd>
            </div>
          ) : null}
        </dl>
      </div>
      <div className="order-1 min-h-[52vh] lg:order-2 lg:col-span-7">
        <img
          src={PHOTOS.hero.src}
          alt={PHOTOS.hero.alt}
          width={PHOTOS.hero.width}
          height={PHOTOS.hero.height}
          fetchPriority="high"
          className="h-full min-h-[52vh] w-full object-cover"
        />
      </div>
    </section>
  );
}

const WAYS = [
  {
    title: "Sit outside",
    copy: "Wooden tables and benches in a walled garden on Rixile Street. Come for one plate, or message first if you are a bigger group.",
  },
  {
    title: "Take it with you",
    copy: "Takeaway is listed as a service option. Most guests report spending between R50 and R100 each.",
  },
  {
    title: "Ask about delivery",
    copy: "Some guests mention delivery in their reviews. Call or WhatsApp to ask if we can reach you.",
  },
  {
    title: "Catering",
    copy: "The restaurant also caters. Tell us about the occasion and we will say what we can do.",
  },
] as const;

function Ways() {
  return (
    <section className="border-t border-line bg-foam">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 md:grid-cols-4 md:py-20">
        {WAYS.map((way, index) => (
          <article key={way.title}>
            <p className="font-display text-sm text-clay tabular-nums">0{index + 1}</p>
            <h2 className="mt-3 font-display text-2xl">{way.title}</h2>
            <p className="mt-3 leading-relaxed text-stone">{way.copy}</p>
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
          <h2 className="mt-3 font-display text-4xl md:text-5xl">From the kitchen.</h2>
          <p className="mt-5 text-lg leading-relaxed">
            Real photos from the restaurant. Guests tag {RECOMMENDED_IN_REVIEWS.toLowerCase()} as a
            recommended dish in their Google reviews. Prices are on the menu below — call{" "}
            <a className="underline" href={`tel:${BUSINESS.phoneTel}`}>
              {PLACE.phoneDisplay}
            </a>{" "}
            to check what is available today.
          </p>
        </div>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {FOOD.map((plate) => (
            <article key={plate.title} className="flex flex-col">
              <img
                src={plate.src}
                alt={plate.alt}
                width={plate.width}
                height={plate.height}
                loading="lazy"
                className="aspect-4/5 w-full object-cover"
              />
              <h3 className="mt-5 font-display text-2xl">{plate.title}</h3>
              <p className="mt-2 leading-relaxed text-stone">{plate.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  return (
    <section id="menu" className="border-t border-line bg-foam">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-widest text-clay uppercase">Menu</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">What is on the card.</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">
              Items and prices as printed on the restaurant&rsquo;s own menu card. Prices can
              change — confirm when you order.
            </p>
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              {MENU.map((group) => (
                <div key={group.id}>
                  <h3 className="border-b border-ink pb-2 font-display text-2xl">{group.label}</h3>
                  {group.note ? <p className="mt-2 text-sm text-stone">{group.note}</p> : null}
                  <ul className="mt-3 divide-y divide-line">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex items-baseline justify-between gap-4 py-3">
                        <span>
                          {item.name}
                          {item.detail ? (
                            <span className="block text-sm text-stone">{item.detail}</span>
                          ) : null}
                        </span>
                        {item.price !== null ? (
                          <span className="font-display text-lg tabular-nums">
                            {price(item.price)}
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={PHOTOS.sides.src}
              alt={PHOTOS.sides.alt}
              width={PHOTOS.sides.width}
              height={PHOTOS.sides.height}
              loading="lazy"
              className="aspect-4/3 w-full object-cover"
            />
            <p className="mt-4 text-sm leading-relaxed text-stone">
              Sides and starch on the card: pap, samp, chakalaka, spinach, beetroot and potato
              salad.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Catering() {
  const [live, setLive] = useState(false);
  const [name, setName] = useState("");
  const [occasion, setOccasion] = useState<string>(OCCASIONS[0]);
  const [place, setPlace] = useState<string>(CATERING_PLACES[2].label);
  const [guests, setGuests] = useState("");
  const [date, setDate] = useState("");
  const [dishes, setDishes] = useState<string[]>([]);
  const [note, setNote] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("tranquility-catering");
      if (raw) {
        const saved = JSON.parse(raw) as Partial<{
          name: string;
          occasion: string;
          place: string;
          guests: string;
          date: string;
          dishes: string[];
          note: string;
        }>;
        if (saved.name) setName(saved.name);
        if (saved.occasion) setOccasion(saved.occasion);
        if (saved.place) setPlace(saved.place);
        if (typeof saved.guests === "string") setGuests(saved.guests);
        if (saved.date) setDate(saved.date);
        if (Array.isArray(saved.dishes)) setDishes(saved.dishes);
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
      "tranquility-catering",
      JSON.stringify({ name, occasion, place, guests, date, dishes, note }),
    );
  }, [live, name, occasion, place, guests, date, dishes, note]);

  const message = useMemo(
    () => cateringMessage({ name, occasion, place, guests, date, dishes, note }),
    [name, occasion, place, guests, date, dishes, note],
  );

  const ready = name.trim().length > 1 && date.length > 0;
  const sunday = date !== "" && closedOn(date);

  function toggleDish(item: string) {
    setDishes((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item],
    );
  }

  return (
    <section id="catering" className="border-t border-line bg-sand">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs tracking-widest text-clay uppercase">Catering</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Tell us about the day.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            Tranquility Outdoor Restaurant &amp; Catering takes catering enquiries. We do not
            publish package prices — send the details on WhatsApp and the kitchen will reply
            with what it can do and what it would cost.
          </p>
          <img
            src={PHOTOS.event.src}
            alt={PHOTOS.event.alt}
            width={PHOTOS.event.width}
            height={PHOTOS.event.height}
            loading="lazy"
            className="mt-8 aspect-4/3 w-full max-w-xl object-cover object-center"
          />
          <p className="mt-2 text-sm text-stone">{PHOTOS.event.caption}</p>

          <fieldset className="mt-10">
            <legend className="text-xs tracking-widest text-stone uppercase">Occasion</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {OCCASIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="chip"
                  aria-pressed={occasion === item}
                  onClick={() => setOccasion(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-xs tracking-widest text-stone uppercase">Where</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {CATERING_PLACES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="chip"
                  aria-pressed={place === item.label}
                  onClick={() => setPlace(item.label)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-xs tracking-widest text-stone uppercase">
              Interested in
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {CATERING_DISHES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="chip"
                  aria-pressed={dishes.includes(item)}
                  onClick={() => toggleDish(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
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
              <span className="text-xs tracking-widest text-stone uppercase">
                Approx. guests
              </span>
              <input
                className="field"
                type="number"
                inputMode="numeric"
                min={1}
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
                placeholder="Optional"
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
          {sunday ? (
            <p className="mt-3 text-sm text-clay">
              The restaurant is closed on Sundays — ask on WhatsApp whether catering is possible
              that day.
            </p>
          ) : null}
          <label className="mt-6 block">
            <span className="text-xs tracking-widest text-stone uppercase">Anything else</span>
            <textarea
              className="field min-h-24 py-3"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Venue, time, dietary needs, anything we should know"
            />
          </label>
        </div>

        <aside className="lg:col-span-5">
          <div className="border border-line bg-foam p-6 lg:sticky lg:top-24">
            <p className="text-xs tracking-widest text-clay uppercase">Your enquiry</p>
            <h3 className="mt-3 font-display text-3xl">{occasion}</h3>
            <p className="mt-2 text-stone">
              {place}
              {guests.trim() ? ` · about ${guests.trim()} guests` : ""}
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
                <dt className="text-stone">Interested in</dt>
                <dd className="max-w-[14rem] text-right">
                  {dishes.length ? dishes.join(" · ") : "Open to suggestions"}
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
              rel={REL}
              className={`btn btn-ink mt-8 w-full ${ready ? "" : "pointer-events-none opacity-40"}`}
            >
              <MessageCircle className="size-4" aria-hidden />
              Send on WhatsApp
            </a>
            <p className="mt-3 text-sm leading-relaxed text-stone">
              {ready
                ? "This opens WhatsApp with your enquiry. Nothing is booked until the restaurant replies."
                : name.trim().length > 1
                  ? "Add the date. The enquiry stays on this phone until you send it."
                  : date
                    ? "Add your name. The enquiry stays on this phone until you send it."
                    : "Add your name and a date. The enquiry stays on this phone until you send it."}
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
        if (saved.time && (BOOKING_TIMES as readonly string[]).includes(saved.time)) {
          setTime(saved.time);
        }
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
    localStorage.setItem("tranquility-table", JSON.stringify({ name, date, time, party, note }));
  }, [live, name, date, time, party, note]);

  const message = tableMessage({ name, date, time, party, note });
  const closedDay = date !== "" && closedOn(date);
  const ready = name.trim().length > 1 && date.length > 0 && !closedDay;

  return (
    <section id="reserve" className="on-shade bg-shade text-sand">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <p className="text-xs tracking-widest text-clay uppercase">A table</p>
          <h2 className="mt-3 font-display text-4xl text-sand md:text-5xl">
            Hold a seat in the garden.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-sand/80">
            Open Monday to Saturday, closed on Sundays. Send a request for the day and time you
            would like and wait for the restaurant to confirm it.
          </p>
          <img
            src={PHOTOS.night.src}
            alt={PHOTOS.night.alt}
            width={PHOTOS.night.width}
            height={PHOTOS.night.height}
            loading="lazy"
            className="mt-8 aspect-2/1 w-full object-cover"
          />
          <p className="mt-2 text-sm text-sand/70">{PHOTOS.night.caption}</p>
        </div>
        <div>
          <label className="block">
            <span className="text-xs tracking-widest text-sand/70 uppercase">Your name</span>
            <input
              className="field"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              placeholder="Who is the table for"
            />
          </label>
          <label className="mt-6 block">
            <span className="text-xs tracking-widest text-sand/70 uppercase">Date</span>
            <input
              className="field"
              type="date"
              min={todayIso()}
              value={date}
              onChange={(event) => setDate(event.target.value)}
              aria-invalid={closedDay}
            />
          </label>
          {closedDay ? (
            <p className="mt-3 text-sm text-clay" role="alert">
              We are closed on Sundays. Please choose a Monday to Saturday.
            </p>
          ) : null}
          <fieldset className="mt-6">
            <legend className="text-xs tracking-widest text-sand/70 uppercase">Time</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {BOOKING_TIMES.map((slot) => (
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
          <fieldset className="mt-6">
            <legend className="text-xs tracking-widest text-sand/70 uppercase">Party</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((count) => (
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
              More than twelve? Use the catering enquiry above, or call {PLACE.phoneDisplay}.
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
          <a
            href={ready ? whatsappLink(message) : undefined}
            aria-disabled={!ready}
            target="_blank"
            rel={REL}
            className={`btn btn-sand mt-8 ${ready ? "" : "pointer-events-none opacity-40"}`}
          >
            <MessageCircle className="size-4" aria-hidden />
            Request on WhatsApp
          </a>
          <p className="mt-3 text-sm text-sand/70">
            Outdoor seating. A request, not a confirmation — the restaurant answers on{" "}
            {PLACE.phoneDisplay}.
          </p>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="bg-sand">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="text-xs tracking-widest text-clay uppercase">Guest reviews</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">
            {PLACE.rating} from {PLACE.reviews} Google reviews.
          </h2>
          <p className="mt-5 text-lg leading-relaxed">
            That is the rating on the restaurant&rsquo;s Google Maps listing. Guests tag{" "}
            {RECOMMENDED_IN_REVIEWS.toLowerCase()} as a recommended dish.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={REVIEWS_URL} className="btn btn-ink" target="_blank" rel={REL}>
              Read Google reviews
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a href={WRITE_REVIEW_URL} className="btn btn-line" target="_blank" rel={REL}>
              Leave a Google review
            </a>
          </div>
        </div>
        {ownerReviews.length ? (
          <div className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-3">
            {ownerReviews.map((review) => (
              <figure key={review.author + review.quote}>
                <blockquote className="leading-relaxed">“{review.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-stone">
                  {review.author}
                  {review.when ? ` · ${review.when}` : ""}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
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
            {BUSINESS.suburb}, {PLACE.code}. {PLACE.region}. Outdoor seating and takeaway.
            {FACILITIES.wheelchairAccess
              ? " Wheelchair-accessible entrance, parking and toilet."
              : ""}
          </p>
          <StatusBadge className="mt-4" />
          <address className="mt-6 not-italic">
            <p className="flex items-start gap-3">
              <MapPin className="mt-1 size-4 text-clay" aria-hidden />
              <span>
                {PLACE.fullName}
                <br />
                {PLACE.street}, {BUSINESS.suburb}
                <br />
                {PLACE.town}, {PLACE.code}
              </span>
            </p>
            <p className="mt-4 flex items-center gap-3">
              <Phone className="size-4 text-clay" aria-hidden />
              <a className="underline" href={`tel:${BUSINESS.phoneTel}`}>
                {PLACE.phoneDisplay}
              </a>
            </p>
          </address>
          <table className="mt-8 w-full max-w-sm text-left text-sm">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {HOURS.map((row) => (
                <tr key={row.day} className="border-b border-line">
                  <th scope="row" className="py-2 pr-4 font-normal text-stone">
                    {row.day}
                  </th>
                  <td className="py-2 tabular-nums">{row.hours ?? "Call to confirm"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-stone">{HOURS_NOTE}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={MAPS} className="btn btn-ink" target="_blank" rel={REL}>
              Directions
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a
              href={whatsappLink("Avuxeni Tranquility. Are you open for a table today?")}
              className="btn btn-line"
              target="_blank"
              rel={REL}
            >
              Ask if you are open
            </a>
          </div>
        </div>
        <div className="min-h-80 overflow-hidden border border-line bg-sand">
          <iframe
            title="Map showing Tranquility outdoor restaurant and catering, Rixile Street, Malamulele"
            src={MAP_EMBED_URL}
            className="h-full min-h-80 w-full border-0"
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
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-4">
          <img
            src={LOGO.src}
            alt={LOGO.alt}
            width={56}
            height={56}
            loading="lazy"
            className="size-14 rounded-full bg-white"
          />
          <div>
            <p className="font-display text-2xl">{PLACE.name}</p>
            <p className="mt-2 text-sm text-sand/70">
              {PLACE.fullName}
              <br />
              {PLACE.street}, {BUSINESS.suburb}, {PLACE.town}, {PLACE.code}
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-2 text-sm text-sand/80 sm:items-end">
          <li>
            <a className="underline" href={`tel:${BUSINESS.phoneTel}`}>
              Call {PLACE.phoneDisplay}
            </a>
          </li>
          <li>
            <a
              className="underline"
              href={whatsappLink("Avuxeni Tranquility.")}
              target="_blank"
              rel={REL}
            >
              WhatsApp
            </a>
          </li>
          <li>
            <a className="underline" href={MAPS} target="_blank" rel={REL}>
              Directions
            </a>
          </li>
          <li className="text-sand/60">Open Mon–Sat · closed Sundays</li>
        </ul>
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
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="flex h-14 items-center justify-center gap-2 text-sm"
        >
          <Phone className="size-4" aria-hidden />
          Call
        </a>
        <a href="#reserve" className="flex h-14 items-center justify-center text-sm">
          Book
        </a>
        <a
          href={whatsappLink("Avuxeni Tranquility.")}
          target="_blank"
          rel={REL}
          className="flex h-14 items-center justify-center gap-2 text-sm"
        >
          <MessageCircle className="size-4" aria-hidden />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
