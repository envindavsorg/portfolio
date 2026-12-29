/** Tous les textes de la page, dans les deux langues. */

export type Locale = "fr" | "en";

export interface Job {
  company: string;
  link: string;
  title: string;
  contract: string;
  period: string;
  missions?: string[];
}

export interface Project {
  name: string;
  link: string;
  kind: string;
  description: string;
}

/** Les technologies qui défilent, dans l'ordre. */
export const STACK = [
  { id: "html", name: "HTML5" },
  { id: "css", name: "CSS" },
  { id: "sass", name: "Sass" },
  { id: "javascript", name: "JavaScript" },
  { id: "typescript", name: "TypeScript" },
  { id: "react", name: "React" },
  { id: "nextjs", name: "Next.js" },
  { id: "mongodb", name: "MongoDB" },
  { id: "express", name: "Express" },
  { id: "fastify", name: "Fastify" },
  { id: "markdown", name: "Markdown" },
  { id: "tailwind", name: "Tailwind CSS" },
  { id: "vue", name: "Vue" },
  { id: "pug", name: "Pug" },
  { id: "git", name: "Git" },
  { id: "nodejs", name: "Node.js" },
  { id: "bun", name: "Bun" },
  { id: "npm", name: "npm" },
  { id: "pnpm", name: "pnpm" },
  { id: "figma", name: "Figma" },
  { id: "motion", name: "Framer Motion" },
  { id: "postgresql", name: "PostgreSQL" },
] as const;

export type LogoId = (typeof STACK)[number]["id"];

export interface Cert {
  title: string;
  logo: LogoId;
  issuer: string;
  /** AAAA-MM-JJ */
  date: string;
  image: string;
  link: string;
}

export const CERTS: Cert[] = [
  {
    date: "2025-10-07",
    image: "/certs/nextjs-pages-router-fundamentals.webp",
    issuer: "Vercel",
    link: "https://nextjs.org/learn/certificate?course=pages-router&user=99069&certId=pages-router-99069-1759826128639",
    logo: "nextjs",
    title: "Next.js Pages Router Fundamentals",
  },
  {
    date: "2025-10-06",
    image: "/certs/nextjs-app-router-fundamentals.webp",
    issuer: "Vercel",
    link: "https://nextjs.org/learn/certificate?course=dashboard-app&user=99069&certId=dashboard-app-99069-1759757715131",
    logo: "nextjs",
    title: "Next.js App Router Fundamentals",
  },
  {
    date: "2025-10-03",
    image: "/certs/nextjs-seo-fundamentals.webp",
    issuer: "Vercel",
    link: "https://nextjs.org/learn/certificate?course=seo&user=99069&certId=seo-99069-1759756935192",
    logo: "nextjs",
    title: "Next.js SEO Fundamentals",
  },
  {
    date: "2025-10-03",
    image: "/certs/react-foundations-for-nextjs.webp",
    issuer: "Vercel",
    link: "https://nextjs.org/learn/certificate?course=react-foundations&user=99069&certId=react-foundations-99069-1759825479876",
    logo: "react",
    title: "React Foundations for Next.js",
  },
];

/** Dans `stack` et `certs`, *mot* le fait ressortir et _mot_ le met en couleur. */
export interface Content {
  /** la page dans l'autre langue */
  other: { href: string; label: string; name: string };
  skip: string;
  metaTitle: string;
  metaDescription: string;
  job: string;
  tagline: string;
  write: string;
  cv: string;
  about: { title: string; lines: string[] };
  career: { title: string; jobs: Job[] };
  projects: { title: string; items: Project[] };
  stack: { title: string; text: string };
  certs: {
    title: string;
    lines: string[];
    issuer: string;
    issued: string;
    view: string;
  };
  links: string;
  source: string;
  notFound: string;
  back: string;
}

