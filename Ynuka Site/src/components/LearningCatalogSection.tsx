import { useTranslation } from "react-i18next";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, PlayCircle, Search, SlidersHorizontal } from "lucide-react";
import { LEARNING_COURSES } from "@/data/learningCourses";

const tabs = ["Tous", "Cours", "Modules", "Vidéos"] as const;

const TAB_LABELS = { Tous: "events.all", Cours: "learning.courses", Modules: "learning.modules", Vidéos: "learning.videos" } as const;

export function LearningCatalogSection() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Tous");
  const [search, setSearch] = useState("");
  const courses = useMemo(() => LEARNING_COURSES.filter((course) => {
    const matchesType = activeTab === "Tous" || course.type === (activeTab === "Modules" ? "Module" : activeTab === "Vidéos" ? "Vidéo" : "Cours");
    const matchesSearch = course.title.toLocaleLowerCase().includes(search.toLocaleLowerCase());
    return matchesType && matchesSearch;
  }), [activeTab, search]);

  return <section id="education" className="scroll-mt-28 py-16 md:py-24">
    <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8 lg:px-10">
      <div className="mb-9 flex flex-col justify-between gap-5 border-b border-ink/10 pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold">{t("learning.eyebrow")}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">{t("learning.title")}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/80 md:text-base">{t("learning.subtitle")}</p>
        </div>
        <label className="flex h-11 w-full items-center gap-2 rounded-lg border border-ink/10 bg-ink/[0.035] px-3 text-ink/80 transition focus-within:border-[#ffb800]/70 md:w-[18rem]">
          <Search className="h-4 w-4 text-gold" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500" placeholder={t("learning.search")} />
        </label>
      </div>
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <SlidersHorizontal className="mr-1 h-4 w-4 text-gold" />
        {tabs.map((tab) => <button key={tab} type="button" onClick={() => setActiveTab(tab)} className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${activeTab === tab ? "border-[#ffb800] bg-[#ffb800] text-[#0f2847]" : "border-ink/10 bg-ink/[0.025] text-ink/80 hover:border-ink/30 hover:text-ink"}`}>{t(TAB_LABELS[tab])}</button>)}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course, index) => <motion.article key={course.slug} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.42, delay: index * 0.05 }} className="group overflow-hidden rounded-xl border border-ink/10 bg-night-card/35 transition hover:-translate-y-1 hover:border-[#ffb800]/60">
          <div className="relative h-40 overflow-hidden"><img src={course.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className={`absolute inset-0 bg-gradient-to-tr ${course.accent} opacity-70`} /><span className="absolute left-3 top-3 rounded-md bg-night-card/85 px-2 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ink">{course.type}</span></div>
          <div className="p-5"><div className="flex items-center justify-between text-xs text-ink/60"><span>{course.level}</span><span>{course.duration}</span></div><h3 className="mt-3 font-display text-xl font-bold text-ink">{course.title}</h3><p className="mt-2 min-h-[3rem] text-sm leading-relaxed text-ink/80">{course.summary}</p><Link to={`/resources/courses/${course.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold hover:text-ink">{t("learning.open")} <ArrowRight className="h-4 w-4" /></Link></div>
        </motion.article>)}
      </div>
      {courses.length === 0 && <div className="py-12 text-center text-ink/60"><BookOpen className="mx-auto mb-3 h-6 w-6" />{t("learning.noResult")}</div>}
      <p className="mt-6 flex items-center gap-2 text-xs text-ink/60"><PlayCircle className="h-4 w-4 text-gold" />{t("learning.signInHint")}</p>
    </div>
  </section>;
}
