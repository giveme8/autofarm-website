import Image from "next/image";
import {
  Code2,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  Leaf,
  Puzzle,
  Terminal,
} from "lucide-react";

const stats = [
  { label: "Scripting focus", value: "JavaScript first" },
  { label: "Challenge modes", value: "4 distinct loops" },
  { label: "Automation depth", value: "Tech tree + drones" },
];

const aboutCards = [
  {
    title: "Write the loop",
    description: "Program behavior with readable APIs and instant feedback.",
    icon: Terminal,
  },
  {
    title: "See the system",
    description: "Trace AI decisions, resources, and timing in real time.",
    icon: Cpu,
  },
  {
    title: "Ship upgrades",
    description: "Version your farm with unlocks, sensors, and blueprints.",
    icon: Layers,
  },
];

const features = [
  {
    title: "Learn to Code",
    description:
      "Write JavaScript to plant, harvest, and automate as you scale.",
    icon: Code2,
  },
  {
    title: "Tech Tree",
    description:
      "Unlock drones, sensors, and performance boosts with strategic upgrades.",
    icon: GitBranch,
  },
  {
    title: "Modes",
    description:
      "Swap between puzzle and action challenges that stress your logic.",
    icon: Puzzle,
    badges: ["Snake", "Maze", "Pumpkin Merge", "Multi-threaded"],
  },
  {
    title: "Autonomous Farm",
    description:
      "Design a self-running system that keeps crops alive while you iterate.",
    icon: Leaf,
  },
];

const galleryItems = [
  {
    title: "Pumpkin Merge",
    description: "Stack combos and optimize merge chains.",
    image: "/images/merge_plumpkin.png",
  },
  {
    title: "Snake Arena",
    description: "Program movement, speed, and collision logic.",
    image: "/images/snake.png",
  },
  {
    title: "Maze Logic",
    description: "Route drones through shifting grid puzzles.",
    image: "/images/maze.png",
  },
  {
    title: "Threaded Systems",
    description: "Coordinate multi-tasking automation flows.",
    image: "/images/threads.png",
  },
];

