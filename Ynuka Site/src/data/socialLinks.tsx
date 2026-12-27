import type { ComponentType } from "react";
import { CalendarDays } from "lucide-react";
import { IconTelegram, IconX, IconYouTube } from "@/components/FooterSocialIcons";

export type SocialLinkItem = {
  href: string;
  ariaLabel: string;
  Icon: ComponentType<{ className?: string }>;
  iconClassName: string;
};

/**
 * Réseaux affichés dans la barre du haut, le pied de page et la page Contact.
 * Pour ajouter LinkedIn ou Facebook, ajouter une entrée ici avec l'adresse de la page.
 */
export const socialLinks: SocialLinkItem[] = [
  {
    href: "https://x.com/StakeGoma",
    ariaLabel: "X",
    Icon: IconX,
    iconClassName: "bg-night text-ink ring-1 ring-black/10",
  },
  {
    href: "https://t.me/CardanoGomaCommunity",
    ariaLabel: "Telegram",
    Icon: IconTelegram,
    iconClassName: "bg-[#26A5E4] text-white",
  },
  {
    href: "https://www.youtube.com/@gomastakepool5102",
    ariaLabel: "YouTube",
    Icon: IconYouTube,
    iconClassName: "bg-[#FF0000] text-white",
  },
  {
    href: "https://luma.com/goma",
    ariaLabel: "Luma",
    Icon: CalendarDays,
    iconClassName: "bg-[#ffb800] text-[#0f2847]",
  },
];
