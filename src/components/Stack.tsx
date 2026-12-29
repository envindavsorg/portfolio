import { STACK } from "@/content";

import { Divider } from "./Layout";
import { Logo } from "./Logos";

const Tiles = ({ copy = false }: { copy?: boolean }) => (
  <ul
    aria-hidden={copy || undefined}
    className={copy ? "marquee-list marquee-copy" : "marquee-list"}
  >
    {STACK.map(({ id, name }) => (
      <li
        className="m-0.5 flex size-12 shrink-0 items-center justify-center border border-foreground/10 bg-foreground/5 ring-1 ring-edge ring-offset-1 ring-offset-canvas dark:bg-foreground/10"
        key={id}
      >
        <Logo className="size-6" id={id} />
        {!copy && <span className="sr-only">{name}</span>}
      </li>
    ))}
  </ul>
);

/**
 * Deux rangées de logos qui défilent en sens inverse (`.marquee` dans
 * globals.css). La liste est doublée pour que la boucle ne se voie pas. Sans
 * animations, il ne reste qu'une rangée, posée sur plusieurs lignes.
 */
export const StackLogos = () => (
  <>
    <div className="rule-top p-3">
      <div className="marquee">
        <div className="marquee-track">
          <Tiles />
          <Tiles copy />
        </div>
      </div>
    </div>
    <div aria-hidden="true" className="marquee-copy">
      <Divider half />
      <div className="p-3">
        <div className="marquee">
          <div className="marquee-track marquee-reverse">
            <Tiles copy />
            <Tiles copy />
          </div>
        </div>
      </div>
    </div>
  </>
);
