import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { ProjectCard } from "@/components/project/ProjectCard";
import { EquityCalculatorFlow } from "@/components/diagrams/EquityCalculatorFlow";
import { site, domains, whatIDo, impactStats } from "@/content/site";
import { projects, flagshipProject } from "@/content/projects";

const featuredProjects = projects.filter((p) => p.featured && !p.flagship);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="border-b border-border">
        <Container className="py-20 sm:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-strong">
            {site.name} · {site.role}
          </p>
          <h1
            id="hero-heading"
            className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.12] tracking-tight text-ink sm:text-5xl"
          >
            {site.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {site.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/projects">View My Work</ButtonLink>
            <ButtonLink href={site.flagshipUrl} variant="secondary" external>
              Explore DI Calculator
            </ButtonLink>
          </div>
          <div className="mt-6 space-y-1 text-sm text-faint">
            <p className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-accent"
              />
              {site.openTo}
            </p>
            <p className="pl-4">{site.location}</p>
          </div>
        </Container>
      </section>

      {/* Flagship */}
      <section aria-labelledby="flagship-heading" className="border-b border-border bg-surface">
        <Container className="py-16 sm:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-strong">
                Flagship project · Live product
              </p>
              <h2
                id="flagship-heading"
                className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
              >
                {flagshipProject.title}
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-muted">
                A free, browser-based tool for PPG-1 disproportionate impact analysis in California
                Community Colleges, no account needed. It turns the Chancellor&rsquo;s Office
                methodology into results practitioners can read and researchers can verify, with
                privacy protections on every exported report and all processing in the browser.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Key capabilities">
                {["PPG-1 Analysis", "Privacy by Design", "Browser-Based", "Public Demo"].map(
                  (item) => (
                    <li key={item}>
                      <Tag tone="accent">{item}</Tag>
                    </li>
                  )
                )}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={site.appUrl} external>
                  Use DI Calculator Free
                </ButtonLink>
                <ButtonLink href={site.demoUrl} variant="secondary" external>
                  Try the Public Demo
                </ButtonLink>
                <ButtonLink href={`/projects/${flagshipProject.slug}`} variant="secondary">
                  View Case Study
                </ButtonLink>
              </div>
            </div>
            <figure className="rounded-xl border border-border bg-background p-4 sm:p-6">
              <EquityCalculatorFlow />
              <figcaption className="mt-3 text-center text-xs text-faint">
                From messy institutional exports to defensible equity findings.
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* Selected impact */}
      <section aria-labelledby="impact-heading" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="impact-heading"
            eyebrow="Selected impact"
            title="Real numbers from real work"
            lead="No vanity metrics. Each of these is a specific, verifiable outcome from a project on this site."
          />
          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {impactStats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border bg-surface p-5">
                <dd className="font-serif text-3xl font-medium tracking-tight text-accent-strong">
                  {stat.value}
                </dd>
                <dt className="mt-1.5 text-sm leading-snug text-muted">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* What I do */}
      <section aria-labelledby="what-heading" className="border-b border-border bg-surface">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="what-heading"
            eyebrow="What I do"
            title="Four verbs, one job"
            lead="I work at the intersection of analytics, automation, and operations. Not just analyzing problems, but building the systems that make better decisions easier."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whatIDo.map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-background p-6">
                <h3 className="font-serif text-xl font-medium text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-ink-soft">
                  {item.items.map((i) => (
                    <li key={i} className="flex gap-2">
                      <span aria-hidden="true" className="text-accent">
                        —
                      </span>
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Selected projects */}
      <section aria-labelledby="projects-heading" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              id="projects-heading"
              eyebrow="Selected projects"
              title="Case studies, not screenshots"
            />
            <Link
              href="/projects"
              className="text-sm font-medium text-accent-strong underline underline-offset-4 hover:text-accent"
            >
              All projects →
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Professional journey */}
      <section aria-labelledby="journey-heading" className="border-b border-border bg-surface">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="journey-heading"
            eyebrow="Professional journey"
            title="Six domains, one common thread"
            lead="Six very different environments, one constant: high-stakes data, messy systems, and stakeholders who needed a translator."
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {domains.map((domain, i) => (
              <li key={domain.title} className="rounded-xl border border-border bg-background p-5">
                <p className="font-mono text-xs text-faint">0{i + 1}</p>
                <h3 className="mt-2 text-sm font-semibold text-ink">{domain.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{domain.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Animals */}
      <section aria-labelledby="animals-heading" className="border-b border-border">
        <Container className="py-12 sm:py-16">
          <SectionHeading
            id="animals-heading"
            title="Also close to home: animals"
            lead="My degree is in Biological Sciences and Zoology, and I foster kittens. If you run a shelter, rescue, or conservation group and manual data work is eating your week, I'd love to help."
          />
          <Link
            href="/contact"
            className="mt-5 inline-block text-sm font-medium text-accent-strong underline underline-offset-4 hover:text-accent"
          >
            Get in touch
          </Link>
        </Container>
      </section>

      {/* Contact CTA */}
      <section aria-labelledby="contact-heading">
        <Container className="py-16 sm:py-24">
          <div className="rounded-2xl border border-accent-border bg-accent-soft px-6 py-12 text-center sm:px-12">
            <h2
              id="contact-heading"
              className="font-serif text-3xl font-medium tracking-tight text-ink"
            >
              Interested in better systems, smarter workflows, and data products people can
              actually use?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              I&rsquo;m always up for a good conversation about analytics, automation, and building
              systems people actually use.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <ButtonLink href="/contact">Get in touch</ButtonLink>
              <ButtonLink href="/resume" variant="secondary">
                View resume
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