const codeSample = `const farm = new AutoFarm();

farm.onTick(() => {
  if (field.needsWater()) {
    drones.deploy("sprinkler");
  }

  merge.pumpkins();
});`;

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(46,160,67,0.2),_transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,_rgba(240,136,62,0.18),_transparent_40%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_0,_transparent_96%,_rgba(255,255,255,0.04)_97%),linear-gradient(90deg,_transparent_0,_transparent_96%,_rgba(255,255,255,0.04)_97%)] bg-[size:48px_48px] opacity-40" />

        <header className="relative z-10">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.svg"
                alt="Auto Farm logo"
                width={44}
                height={44}
                className="h-11 w-11"
                priority
              />
              <div>
                <p className="text-base font-semibold text-white">Auto Farm</p>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                  Code to grow
                </p>
              </div>
            </div>
            <nav className="hidden items-center gap-6 text-sm font-medium text-[var(--muted)] md:flex">
              <a className="transition hover:text-white" href="#home">
                Home
              </a>
              <a className="transition hover:text-white" href="#features">
                Features
              </a>
              <a className="transition hover:text-white" href="#gallery">
                Gallery
              </a>
            </nav>
            <div className="hidden items-center gap-3 md:flex">
              <a
                className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-[#06110b] shadow-[0_12px_30px_rgba(46,160,67,0.25)] transition hover:bg-[var(--primary-bright)]"
                href="https://autofarm-play.giveme8.com"
                target="_blank"
                rel="noreferrer"
              >
                Play Web
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                href="https://store.steampowered.com/"
                target="_blank"
                rel="noreferrer"
              >
                Wishlist on Steam
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <div className="flex items-center gap-2 md:hidden">
              <a
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-2 text-xs font-semibold text-[var(--foreground)]"
                href="https://autofarm-play.giveme8.com"
                target="_blank"
                rel="noreferrer"
              >
                Play Web
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </header>

        <main className="relative z-10">
          <section
            id="home"
            className="mx-auto w-full max-w-6xl px-6 pb-24 pt-10 sm:px-10 lg:pt-16"
          >
            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  IDE meets farm
                </div>
                <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                  Code Your Harvest
                </h1>
                <p className="text-base leading-7 text-[var(--muted)] sm:text-lg">
                  Master JavaScript in this unique programmable farming
                  simulator. Build loops, write scripts, and automate every
                  harvest.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[#06110b] shadow-[0_16px_40px_rgba(46,160,67,0.35)] transition hover:bg-[var(--primary-bright)]"
                    href="https://autofarm-play.giveme8.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Play the Web Version
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    href="https://store.steampowered.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Wishlist on Steam
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3"
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                        {stat.label}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-white">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute -inset-6 rounded-[36px] bg-[radial-gradient(circle_at_top,_rgba(121,192,255,0.2),_transparent_60%)] blur-3xl" />
                <div className="relative rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_25px_80px_var(--shadow)]">
                  <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                    <span>farm.loop.ts</span>
                    <span className="rounded-full bg-[rgba(46,160,67,0.18)] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--primary-bright)]">
                      running
                    </span>
                  </div>
                  <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border)]">
                    <Image
                      src="/images/merge_plumpkin.png"
                      alt="Pumpkin merge gameplay"
                      width={840}
                      height={520}
                      className="h-full w-full object-cover"
                      priority
                    />
                  </div>
                  <pre className="mt-4 overflow-hidden rounded-2xl bg-[var(--code-bg)] p-4 text-xs leading-5 text-[var(--accent)]">
                    <code>{codeSample}</code>
                  </pre>
                </div>
              </div>
            </div>
          </section>

          <section
            id="about"
            className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl space-y-4">
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  About the sim
                </p>
                <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                  Write the farm. Run the loop.
                </h2>
                <p className="text-base leading-7 text-[var(--muted)]">
                  Auto Farm blends a cozy farming world with a clean coding API.
                  Compose logic, schedule tasks, and watch your scripts run the
                  harvest in real time.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">
                <span className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2">
                  Instant feedback
                </span>
                <span className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2">
                  Live debugging
                </span>
                <span className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2">
                  Creative automation
                </span>
              </div>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {aboutCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_18px_40px_rgba(5,10,16,0.3)] motion-safe:opacity-0 motion-safe:animate-[fade-up_0.8s_ease-out_forwards]"
                    style={{ animationDelay: `${index * 120}ms` }}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--card-strong)]">
                      <Icon className="h-5 w-5 text-[var(--accent)]" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section
            id="features"
            className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10"
          >
            <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  Core systems
                </p>
                <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                  Build a farm that behaves like code.
                </h2>
                <p className="text-base leading-7 text-[var(--muted)]">
                  Every mechanic is scriptable. Push logic through your fields,
                  experiment with strategies, and optimize the harvest cycle.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.title}
                      className="group rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 transition hover:border-[var(--accent)] motion-safe:opacity-0 motion-safe:animate-[fade-up_0.9s_ease-out_forwards]"
                      style={{ animationDelay: `${index * 120}ms` }}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--card-strong)] transition group-hover:border-[var(--accent)]">
                        <Icon className="h-5 w-5 text-[var(--primary-bright)]" />
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                        {feature.description}
                      </p>
                      {feature.badges ? (
                        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                          {feature.badges.map((badge) => (
                            <span
                              key={badge}
                              className="rounded-full border border-[var(--border)] px-3 py-1"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section
            id="gallery"
            className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl space-y-4">
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  Gallery
                </p>
                <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                  Four snapshots of the core modes.
                </h2>
                <p className="text-base leading-7 text-[var(--muted)]">
                  Each challenge teaches a new mechanic, from navigation to
                  concurrency. Collect them all in one cohesive sim.
                </p>
              </div>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {galleryItems.map((item, index) => (
                <div
                  key={item.title}
                  className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-[0_18px_50px_rgba(5,10,16,0.35)] motion-safe:opacity-0 motion-safe:animate-[fade-up_0.9s_ease-out_forwards]"
                  style={{ animationDelay: `${index * 140}ms` }}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-2 px-6 py-5">
                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer className="relative z-10 border-t border-[var(--border)]">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-[var(--muted)] sm:px-10 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.svg"
                alt="Auto Farm logo"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <div>
                <p className="text-sm font-semibold text-white">Auto Farm</p>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                  Official Site
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-[0.25em]">
              <a className="transition hover:text-white" href="#features">
                Features
              </a>
              <a className="transition hover:text-white" href="#gallery">
                Gallery
              </a>
              <a
                className="transition hover:text-white"
                href="https://autofarm-play.giveme8.com"
                target="_blank"
                rel="noreferrer"
              >
                Web Play
              </a>
              <a
                className="transition hover:text-white"
                href="https://store.steampowered.com/"
                target="_blank"
                rel="noreferrer"
              >
                Steam
              </a>
            </div>
            <p className="text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
              2026 Auto Farm. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
