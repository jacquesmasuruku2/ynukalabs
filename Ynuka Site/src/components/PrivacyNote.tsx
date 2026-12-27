import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

/** Phrase d'information à placer sous un formulaire qui collecte des données. */
export function PrivacyNote({ className = "" }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <p className={`text-xs leading-relaxed text-ink/60 ${className}`}>
      {t("legal.formNote")}{" "}
      <Link to="/confidentialite" className="underline underline-offset-2 hover:text-ink">
        {t("legal.privacyLink")}
      </Link>
    </p>
  );
}