export const SITE_URL = "https://cuzeacflorin.fr";
export const NAME = "florin cuzeac";
export const EMAIL = "contact@cuzeacflorin.fr";
export const CITY = "paris";
export const GITHUB = "https://github.com/envindavsorg";
export const LINKEDIN = "https://fr.linkedin.com/in/cuzeacflorin";
export const SOURCE = "https://github.com/envindavsorg/portfolio";

export const PATHS: Record<Locale, string> = { en: "/en", fr: "/" };

export const CONTENT: Record<Locale, Content> = {
  en: {
    about: {
      lines: [
        "it all began when a friend introduced me to the basics of html and css",
        "what started as a playful experiment quickly became an all-consuming passion",
        'i learned "the hard way", going from raw static sites to the complexity of javascript',
      ],
      title: "a few words about me",
    },
    back: "back to the home page",
    career: {
      jobs: [
        {
          company: "Cospal",
          contract: "permanent",
          link: "https://decleor.com/",
          period: "2026 - present",
          title: "full-stack developer",
        },
        {
          company: "WeFix by Fnac",
          contract: "permanent",
          link: "https://wefix.net/",
          missions: [
            "contributed to the redesign of the main site, improving UX and the efficiency of the customer journey",
            "built an e-commerce site and customer area optimized for conversion and customer retention",
            "designed a design system to ensure consistency and efficiency between the dev and design teams",
            "developed new web features to meet the needs of strategic partners",
            "API design, architecture and integration",
            "UX/UI improvements, prototypes and landing pages",
          ],
          period: "2020 - 2026",
          title: "lead front-end developer",
        },
        {
          company: "SpinalCom",
          contract: "apprenticeship",
          link: "https://www.spinalcom.com/",
          missions: [
            "developed a dashboard to manage connected devices, improving their monitoring",
            "built an interactive data map",
            "redesigned WordPress sites with custom integration for a better UX",
            "optimized existing websites",
          ],
          period: "2019 - 2020",
          title: "ux/ui web designer",
        },
        {
          company: "Économat des Armées",
          contract: "apprenticeship",
          link: "https://www.economat-armees.com/",
          missions: [
            "built a secure intranet for the Ministry of the Armed Forces with SSO authentication",
            "built a modular content management system enabling easy content updates",
            "built an optimized internal directory",
            "optimized front-end architecture",
          ],
          period: "2017 - 2019",
          title: "multi-platform developer",
        },
      ],
      title: "my work experience",
    },
    certs: {
      issued: "issued",
      issuer: "issuer",
      lines: [
        "technologies *evolve* fast, and staying up to date is essential",
        "these *certifications* validate _my technical skills_ and demonstrate my commitment to *excellence* and continuous *learning* in modern web development",
      ],
      title: "my certifications",
      view: "view the certification",
    },
    cv: "resume (pdf, in french)",
    job: "senior full-stack developer",
    links: "contact and links",
    metaDescription:
      "florin cuzeac, senior full-stack developer in paris. typescript, react and next.js, from design to deployment.",
    metaTitle: "florin cuzeac — senior full-stack developer",
    notFound: "this page does not exist",
    other: { href: "/", label: "fr", name: "version française" },
    projects: {
      items: [
        {
          description:
            "a native mac app to launch, watch and update all your projects from one place",
          kind: "mac app",
          link: "https://arcature.app/",
          name: "arcature",
        },
        {
          description:
            "a lightweight typescript utility for manipulating objects in a type-safe way",
          kind: "library",
          link: "https://www.npmjs.com/package/ts-safe-path",
          name: "ts-safe-path",
        },
      ],
      title: "my projects",
    },
    skip: "skip to main content",
    source: "source code",
    stack: {
      text: "full-stack developer specialized in the modern *JavaScript* ecosystem — from *Figma* design to deployment, through *React*, *Next.js*, *TypeScript* on the front and *Node.js*, *Express*, *Fastify* on the back, with *MongoDB* or *PostgreSQL*",
      title: "my tech stack",
    },
    tagline: "every little pixel counts",
    write: "write to me",
  },
  fr: {
    about: {
      lines: [
        "tout a commencé lorsqu'un ami m'a initié aux bases du html et du css",
        "ce qui n'était au départ qu'une expérimentation ludique est vite devenu une passion dévorante",
        "j'ai appris «\u00A0à la dure\u00A0», en passant de sites statiques bruts à la complexité de javascript",
      ],
      title: "quelques mots sur moi",
    },
    back: "retour à l'accueil",
    career: {
      jobs: [
        {
          company: "Cospal",
          contract: "cdi",
          link: "https://decleor.com/",
          period: "2026 - aujourd'hui",
          title: "développeur full-stack",
        },
        {
          company: "WeFix by Fnac",
          contract: "cdi",
          link: "https://wefix.net/",
          missions: [
            "contribution à la refonte du site principal, améliorant l'UX et l'efficacité du parcours client",
            "création d'un site e-commerce et d'un espace client optimisés pour la conversion et la rétention",
            "conception d'un design system pour garantir cohérence et efficacité entre les équipes dev et design",
            "développement de nouvelles fonctionnalités web, répondant aux besoins de partenaires stratégiques",
            "conception, architecture et intégration d'APIs",
            "amélioration UX/UI, prototypes et landing pages",
          ],
          period: "2020 - 2026",
          title: "lead développeur front-end",
        },
        {
          company: "SpinalCom",
          contract: "alternance",
          link: "https://www.spinalcom.com/",
          missions: [
            "développement d'un tableau de bord de gestion des équipements connectés, améliorant leur surveillance",
            "création d'une carte interactive de données",
            "refonte de sites WordPress avec une intégration personnalisée pour une meilleure UX",
            "optimisation de sites web existants",
          ],
          period: "2019 - 2020",
          title: "designer web ux/ui",
        },
        {
          company: "Économat des Armées",
          contract: "alternance",
          link: "https://www.economat-armees.com/",
          missions: [
            "création d'un intranet sécurisé pour le ministère des Armées avec authentification SSO",
            "création d'un système de gestion de contenu modulaire permettant une mise à jour facile",
            "création d'un annuaire interne optimisé",
            "optimisation de l'architecture front-end",
          ],
          period: "2017 - 2019",
          title: "développeur multi-plateformes",
        },
      ],
      title: "mes expériences pro",
    },
    certs: {
      issued: "obtenu",
      issuer: "organisme",
      lines: [
        "les technologies *évoluent* rapidement, et rester à jour est essentiel",
        "ces *certifications* valident _mes compétences techniques_ et démontrent mon engagement envers *l'excellence* et *l'apprentissage* continu dans le développement web moderne",
      ],
      title: "mes certifications",
      view: "voir la certification",
    },
    cv: "cv (pdf)",
    job: "développeur full-stack senior",
    links: "contact et liens",
    metaDescription:
      "florin cuzeac, développeur full-stack senior à paris. typescript, react et next.js, du design au déploiement.",
    metaTitle: "florin cuzeac — développeur full-stack senior",
    notFound: "cette page n'existe pas",
    other: { href: "/en", label: "en", name: "english version" },
    projects: {
      items: [
        {
          description:
            "une app mac native pour lancer, surveiller et mettre à jour tous ses projets au même endroit",
          kind: "app mac",
          link: "https://arcature.app/",
          name: "arcature",
        },
        {
          description:
            "un utilitaire typescript léger pour manipuler des objets de manière type-safe",
          kind: "librairie",
          link: "https://www.npmjs.com/package/ts-safe-path",
          name: "ts-safe-path",
        },
      ],
      title: "mes projets",
    },
    skip: "aller au contenu principal",
    source: "code source",
    stack: {
      text: "développeur full-stack spécialisé dans l'écosystème *JavaScript* moderne — de la conception *Figma* au déploiement, en passant par *React*, *Next.js*, *TypeScript* côté front et *Node.js*, *Express*, *Fastify* côté back, avec *MongoDB* ou *PostgreSQL*",
      title: "ma stack technique",
    },
    tagline: "chaque petit pixel compte",
    write: "m'écrire",
  },
};
