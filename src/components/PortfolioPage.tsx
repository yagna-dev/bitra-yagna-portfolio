import { useState, type FormEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import emailjs from "@emailjs/browser";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  certifications,
  education,
  internships,
  navigationItems,
  projects,
  skillGroups,
} from "@/components/portfolio-data";
import { contactSubmissionSchema } from "@/lib/contact-schema";
import { submitContactSubmission } from "@/lib/contact.functions";

type ContactFormState = {
  name: string;
  email: string;
  message: string;
  website: string;
};

type ContactField = "name" | "email" | "message";
type SubmissionState = "idle" | "sending" | "success" | "error";

const emptyContactForm: ContactFormState = { name: "", email: "", message: "", website: "" };

function SectionHeading({
  eyebrow,
  title,
  aside,
}: {
  eyebrow: string;
  title: string;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-9 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 sm:mb-12">
      <div className="min-w-0">
        <p className="mb-3 flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-portfolio-orange">
          <span className="h-0.5 w-5 shrink-0 bg-portfolio-orange" />
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
          {title}
        </h2>
      </div>
      {aside}
    </div>
  );
}

function ProjectArtwork({ kind }: { kind: (typeof projects)[number]["visual"] }) {
  if (kind === "placement") {
    return (
      <div aria-hidden="true" className="project-artwork bg-muted p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
          <div className="min-w-0">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Placement eligibility
            </p>
            <p className="mt-1 truncate font-display text-sm font-semibold text-foreground">
              Academic benchmarks
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-portfolio-orange-soft px-2.5 py-1 text-[0.65rem] font-semibold text-portfolio-orange-foreground">
            Filtered
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-[0.62rem]">
          {[
            ["Student", "Candidate"],
            ["CGPA", "Benchmark"],
            ["Status", "Eligible"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-sm border border-border bg-card px-2 py-2.5">
              <p className="text-muted-foreground">{label}</p>
              <p className="mt-1 truncate font-semibold text-foreground">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-sm border border-border bg-card px-2.5 py-2 text-[0.62rem] text-muted-foreground">
          <span className="size-1.5 shrink-0 rounded-full bg-portfolio-orange" />
          Multiple criteria applied
        </div>
      </div>
    );
  }

  if (kind === "skillswap") {
    return (
      <div aria-hidden="true" className="project-artwork bg-portfolio-orange-soft p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              SkillSwap
            </p>
            <p className="mt-1 font-display text-sm font-semibold text-foreground">
              Find a skill match
            </p>
          </div>
          <div className="flex -space-x-2">
            <span className="grid size-8 place-items-center rounded-full border-2 border-card bg-portfolio-orange text-[0.58rem] font-bold text-portfolio-orange-foreground">
              JS
            </span>
            <span className="grid size-8 place-items-center rounded-full border-2 border-card bg-foreground text-[0.58rem] font-bold text-background">
              UI
            </span>
            <span className="grid size-8 place-items-center rounded-full border-2 border-card bg-card text-[0.58rem] font-bold text-foreground">
              AI
            </span>
          </div>
        </div>
        <div className="mt-4 rounded-sm border border-border/70 bg-card p-3">
          <div className="flex items-center gap-2 border-b border-border pb-2">
            <span className="grid size-7 place-items-center rounded-full bg-muted text-[0.55rem] font-bold text-foreground">
              CSE
            </span>
            <span className="text-[0.65rem] font-semibold text-foreground">Student skill exchange</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-muted px-2 py-1 text-[0.58rem] text-foreground">Java</span>
            <span className="rounded-full bg-muted px-2 py-1 text-[0.58rem] text-foreground">React.js</span>
            <span className="rounded-full bg-portfolio-orange px-2 py-1 text-[0.58rem] font-semibold text-portfolio-orange-foreground">
              Matched
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="project-artwork bg-muted p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
          AI Snake Game
        </p>
        <p className="text-[0.6rem] font-semibold text-foreground">Score tracking</p>
      </div>
      <div className="snake-board mt-3 rounded-sm border border-border bg-card p-2">
        {Array.from({ length: 40 }, (_, index) => {
          const snakeCells = [11, 12, 13, 21, 29, 30, 31, 39];
          const isSnake = snakeCells.includes(index);
          const isFood = index === 18;
          return (
            <span
              key={index}
              className={isSnake ? "snake-cell snake-cell-snake" : isFood ? "snake-cell snake-cell-food" : "snake-cell"}
            />
          );
        })}
      </div>
    </div>
  );
}

function SocialLinks({ compact = false }: { compact?: boolean }) {
  const linkClass = compact
    ? "inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-portfolio-orange"
    : "grid size-10 shrink-0 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-portfolio-orange hover:text-portfolio-orange";

  return (
    <div className={compact ? "flex flex-wrap gap-x-5 gap-y-3" : "flex items-center gap-2"}>
      <a
        aria-label="GitHub"
        className={linkClass}
        href="https://github.com/yagna-dev"
        rel="noreferrer"
        target="_blank"
      >
        <Github aria-hidden="true" size={compact ? 15 : 17} />
        {compact ? "GitHub" : null}
      </a>
      <a
        aria-label="LinkedIn"
        className={linkClass}
        href="https://linkedin.com/in/yagnanarayana/"
        rel="noreferrer"
        target="_blank"
      >
        <Linkedin aria-hidden="true" size={compact ? 15 : 17} />
        {compact ? "LinkedIn" : null}
      </a>
      <a aria-label="Email" className={linkClass} href="mailto:yagnanarayanabitra@gmail.com">
        <Mail aria-hidden="true" size={compact ? 15 : 17} />
        {compact ? "Email" : null}
      </a>
    </div>
  );
}

export function PortfolioPage() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState<ContactFormState>(emptyContactForm);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  function updateField(field: ContactField, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => {
      const nextErrors = { ...current };
      delete nextErrors[field];
      return nextErrors;
    });
    setSubmissionState("idle");
  }

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactSubmissionSchema.safeParse(form);

    if (!parsed.success) {
      const nextErrors: Partial<Record<ContactField, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field === "name" || field === "email" || field === "message") {
          nextErrors[field] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setSubmissionState("idle");
      return;
    }

    setFieldErrors({});
    setSubmissionState("sending");

    try {
      await emailjs.send(
        "service_a7g07sc",      // e.g. "service_xxxxxxx"
        "template_axdhcaf",
        {
          from_name: parsed.data.name,
          from_email: parsed.data.email,
          message: parsed.data.message,
        },
        "VexsZMYCkDl8deXc1"       // e.g. "xxxxxxxxxxxxxxx"
      );
      setForm(emptyContactForm);
      setSubmissionState("success");
    } catch {
      setSubmissionState("error");
    }
  }

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3.5 sm:px-8 lg:flex lg:justify-between lg:px-10">
          <a aria-label="Bitra Yagna Narayana, back to top" className="flex min-w-0 items-center gap-3" href="#top">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-foreground font-display text-xs font-semibold text-background">
              BYN
            </span>
            <span className="truncate font-display text-sm font-semibold text-foreground sm:text-base">
              Bitra Yagna Narayana
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground xl:text-sm"
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-2">
            <Button
              asChild
              className="h-9 bg-portfolio-orange px-3 text-xs text-portfolio-orange-foreground shadow-none hover:bg-portfolio-orange/90 sm:px-4 sm:text-sm"
            >
              <a href="#contact">
                Get In Touch <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </Button>
            <Button
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              className="lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              size="icon"
              variant="outline"
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
        {menuOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="grid grid-cols-2 gap-1 border-t border-border/70 px-5 py-3 sm:grid-cols-3 sm:px-8 lg:hidden"
            id="mobile-navigation"
          >
            {navigationItems.map((item) => (
              <a
                key={item.href}
                className="rounded-sm px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main>
        <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:min-h-[690px] lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-10 lg:pb-24 lg:pt-20">
          <div className="order-2 min-w-0 lg:order-1">
            <p className="mb-5 flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.13em] text-portfolio-orange">
              <span className="h-0.5 w-7 bg-portfolio-orange" />
              Software Developer
            </p>
            <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
              Bitra Yagna
              <br />
              <span className="text-portfolio-orange">Narayana</span>
            </h1>
            <p className="mt-5 font-display text-base font-medium text-foreground sm:text-lg">
              Software Developer <span className="text-portfolio-orange">|</span> B.Tech CSE Student
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="text-portfolio-orange" size={16} />
              Chirala, AP
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              Results-oriented Computer Science scholar with expertise in Java, Python, and React frontend development. Proven ability to translate functional software requirements into clean, responsive web application architectures. Certified Salesforce Platform Developer I with hands-on experience through technical virtual internships spanning AI, Cloud Infrastructure, and Data Analytics.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                asChild
                className="h-11 bg-portfolio-orange px-5 text-sm text-portfolio-orange-foreground shadow-none hover:bg-portfolio-orange/90"
                size="lg"
              >
                <a href="#projects">
                  View Projects <ArrowDownRight aria-hidden="true" size={17} />
                </a>
              </Button>
              <Button asChild className="h-11 px-5" size="lg" variant="outline">
                <a href="#contact">Contact Me</a>
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">Connect</span>
              <SocialLinks compact />
            </div>
          </div>

          <div className="order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:max-w-[470px]">
            <div className="relative mx-auto aspect-square w-full">
              <svg
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
                fill="none"
                viewBox="0 0 440 440"
              >
                <circle cx="220" cy="220" r="176" stroke="var(--border)" strokeWidth="1" />
                <circle cx="220" cy="220" r="157" stroke="var(--border)" strokeDasharray="2 9" strokeWidth="1" />
                <path
                  d="M 76 297 A 174 174 0 1 1 361 300"
                  stroke="var(--portfolio-orange)"
                  strokeLinecap="round"
                  strokeWidth="16"
                />
                <path
                  d="M 353 83 A 187 187 0 0 1 399 170"
                  stroke="var(--foreground)"
                  strokeLinecap="round"
                  strokeWidth="4"
                />
              </svg>
            <div
                aria-label="Bitra Yagna Narayana profile photo"
                className="absolute inset-[18%] overflow-hidden rounded-full border-8 border-background bg-muted shadow-sm"
              >
                <img
                  src="https://i.postimg.cc/0jRq1mD4/Whats-App-Image-2026-12-01-at-4-06-29-PM.jpg"
                  alt="Bitra Yagna Narayana"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="absolute bottom-[15%] left-0 flex items-center gap-2 rounded-sm bg-foreground px-4 py-3 text-background shadow-lg">
                <MapPin aria-hidden="true" className="text-portfolio-orange" size={17} />
                <span className="font-display text-sm font-semibold">Chirala, AP</span>
              </div>
              <div className="absolute right-[2%] top-[15%] grid size-12 place-items-center rounded-full border border-border bg-background text-portfolio-orange">
                <Code2 aria-hidden="true" size={20} />
              </div>
              <div className="absolute bottom-[19%] right-[4%] grid size-9 place-items-center rounded-full bg-portfolio-orange text-portfolio-orange-foreground">
                <span aria-hidden="true" className="font-display text-xs font-bold">01</span>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-muted/50" id="about">
          <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-10">
            <div>
              <p className="mb-3 flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-portfolio-orange">
                <span className="h-0.5 w-5 bg-portfolio-orange" />
                About
              </p>
              <h2 className="max-w-md font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
                Building with a strong computer science foundation.
              </h2>
            </div>
            <div className="max-w-3xl lg:pt-8">
              <p className="text-base leading-8 text-muted-foreground">
                Results-oriented Computer Science scholar with expertise in Java, Python, and React frontend development. Proven ability to translate functional software requirements into clean, responsive web application architectures. Certified Salesforce Platform Developer I with hands-on experience through technical virtual internships spanning AI, Cloud Infrastructure, and Data Analytics.
              </p>
              <a
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-portfolio-orange"
                href="#experience"
              >
                View virtual internships <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10" id="skills">
          <SectionHeading eyebrow="Skills" title="Technical skills" />
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <article key={group.title} className="border border-border bg-card p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between gap-4 border-b border-border pb-4">
                  <h3 className="font-display text-lg font-semibold text-foreground">{group.title}</h3>
                  <span className="grid size-9 shrink-0 place-items-center rounded-sm bg-foreground font-display text-xs font-semibold text-background">
                    {group.number}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, index) => (
                    <span
                      key={skill}
                      className={
                        index === 0
                          ? "rounded-full bg-portfolio-orange px-3 py-1.5 text-xs font-semibold text-portfolio-orange-foreground"
                          : "rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
                      }
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-muted/40" id="projects">
          <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
            <SectionHeading
              eyebrow="Selected work"
              title="Featured projects"
              aside={
                <span className="hidden items-center gap-2 text-xs font-semibold text-muted-foreground sm:flex">
                  03 projects <ArrowDownRight aria-hidden="true" size={15} />
                </span>
              }
            />
            <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <article key={project.number} className="group relative border border-border bg-card p-3.5 transition-transform duration-300 hover:-translate-y-1 sm:p-4">
                  <div className="relative">
                    <ProjectArtwork kind={project.visual} />
                    <span className="absolute -bottom-3 right-3 grid size-12 place-items-center rounded-sm bg-foreground font-display text-lg font-medium text-background shadow-md">
                      {project.number}
                    </span>
                  </div>
                  <div className="px-1 pb-1 pt-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="min-w-0 font-display text-lg font-semibold leading-snug text-foreground sm:text-xl">
                        {project.title}
                      </h3>
                      <span className="shrink-0 rounded-full border border-border px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                        {project.year}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-portfolio-orange-soft px-2.5 py-1 text-[0.68rem] font-medium text-portfolio-orange-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <ul className="mt-5 space-y-3">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-portfolio-orange" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                      <Button disabled title="Project link not provided" type="button" variant="outline" size="sm">
                        Live Demo <ArrowUpRight aria-hidden="true" />
                      </Button>
                      <Button disabled title="Project link not provided" type="button" variant="ghost" size="sm">
                        <Github aria-hidden="true" /> GitHub Repo
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10" id="experience">
          <SectionHeading eyebrow="Experience" title="Virtual internships" />
          <div className="relative ml-2 border-l border-border pl-6 sm:ml-4 sm:pl-10">
            {internships.map((internship, index) => (
              <article key={internship.title} className={index === internships.length - 1 ? "relative pb-0" : "relative pb-9 sm:pb-11"}>
                <span className="absolute -left-[31px] top-1.5 size-3 rounded-full border-2 border-background bg-portfolio-orange ring-1 ring-portfolio-orange sm:-left-[47px]" />
                <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-6">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold leading-snug text-foreground sm:text-xl">{internship.title}</h3>
                    <p className="mt-1 text-sm font-medium text-portfolio-orange">{internship.organization}</p>
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{internship.description}</p>
                  </div>
                  <span className="whitespace-nowrap pt-1 text-xs font-semibold text-muted-foreground sm:text-right">{internship.dates}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-muted/50" id="certifications">
          <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 lg:px-10">
            <div id="education">
              <SectionHeading eyebrow="Education" title="Education" />
              <div className="space-y-0">
                {education.map((item, index) => (
                  <article key={item.institution} className={index === 0 ? "border-t border-border py-5" : "border-y border-border py-5"}>
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                      <h3 className="min-w-0 font-display text-base font-semibold leading-snug text-foreground sm:text-lg">{item.institution}</h3>
                      <span className="whitespace-nowrap text-xs font-semibold text-muted-foreground">{item.dates}</span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{item.program}</p>
                    <p className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-portfolio-orange">
                      <Award aria-hidden="true" size={14} /> {item.result}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading eyebrow="Certifications" title="Credentials" />
              <div className="grid gap-3 sm:grid-cols-2">
                {certifications.map((certification, index) => (
                  <article key={certification.title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 border border-border bg-card p-4">
                    <span className={index % 2 === 0 ? "grid size-9 place-items-center rounded-sm bg-portfolio-orange text-portfolio-orange-foreground" : "grid size-9 place-items-center rounded-sm bg-foreground text-background"}>
                      <Award aria-hidden="true" size={17} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-semibold leading-snug text-foreground">{certification.title}</h3>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs text-muted-foreground">{certification.organization}</p>
                        <span className="text-xs font-semibold text-portfolio-orange">{certification.year}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-foreground text-background" id="contact">
          <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10">
            <div>
              <p className="mb-3 flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-portfolio-orange">
                <span className="h-0.5 w-5 bg-portfolio-orange" />
                Contact
              </p>
              <h2 className="max-w-lg font-display text-3xl font-semibold leading-tight sm:text-4xl">
                Get in touch.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-background/70">
                Bitra Yagna Narayana
              </p>

              <div className="mt-8 space-y-4">
                <a className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-3 text-sm transition-colors hover:text-portfolio-orange" href="mailto:yagnanarayanabitra@gmail.com">
                  <span className="grid size-10 place-items-center rounded-sm border border-background/20 text-portfolio-orange"><Mail aria-hidden="true" size={17} /></span>
                  <span className="min-w-0 break-all">yagnanarayanabitra@gmail.com</span>
                </a>
                <a className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-3 text-sm transition-colors hover:text-portfolio-orange" href="tel:+919000647366">
                  <span className="grid size-10 place-items-center rounded-sm border border-background/20 text-portfolio-orange"><Phone aria-hidden="true" size={17} /></span>
                  <span>+91 9000647366</span>
                </a>
                <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-3 text-sm">
                  <span className="grid size-10 place-items-center rounded-sm border border-background/20 text-portfolio-orange"><MapPin aria-hidden="true" size={17} /></span>
                  <span>Chirala, AP</span>
                </div>
                <a className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-3 text-sm transition-colors hover:text-portfolio-orange" href="https://linkedin.com/in/yagnanarayana/" rel="noreferrer" target="_blank">
                  <span className="grid size-10 place-items-center rounded-sm border border-background/20 text-portfolio-orange"><Linkedin aria-hidden="true" size={17} /></span>
                  <span className="break-all">linkedin.com/in/yagnanarayana/</span>
                </a>
                <a className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-3 text-sm transition-colors hover:text-portfolio-orange" href="https://github.com/yagna-dev" rel="noreferrer" target="_blank">
                  <span className="grid size-10 place-items-center rounded-sm border border-background/20 text-portfolio-orange"><Github aria-hidden="true" size={17} /></span>
                  <span>github.com/yagna-dev</span>
                </a>
              </div>
            </div>

            <form className="bg-background p-5 text-foreground sm:p-7" noValidate onSubmit={handleContactSubmit}>
              <div className="mb-6">
                <p className="font-display text-xl font-semibold">Send a message</p>
                <p className="mt-1 text-sm text-muted-foreground">Your message will be sent securely.</p>
              </div>
              <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  autoComplete="off"
                  id="contact-website"
                  name="website"
                  onChange={(event) => setForm((current) => ({ ...current, website: event.target.value }))}
                  tabIndex={-1}
                  value={form.website}
                />
              </div>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium" htmlFor="contact-name">Your Name</label>
                  <input
                    aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                    aria-invalid={Boolean(fieldErrors.name)}
                    autoComplete="name"
                    className="h-11 w-full rounded-sm border border-input bg-background px-3 text-sm text-foreground outline-none transition focus:border-portfolio-orange focus:ring-2 focus:ring-portfolio-orange/20"
                    id="contact-name"
                    maxLength={100}
                    onChange={(event) => updateField("name", event.target.value)}
                    value={form.name}
                  />
                  {fieldErrors.name ? <p className="mt-1 text-xs text-destructive" id="contact-name-error">{fieldErrors.name}</p> : null}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium" htmlFor="contact-email">Your Email</label>
                  <input
                    aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                    aria-invalid={Boolean(fieldErrors.email)}
                    autoComplete="email"
                    className="h-11 w-full rounded-sm border border-input bg-background px-3 text-sm text-foreground outline-none transition focus:border-portfolio-orange focus:ring-2 focus:ring-portfolio-orange/20"
                    id="contact-email"
                    maxLength={255}
                    onChange={(event) => updateField("email", event.target.value)}
                    type="email"
                    value={form.email}
                  />
                  {fieldErrors.email ? <p className="mt-1 text-xs text-destructive" id="contact-email-error">{fieldErrors.email}</p> : null}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium" htmlFor="contact-message">Message</label>
                  <textarea
                    aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                    aria-invalid={Boolean(fieldErrors.message)}
                    className="min-h-32 w-full resize-y rounded-sm border border-input bg-background px-3 py-3 text-sm text-foreground outline-none transition focus:border-portfolio-orange focus:ring-2 focus:ring-portfolio-orange/20"
                    id="contact-message"
                    maxLength={2000}
                    onChange={(event) => updateField("message", event.target.value)}
                    value={form.message}
                  />
                  {fieldErrors.message ? <p className="mt-1 text-xs text-destructive" id="contact-message-error">{fieldErrors.message}</p> : null}
                </div>
              </div>
              <div aria-live="polite" className="min-h-6 pt-3" role="status">
                {submissionState === "success" ? <p className="text-sm font-medium text-portfolio-orange">Thanks, your message has been received.</p> : null}
                {submissionState === "error" ? <p className="text-sm font-medium text-destructive">Your message could not be sent. Please try again.</p> : null}
                {submissionState === "sending" ? <p className="text-sm text-muted-foreground">Sending your message…</p> : null}
              </div>
              <Button
                className="mt-2 h-11 w-full bg-portfolio-orange text-sm text-portfolio-orange-foreground shadow-none hover:bg-portfolio-orange/90"
                disabled={submissionState === "sending"}
                type="submit"
              >
                {submissionState === "sending" ? "Sending…" : "Send Message"}
                <Send aria-hidden="true" size={16} />
              </Button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-5 px-5 py-6 sm:px-8 lg:px-10">
          <div className="min-w-0">
            <p className="truncate text-xs text-muted-foreground">© 2026 Bitra Yagna Narayana. Built with React.</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {navigationItems.map((item) => (
                <a key={item.href} className="text-xs text-muted-foreground transition-colors hover:text-portfolio-orange" href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <SocialLinks />
            <a aria-label="Back to top" className="grid size-10 place-items-center rounded-full bg-foreground text-background transition-colors hover:bg-portfolio-orange hover:text-portfolio-orange-foreground" href="#top">
              <ArrowUp aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}