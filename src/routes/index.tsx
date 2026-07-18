import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Download,
  ArrowRight,
  ArrowUp,
  GraduationCap,
  Briefcase,
  Code2,
  Database,
  Server,
  Wrench,
  Cpu,
  Layers,
  Terminal,
  Sparkles,
  ExternalLink,
  Menu,
  X,
  Send,
  Coffee,
  Zap,
  Bug,
  Palette,
} from "lucide-react";
import portrait from "@/assets/pratham-portrait.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    meta: [
      { property: "og:image", content: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=630&fit=crop" },
    ],
  }),
});

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function Portfolio() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Toaster theme="dark" position="top-right" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

/* ---------------- NAV ---------------- */

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = "home";
      for (const s of NAV) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= 120) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "glass py-3" : "py-5 bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#home" className="group flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary glow-primary transition-transform group-hover:scale-110">
            <span className="font-display text-lg font-bold text-primary-foreground">P</span>
          </div>
          <span className="hidden font-display text-lg font-semibold sm:block">
            Pratham<span className="text-cyan">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active === n.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {n.label}
              {active === n.id && (
                <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-primary" />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105 md:inline-flex"
          >
            Hire Me
          </a>
          <button
            aria-label="Toggle menu"
            className="rounded-lg p-2 text-foreground lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="glass mt-3 border-t border-border lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col p-4">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------------- HERO ---------------- */

const TYPING = [
  "Java Full Stack Developer",
  "Spring Boot Developer",
  "Backend Developer",
  "REST API Developer",
  "Software Engineer",
];

function useTyping(words: string[], speed = 90, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    if (!deleting && text === word) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setI((v) => v + 1);
      return;
    }
    const t = setTimeout(
      () => {
        setText((prev) =>
          deleting ? prev.slice(0, -1) : word.slice(0, prev.length + 1),
        );
      },
      deleting ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

const FLOATING_TECHS = [
  { label: "Java", top: "12%", left: "8%", delay: "0s" },
  { label: "Spring", top: "70%", left: "6%", delay: "1s" },
  { label: "SQL", top: "30%", left: "88%", delay: "2s" },
  { label: "REST", top: "80%", left: "82%", delay: "0.5s" },
  { label: "JPA", top: "18%", left: "58%", delay: "1.6s" },
];

function Hero() {
  const typed = useTyping(TYPING);
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
  };

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-24 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute right-0 top-40 h-[380px] w-[380px] rounded-full bg-cyan/20 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at 50% 30%, black 40%, transparent 75%)",
          }}
        />
      </div>

      {FLOATING_TECHS.map((t) => (
        <span
          key={t.label}
          aria-hidden
          className="pointer-events-none absolute hidden select-none rounded-2xl glass px-4 py-2 font-mono text-xs text-muted-foreground animate-float md:inline-block"
          style={{ top: t.top, left: t.left, animationDelay: t.delay }}
        >
          {"<"}
          <span className="text-cyan">{t.label}</span>
          {"/>"}
        </span>
      ))}

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
        {/* LEFT — copy */}
        <div className="animate-reveal lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            <span className="text-muted-foreground">Available for opportunities</span>
            <span className="text-border">•</span>
            <span className="text-foreground">Thane, IN</span>
          </div>

          <h1 className="font-display text-[2.5rem] font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
            Building{" "}
            <span className="relative inline-block">
              <span className="text-gradient">scalable</span>
              <svg
                aria-hidden
                viewBox="0 0 200 12"
                className="absolute -bottom-2 left-0 h-2 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8 Q 50 2, 100 6 T 198 5"
                  stroke="url(#u)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
                <defs>
                  <linearGradient id="u" x1="0" x2="1">
                    <stop offset="0" stopColor="#3B82F6" />
                    <stop offset="1" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
              </svg>
            </span>{" "}
            backends
            <br />
            with <span className="text-cyan">Java</span> &amp; Spring Boot<span className="text-primary">.</span>
          </h1>

          <div className="mt-6 flex items-baseline gap-2 font-mono text-base text-muted-foreground sm:text-lg">
            <span className="rounded-md bg-secondary/60 px-2 py-0.5 text-cyan">~/pratham</span>
            <span className="text-primary">$</span>
            <span className="text-foreground">{typed}</span>
            <span className="inline-block h-5 w-[2px] bg-primary animate-blink" />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hi, I'm <span className="font-semibold text-foreground">Pratham Pramod Lotankar</span> — a
            Java Full Stack Developer crafting end-to-end web apps with Spring Boot, Hibernate,
            JPA and REST APIs. I care about clean, maintainable code that ships.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://drive.google.com/file/d/1HFG3PEmPZAa-Pj2WEvRIMTbKysfI9uFy/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg glow-primary transition-transform hover:scale-[1.03]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary hover:text-primary"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </a>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6">
            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: "https://github.com/prathamleo27/Pra-ham", label: "GitHub" },
                { icon: Linkedin, href: "http://linkedin.com/in/prathamlotankar/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:prathamlotankar27@gmail.com", label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full glass text-muted-foreground transition-all hover:scale-110 hover:text-cyan hover:glow-cyan"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="flex items-center gap-6">
              <div>
                <div className="font-display text-lg font-bold text-foreground">1+</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Years</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-foreground">3+</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Projects</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-foreground">20+</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">APIs</div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — portrait + bento cards */}
        <div
          ref={ref}
          onMouseMove={onMouseMove}
          onMouseLeave={() => {
            const el = ref.current;
            if (el) {
              el.style.setProperty("--rx", "0deg");
              el.style.setProperty("--ry", "0deg");
            }
          }}
          className="relative mx-auto w-full max-w-[460px] lg:col-span-5"
          style={{ perspective: "1400px" }}
        >
          <div
            className="relative"
            style={{
              transform: "rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))",
              transformStyle: "preserve-3d",
              transition: "transform 220ms ease-out",
            }}
          >
            {/* main portrait card */}
            <div className="relative overflow-hidden rounded-[2rem] neu p-2">
              <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-primary/50 via-cyan/40 to-primary/50 opacity-60 blur-2xl animate-glow-pulse" />
              <div className="relative overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-primary/25 via-background to-cyan/20">
                <img
                  src={portrait}
                  alt="Pratham Pramod Lotankar portrait"
                  width={1024}
                  height={1280}
                  className="h-[420px] w-full object-cover object-top sm:h-[480px]"
                />
                {/* Bottom info bar */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl glass px-4 py-3">
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-semibold">
                      Pratham Lotankar
                    </div>
                    <div className="truncate text-[11px] text-muted-foreground">
                      Java Full Stack Developer
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-cyan/15 px-2.5 py-1 text-[10px] font-medium text-cyan">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
                    Online
                  </div>
                </div>
              </div>
            </div>

            {/* Floating "code" card */}
            <div
              className="absolute -left-6 -top-6 hidden rounded-2xl neu p-3 shadow-2xl animate-float sm:block"
              style={{ transform: "translateZ(60px)" }}
            >
              <div className="mb-2 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-destructive/70" />
                <span className="h-2 w-2 rounded-full bg-chart-4/80" />
                <span className="h-2 w-2 rounded-full bg-cyan/80" />
                <span className="ml-1 font-mono text-[10px] text-muted-foreground">Api.java</span>
              </div>
              <pre className="font-mono text-[10.5px] leading-relaxed text-muted-foreground">
{`@RestController
class Api {
  @GetMapping("/hi")
  String hi() {
    return "hello 👋";
  }
}`}
              </pre>
            </div>

            {/* Floating tech chip */}
            <div
              className="absolute -right-4 top-10 hidden items-center gap-2 rounded-2xl neu px-3 py-2 shadow-xl animate-float md:inline-flex"
              style={{ animationDelay: "0.6s", transform: "translateZ(50px)" }}
            >
              <div className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-primary">
                <Coffee className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="text-xs">
                <div className="font-semibold leading-tight">Java 17</div>
                <div className="text-[10px] text-muted-foreground">Spring Boot 3</div>
              </div>
            </div>

            {/* Floating stat card */}
            <div
              className="absolute -right-3 -bottom-5 hidden items-center gap-3 rounded-2xl neu px-4 py-3 shadow-xl animate-float sm:flex"
              style={{ animationDelay: "1.4s", transform: "translateZ(70px)" }}
            >
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-cyan/15 text-cyan">
                <Zap className="h-4 w-4" />
              </div>
              <div>
                <div className="font-display text-sm font-bold">99.9%</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  API Uptime
                </div>
              </div>
            </div>

            {/* Corner decoration */}
            <div
              aria-hidden
              className="absolute -left-8 bottom-8 hidden h-24 w-24 rounded-2xl border border-border bg-secondary/40 lg:block"
              style={{ transform: "translateZ(20px) rotate(-8deg)" }}
            />
          </div>
        </div>
      </div>

      {/* Marquee tech strip */}
      <div className="mt-16 border-y border-border/60 bg-background/40 py-4 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center gap-8 overflow-hidden px-5 md:px-8">
          <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
            Tech Stack
          </span>
          <div className="flex flex-1 items-center gap-8 overflow-hidden">
            <div className="flex animate-marquee items-center gap-8 whitespace-nowrap font-mono text-sm text-muted-foreground">
              {[
                "Java", "Spring Boot", "Spring MVC", "Hibernate", "JPA",
                "REST APIs", "MySQL", "PostgreSQL", "MongoDB", "Git",
                "Maven", "Postman", "Linux",
              ].concat([
                "Java", "Spring Boot", "Spring MVC", "Hibernate", "JPA",
                "REST APIs", "MySQL", "PostgreSQL", "MongoDB", "Git",
              ]).map((t, i) => (
                <span key={i} className="flex items-center gap-8">
                  <span className="transition-colors hover:text-cyan">{t}</span>
                  <span className="text-border">/</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ---------------- SECTION HEADER ---------------- */

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const isCenter = align === "center";
  return (
    <div
      className={`mb-14 max-w-2xl ${
        isCenter ? "mx-auto text-center" : "text-left"
      }`}
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full glass px-3 py-1 font-mono text-[11px] font-medium text-cyan">
        <span className="h-1 w-1 rounded-full bg-cyan" />
        {eyebrow.toUpperCase()}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-muted-foreground ${isCenter ? "" : "max-w-xl"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function SectionShell({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative py-24 ${className}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[420px] -translate-y-1/2 opacity-40"
        style={{
          background:
            "radial-gradient(600px 300px at 30% 50%, rgba(59,130,246,0.15), transparent 60%), radial-gradient(500px 250px at 80% 50%, rgba(6,182,212,0.12), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">{children}</div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */

function useCounter(target: number, duration = 1400, start: boolean) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return v;
}

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setInView(true),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

function StatCard({
  value,
  suffix,
  label,
  icon: Icon,
}: {
  value: number;
  suffix?: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const n = useCounter(value, 1400, inView);
  return (
    <div
      ref={ref}
      className="neu card-tilt group relative overflow-hidden rounded-2xl p-5"
    >
      <div className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-lg bg-primary/15 text-primary transition-colors group-hover:bg-cyan/20 group-hover:text-cyan">
        <Icon className="h-4 w-4" />
      </div>
      <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">
        {n}
        {suffix}
      </div>
      <div className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

function About() {
  return (
    <SectionShell id="about">
      <SectionHeader
        eyebrow="About Me"
        title={
          <>
            Crafting <span className="text-gradient">enterprise</span> solutions
          </>
        }
        subtitle="Backend-first engineer who loves clean architecture and shipping resilient full-stack products."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Big bio card */}
        <div className="neu relative overflow-hidden rounded-3xl p-8 lg:col-span-7">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/15 blur-3xl" />
          <div className="relative">
            <div className="mb-4 flex items-center gap-2 font-mono text-[11px] text-cyan">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> WHO_AM_I.md
            </div>
            <p className="text-muted-foreground leading-relaxed sm:text-lg">
              I'm a{" "}
              <span className="font-semibold text-foreground">Java Full Stack Developer</span>{" "}
              focused on designing robust backend services and building responsive user
              interfaces. My work spans{" "}
              <span className="text-foreground">REST API design</span>, relational and document
              databases, and integrating everything into end-to-end experiences.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              I care about{" "}
              <span className="font-semibold text-foreground">
                clean, scalable, maintainable code
              </span>
              , modern tooling, and continuously learning new technologies to solve real-world
              problems.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Server, label: "Backend & full stack focus" },
                { icon: Zap, label: "REST API architecture" },
                { icon: Database, label: "SQL & NoSQL databases" },
                { icon: Code2, label: "Clean coding practices" },
                { icon: Cpu, label: "Problem-solving mindset" },
                { icon: Layers, label: "Scalable software design" },
              ].map((f) => (
                <li
                  key={f.label}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-secondary/40 px-3 py-2 text-sm transition-all hover:border-cyan/40 hover:bg-secondary"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-primary text-primary-foreground transition-transform group-hover:scale-110">
                    <f.icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-foreground/90">{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stats grid + highlight card */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <StatCard value={1} suffix="+" label="Years Exp." icon={Briefcase} />
            <StatCard value={3} suffix="+" label="Major Projects" icon={Layers} />
            <StatCard value={15} suffix="+" label="Technologies" icon={Code2} />
            <StatCard value={20} suffix="+" label="REST APIs" icon={Zap} />
          </div>
          <div className="neu card-tilt relative flex-1 overflow-hidden rounded-3xl p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-cyan/15" />
            <div className="relative flex h-full flex-col justify-between gap-4">
              <div>
                <div className="mb-2 font-mono text-[11px] text-cyan">// CURRENTLY</div>
                <div className="font-display text-xl font-semibold leading-snug">
                  Learning{" "}
                  <span className="text-gradient">micro-services</span>,{" "}
                  <span className="text-gradient">Docker</span> and cloud-native Java patterns.
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Spring Cloud", "Kafka", "Docker", "AWS"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border bg-secondary/60 px-3 py-1 font-mono text-[11px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

/* ---------------- EDUCATION ---------------- */

function Education() {
  return (
    <SectionShell id="education">
      <SectionHeader
        eyebrow="Education"
        title={
          <>
            Academic <span className="text-gradient">Journey</span>
          </>
        }
      />

      <div className="mx-auto max-w-3xl">
        <div className="neu card-tilt group relative overflow-hidden rounded-3xl p-8">
          {/* accent glow */}
          <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-cyan/15 blur-3xl transition-all group-hover:bg-primary/25" />
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-cyan to-primary" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="relative">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-primary glow-primary">
                <GraduationCap className="h-8 w-8 text-primary-foreground" />
              </div>
              <div className="absolute -right-1 -bottom-1 grid h-6 w-6 place-items-center rounded-full bg-cyan text-[10px] font-bold text-background">
                B.E
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-cyan/10 px-3 py-1 font-mono text-cyan">
                  2020 — 2024
                </span>
                <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-primary">
                  CGPA 7.21
                </span>
                <span className="rounded-full border border-border px-3 py-1 font-mono text-muted-foreground">
                  Graduated
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">
                Bachelor of Engineering
              </h3>
              <p className="mt-1 text-lg text-foreground/90">
                AP Shah Institute of Technology
              </p>
              <p className="text-sm text-muted-foreground">Mumbai University</p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  { k: "Focus", v: "Computer Engineering" },
                  { k: "Duration", v: "4 Years" },
                  { k: "Location", v: "Mumbai, IN" },
                ].map((d) => (
                  <div
                    key={d.k}
                    className="rounded-xl border border-border bg-secondary/40 px-3 py-2"
                  >
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      {d.k}
                    </div>
                    <div className="mt-0.5 text-sm text-foreground">{d.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

/* ---------------- EXPERIENCE ---------------- */

function Experience() {
  const bullets = [
    "Developed RESTful APIs using Java",
    "Tested backend services using Postman",
    "Managed MongoDB collections",
    "Optimized database operations",
    "Collaborated with development teams",
    "Fixed backend defects",
    "Improved API performance through debugging & optimization",
  ];
  const stack = ["Java", "Spring Boot", "REST APIs", "MongoDB", "Postman", "Git"];

  return (
    <SectionShell id="experience">
      <SectionHeader
        eyebrow="Experience"
        title={
          <>
            Professional <span className="text-gradient">Track Record</span>
          </>
        }
      />

      <div className="relative mx-auto max-w-4xl">
        {/* timeline rail */}
        <div className="absolute left-5 top-4 hidden h-full w-px bg-gradient-to-b from-primary via-cyan to-transparent sm:block" />

        <div className="relative sm:pl-16">
          {/* dot on rail */}
          <div className="absolute left-0 top-6 hidden h-11 w-11 place-items-center rounded-2xl bg-gradient-primary glow-primary sm:grid">
            <Briefcase className="h-5 w-5 text-primary-foreground" />
          </div>

          <div className="neu card-tilt group relative overflow-hidden rounded-3xl p-7 sm:p-8">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-all group-hover:bg-cyan/15" />
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-cyan to-primary" />

            <div className="relative">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="mb-1 font-mono text-[11px] text-cyan">
                    // CURRENT ROLE
                  </div>
                  <h3 className="font-display text-2xl font-bold">
                    Backend Developer
                  </h3>
                  <p className="text-lg text-cyan">ARC Cad Soft Technologies</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="rounded-full glass px-3 py-1 font-mono text-xs text-muted-foreground">
                    Nov 2024 — Oct 2025
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan/10 px-3 py-1 text-[11px] font-medium text-cyan">
                    <MapPin className="h-3 w-3" /> India
                  </span>
                </div>
              </div>

              <div className="mt-5 h-px w-full bg-border" />

              <div className="mt-5 grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2">
                  <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
                    Key Responsibilities
                  </div>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
                    Stack Used
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-border bg-secondary/60 px-2 py-1 font-mono text-[11px] text-foreground/90"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

/* ---------------- SKILLS ---------------- */

const SKILL_GROUPS = [
  {
    icon: Code2,
    title: "Programming",
    items: ["Core Java", "SQL", "HTML", "CSS"],
  },
  {
    icon: Layers,
    title: "Frameworks",
    items: [
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "Hibernate",
      "JDBC",
      "JSP",
      "Servlets",
      "REST APIs",
    ],
  },
  {
    icon: Database,
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    icon: Cpu,
    title: "Concepts",
    items: [
      "OOP",
      "Collections",
      "Exception Handling",
      "Multithreading",
      "File Handling",
    ],
  },
  {
    icon: Wrench,
    title: "Tools",
    items: ["Eclipse", "IntelliJ IDEA", "Maven", "Git", "GitHub", "Postman"],
  },
  {
    icon: Terminal,
    title: "Operating Systems",
    items: ["Linux", "Windows"],
  },
];

function Skills() {
  return (
    <SectionShell id="skills">
      <SectionHeader
        eyebrow="Skills"
        title={
          <>
            Tech <span className="text-gradient">Stack</span>
          </>
        }
        subtitle="The technologies I use to design, build and ship products."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((g, idx) => (
          <div
            key={g.title}
            className="neu card-tilt group relative overflow-hidden rounded-3xl p-6"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-all group-hover:bg-cyan/20" />

            <div className="relative mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary glow-primary transition-transform group-hover:rotate-6">
                  <g.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">
                0{idx + 1}
              </span>
            </div>

            <div className="relative flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span
                  key={s}
                  title={s}
                  className="cursor-default rounded-full border border-border bg-secondary/60 px-3 py-1 font-mono text-xs text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-cyan hover:text-cyan hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="relative mt-5 flex items-center justify-between border-t border-border/60 pt-4 text-[11px] text-muted-foreground">
              <span>{g.items.length} technologies</span>
              <span className="font-mono text-cyan">/{g.title.toLowerCase().replace(/\s+/g, "-")}</span>
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

/* ---------------- SERVICES ---------------- */

const SERVICES = [
  {
    icon: Server,
    title: "Java Full Stack Development",
    desc: "Build secure, scalable enterprise applications using Java technologies.",
    tags: ["Spring Boot", "JPA", "REST"],
  },
  {
    icon: Zap,
    title: "REST API Development",
    desc: "Design and develop high-performance RESTful APIs with Spring Boot.",
    tags: ["OpenAPI", "Postman", "JWT"],
  },
  {
    icon: Palette,
    title: "UI/UX Development",
    desc: "Develop responsive and modern user interfaces for web applications.",
    tags: ["HTML", "CSS", "JS"],
  },
  {
    icon: Bug,
    title: "Bug Fixing & Maintenance",
    desc: "Troubleshoot applications, optimize performance and maintain software quality.",
    tags: ["Debugging", "Perf", "QA"],
  },
];

function Services() {
  return (
    <SectionShell id="services">
      <SectionHeader
        eyebrow="Services"
        title={
          <>
            What I <span className="text-gradient">Do</span>
          </>
        }
        subtitle="End-to-end services from backend architecture to shipping polished UIs."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <div
            key={s.title}
            className="neu card-tilt group relative flex flex-col overflow-hidden rounded-3xl p-6"
          >
            {/* animated gradient border on hover */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "linear-gradient(135deg, rgba(59,130,246,0.35), rgba(6,182,212,0.25))",
                mask:
                  "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                WebkitMask:
                  "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                maskComposite: "exclude",
                WebkitMaskComposite: "xor",
                padding: 1,
              }}
            />
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl transition-all group-hover:bg-cyan/25" />

            <div className="relative flex-1">
              <div className="mb-5 flex items-center justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary glow-primary transition-transform group-hover:scale-110 group-hover:rotate-3">
                  <s.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="font-display text-3xl font-bold text-muted-foreground/30 transition-colors group-hover:text-cyan/60">
                  0{i + 1}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold leading-tight">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-secondary/50 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mt-6 flex items-center gap-1 text-xs font-medium text-cyan opacity-70 transition-opacity group-hover:opacity-100">
              Learn more
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}


const PROJECTS = [
  {
    title: "Bank Management System",
    tag: "Enterprise Web App",
    desc: "Full-stack banking application with account management, transactions and REST APIs.",
    tech: ["Java", "Spring Boot", "JSP", "Servlets", "JDBC", "PostgreSQL", "MySQL", "HTML", "CSS", "JavaScript"],
    features: [
      "User Authentication",
      "Account Management",
      "Deposit & Withdrawal",
      "Balance Enquiry",
      "Transaction History",
      "MVC Architecture",
      "REST API Integration",
    ],
    accent: "from-primary to-cyan",
  },
  {
    title: "Music Store Database Analysis",
    tag: "Data Analytics",
    desc: "SQL-driven analysis of a music store — customer behavior, revenue and business insights.",
    tech: ["PostgreSQL", "SQL", "PgAdmin4"],
    features: [
      "Customer Behavior Analysis",
      "Revenue Analysis",
      "JOIN Queries",
      "Aggregate Functions",
      "CTEs",
      "Sales Optimization",
    ],
    accent: "from-cyan to-primary",
  },
  {
    title: "Blog Management System",
    tag: "Full Stack Platform",
    desc: "Secure blogging platform with role-based auth, CRUD, search, sort and pagination.",
    tech: [
      "Java", "Spring Boot", "Spring MVC", "Spring Security", "Spring Data JPA",
      "Hibernate", "Thymeleaf", "Bootstrap", "MySQL",
    ],
    features: [
      "Role-Based Authorization",
      "Admin Dashboard",
      "CRUD + Search + Pagination",
      "BCrypt Encryption",
      "REST APIs",
      "Postman Testing",
    ],
    accent: "from-primary via-cyan to-primary",
  },
];

function ProjectCard({ p }: { p: (typeof PROJECTS)[number] }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="neu card-tilt group relative flex flex-col overflow-hidden rounded-3xl p-6">
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.accent}`}
      />
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-xs text-primary">
          {p.tag}
        </span>
        <div className="flex gap-2 opacity-70 transition-opacity group-hover:opacity-100">
          <a
            href="https://github.com/prathamleo27/Pra-ham"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid h-8 w-8 place-items-center rounded-lg glass text-muted-foreground hover:text-cyan"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="#"
            aria-label="Live demo"
            className="grid h-8 w-8 place-items-center rounded-lg glass text-muted-foreground hover:text-cyan"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      <h3 className="font-display text-xl font-bold">{p.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.tech.slice(0, expanded ? p.tech.length : 6).map((t) => (
          <span
            key={t}
            className="rounded-md border border-border bg-secondary/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
          >
            {t}
          </span>
        ))}
        {!expanded && p.tech.length > 6 && (
          <span className="rounded-md px-2 py-0.5 font-mono text-[11px] text-cyan">
            +{p.tech.length - 6}
          </span>
        )}
      </div>

      {expanded && (
        <div className="mt-5 animate-reveal">
          <div className="mb-2 text-xs uppercase tracking-widest text-cyan">Features</div>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-xs text-muted-foreground">
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-cyan" /> {f}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-6 inline-flex w-fit items-center gap-1 text-xs font-medium text-cyan hover:underline"
      >
        {expanded ? "Show less" : "View details"} <ArrowRight className="h-3 w-3" />
      </button>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Portfolio"
          title={<>Featured <span className="text-gradient">Projects</span></>}
          subtitle="A selection of full-stack projects showcasing backend engineering and end-to-end delivery."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */

const CONTACTS = [
  { icon: Mail, label: "Email", value: "prathamlotankar27@gmail.com", href: "mailto:prathamlotankar27@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 8433622846", href: "tel:+918433622846" },
  { icon: MapPin, label: "Location", value: "Thane, Maharashtra, India", href: "#map" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/prathamlotankar", href: "http://linkedin.com/in/prathamlotankar/" },
  { icon: Github, label: "GitHub", value: "github.com/prathamleo27", href: "https://github.com/prathamleo27/Pra-ham" },
];

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in name, email and message.");
      return;
    }
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.location.href = `mailto:prathamlotankar27@gmail.com?subject=${encodeURIComponent(
      form.subject || "Portfolio inquiry",
    )}&body=${body}`;
    toast.success("Opening your mail app…");
  };

  const mapSrc = useMemo(
    () =>
      "https://www.google.com/maps?q=Thane,Maharashtra,India&hl=en&z=11&output=embed",
    [],
  );

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Contact"
          title={<>Let's <span className="text-gradient">Build</span> Something</>}
          subtitle="Have a project in mind or want to talk shop? Drop a message."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-3">
            {CONTACTS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="neu card-tilt group flex items-center gap-4 rounded-2xl p-4"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-primary glow-primary transition-transform group-hover:scale-110">
                  <c.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-cyan">{c.label}</div>
                  <div className="truncate text-sm text-foreground">{c.value}</div>
                </div>
              </a>
            ))}
            <a
              href="https://drive.google.com/file/d/1HFG3PEmPZAa-Pj2WEvRIMTbKysfI9uFy/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-primary py-3 text-sm font-semibold text-primary-foreground glow-primary transition-transform hover:scale-[1.02]"
            >
              <Download className="h-4 w-4" /> View Resume
            </a>
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-3 neu space-y-4 rounded-3xl p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">Name</label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="border-border bg-background/40"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">Email</label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="border-border bg-background/40"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">Subject</label>
              <Input
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="What is it about?"
                className="border-border bg-background/40"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">Message</label>
              <Textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me a bit about your project…"
                rows={5}
                className="border-border bg-background/40"
              />
            </div>
            <Button
              type="submit"
              className="w-full rounded-full bg-gradient-primary text-primary-foreground glow-primary hover:opacity-95"
            >
              <Send className="mr-2 h-4 w-4" /> Send Message
            </Button>
          </form>
        </div>

        <div id="map" className="mt-10 overflow-hidden rounded-3xl border border-border">
          <iframe
            title="Thane map"
            src={mapSrc}
            className="h-[320px] w-full grayscale-[30%]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------- FOOTER + BACK TO TOP ---------------- */

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 md:flex-row md:px-8">
        <p className="text-sm text-muted-foreground">
          Designed & Developed by{" "}
          <span className="text-gradient font-semibold">Pratham Pramod Lotankar</span>
        </p>
        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: "https://github.com/prathamleo27/Pra-ham" },
            { icon: Linkedin, href: "http://linkedin.com/in/prathamlotankar/" },
            { icon: Mail, href: "mailto:prathamlotankar27@gmail.com" },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-full glass text-muted-foreground transition hover:text-cyan hover:glow-cyan"
            >
              <s.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-lg glow-primary transition-transform hover:scale-110"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
