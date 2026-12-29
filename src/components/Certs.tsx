import { CERTS, type Cert, CONTENT, type Locale } from "@/content";

import { Divider } from "./Layout";
import { Logo } from "./Logos";

const formatDate = (date: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    day: "2-digit",
    month: "long",
    timeZone: "UTC",
    weekday: "short",
    year: "numeric",
  }).format(new Date(date));

const Badge = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => (
  <span className="border border-edge px-2 py-1">
    {label}: <span className="text-theme">{value}</span>
  </span>
);

const CertRow = ({
  cert,
  locale,
}: {
  cert: Cert;
  locale: Locale;
}) => {
  const { date, image, issuer, link, logo, title } = cert;
  const t = CONTENT[locale].certs;

  return (
    <details>
      <summary className="group block cursor-pointer -outline-offset-2">
        <div className="flex items-stretch group-hover:bg-panel">
          <span className="flex items-center px-3">
            <Logo className="size-6 sm:size-8" id={logo} />
          </span>
          <h3 className="flex-1 border-edge border-x px-3 py-4 sm:text-xl">
            {title}
          </h3>
          <span className="flex items-center px-3">
            <span aria-hidden="true" className="chevron" />
          </span>
        </div>
        <div className="rule-top flex items-center justify-between px-3 py-2">
          <span
            aria-hidden="true"
            className="text-theme max-sm:hidden"
          >
            ---
          </span>
          <p className="flex flex-1 flex-wrap justify-end gap-2 text-muted text-xs sm:gap-4">
            <Badge label={t.issuer} value={issuer} />
            <Badge
              label={t.issued}
              value={formatDate(date, locale)}
            />
          </p>
        </div>
      </summary>
      <div className="rule-top flex flex-col items-end gap-3 p-3">
        {/* biome-ignore lint/performance/noImgElement: l'image est déjà à sa taille, et le site exporté n'a pas de serveur pour la redimensionner */}
        <img
          alt={`${title}, ${issuer}`}
          className="w-full ring-1 ring-edge"
          height={896}
          loading="lazy"
          src={image}
          width={1472}
        />
        <a
          aria-label={`${t.view} ${title}`}
          className="button"
          href={link}
        >
          {t.view}
        </a>
      </div>
    </details>
  );
};

export const CertList = ({ locale }: { locale: Locale }) => (
  <ul>
    {CERTS.map((cert, index) => (
      <li key={cert.link}>
        {index > 0 && <Divider half />}
        <CertRow cert={cert} locale={locale} />
      </li>
    ))}
  </ul>
);
