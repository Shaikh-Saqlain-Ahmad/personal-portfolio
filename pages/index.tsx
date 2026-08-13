import Head from "next/head";
import Image from "next/image";
import {
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  GithubIcon,
  Workflow,
  Sparkles,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/sections/section-heading";
import { cn } from "@/lib/utils";
import my_pic from "@/public/Saqlain_pic.png";

const techIconMap: Record<string, string> = {
  React:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Next.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  TypeScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-plain.svg",
  "Tailwind CSS":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  "Node.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  FastAPI:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  PHP: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  Firebase:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  Flutter:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
  WordPress:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
  Dart: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
  Python:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  "Photoshop API":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg",
  SCSS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
  Elementor:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
};

// Icons for stack items that aren't in devicon (AI / automation tooling).
const techLucideMap: Record<string, LucideIcon> = {
  n8n: Workflow,
  "AI Automation": Sparkles,
  "Mobile Development": Smartphone,
};

const heroStats = [
  { label: "Years shipping", value: "2+" },
  { label: "Projects delivered", value: "10+" },
  { label: "Focus", value: "Web · AI · Automation" },
];

const contactItems = [
  { label: "Email", value: profile.email, icon: Mail },
  { label: "Phone", value: profile.phone, icon: Phone },
  { label: "Location", value: profile.location, icon: MapPin },
  {
    label: "GitHub",
    value: profile.github,
    icon: GithubIcon,
    href: profile.github,
  },
];

const pageBackground =
  "bg-[radial-gradient(circle_at_top,_hsla(268,70%,92%,0.7),_transparent_60%)]";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>{`${profile.name} · Portfolio`}</title>
        <meta
          name="description"
          content="Shaikh Saqlain Ahmad · Full-stack & AI automation developer helping agencies ship modern products."
        />
      </Head>
      <main className={cn("relative min-h-screen text-foreground", pageBackground)}>
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-60" />
        <div className="relative z-10 flex flex-col gap-24 pb-24">
          <SiteHeader />
          <HeroSection />
          <TechStackSection />
          <ProjectsSection />
          <TestimonialsSection />
          <ExperienceSection />
          <EducationSkillsSection />
          <ContactSection />
        </div>
      </main>
    </>
  );
}

function SiteHeader() {
  return (
    <header className="container flex flex-col gap-6 pt-10 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.4em] text-primary/70">
          Portfolio
        </p>
        <h1 className="text-3xl font-semibold text-foreground md:text-4xl">
          {profile.name}
        </h1>
        <p className="text-base text-muted-foreground">{profile.title}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" asChild>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </Button>
        <Button asChild>
          <a href={`mailto:${profile.email}`}>Start a project</a>
        </Button>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="container grid items-stretch gap-8 lg:grid-cols-[1.15fr,0.85fr]">
      <Card className="gradient-border relative overflow-hidden soft-shadow">
        <div className="relative z-10 space-y-6">
          <Badge className="bg-primary/15 text-xs text-primary">
            {profile.availability}
          </Badge>
          <h2 className="text-4xl font-semibold leading-tight md:text-5xl">
            Crafting reliable web, AI &amp; cross-platform products that scale
            with your roadmap.
          </h2>
          <p className="text-lg text-muted-foreground">{profile.summary}</p>
          <ul className="space-y-3 text-sm">
            {profile.heroHighlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-l-2 border-primary/40 pl-4 text-base text-foreground/80"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href={`mailto:${profile.email}`}>
                Let&apos;s talk <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub profile
              </a>
            </Button>
          </div>
        </div>
      </Card>

      <div className="flex flex-col gap-6">
        <Card className="flex flex-col items-center gap-4 text-center soft-shadow">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primary/40 to-fuchsia-400/30 blur-md" />
            <div className="relative h-36 w-36 overflow-hidden rounded-full ring-2 ring-primary/30">
              <Image
                src={my_pic}
                alt={profile.name}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground">
              {profile.name}
            </p>
            <p className="text-sm text-muted-foreground">{profile.title}</p>
            <p className="mt-1 inline-flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" /> {profile.location}
            </p>
          </div>
        </Card>
        <Card className="grid grid-cols-3 gap-4 soft-shadow">
          {heroStats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-xl font-semibold text-foreground">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] uppercase leading-tight tracking-wide text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </Card>
      </div>
    </section>
  );
}

function TechStackSection() {
  return (
    <section className="container">
      <Card className="flex flex-col gap-6 soft-shadow md:flex-row md:items-center md:justify-between">
        <div className="space-y-2 md:max-w-sm">
          <p className="text-sm uppercase tracking-[0.3em] text-primary/70">
            Tech Focus
          </p>
          <h3 className="text-2xl font-semibold text-foreground">
            Tools that keep delivery lean.
          </h3>
          <p className="text-muted-foreground">
            Lean, composable stacks and AI automations so new features stay
            maintainable months after launch.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {profile.techStack.map((item) => (
            <TechPill
              key={item}
              label={item}
              iconSrc={techIconMap[item]}
              Icon={techLucideMap[item]}
            />
          ))}
        </div>
      </Card>
    </section>
  );
}

type TechPillProps = { label: string; iconSrc?: string; Icon?: LucideIcon };

function TechPill({ label, iconSrc, Icon }: TechPillProps) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-2 transition-colors hover:border-primary/40 hover:bg-secondary">
      {iconSrc ? (
        <Image
          src={iconSrc}
          alt={label}
          width={20}
          height={20}
          className="h-5 w-5 object-contain"
        />
      ) : Icon ? (
        <Icon className="h-5 w-5 text-primary" />
      ) : (
        <span className="h-2 w-2 rounded-full bg-primary" />
      )}
      <span className="text-sm font-medium text-foreground">{label}</span>
    </div>
  );
}

