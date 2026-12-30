import Image from 'next/image';
import { SITE_URL } from './site';
import {
  capabilities,
  education,
  featured,
  highlights,
  jobs,
  languages,
  links,
  profile,
  projects,
  skills,
  type Project
} from './content';

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-line py-16 sm:py-20">
      <h2 id={`${id}-title`} className="mb-10 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
      {items.map((tag) => (
        <li key={tag} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function LinkRow({ items }: { items: Project['links'] }) {
  if (items.length === 0) return null;
  return (
    <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
      {items.map((l) => (
        <a key={l.href} href={l.href} className="link">
          {l.label}
          <span aria-hidden="true"> ↗</span>
        </a>
      ))}
    </p>
  );
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Istanbul', addressCountry: 'TR' },
  worksFor: { '@type': 'Organization', name: 'Kastamonu Entegre' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Bahçeşehir University' },
  knowsAbout: ['Computer vision', 'C++', 'Python', 'TypeScript', 'Industrial automation', 'Full-stack web development', 'Game development'],
  sameAs: [links.github, links.linkedin, links.itch]
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />

      <section id="top" aria-labelledby="intro-title" className="scroll-mt-20 pb-16 pt-20 sm:pb-20 sm:pt-28">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          {profile.role} · {profile.location}
        </p>
        <h1 id="intro-title" className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg font-medium text-accent sm:text-xl">{profile.focus}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.summary}</p>
        <div className="mt-9 flex flex-wrap items-center gap-3 text-sm font-medium">
          <a
            href={links.resume}
            className="rounded-full bg-fg px-5 py-2.5 text-bg transition-opacity hover:opacity-85"
          >
            View resume
          </a>
          <a href={`mailto:${profile.email}`} className="rounded-full border border-line px-5 py-2.5 transition-colors hover:border-accent hover:text-accent">
            Email me
          </a>
          <span className="flex gap-5 sm:ml-3">
            <a href={links.github} className="link">
              GitHub
            </a>
            <a href={links.linkedin} className="link">
              LinkedIn
            </a>
          </span>
        </div>

        <ul aria-label="Highlights" className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {highlights.map((h) => (
            <li key={h.label} className="border-l-2 border-accent pl-4">
              <p className="text-2xl font-semibold tracking-tight">{h.value}</p>
              <p className="mt-1 text-sm leading-snug text-muted">{h.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <Section id="what-i-build" title="What I build">
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {capabilities.map((c) => (
            <li key={c.title}>
              <h3 className="font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="space-y-14">
          {jobs.map((job) => (
            <li key={`${job.role}-${job.period}`}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold tracking-tight">
                  {job.role} <span className="font-normal text-muted">· {job.company}</span>
                </h3>
                <p className="shrink-0 font-mono text-xs text-muted">
                  {job.period}
                  {job.location ? ` · ${job.location}` : ''}
                </p>
              </div>
              <p className="mt-3 leading-relaxed text-muted">{job.summary}</p>

              {job.systems && (
                <ul className="mt-8 space-y-8">
                  {job.systems.map((s) => (
                    <li key={s.name} className="border-l border-line pl-5">
                      <h4 className="font-semibold">{s.name}</h4>
                      <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                      <Tags items={s.tags} />
                    </li>
                  ))}
                </ul>
              )}
              {job.note && <p className="mt-8 text-sm leading-relaxed text-muted">{job.note}</p>}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="projects" title="Projects">
        <article aria-labelledby="project-devir">
          {featured.image && (
            <a href={featured.links[0].href} className="block overflow-hidden rounded-xl border border-line">
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                width={featured.image.width}
                height={featured.image.height}
                sizes="(min-width: 768px) 728px, 100vw"
                className="h-auto w-full transition-transform duration-500 motion-safe:hover:scale-[1.015]"
              />
            </a>
          )}
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-muted">{featured.kind}</p>
          <h3 id="project-devir" className="mt-2 text-2xl font-semibold tracking-tight">
            {featured.name}
          </h3>
          <p className="mt-3 leading-relaxed text-muted">{featured.text}</p>
          <Tags items={featured.tags} />
          <LinkRow items={featured.links} />
        </article>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2">
          {projects.map((p) => (
            <li key={p.name} className="flex flex-col rounded-xl border border-line bg-surface p-6 sm:last:odd:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{p.kind}</p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{p.text}</p>
              <Tags items={p.tags} />
              <LinkRow items={p.links} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills">
        <dl className="divide-y divide-line">
          {skills.map((s) => (
            <div key={s.area} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[13rem_1fr] sm:gap-6">
              <dt className="font-medium">{s.area}</dt>
              <dd className="text-muted">{s.items}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Education</h3>
            <p className="mt-3 font-semibold">{education.degree}</p>
            <p className="text-muted">{education.school}</p>
            <p className="mt-1 text-sm text-muted">
              {education.period} · {education.detail}
            </p>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Languages</h3>
            <p className="mt-3 text-muted">{languages}</p>
            <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-muted">How I work</h3>
            <p className="mt-3 leading-relaxed text-muted">
              In my personal projects I direct AI coding agents such as Claude Code. I define the architecture, the
              tests and the acceptance criteria. Projects built that way say so above.
            </p>
          </div>
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <p className="max-w-xl text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
          The quickest way to reach me is email.
        </p>
        <p className="mt-6">
          <a href={`mailto:${profile.email}`} className="link text-lg font-medium">
            {profile.email}
          </a>
        </p>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          <a href={links.linkedin} className="link">
            LinkedIn
          </a>
          <a href={links.github} className="link">
            GitHub
          </a>
          <a href={links.itch} className="link">
            itch.io
          </a>
          <a href={links.resume} className="link">
            Resume (PDF)
          </a>
        </p>
      </Section>
    </>
  );
}
