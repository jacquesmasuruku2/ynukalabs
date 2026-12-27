import { useTranslation } from "react-i18next";
import { PageMeta } from "@/components/Seo";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Users } from "lucide-react";
import { Globe, LinkedinLogo, TelegramLogo, XLogo } from "@phosphor-icons/react";
import {
  mapAdminTeamMember,
  mergeTeamMembers,
  slugifyTeamName,
  teamMembers,
  type TeamMember,
} from "@/data/teamMembers";
import { fetchTeamMembers } from "@/lib/api";
import { sanitizeHtml } from "@/lib/sanitize";

const TeamMemberDetail = () => {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const [member, setMember] = useState<TeamMember | null>(
    () => teamMembers.find((item) => item.slug === slug) ?? null
  );

  useEffect(() => {
    const loadMember = async () => {
      if (!slug) return;
      try {
        const rows = await fetchTeamMembers(100);
        const mapped = rows.map(mapAdminTeamMember).filter((m) => m.name && m.role);
        const merged = mergeTeamMembers(teamMembers, mapped);
        const found =
          merged.find((m) => m.slug === slug) ??
          merged.find((m) => slugifyTeamName(m.name) === slug) ??
          null;
        setMember(found);
      } catch {
        setMember(
          teamMembers.find((item) => item.slug === slug) ??
            teamMembers.find((item) => slugifyTeamName(item.name) === slug) ??
            null
        );
      }
    };
    loadMember();
  }, [slug]);

  if (!member) return <div className="py-32 text-center text-ink">{t("team.notFound")}</div>;

  return (
    <div className="min-h-screen bg-[var(--dark-bg)] py-16 text-ink">
      <PageMeta title={member.name} description={member.role} image={member.image?.startsWith("TO_ADD_") ? null : member.image} />
      <div className="container mx-auto max-w-4xl px-4">
        <Link to="/team" className="mb-8 inline-flex items-center gap-2 text-ink/70 hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> {t("team.back")}
        </Link>
        <article className="grid gap-8 rounded-3xl bg-ink/5 p-6 ring-1 ring-white/10 md:grid-cols-[240px_1fr] md:p-10">
          <div className="mx-auto h-56 w-56 overflow-hidden rounded-2xl bg-ink/10">
            {member.image && !member.image.startsWith("TO_ADD_") ? (
              <img src={member.image} alt={member.name} className="h-full w-full object-cover" />
            ) : (
              <Users className="m-20 h-16 w-16 text-ink/50" />
            )}
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">Ynuka Labs</p>
            <h1 className="mt-3 text-3xl font-bold md:text-5xl">{member.name}</h1>
            <p className="mt-3 text-xl text-amber-700 dark:text-amber-300">{member.role}</p>
            <div
              className="prose prose-invert mt-8 max-w-none whitespace-pre-wrap"
              dangerouslySetInnerHTML={{
                __html: sanitizeHtml(member.description) || "Aucune description disponible pour le moment.",
              }}
            />
            <div className="mt-8 flex gap-3">
              {member.portfolioUrl?.startsWith("http") && (
                <a
                  href={member.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Portfolio"
                  title="Portfolio"
                  className="rounded-full bg-ink/10 p-3"
                >
                  <Globe weight="bold" className="h-5 w-5" />
                </a>
              )}
              {member.social.x.startsWith("http") && (
                <a
                  href={member.social.x}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                  title="X"
                  className="rounded-full bg-ink/10 p-3"
                >
                  <XLogo weight="bold" className="h-5 w-5" />
                </a>
              )}
              {member.social.linkedin.startsWith("http") && (
                <a
                  href={member.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="rounded-full bg-ink/10 p-3"
                >
                  <LinkedinLogo weight="bold" className="h-5 w-5" />
                </a>
              )}
              {member.social.telegram.startsWith("http") && (
                <a
                  href={member.social.telegram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Telegram"
                  title="Telegram"
                  className="rounded-full bg-ink/10 p-3"
                >
                  <TelegramLogo weight="bold" className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default TeamMemberDetail;
