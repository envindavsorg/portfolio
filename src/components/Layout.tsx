import type { ReactNode } from "react";

/** Une bande de hachures entre deux blocs. */
export const Divider = ({ half = false }: { half?: boolean }) => (
  <div
    aria-hidden="true"
    className={`rule-top rule-bottom hatch ${half ? "h-4" : "h-8"}`}
  />
);

const MARKS = /(\*[^*]+\*|_[^_]+_)/u;

/** Une phrase entre deux « -- ». *mot* ressort, _mot_ est en couleur. */
export const Dashes = ({ children }: { children: string }) => (
  <p className="text-muted">
    --{" "}
    {children.split(MARKS).map((part, index) => {
      if (part.startsWith("*")) {
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: le texte ne change jamais, et un même morceau peut y revenir
          <strong className="font-normal text-foreground" key={index}>
            {part.slice(1, -1)}
          </strong>
        );
      }
      if (part.startsWith("_")) {
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: même raison
          <em className="text-theme" key={index}>
            {part.slice(1, -1)}
          </em>
        );
      }
      return part;
    })}
    <span className="whitespace-nowrap">{"\u00A0"}--</span>
  </p>
);

interface SectionProps {
  children: ReactNode;
  id: string;
  title: string;
}

export const Section = ({ children, id, title }: SectionProps) => (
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
