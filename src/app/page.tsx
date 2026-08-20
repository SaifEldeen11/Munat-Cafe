import {
  AtSign,
  ArrowRight,
  Clock3,
  Menu,
  MapPin,
  Sparkles,
  SunMedium,
} from "lucide-react";
import { MenuShowcase, type MenuSection } from "@/components/menu-showcase";

const createImage = (prompt: string, imageSize: string) =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt,
  )}&image_size=${imageSize}`;

const heroImage = createImage(
  "sunlit specialty coffee shop interior in Riyadh, warm cream walls, oak wood tables, soft morning light through tall windows, cozy neighborhood cafe, subtle greenery, quiet elegant atmosphere, editorial lifestyle photography, realistic",
  "landscape_16_9",
);

const loungeImage = createImage(
  "close view of a cozy cafe table with flat white, pastry, notebook, and sunlight across warm wood, homey coffee shop ambiance, realistic editorial food photography",
  "portrait_4_3",
);

const menuSections: MenuSection[] = [
  {
    id: "hot",
    title: "Hot Drinks",
    description:
      "Classic espresso drinks and slow coffee for the guests who settle in and stay awhile.",
    items: [
      { name: "Coffee of the Day", price: "10 SAR" },
      { name: "Turkish Coffee", price: "10 SAR" },
      { name: "Americano", price: "11 SAR" },
      { name: "Cortado", price: "14 SAR" },
      { name: "Cappuccino", price: "15 SAR" },
      { name: "Latte", price: "15 SAR" },
      { name: "Flat White", price: "15 SAR" },
      { name: "Hot Chocolate", price: "18 SAR" },
      { name: "French Latte", price: "17 SAR" },
      { name: "White Mocha", price: "18 SAR" },
      { name: "Spanish Latte", price: "18 SAR" },
      { name: "Kalita", price: "20 SAR" },
      { name: "Chemex", price: "20 SAR" },
      { name: "V60", price: "20 SAR" },
      { name: "Tea", price: "9 SAR" },
      { name: "Saudi Coffee", price: "13 SAR" },
      { name: "Coffee of the Day Catherine", price: "50 SAR" },
    ],
  },
  {
    id: "cold",
    title: "Cold Drinks",
    description:
      "Cool, easygoing choices that keep the same calm mood while Riyadh turns warm outside.",
    items: [
      { name: "Americano", price: "14 SAR" },
      { name: "Iced Matcha", price: "17 SAR" },
      { name: "Latte", price: "18 SAR" },
      { name: "Iced Drip", price: "20 SAR" },
      { name: "Spanish Latte", price: "21 SAR" },
      { name: "Pistachio Latte", price: "21 SAR" },
      { name: "Brownie Frappuccino", price: "21 SAR" },
      { name: "Iced Shaken White Mocha", price: "20 SAR" },
    ],
  },
  {
    id: "mojitos",
    title: "Mojitos",
    description:
      "Bright, refreshing picks that give the menu a playful side without breaking the quiet atmosphere.",
    items: [
      { name: "Passion Fruit", price: "19 SAR" },
      { name: "Blueberry", price: "19 SAR" },
      { name: "Peach", price: "19 SAR" },
      { name: "Iced Karkade", price: "18 SAR" },
    ],
  },
  {
    id: "dessert",
    title: "Dessert",
    description:
      "Counter sweets made for pairing with coffee, long conversations, and one more round.",
    items: [
      { name: "Crunchy Chocolate (Caramel)", price: "8 SAR" },
      { name: "Krokant", price: "8 SAR" },
      { name: "Peanut Butter Crunch", price: "12 SAR" },
      { name: "Brownie", price: "13 SAR" },
      { name: "Marble Cake", price: "14 SAR" },
      { name: "Babka", price: "15 SAR" },
    ],
  },
];

const featuredPicks = [
  {
    name: "Flat White",
    price: "15 SAR",
    note: "The easy recommendation when someone asks where to start.",
  },
  {
    name: "Coffee of the Day",
    price: "10 SAR",
    note: "Simple, steady, and perfect for slow mornings.",
  },
  {
    name: "Krokant",
    price: "8 SAR",
    note: "A crunchy dessert bite that regulars keep circling back to.",
  },
  {
    name: "Passion Fruit Mojito",
    price: "19 SAR",
    note: "Refreshing when you want something lighter but still memorable.",
  },
];

const moments = [
  "Quiet enough for laptop work, warm enough to stay longer than planned.",
  "Natural daylight, greenery, and soft neutrals that feel more home than showroom.",
  "A neighborhood favorite energy: calm, unfussy, and genuinely easy to return to.",
];

export default function Home() {
  return (
    <main id="home" className="min-h-screen">
      <nav className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color:rgba(246,239,229,0.82)] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
          <a href="#home" aria-label="Munat Cafe home" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface-strong)] text-sm font-bold tracking-[0.2em] text-[var(--accent)]">
              M
            </span>
            <span>
              <span className="block text-sm font-semibold uppercase tracking-[0.26em] text-[var(--accent)]">
                Munat
              </span>
              <span className="block text-sm text-[var(--muted)]">
                Al Malqa, Riyadh
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-6 text-sm font-medium text-[var(--muted)] md:flex">
            <a href="#story" className="transition hover:text-[var(--foreground)]">
              Story
            </a>
            <a href="#menu" className="transition hover:text-[var(--foreground)]">
              Menu
            </a>
            <a href="#social" className="transition hover:text-[var(--foreground)]">
              Social
            </a>
            <a href="#find-us" className="transition hover:text-[var(--foreground)]">
              Find Us
            </a>
          </div>

          <details className="relative md:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-[var(--line)] bg-white/60 text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] [&::-webkit-details-marker]:hidden">
              <Menu className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">Open navigation</span>
            </summary>
            <div className="absolute right-0 top-14 min-w-48 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-2 shadow-[0_18px_60px_rgba(74,52,33,0.16)]">
              {[
                ["Story", "#story"],
                ["Menu", "#menu"],
                ["Social", "#social"],
                ["Find Us", "#find-us"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-[var(--muted)] hover:bg-[var(--surface-strong)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
                >
                  {label}
                </a>
              ))}
            </div>
          </details>

          <a href="#menu" className="button-primary hidden sm:inline-flex">
            View Menu
          </a>
        </div>
      </nav>

      <section aria-labelledby="hero-title" className="mx-auto w-full max-w-7xl px-6 pb-10 pt-6 lg:px-10 lg:pt-10">
        <div className="overflow-hidden rounded-[2.5rem] border border-[var(--line)] bg-[var(--card)] shadow-[0_24px_80px_rgba(74,52,33,0.12)]">
          <div
            className="relative isolate overflow-hidden px-6 py-8 sm:px-8 lg:px-12 lg:py-12"
            style={{
              backgroundImage: `linear-gradient(115deg, rgba(43, 31, 23, 0.78), rgba(43, 31, 23, 0.44)), url("${heroImage}")`,
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          >
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/88 backdrop-blur">
                  <Sparkles className="h-4 w-4" />
                  Quiet. Sunlit. Cozy.
                </div>

                <h1 id="hero-title" className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                  Munat, where every cup tells a story.
                </h1>

                <p className="mt-5 max-w-2xl text-lg leading-8 text-white/84 sm:text-xl">
                  It&apos;s not just coffee, it&apos;s a lifestyle. Built around
                  slow light, warm wood, and the kind of atmosphere that makes a
                  quick stop turn into your favorite part of the day.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a href="#menu" className="button-primary">
                    Explore the Menu
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a href="#find-us" className="button-secondary border-white/30 bg-white/10 text-white hover:bg-white/16">
                    How to Find Us
                  </a>
                </div>

                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                  {[
                    "Neighborhood favorite in Al Malqa",
                    "Good for laptop work without feeling corporate",
                    "Warm neutrals, daylight, and greenery",
                  ].map((label) => (
                    <div
                      key={label}
                      className="rounded-[1.35rem] border border-white/15 bg-white/10 px-4 py-4 text-sm leading-6 text-white/80 backdrop-blur-sm"
                    >
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/15 bg-white/10 p-6 text-white backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
                  Hours
                </p>
                <div className="mt-4 space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock3 className="mt-0.5 h-5 w-5 text-white/78" />
                    <div>
                      <p className="font-semibold">Daily</p>
                      <p className="text-white/74">7 AM to 1 AM</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <SunMedium className="mt-0.5 h-5 w-5 text-white/78" />
                    <div>
                      <p className="font-semibold">Friday</p>
                      <p className="text-white/74">10 AM to 2 AM</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-[1.5rem] bg-black/16 p-4">
                  <p className="text-sm leading-6 text-white/76">
                    Best for unhurried catch-ups, quiet solo work, and slow
                    coffee breaks that still feel personal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="story" aria-labelledby="story-title" className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--card)] p-8 shadow-[0_18px_60px_rgba(74,52,33,0.08)] sm:p-10">
            <p className="section-kicker">The Feel</p>
            <h2 id="story-title" className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
              The cafe that feels like home, with better coffee.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              Munat leans into a softer kind of cafe energy. Big daylight,
              warm neutrals, and an unhurried pace make it easy to settle in.
              The space works for focused laptop hours, but it never slips into
              sterile or corporate.
            </p>

            <div className="mt-8 grid gap-4">
              {moments.map((moment) => (
                <div
                  key={moment}
                  className="rounded-[1.5rem] border border-[var(--line)] bg-white/75 px-5 py-4 text-[15px] leading-7 text-[var(--foreground)]"
                >
                  {moment}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-8">
            <div
              className="min-h-[320px] rounded-[2rem] border border-[var(--line)] bg-[var(--card)] shadow-[0_18px_60px_rgba(74,52,33,0.08)]"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(246,239,229,0.06), rgba(246,239,229,0.12)), url("${loungeImage}")`,
                backgroundPosition: "center",
                backgroundSize: "cover",
              }}
            />

            <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--card)] p-8 shadow-[0_18px_60px_rgba(74,52,33,0.08)]">
              <p className="section-kicker">Signature Mood</p>
              <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
                Start with the flat white or coffee of the day, pair it with a
                Krokant cookie, cool down with a mojito later, and keep an eye
                on the dessert counter for creme brulee-style treats and other
                rotating favorites.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-title" className="mx-auto w-full max-w-7xl px-6 py-6 lg:px-10">
        <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--card)] p-8 shadow-[0_18px_60px_rgba(74,52,33,0.08)] sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">Featured Picks</p>
              <h2 id="featured-title" className="mt-4 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                Start with what people remember.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[var(--muted)]">
              A quick shortlist of the drinks and treats that match the
              identity of the cafe most naturally.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {featuredPicks.map((item) => (
              <article
                key={item.name}
                className="rounded-[1.6rem] border border-[var(--line)] bg-white/75 p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-[var(--foreground)]">
                    {item.name}
                  </h3>
                  <span className="rounded-full bg-[var(--surface-strong)] px-3 py-1 text-sm font-semibold text-[var(--accent)]">
                    {item.price}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  {item.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" aria-labelledby="menu-title" className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Menu</p>
            <h2 id="menu-title" className="mt-4 text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
              Browse Munat by mood.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
            Hot coffee, cold coffee, mojitos, and dessert are organized into a
            simple sidebar so the menu stays easy to scan. Prices follow the
            menu you shared.
          </p>
        </div>

        <MenuShowcase sections={menuSections} />
      </section>

      <section id="social" aria-labelledby="social-title" className="mx-auto w-full max-w-7xl px-6 py-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--card)] p-8 shadow-[0_18px_60px_rgba(74,52,33,0.08)] sm:p-10">
            <p className="section-kicker">Social</p>
            <h2 id="social-title" className="mt-4 text-4xl font-semibold tracking-tight text-[var(--foreground)]">
              Keep the story going on Instagram.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              Munat&apos;s grid is the closest thing to an existing brand system,
              so it is the right place to keep refining tone, color, and
              photography direction with the owner.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://www.instagram.com/munatcafe/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Munat Cafe on Instagram"
                className="button-primary"
              >
                <AtSign className="h-4 w-4" />
                Visit @munatcafe
              </a>
              <a href="#find-us" className="button-secondary">
                Plan Your Visit
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--card)] p-8 shadow-[0_18px_60px_rgba(74,52,33,0.08)]">
            <p className="section-kicker">Why It Works</p>
            <div className="mt-5 space-y-5 text-sm leading-7 text-[var(--muted)]">
              <p>
                Warm creams, tan wood tones, and greenery cues keep the brand
                grounded and lived-in.
              </p>
              <p>
                The copy leans into storytelling and neighborhood warmth rather
                than loud trend language.
              </p>
              <p>
                The page is built to feel calm first, useful second, and
                polished throughout.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="find-us" aria-labelledby="find-us-title" className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--card)] p-8 shadow-[0_18px_60px_rgba(74,52,33,0.08)] sm:p-10">
            <p className="section-kicker">How To Find Us</p>
            <h2 id="find-us-title" className="mt-4 text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
              Al Malqa, Riyadh.
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-[1.6rem] border border-[var(--line)] bg-white/75 p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-[var(--accent)]" />
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">
                      Address
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                      3032 Al Dahnaa St
                      <br />
                      Al Malqa, Riyadh 13525
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-[1.6rem] border border-[var(--line)] bg-white/75 p-5">
                <div className="flex items-start gap-3">
                  <Clock3 className="mt-1 h-5 w-5 text-[var(--accent)]" />
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">
                      Opening Hours
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                      Daily: 7 AM to 1 AM
                      <br />
                      Friday: 10 AM to 2 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="https://www.google.com/maps?q=Munat+Cafe,+3032+Al+Dahnaa,+st,+Riyadh+13525&ftid=0x3e2ee527504c15c5:0x7fdee7fb37add40c&hl=en-SA&gl=sa&entry=gps&lucs=,47085543,47071704&g_ep=CAISBjYuODQuNBgAINeCAyoSLDQ3MDg1NTQzLDQ3MDcxNzA0QgJTQQ%3D%3D&g_st=ic"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Munat Cafe in Google Maps"
              className="button-primary mt-8 inline-flex"
            >
              Open in Google Maps
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--card)] p-8 shadow-[0_18px_60px_rgba(74,52,33,0.08)]">
            <p className="section-kicker">Visit Notes</p>
            <div className="mt-5 space-y-5 text-sm leading-7 text-[var(--muted)]">
              <p>
                Come for a focused laptop session in the morning or a slower
                neighborhood coffee at night.
              </p>
              <p>
                The balance of sunlight, warm materials, and calm pacing is the
                part worth protecting as the brand grows.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--line)] px-6 py-8 lg:px-10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>Munat Cafe, Al Malqa, Riyadh</p>
          <a
            href="https://www.instagram.com/munatcafe/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--accent)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            @munatcafe on Instagram
          </a>
        </div>
      </footer>
    </main>
  );
}
