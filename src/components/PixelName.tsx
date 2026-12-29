import { NAME } from "@/content";

const FONTS = ["grid", "square", "circle", "line", "triangle"];

/**
 * Le nom, une police pixel par lettre. Elles défilent quelques secondes à
 * l'arrivée puis se posent (`.pixel` dans globals.css).
 */
export const PixelName = () => (
  <h1 className="text-3xl sm:text-5xl">
    <span className="sr-only">{NAME}</span>
    <span aria-hidden="true">
      {[...NAME].map((letter, index) => (
        <span
          className="pixel"
          // biome-ignore lint/suspicious/noArrayIndexKey: le nom ne change jamais, et deux lettres identiques n'ont que leur position pour se distinguer
          key={index}
          style={{
            animationDelay: `${((index * 7) % 5) * -0.13}s`,
            fontFamily: `var(--font-${FONTS[(index * 3) % 5]}), var(--font-square)`,
          }}
        >
          {letter}
        </span>
      ))}
    </span>
  </h1>
);
