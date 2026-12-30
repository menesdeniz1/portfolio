import Image from 'next/image';
import { SITE_URL } from './site';
import {
  education,
  featured,
  jobs,
  languages,
  links,
  more,
  profile,
  shown,
  skills,
  type Project,
  type ShownProject
} from './content';

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-14 border-t border-line pb-20 pt-14 sm:pb-28 sm:pt-20">
      <h2 id={`${id}-title`} className="display mb-10 text-3xl sm:mb-14 sm:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function ProjectText({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div>
      <h3 className={large ? 'display text-2xl sm:text-3xl' : 'text-xl font-semibold'}>{project.name}</h3>
      <p className="mt-1 text-accent">{project.kind}</p>
      <p className="mt-4 max-w-[65ch] leading-relaxed">{project.text}</p>
      <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-muted">
        {project.tech}.{project.agents && ' Built by directing AI coding agents.'}
      </p>
      {project.links.length > 0 && (
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-medium">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} className="link">
              {l.label}
            </a>
          ))}
        </p>
      )}
    </div>
  );
}

function Shot({ image, sizes, priority = false }: { image: ShownProject['image']; sizes: string; priority?: boolean }) {
  return (
    <figure>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full rounded-lg border border-line"
      />
      {image.caption && <figcaption className="mt-2 text-sm text-muted">{image.caption}</figcaption>}
    </figure>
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
  const [pair, wide] = [shown.slice(0, 2), shown[2]];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />

      <section id="top" aria-labelledby="intro-title" className="scroll-mt-20 pb-16 pt-14 sm:pb-20 sm:pt-20">
        <h1 id="intro-title" className="display text-[2.6rem] leading-[1.02] sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-5 text-xl font-medium text-accent sm:text-2xl">{profile.focus}</p>
        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{profile.summary}</p>
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">
          Software engineer at Kastamonu Entegre in Istanbul, where I built{' '}
          <a href="#experience" className="link text-fg">
            three production vision systems
          </a>
          , including a patented one running in three factories.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 font-medium">
          <a href={links.resume} className="rounded-md bg-fg px-5 py-3 text-bg transition-colors hover:bg-accent">
            View resume
          </a>
          <a href={`mailto:${profile.email}`} className="link">
            Email me
          </a>
          <a href={links.github} className="link">
            GitHub
          </a>
          <a href={links.linkedin} className="link">
            LinkedIn
          </a>
        </div>
      </section>

      <Section id="projects" title="Projects">
        <article>
          <Shot image={featured.image} sizes="(min-width: 1104px) 1064px, 100vw" priority />
          <div className="mt-7">
            <ProjectText project={featured} large />
          </div>
        </article>

        <div className="mt-20 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {pair.map((p) => (
            <article key={p.name}>
              <Shot image={p.image} sizes="(min-width: 768px) 512px, 100vw" />
              <div className="mt-6">
                <ProjectText project={p} />
              </div>
            </article>
          ))}
        </div>

        <article className="mt-20 grid items-center gap-x-10 gap-y-6 md:grid-cols-[3fr_2fr]">
          <Shot image={wide.image} sizes="(min-width: 768px) 620px, 100vw" />
          <ProjectText project={wide} />
        </article>

        <div className="mt-20 grid gap-x-10 gap-y-12 border-t border-line pt-10 md:grid-cols-3">
          {more.map((p) => (
            <article key={p.name}>
              <ProjectText project={p} />
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="space-y-16">
          {jobs.map((job) => (
            <li key={`${job.role}-${job.period}`} className="grid gap-x-10 gap-y-4 md:grid-cols-[15rem_1fr]">
              <div>
                <h3 className="text-xl font-semibold leading-snug">{job.role}</h3>
                <p className="mt-1">{job.company}</p>
                <p className="mt-1 text-[15px] tabular-nums text-muted">
                  {job.period}
                  {job.location ? `, ${job.location}` : ''}
                </p>
              </div>
              <div>
                <p className="max-w-[68ch] leading-relaxed">{job.summary}</p>
                {job.systems && (
                  <ul className="mt-8">
                    {job.systems.map((s) => (
                      <li key={s.name} className="border-t border-line py-7">
                        <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
                          <h4 className="text-lg font-semibold">{s.name}</h4>
                          <p className="shrink-0 text-accent">{s.runs}</p>
                        </div>
                        <p className="mt-3 max-w-[68ch] leading-relaxed">{s.text}</p>
                        <p className="mt-3 text-[15px] text-muted">{s.tech}</p>
                      </li>
                    ))}
                  </ul>
                )}
                {job.note && <p className="border-t border-line pt-7 text-[15px] leading-relaxed text-muted">{job.note}</p>}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" title="Skills">
        <dl>
          {skills.map((s) => (
            <div key={s.area} className="grid gap-x-10 gap-y-1 border-t border-line py-4 first:border-t-0 first:pt-0 md:grid-cols-[15rem_1fr]">
              <dt className="font-semibold">{s.area}</dt>
              <dd className="leading-relaxed">{s.items}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold">Education</h3>
            <p className="mt-3 leading-relaxed">
              {education.degree}, {education.school}
            </p>
            <p className="mt-1 text-[15px] text-muted">
              {education.period}. {education.detail}.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Spoken languages</h3>
            <p className="mt-3 leading-relaxed">{languages}</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">How I work</h3>
            <p className="mt-3 leading-relaxed">
              In my personal projects I direct AI coding agents such as Claude Code. I set the architecture, the test
              strategy and the acceptance criteria.
            </p>
          </div>
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <p className="max-w-[62ch] text-lg leading-relaxed">The quickest way to reach me is email.</p>
        <p className="mt-4">
          <a href={`mailto:${profile.email}`} className="link break-words text-xl font-medium sm:text-2xl">
            {profile.email}
          </a>
        </p>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-medium">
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
