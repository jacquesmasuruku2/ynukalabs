import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PrivacyNote } from "@/components/PrivacyNote";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useFormGuard } from "@/hooks/useFormGuard";
import { fetchPartners, submitPartnershipForm } from "@/lib/api";

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

const Partners = () => {
  const { t, i18n } = useTranslation();
  const { hash } = useLocation();
  const [showForm, setShowForm] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (hash.replace("#", "") !== "blockchains") return;
    const el = document.getElementById("blockchains");
    if (!el) return;
    const navOffset = 96;
    const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top, behavior: "smooth" });
  }, [hash]);

  type PartnerMarquee = { name: string; logo: string; description: string; url: string };
  const hardcodedMarqueePartners: PartnerMarquee[] = [
    {
      name: "Apex Fusion",
      logo: "/partners/apex.png",
      description: "Apex Fusion",
      url: "https://apexfusion.com/",
    },
    {
      name: "Wada",
      logo: "/partners/wada.png",
      description:
        "Organisation et d'un incubateur communautaire axé sur l'adoption de la blockchain Cardano et de l'intelligence artificielle en Afrique.",
      url: "https://wada.org/",
    },
    {
      name: "Catalyst",
      logo: "/partners/Catalyst.jpg",
      description: "Project Catalyst is the world’s largest decentralized innovation engine for solving real-world challenges.",
      url: "https://projectcatalyst.io/",
    },
    {
      name: "Ekival",
      logo: "/partners/Ekival.png",
      description: "Solution pour le global pair à pair transfert d'argent et de cryptomonnaies",
      url: "https://ekival.com/",
    },
    {
      name: "ISDR-GL",
      logo: "/partners/partner1.png",
      description: "ISDR-GL - Development Rural",
      url: "https://isdrgl.com",
    },
  ];

  const [marqueePartners, setMarqueePartners] = useState<PartnerMarquee[]>(hardcodedMarqueePartners);

  useEffect(() => {
    const loadPartners = async () => {
      try {
        const items = await fetchPartners(50);
        const mapped: PartnerMarquee[] = items
          .map((item) => {
            const name = item.name || "";
            const url = item.website_url || "";
            const description = item.description || "";
            const logoUrl = item.logo_url || "";
            if (!name || !url || !logoUrl) return null;
            return { name, url, description, logo: logoUrl };
          })
          .filter((p): p is PartnerMarquee => p !== null);

        if (mapped.length) setMarqueePartners(mapped);
      } catch {
        // fallback: hardcodedMarqueePartners
      }
    };

    loadPartners();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [form, setForm] = useState({
    companyName: "",
    companyWebsite: "",
    industry: "",
    contactPerson: "",
    email: "",
    phone: "",
    partnershipType: "sponsorship",
  });
  const { field: guardField, guard } = useFormGuard();
  const [submitting, setSubmitting] = useState(false);

  return (
    <div>
      <section className="relative border-b border-ink/10 bg-night/60 pt-28 md:pt-32 pb-10 md:pb-12">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl md:text-5xl font-bold mb-3 md:mb-4 text-ink tracking-tight"
          >
            <span className="block sm:inline">{t("partners.title")}</span>{" "}
            <span className="block sm:inline font-extrabold text-ink">{t("partners.titleHighlight")}</span>
          </motion.h1>

          <div className="relative overflow-hidden py-6 md:py-8">
            <div className="flex w-max animate-scroll gap-5 md:gap-6 pr-5 md:pr-6">
              {[...marqueePartners, ...marqueePartners].map((partner, i) => (
                <div key={`${partner.name}-${i}`} className="flex-shrink-0">
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/90"
                    aria-label={partner.name}
                  >
                    <div className={`${/ekival/i.test(partner.name) ? "bg-[#14264d] border-white/15" : "bg-white border-black/10"} rounded-card border p-4 md:p-5 h-[100px] w-[200px] md:h-[108px] md:w-[220px] flex items-center justify-center`}>
                      <img
                        src={partner.logo}
                        alt=""
                        className="max-h-[72px] w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>

          <a
            href="#become-partner"
            className="mt-8 inline-flex flex-col items-center gap-1 text-ink/75 hover:text-ink transition-colors"
            aria-label={t("partners.continueBelow")}
          >
            <ChevronDown className="h-7 w-7 animate-bounce" strokeWidth={2.5} />
          </a>
        </div>
      </section>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>

      <section id="become-partner" className="py-20 bg-card/30 scroll-mt-24">
        <div className="container mx-auto px-4">
          <motion.div {...fadeUp} className="max-w-2xl mx-auto">
            <SectionHeading
              title={t("partners.becomeTitle")}
              subtitle={t("partners.becomeSubtitle")}
            />
            <div className="flex justify-center mb-6">
              <Button variant="glow" size="lg" onClick={() => setShowForm((v) => !v)}>
                {t("partners.getInTouch")}
              </Button>
            </div>
            {showForm && (
              <Card className="border border-border animate-fade-in">
                <CardHeader>
                  <CardTitle className="text-center text-2xl font-bold mb-2">
                    {t("partners.formTitle")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (submitting) return;
                      setSubmitting(true);
                      try {
                        await submitPartnershipForm({
                          companyName: form.companyName,
                          companyWebsite: form.companyWebsite,
                          industry: form.industry,
                          contactPerson: form.contactPerson,
                          email: form.email,
                          phone: form.phone,
                          partnershipType: form.partnershipType,
                        }, guard());
                        toast({ title: t("partners.formSuccess") });
                        setShowForm(false);
                        setForm({
                          companyName: "",
                          companyWebsite: "",
                          industry: "",
                          contactPerson: "",
                          email: "",
                          phone: "",
                          partnershipType: "sponsorship",
                        });
                      } catch (err) {
                        toast({
                          title: t("partners.formError"),
                          description: err instanceof Error ? err.message : undefined,
                          variant: "destructive",
                        });
                      } finally {
                        setSubmitting(false);
                      }
                    }}
                  >
                    {guardField}
                    <div>
                      <Label htmlFor="companyName">{t("partners.companyName")} <span className="text-red-500">*</span></Label>
                      <Input
                        id="companyName"
                        name="companyName"
                        required
                        placeholder={t("partners.companyName")}
                        className="mt-1"
                        value={form.companyName}
                        onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="companyWebsite">{t("partners.companyWebsite")} <span className="text-red-500">*</span></Label>
                      <Input
                        id="companyWebsite"
                        name="companyWebsite"
                        required
                        placeholder={t("partners.companyWebsite")}
                        className="mt-1"
                        value={form.companyWebsite}
                        onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="industry">{t("partners.industry")} <span className="text-red-500">*</span></Label>
                      <Input
                        id="industry"
                        name="industry"
                        required
                        placeholder={t("partners.industry")}
                        className="mt-1"
                        value={form.industry}
                        onChange={(e) => setForm({ ...form, industry: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="contactPerson">{t("partners.contactPerson")} <span className="text-red-500">*</span></Label>
                      <Input
                        id="contactPerson"
                        name="contactPerson"
                        required
                        placeholder={t("partners.contactPerson")}
                        className="mt-1"
                        value={form.contactPerson}
                        onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">{t("partners.emailAddress")} <span className="text-red-500">*</span></Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder={t("partners.emailAddress")}
                        className="mt-1"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">{t("partners.phoneNumber")} <span className="text-red-500">*</span></Label>
                      <Input
                        id="phone"
                        name="phone"
                        required
                        placeholder={t("partners.phoneNumber")}
                        className="mt-1"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="partnershipType">{t("partners.formType")} <span className="text-red-500">*</span></Label>
                      <Select
                        required
                        name="partnershipType"
                        value={form.partnershipType}
                        onValueChange={(v) => setForm({ ...form, partnershipType: v })}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder={t("partners.typeSponsorship")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sponsorship">{t("partners.typeSponsorship")}</SelectItem>
                          <SelectItem value="media">{t("partners.typeMedia")}</SelectItem>
                          <SelectItem value="ecosystem">{t("partners.typeEcosystem")}</SelectItem>
                          <SelectItem value="startup">{t("partners.typeStartup")}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="md:col-span-2 flex justify-center mt-4">
                      <Button type="submit" className="w-full md:w-1/2" size="lg">{t("partners.formSubmit")}</Button>
                    </div>
                    <PrivacyNote className="md:col-span-2" />
                  </form>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Partners;
