import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, X, MessageCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import {
  mapAdminTeamMember,
  mergeTeamMembers,
  teamMembers,
  type TeamMember,
} from "@/data/teamMembers";
import { fetchTeamMembers } from "@/lib/api";

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const Team = () => {
  const { t } = useTranslation();
  const [team, setTeam] = useState<TeamMember[]>(() => mergeTeamMembers(teamMembers, []));

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const items = await fetchTeamMembers(100);
        const mapped = items.map(mapAdminTeamMember).filter((m) => m.name && m.role);
        setTeam(mergeTeamMembers(teamMembers, mapped));
      } catch {
        setTeam(mergeTeamMembers(teamMembers, []));
      }
    };

    fetchTeam();
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "var(--dark-bg)" }}>
      <section className="about-section py-12">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2 className="section-title">
              {t("team.titleOur")} <span style={{ color: "var(--accent-logo-blue)" }}>{t("team.titleTeam")}</span>
            </h2>
          </motion.div>

          <div className="team-grid">
            {team.map((member, i) => {
              const hasX = member.social.x.startsWith("http");
              const hasTelegram = member.social.telegram.startsWith("http");
              const hasLinkedIn = member.social.linkedin.startsWith("http");
              const hasAnySocial = hasX || hasTelegram || hasLinkedIn;

              return (
                <Link key={member.slug || member.name} to={`/team/${member.slug}`} className="block">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    transition={{
                      opacity: {
                        duration: 0.5,
                        delay: i * 0.06,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      },
                      y: { duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] },
                    }}
                    viewport={{ once: true }}
                    className="team-card"
                  >
                    <div className="team-media">
                      <div className="team-avatar">
                        {member.image && !member.image.startsWith("TO_ADD_") ? (
                          <img src={member.image} alt={member.name} loading="lazy" />
                        ) : (
                          <div className="team-avatar-placeholder">
                            <Users
                              className="w-10 h-10"
                              style={{ color: "var(--accent-logo-blue)" }}
                            />
                          </div>
                        )}
                      </div>

                      {hasAnySocial && (
                        <div className="team-overlay-socials">
                          {hasX && (
                            <a
                              href={member.social.x}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="team-social-link"
                              aria-label={`Compte X de ${member.name}`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <X className="w-4 h-4" />
                            </a>
                          )}
                          {hasLinkedIn && (
                            <a
                              href={member.social.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="team-social-link"
                              aria-label={`Compte LinkedIn de ${member.name}`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <LinkedinIcon className="w-4 h-4" />
                            </a>
                          )}
                          {hasTelegram && (
                            <a
                              href={member.social.telegram}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="team-social-link"
                              aria-label={`Compte Telegram de ${member.name}`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <MessageCircle className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="team-meta">
                      <h3 className="team-name">{member.name}</h3>
                      <p className="team-role">{member.role}</p>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Team;