function ProjectsSection() {
  return (
    <section className="container space-y-10" id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Product work that balances UX with delivery speed."
        description="A mix of web apps, AI automations, and WordPress builds delivered for agencies and businesses."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {profile.projects.map((project) => (
          <Card
            key={project.name}
            className="flex flex-col justify-between soft-shadow transition-transform hover:-translate-y-1"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-secondary/70">
                  <Image
                    src={project.icon}
                    alt={`${project.name} icon`}
                    width={30}
                    height={30}
                    className="h-7 w-7 object-contain"
                  />
                </div>
                <div>
                  <CardTitle>{project.name}</CardTitle>
                  <CardDescription>{project.period}</CardDescription>
                </div>
              </div>
              <p className="text-sm text-foreground/80">{project.description}</p>
              <p className="text-sm text-muted-foreground">
                {project.highlight}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Badge key={tech} variant="outline">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-4">
              <span className="text-xs uppercase tracking-[0.3em] text-primary/60">
                {project.category}
              </span>
              <Button
                variant={project.href ? "default" : "outline"}
                size="sm"
                disabled={!project.href}
              >
                {project.href ? (
                  <>
                    {project.linkLabel ?? "View project"}
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </>
                ) : (
                  project.linkLabel ?? "Link coming soon"
                )}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="container space-y-10">
      <SectionHeading
        eyebrow="Testimonials"
        title="Clients who trusted the delivery process."
        description="Short notes from founders and product teams across SaaS, service, and eCommerce projects."
      />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {profile.testimonials.map((testimonial) => (
          <Card
            key={`${testimonial.client}-${testimonial.project}`}
            className="flex h-full flex-col justify-between soft-shadow"
          >
            <p className="text-lg leading-relaxed text-foreground/90">
              “{testimonial.quote}”
            </p>
            <div className="mt-4 space-y-2 border-t border-border/60 pt-4">
              <div className="flex items-center gap-2">
                <p className="text-base font-semibold text-foreground">
                  {testimonial.client}
                </p>
                <Badge variant="outline">{testimonial.project}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="container space-y-10" id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Delivering for agencies, startups, and service brands."
        description="Highlights from both corporate and freelance tracks."
      />
      <div className="space-y-6">
        {profile.experiences.map((exp) => (
          <Card key={exp.company} className="space-y-4 soft-shadow">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {exp.role}
                </h3>
                <p className="text-muted-foreground">{exp.company}</p>
              </div>
              <div className="text-left text-sm text-muted-foreground md:text-right">
                <p>{exp.period}</p>
                <p>{exp.location}</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-foreground/80">
              {exp.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {bullet}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}

function EducationSkillsSection() {
  return (
    <section className="container grid gap-6 md:grid-cols-2">
      <Card className="space-y-5 soft-shadow">
        <SectionHeading
          eyebrow="Education"
          title="Grounded in software engineering fundamentals."
        />
        <div className="space-y-4">
          {profile.education.map((edu) => (
            <div
              key={edu.institution}
              className="rounded-2xl border border-border bg-secondary/40 p-4"
            >
              <p className="text-lg font-semibold">{edu.institution}</p>
              <p className="text-sm text-muted-foreground">{edu.credential}</p>
              <p className="text-xs text-muted-foreground">
                {edu.period} — {edu.location}
              </p>
            </div>
          ))}
        </div>
      </Card>
      <Card className="space-y-5 soft-shadow">
        <SectionHeading
          eyebrow="Skills"
          title="Technical depth + collaborative habits."
        />
        <div className="space-y-4 text-sm text-foreground/80">
          <SkillList title="Technical" items={profile.skills.technical} />
          <SkillList title="Soft Skills" items={profile.skills.soft} />
          <SkillList title="Languages" items={profile.skills.languages} />
        </div>
      </Card>
    </section>
  );
}

function SkillList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.3em] text-primary/70">
        {title}
      </p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item} variant="outline">
            {item}
          </Badge>
        ))}
      </ul>
    </div>
  );
}

function ContactSection() {
  return (
    <section className="container">
      <Card className="grid grid-cols-1 gap-6 soft-shadow lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-4">
          <SectionHeading
            eyebrow="Contact"
            title="Have a project? Let’s align on timelines and scope."
            description="Fast, maintainable builds and AI automations. I’m happy to collaborate with in-house teams or other vendors."
          />
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href={`mailto:${profile.email}`}>
                Send an email <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                Connect on LinkedIn
              </a>
            </Button>
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-secondary/40 p-6">
          <ul className="space-y-4 text-sm text-foreground/80">
            {contactItems.map(({ label, value, icon: Icon, href }) => (
              <li key={label} className="flex w-full">
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center gap-3 rounded-2xl p-2 transition-opacity hover:opacity-80"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                        {label}
                      </p>
                      <p className="text-base text-foreground/90 break-words">
                        {value}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex w-full items-center gap-3 rounded-2xl p-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                        {label}
                      </p>
                      <p className="text-base text-foreground/90 break-words">
                        {value}
                      </p>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </section>
  );
}
