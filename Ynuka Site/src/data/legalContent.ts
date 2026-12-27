export type LegalSection = { title: string; paragraphs?: string[]; items?: string[] };
export type LegalDocument = { title: string; intro: string; sections: LegalSection[] };
type Localized = { fr: LegalDocument; en: LegalDocument };

/** Décrit ce que fait réellement le code du site : à tenir à jour si un formulaire ou un service change. */
export const PRIVACY: Localized = {
  fr: {
    title: "Politique de confidentialité",
    intro:
      "Cette page explique quelles données Ynuka Labs collecte sur ce site, pourquoi, avec qui elles sont partagées et comment exercer tes droits.",
    sections: [
      {
        title: "Les données que tu nous donnes",
        items: [
          "Contact et partenariat : nom, email, téléphone (facultatif), organisation, sujet et message.",
          "Newsletter : email et, si tu le souhaites, ton nom.",
          "Événements : informations d'inscription et messages échangés avec l'équipe.",
          "Candidatures : nom, email, message, liens professionnels et CV si tu en joins un.",
          "Commentaires du blog : nom, email et commentaire. L'email n'est pas affiché.",
          "Connexion Google : nom, email et photo de profil transmis par Google. Nous ne recevons jamais ton mot de passe.",
          "Dons : les informations nécessaires au paiement et à son suivi.",
        ],
      },
      {
        title: "Les données de visite",
        paragraphs: [
          "Pour savoir quelles pages sont utiles, nous enregistrons les pages consultées, la page d'origine, la langue, le type d'appareil et un identifiant aléatoire. Si tu es connecté, ton nom et ton email y sont associés. Ces relevés sont destinés à l'équipe et supprimés régulièrement au-delà de 7 jours.",
          "Nous n'utilisons ni publicité ni outil de suivi publicitaire.",
        ],
      },
      {
        title: "Pourquoi nous les utilisons",
        items: [
          "Répondre à tes messages et traiter tes inscriptions, candidatures et dons.",
          "Envoyer la newsletter si tu l'as demandée.",
          "Améliorer le site et le protéger contre les abus.",
        ],
        paragraphs: ["Nous ne vendons pas tes données."],
      },
      {
        title: "Les services tiers",
        paragraphs: ["Le site s'appuie sur ces services, qui peuvent traiter des données hors de la RDC :"],
        items: [
          "InterServer (hébergement) et Cloudflare (diffusion et sécurité).",
          "Google : connexion au compte, polices de caractères et vidéos YouTube.",
          "Cloudinary : hébergement d'images.",
          "Luma : agenda et inscriptions aux événements publiés sur Luma.",
          "Flutterwave et les opérateurs de Mobile Money, uniquement pour les dons.",
        ],
      },
      {
        title: "Dons en cryptomonnaie",
        paragraphs: [
          "Une transaction sur une blockchain est publique et permanente. Nous ne pouvons ni la modifier ni la supprimer.",
        ],
      },
      {
        title: "Stockage dans ton navigateur",
        paragraphs: [
          "Le site garde dans ton navigateur ta langue, ton thème (clair ou sombre), ta session de connexion, tes notifications lues et l'identifiant de visite. Tu peux tout effacer depuis les réglages du navigateur.",
        ],
      },
      {
        title: "Durée de conservation",
        paragraphs: [
          "Nous gardons tes messages, inscriptions et candidatures le temps nécessaire à leur traitement et au suivi de nos activités. Tu peux demander leur suppression à tout moment.",
        ],
      },
      {
        title: "Tes droits",
        paragraphs: [
          "Tu peux demander à consulter, corriger ou supprimer tes données, retirer ton accord ou te désabonner de la newsletter. Écris à contact@ynukalabs.com depuis l'adresse concernée.",
          "La protection des données personnelles en RDC est encadrée par l'ordonnance-loi n° 23/010 du 13 mars 2023 portant Code du numérique. Tu peux aussi saisir l'autorité compétente.",
        ],
      },
      {
        title: "Mineurs",
        paragraphs: [
          "Si tu es mineur, demande l'accord d'un parent ou d'un tuteur avant de nous envoyer tes informations.",
        ],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    intro:
      "This page explains what data Ynuka Labs collects on this site, why, who it is shared with and how to exercise your rights.",
    sections: [
      {
        title: "Data you give us",
        items: [
          "Contact and partnership: name, email, phone (optional), organisation, subject and message.",
          "Newsletter: email and, if you wish, your name.",
          "Events: registration details and messages exchanged with the team.",
          "Applications: name, email, message, professional links and a CV if you attach one.",
          "Blog comments: name, email and comment. The email is not displayed.",
          "Google sign-in: name, email and profile picture sent by Google. We never receive your password.",
          "Donations: the information needed to process and follow up on the payment.",
        ],
      },
      {
        title: "Visit data",
        paragraphs: [
          "To learn which pages are useful, we record the pages viewed, the referring page, language, device type and a random identifier. If you are signed in, your name and email are linked to them. These records are for the team and are regularly deleted after 7 days.",
          "We use no advertising and no advertising trackers.",
        ],
      },
      {
        title: "Why we use it",
        items: [
          "To answer your messages and handle registrations, applications and donations.",
          "To send the newsletter if you asked for it.",
          "To improve the site and protect it from abuse.",
        ],
        paragraphs: ["We do not sell your data."],
      },
      {
        title: "Third-party services",
        paragraphs: ["The site relies on these services, which may process data outside the DRC:"],
        items: [
          "InterServer (hosting) and Cloudflare (delivery and security).",
          "Google: account sign-in, fonts and YouTube videos.",
          "Cloudinary: image hosting.",
          "Luma: calendar and registration for events published on Luma.",
          "Flutterwave and Mobile Money operators, for donations only.",
        ],
      },
      {
        title: "Cryptocurrency donations",
        paragraphs: ["A blockchain transaction is public and permanent. We can neither change nor delete it."],
      },
      {
        title: "Storage in your browser",
        paragraphs: [
          "The site keeps your language, theme (light or dark), sign-in session, read notifications and visit identifier in your browser. You can clear them all from your browser settings.",
        ],
      },
      {
        title: "How long we keep it",
        paragraphs: [
          "We keep messages, registrations and applications for as long as needed to handle them and follow up on our activities. You can ask for their deletion at any time.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "You can ask to see, correct or delete your data, withdraw your consent or unsubscribe from the newsletter. Write to contact@ynukalabs.com from the address concerned.",
          "Personal data protection in the DRC is governed by Ordinance-Law No. 23/010 of 13 March 2023 (Digital Code). You may also contact the competent authority.",
        ],
      },
      {
        title: "Minors",
        paragraphs: ["If you are a minor, ask a parent or guardian for permission before sending us your information."],
      },
    ],
  },
};

export const LEGAL_NOTICE: Localized = {
  fr: {
    title: "Mentions légales",
    intro: "Informations sur l'éditeur et l'hébergement du site ynukalabs.com.",
    sections: [
      {
        title: "Hébergement",
        paragraphs: ["Le site est hébergé par InterServer et diffusé par Cloudflare."],
      },
      {
        title: "Contenus et marques",
        paragraphs: [
          "Sauf mention contraire, les textes, photos et logos de ce site appartiennent à Ynuka Labs ou à leurs auteurs. Demande-nous l'autorisation avant de les réutiliser. Les noms et logos des partenaires appartiennent à leurs propriétaires.",
        ],
      },
      {
        title: "Information, pas conseil financier",
        paragraphs: [
          "Les contenus sur la blockchain, les cryptomonnaies et le staking sont éducatifs. Ils ne constituent pas un conseil en investissement. Les cryptoactifs peuvent perdre toute leur valeur.",
        ],
      },
      {
        title: "Liens externes",
        paragraphs: ["Ce site renvoie vers d'autres sites dont nous ne contrôlons pas le contenu."],
      },
      {
        title: "Signaler un problème",
        paragraphs: ["Pour signaler une erreur ou un contenu qui te concerne, écris à contact@ynukalabs.com."],
      },
    ],
  },
  en: {
    title: "Legal notice",
    intro: "Information about the publisher and hosting of ynukalabs.com.",
    sections: [
      { title: "Hosting", paragraphs: ["The site is hosted by InterServer and delivered through Cloudflare."] },
      {
        title: "Content and trademarks",
        paragraphs: [
          "Unless stated otherwise, the texts, photos and logos on this site belong to Ynuka Labs or their authors. Ask for our permission before reusing them. Partner names and logos belong to their owners.",
        ],
      },
      {
        title: "Information, not financial advice",
        paragraphs: [
          "Content about blockchain, cryptocurrencies and staking is educational. It is not investment advice. Crypto-assets can lose all their value.",
        ],
      },
      { title: "External links", paragraphs: ["This site links to other sites whose content we do not control."] },
      {
        title: "Report a problem",
        paragraphs: ["To report an error or content that concerns you, write to contact@ynukalabs.com."],
      },
    ],
  },
};
