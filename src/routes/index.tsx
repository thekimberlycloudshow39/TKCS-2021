import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Calendar,
  ChevronRight,
  Facebook,
  Globe,
  Instagram,
  Linkedin,
  Mic,
  Moon,
  Play,
  Sun,
  Youtube,
  type LucideIcon,
} from "lucide-react";

export const Route = createFileRoute("/")({ component: Home });

type FeaturedLink = {
  label: string;
  hint: string;
  href: string;
  icon: LucideIcon;
};

const featured: FeaturedLink[] = [
  {
    label: "Watch the show",
    hint: "YouTube",
    href: "https://www.youtube.com/@Thekimberlycloudshow39",
    icon: Play,
  },
  {
    label: "Listen on Spotify",
    hint: "Season 6",
    href: "https://open.spotify.com/show/6NhHh0Qvp693JKMW0lBewO",
    icon: Mic,
  },
  {
    label: "Official website",
    hint: "Episodes and updates",
    href: "https://www.thekimberlycloudshow.org/",
    icon: Globe,
  },
  {
    label: "Book a guest spot",
    hint: "Calendly",
    href: "https://calendly.com/thekimberlycloudshow/thekimberlycloudshow",
    icon: Calendar,
  },
];

const socials: { label: string; href: string; icon: LucideIcon | "x" }[] = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Thekimberlycloudshow39",
    icon: Youtube,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/thekimberlycloudshow39/",
    icon: Instagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/thekimberlycloudshow39",
    icon: Facebook,
  },
  { label: "X", href: "https://x.com/KCSEXPERIENCE84", icon: "x" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/thekimberlycloudshow",
    icon: Linkedin,
  },
];

function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pt-5 pb-24">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>

      <header className="mt-2 flex flex-col items-center text-center">
        <img
          src="/avatar.jpg"
          alt="Kimberly M. Cloud"
          width={512}
          height={512}
          className="size-28 rounded-full object-cover ring-2 ring-gold ring-offset-4 ring-offset-bg sm:size-32"
        />
        <p className="mt-6 text-xs font-medium tracking-widest text-gold uppercase">
          The Kimberly Cloud Show
        </p>
        <h1 className="font-display mt-2 text-4xl leading-tight font-medium text-fg sm:text-5xl">
          Kimberly M. Cloud
        </h1>
        <p className="mt-2 text-sm text-muted">Host, veteran, and founder</p>
        <p className="mt-4 max-w-sm text-base leading-normal text-fg">
          Conversations on leadership, business, and the stories people carry.
          Veteran-owned media — on YouTube, radio, and podcast.
        </p>
      </header>

      <nav className="mt-8 flex flex-col gap-3" aria-label="Featured links">
        {featured.map((item) => (
          <FeaturedButton key={item.href} item={item} />
        ))}
      </nav>

      <section className="mt-8" aria-label="Social profiles">
        <p className="text-center text-xs font-medium tracking-widest text-muted uppercase">
          Follow
        </p>
        <ul className="mt-3 flex items-center justify-center gap-2">
          {socials.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="grid size-11 place-items-center rounded-full border border-line bg-surface text-fg transition duration-200 ease-out hover:-translate-y-0.5 hover:border-gold hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
              >
                {item.icon === "x" ? <XMark /> : <item.icon className="size-5" aria-hidden />}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-auto pt-10 text-center text-xs text-muted">
        The Kimberly Cloud Show LLC
      </footer>
    </main>
  );
}

function FeaturedButton({ item }: { item: FeaturedLink }) {
  const Icon = item.icon;
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-gold hover:shadow-lift focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-bg text-gold">
        <Icon className="size-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block text-base font-medium text-fg">{item.label}</span>
        <span className="block text-sm text-muted">{item.hint}</span>
      </span>
      <ChevronRight
        className="size-5 shrink-0 text-muted transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-gold"
        aria-hidden
      />
    </a>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  function toggle() {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("kc-theme", next);
    setTheme(next);
  }

  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      className="grid size-11 place-items-center rounded-full border border-line bg-surface text-fg transition duration-200 ease-out hover:-translate-y-0.5 hover:border-gold hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
    >
      {isLight ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  );
}

function XMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.23 10.16 22.14 1h-1.88l-6.86 7.95L7.9 1H1l8.3 12.06L1 23h1.88l7.26-8.41L15.1 23H22l-7.77-12.84Zm-2.57 2.98-.84-1.2L4.56 2.43h2.88l5.4 7.72.84 1.2 7.02 10.04h-2.88l-5.16-7.25Z"
      />
    </svg>
  );
}
