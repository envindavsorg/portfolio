import type { ReactNode } from "react";

import {
  CITY,
  CONTENT,
  EMAIL,
  GITHUB,
  type Job,
  LINKEDIN,
  type Locale,
  NAME,
  type Project,
  SOURCE,
} from "@/content";

import { Flicker } from "./Flicker";
import { Greeting } from "./Greeting";
import { Mark } from "./Mark";
import { PixelName } from "./PixelName";

const Divider = () => (
  <div
    aria-hidden="true"
    className="rule-top rule-bottom hatch h-8"
  />
);

const Dashes = ({ children }: { children: ReactNode }) => (
  <p className="text-muted">
    -- {children}
    <span className="whitespace-nowrap">{"\u00A0"}--</span>
  </p>
);

interface SectionProps {
  children: ReactNode;
  id: string;
  title: string;
}

const Section = ({ children, id, title }: SectionProps) => (
  <>
    <section aria-labelledby={id}>
      <h2
        className="rule-bottom bg-panel px-3 py-1.5 text-2xl sm:text-3xl"
        id={id}
      >
        {title}
      </h2>
      {children}
    </section>
    <Divider />
  </>
);

const JobRow = ({ job }: { job: Job }) => {
  const heading = (
    <>
      <h3 className="text-lg sm:text-xl">{job.company}</h3>
      <p className="flex flex-wrap gap-x-4 text-muted text-sm">
        <span className="text-theme">{job.title}</span>
        <span>{job.contract}</span>
        <span>{job.period}</span>
      </p>
    </>
  );

  return (
    <li className="not-last:rule-bottom">
      {job.missions ? (
        <details className="group">
          <summary className="flex cursor-pointer items-center justify-between gap-3 p-3 hover:bg-panel">
            <div className="space-y-1">{heading}</div>
            <span aria-hidden="true" className="chevron" />
          </summary>
          <ul className="space-y-1.5 px-3 pt-1 pb-4 text-sm">
            {job.missions.map((mission) => (
              <li className="flex gap-2 text-muted" key={mission}>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-theme"
                >
                  --
                </span>
                {mission}
              </li>
            ))}
          </ul>
        </details>
      ) : (
        <div className="space-y-1 p-3">{heading}</div>
      )}
    </li>
  );
};

const ProjectRow = ({ project }: { project: Project }) => (
  <li className="not-last:rule-bottom">
    <a
      className="group block space-y-1 p-3 hover:bg-panel"
      href={project.link}
    >
      <h3 className="text-lg sm:text-xl">
        <span className="underline-offset-4 group-hover:underline">
          {project.name}
        </span>{" "}
        <span className="text-sm text-theme">({project.kind})</span>
      </h3>
      <p className="text-muted text-sm">{project.description}</p>
    </a>
  </li>
);

export const Home = ({ locale }: { locale: Locale }) => {
  const t = CONTENT[locale];
  const footerLinks = [
    { href: `mailto:${EMAIL}`, label: "email" },
    { href: LINKEDIN, label: "linkedin" },
    { href: GITHUB, label: "github" },
    { href: SOURCE, label: t.source },
  ];

  return (
    <div className="mx-auto max-w-3xl border-edge border-x lowercase">
      <a
        className="button sr-only focus:not-sr-only focus:absolute focus:top-2 focus:z-10"
        href="#main"
      >
        {t.skip}
      </a>

      <header className="rule-bottom flex h-12 items-center justify-between px-3">
        <Mark />
        <a
          aria-label={`${t.other.label}, ${t.other.name}`}
          className="button"
          href={t.other.href}
          hrefLang={t.other.label}
          lang={t.other.label}
        >
          {t.other.label}
        </a>
      </header>

      <main id="main">
        <div className="dots flex h-48 items-center justify-center sm:h-64">
          <Greeting locale={locale} />
        </div>
        <Divider />

        <div className="flex">
          {/* biome-ignore lint/performance/noImgElement: l'image est déjà à sa taille, et le site exporté n'a pas de serveur pour la redimensionner */}
          <img
            alt={NAME}
            className="m-1 size-24 ring-1 ring-edge sm:size-40"
            fetchPriority="high"
            height={480}
            src="/photo.webp"
            width={480}
          />
          <div className="flex min-w-0 flex-1 flex-col border-edge border-l">
            <Flicker />
            <div className="border-edge border-t px-3 py-1">
              <PixelName />
            </div>
            <p className="border-edge border-t px-3 py-1 text-sm text-theme">
              -- {t.tagline} --
            </p>
          </div>
        </div>
        <Divider />

        <div className="flex flex-wrap items-center justify-between gap-3 p-3">
          <p>
            {t.job}, {CITY}
          </p>
          <p className="flex flex-wrap gap-3">
            <a
              className="button button-full"
              href={`mailto:${EMAIL}`}
            >
              {t.write}
            </a>
            <a className="button" href="/cv.pdf">
              {t.cv}
            </a>
          </p>
        </div>
        <Divider />

        <Section id="about" title={t.about.title}>
          <div className="space-y-1.5 p-3">
            {t.about.lines.map((line) => (
              <Dashes key={line}>{line}</Dashes>
            ))}
          </div>
        </Section>

        <Section id="career" title={t.career.title}>
          <ul>
            {t.career.jobs.map((job) => (
              <JobRow job={job} key={job.company} />
            ))}
          </ul>
        </Section>

        <Section id="projects" title={t.projects.title}>
          <ul>
            {t.projects.items.map((project) => (
              <ProjectRow key={project.name} project={project} />
            ))}
          </ul>
        </Section>

        <Section id="stack" title={t.stack.title}>
          <div className="p-3">
            <Dashes>{t.stack.text}</Dashes>
          </div>
        </Section>
      </main>

      <footer>
        <nav aria-label={t.links}>
          <ul className="rule-bottom grid grid-cols-2 sm:grid-cols-4">
            {footerLinks.map(({ href, label }) => (
              <li
                className="border-edge even:border-l sm:not-first:border-l max-sm:nth-[n+3]:border-t"
                key={label}
              >
                <a
                  className="block p-3 text-center underline-offset-4 hover:bg-panel hover:underline"
                  href={href}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </footer>
    </div>
  );
};
