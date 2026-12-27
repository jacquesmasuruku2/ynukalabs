import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LEGAL_ENTITY, LEGAL_UPDATED_AT } from "@/config/legal";
import { LEGAL_NOTICE, PRIVACY } from "@/data/legalContent";

/** Page « Politique de confidentialité » ou « Mentions légales ». */
const Legal = ({ kind }: { kind: "privacy" | "notice" }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language.startsWith("fr") ? "fr" : "en";
  const doc = (kind === "privacy" ? PRIVACY : LEGAL_NOTICE)[lang];
  const updated = new Date(`${LEGAL_UPDATED_AT}T12:00:00`).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const identity = [
    [t("legal.publisher"), LEGAL_ENTITY.name],
    [t("legal.legalForm"), LEGAL_ENTITY.legalForm],
    [t("legal.registration"), LEGAL_ENTITY.registrationNumber],
    [t("legal.director"), LEGAL_ENTITY.publicationDirector],
    [t("legal.address"), LEGAL_ENTITY.address],
    [t("legal.email"), LEGAL_ENTITY.email],
    [t("legal.phone"), LEGAL_ENTITY.phone],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  return (
    <article className="mx-auto w-full max-w-3xl px-6 pb-24 pt-10 text-ink">
      <h1 className="font-display">{doc.title}</h1>
      <p className="mt-3 text-sm text-ink/60">
        {t("legal.updated")} {updated}
      </p>
      <p className="mt-6 text-lg leading-relaxed text-ink/80">{doc.intro}</p>

      {kind === "notice" && (
        <dl className="yn-card mt-10 grid gap-x-6 gap-y-3 p-6 sm:grid-cols-[12rem_1fr]">
          {identity.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-sm font-semibold text-ink/60">{label}</dt>
              <dd className="text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {doc.sections.map((section) => (
        <div key={section.title} className="mt-10">
          <h2 className="!text-xl font-display">{section.title}</h2>
          {section.paragraphs?.map((text) => (
            <p key={text} className="mt-3 leading-relaxed text-ink/80">
              {text}
            </p>
          ))}
          {section.items && (
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink/80 marker:text-gold">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      ))}

      <Link
        to={kind === "privacy" ? "/mentions-legales" : "/confidentialite"}
        className="mt-12 inline-block font-semibold text-gold underline underline-offset-4"
      >
        {t(kind === "privacy" ? "legal.noticeLink" : "legal.privacyLink")}
      </Link>
    </article>
  );
};

export default Legal;
