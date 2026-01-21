import Head from "next/head";
import Image from "next/image";
import { ArrowRight, ExternalLink, Mail, MapPin, Phone,  GithubIcon } from "lucide-react";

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
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-line.svg",
  TypeScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-plain.svg",
  "Tailwind CSS":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  "Node.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  FastAPI:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  PHP: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-plain.svg",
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
};

const heroStats = [
  { label: "Years shipping", value: "2+" },
  { label: "Projects delivered", value: "8" },
  { label: "Tech stacks", value: "Web · Mobile · Automations" },
];

const contactItems = [
  { label: "Email", value: profile.email, icon: Mail },
  { label: "Phone", value: profile.phone, icon: Phone },
  { label: "Location", value: profile.location, icon: MapPin },
  {label: "GitHub", value: profile.github, icon: GithubIcon, href: profile.github},
];

const gradientBackground =
  "bg-[radial-gradient(circle_at_top,rgba(120,38,255,0.35),rgba(18,6,28,0.95))]";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>{`${profile.name} · Portfolio`}</title>
        <meta
          name="description"
          content="Shaikh Saqlain Ahmad · Full-stack engineer helping agencies ship modern products."
        />
      </Head>
      <main className={cn("min-h-screen text-white", gradientBackground)}>
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:36px_36px] opacity-30" />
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
        <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">
          Portfolio
        </p>
        <h1 className="text-3xl font-semibold text-white md:text-4xl">
          {profile.name}
        </h1>
        <p className="text-base text-muted-foreground">{profile.title}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild >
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
    <section className="container grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
      <Card className="gradient-border relative overflow-hidden">
        <div className="relative z-10 space-y-6">
          <Badge className="bg-primary/20 text-xs text-primary">
            {profile.availability}
          </Badge>
          <h2 className="text-4xl font-semibold leading-tight md:text-5xl">
            Crafting reliable web & cross-platform products that scale with your
            roadmap.
          </h2>
          <p className="text-lg text-muted-foreground">{profile.summary}</p>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {profile.heroHighlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 border-l border-primary/40 pl-4 text-base text-white/80"
              >
                <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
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
            <Button variant="secondary" size="lg" asChild>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub profile
              </a>
            </Button>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-fuchsia-400/5 blur-2xl" />
      </Card>
      <div className="flex flex-col gap-6">
        <Card className="flex h-full flex-col justify-between">
          <div className="flex flex-col gap-4">
            <div className="aspect-square overflow-hidden rounded-2xl border border-dashed border-primary/50 bg-secondary/40">
              {/* Added an image here */}
              <Image
                src={my_pic}
                alt="Doctor Portrait"
                className="h-full w-full object-cover" // Ensure the image fills and covers the space
              />
            </div>
          
          </div>
        </Card>
        <Card className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {heroStats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="text-2xl font-semibold text-white">{stat.value}</p>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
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
      <Card className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
            Tech Focus
          </p>
          <h3 className="text-2xl font-semibold text-white">
            Tools that keeps delivery lean.
          </h3>
          <p className="text-muted-foreground">
            Lean, composable stacks so new features stay maintainable months
            after launch.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {profile.techStack.map((item) => (
            <TechPill key={item} label={item} iconSrc={techIconMap[item]} />
          ))}
        </div>
      </Card>
    </section>
  );
}

type TechPillProps = { label: string; iconSrc?: string };

function TechPill({ label, iconSrc }: TechPillProps) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-border/50 bg-secondary/50 px-4 py-2">
      {iconSrc ? (
        <Image
          src={iconSrc}
          alt={label}
          width={20}
          height={20}
          className="h-5 w-5 object-contain dark:invert"
        />
      ) : (
        <span className="h-2 w-2 rounded-full bg-primary" />
      )}
      <span className="text-sm text-white">{label}</span>
    </div>
  );
}

function ProjectsSection() {
  return (
    <section className="container space-y-10" id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Product work that balances UX with delivery speed."
        description="Every card leaves room for staging a link later. Add new entries by expanding the project list in data/profile.ts."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {profile.projects.map((project) => (
          <Card key={project.name} className="flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/70">
                  <Image
                    src={project.icon}
                    alt={`${project.name} icon`}
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain dark:invert"
                  />
                </div>
                <div>
                  <CardTitle>{project.name}</CardTitle>
                  <CardDescription>{project.period}</CardDescription>
                </div>
              </div>
              <p className="text-sm text-white/80">{project.description}</p>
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
            <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-4">
              <span className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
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
          <Card key={`${testimonial.client}-${testimonial.project}`} className="flex h-full flex-col justify-between">
            <p className="text-lg leading-relaxed text-white/90">
              “{testimonial.quote}”
            </p>
            <div className="mt-4 space-y-2 border-t border-border/40 pt-4">
              <div className="flex items-center gap-2">
                <p className="text-base font-semibold text-white">
                  {testimonial.client}
                </p>
                <Badge variant="outline">{testimonial.project}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {testimonial.role}
              </p>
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
          <Card key={exp.company} className="space-y-4">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div>
                <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
                <p className="text-muted-foreground">{exp.company}</p>
              </div>
              <div className="text-right text-sm text-muted-foreground">
                <p>{exp.period}</p>
                <p>{exp.location}</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-white/80">
              {exp.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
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
      <Card className="space-y-5">
        <SectionHeading
          eyebrow="Education"
          title="Grounded in software engineering fundamentals."
        />
        <div className="space-y-4">
          {profile.education.map((edu) => (
            <div
              key={edu.institution}
              className="rounded-2xl bg-secondary/40 p-4"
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
      <Card className="space-y-5">
        <SectionHeading
          eyebrow="Skills"
          title="Technical depth + collaborative habits."
        />
        <div className="space-y-4 text-sm text-white/80">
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
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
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
      <Card className="grid gap-6 grid-cols-1 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-4">
          <SectionHeading
            eyebrow="Contact"
            title="Have a project? Let’s align on timelines and scope."
            description="No heavy animations, just fast, maintainable builds. I’m happy to collaborate with in-house teams or other vendors."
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
        <div className="rounded-3xl border border-border/60 bg-secondary/40 p-6">
          <ul className="space-y-4 text-sm text-white/80">
            {contactItems.map(({ label, value, icon: Icon, href }) => (
              <li key={label} className="flex w-full">
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center gap-3 rounded-2xl p-2 transition-opacity hover:opacity-80"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/80">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                        {label}
                      </p>
                      <p className="text-base text-white/90 break-words">
                        {value}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex w-full items-center gap-3 rounded-2xl p-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/80">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                        {label}
                      </p>
                      <p className="text-base text-white/90 break-words">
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
