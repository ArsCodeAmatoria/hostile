import type { Locale } from "./config"
import {
  hostileOccupancyCastSections,
  type CastBioSection,
} from "@/data/hostile-occupancy-cast"
import { hostileOccupancyCastSectionsFr } from "@/data/hostile-occupancy-cast-fr"
import type { ScriptSlug } from "@/lib/script-routes"
import { site } from "@/lib/site"

type Messages = {
  metadata: {
    siteTitle: string
    siteDescription: string
    ogSiteName: string
    homeDescription: string
    aboutDescription: string
    contactDescription: string
    screenplayDescription: string
    /** SEO for script reader pages other than the primary film (e.g. samples). */
    genericScriptReaderDescription: string
    castDescription: string
    setsDescription: string
  }
  skipToContent: string
  header: {
    openMenu: string
    closeMenu: string
    siteMenu: string
    language: string
    switchToEn: string
    switchToFr: string
    /** Mobile sheet nav landmark (e.g. primary navigation). */
    primaryNav: string
    themeAriaToLight: string
    themeAriaToDark: string
    themeLabelLight: string
    themeLabelDark: string
  }
  nav: {
    home: string
    screenplay: string
    about: string
    cast: string
    sets: string
    contact: string
  }
  footer: {
    aria: string
    home: string
    about: string
    screenplay: string
    contact: string
    copyrightName: string
  }
  home: {
    heroLine1: string
    heroLine2: string
    heroLang: string
    screenplayEyebrow: string
    screenplayTitle: string
    screenplayBlurb: string
    screenplayCta: string
    aboutEyebrow: string
    aboutTitle: string
    aboutBody: string
    aboutRoles: string
    aboutCta: string
    contactEyebrow: string
    contactTitle: string
    contactBody: string
    contactCta: string
    /** Shown next to the map pin on the home contact block. */
    contactLocation: string
  }
  about: {
    title: string
    /** Small caps line above the page title (typically the film / site name). */
    pageEyebrow: string
    loglineHeading: string
    logline: string
    descriptionHeading: string
    descriptionParagraphs: readonly string[]
    synopsisHeading: string
    synopsisParagraphs: readonly string[]
    /** Footer links block on the about page. */
    endNavHeading: string
  }
  contact: {
    title: string
    body: string
  }
  cast: {
    eyebrow: string
    title: string
    endNavHeading: string
    sections: readonly CastBioSection[]
  }
  sets: {
    eyebrow: string
    title: string
    endNavHeading: string
  }
  /** Screenplay reader: intro line + sidebar act labels per film. */
  scriptsPage: {
    screenplayIntro: string
    navLabel: string
    navAria: string
    downloadPdf: string
  }
  scriptsActs: Record<ScriptSlug, { act1: string; act2: string }>
  screenplayDescriptions: Record<string, string>
}

const en: Messages = {
  metadata: {
    siteTitle: site.name,
    siteDescription:
      "Independent film production company. Producer, director, and writer Leigh Akin.",
    ogSiteName: site.name,
    homeDescription:
      "Independent film production built for stories that stay under your skin.",
    aboutDescription: `Logline, description, and synopsis for ${site.name} — a dark coastal mockumentary.`,
    contactDescription: `Get in touch with ${site.name} for screeners, packets, and partnerships.`,
    screenplayDescription:
      "Hostile Occupancy feature screenplay — cover page, acts, and scene anchors in the reader.",
    genericScriptReaderDescription:
      "Feature screenplay in the online reader — cover page, two acts, and scene anchors.",
    castDescription: `Character bios for ${site.name} — documentary crews, lodge staff, legal, and ghosts.`,
    setsDescription: `Set list for ${site.name} — primary lodge locations, low-budget build strategy, and design rules.`,
  },
  skipToContent: "Skip to main content",
  header: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    siteMenu: "Site menu",
    language: "Language",
    switchToEn: "English",
    switchToFr: "Français",
    primaryNav: "Primary navigation",
    themeAriaToLight: "Use light red background",
    themeAriaToDark: "Use deep red background",
    themeLabelLight: "Light red",
    themeLabelDark: "Red",
  },
  nav: {
    home: "Home",
    screenplay: "Screenplay",
    about: "About",
    cast: "Cast",
    sets: "Sets",
    contact: "Contact",
  },
  footer: {
    aria: "Footer",
    home: "Home",
    about: "About",
    screenplay: "Screenplay",
    contact: "Contact",
    copyrightName: "A Thousand Cuts Films",
  },
  home: {
    heroLine1: "Independent film",
    heroLine2: "Hostile Occupancy",
    heroLang: "en",
    screenplayEyebrow: "Screenplay",
    screenplayTitle: "Read the screenplay",
    screenplayBlurb:
      "Feature-length draft in the reader — cover page, two acts, and jump links for every scene heading.",
    screenplayCta: "Open screenplay",
    aboutEyebrow: "About",
    aboutTitle: "Built around story first.",
    aboutBody:
      "A Thousand Cuts Films develops independent features and shorts with a focus on pressure, character, and tone. The work moves between psychological thriller, grounded fantasy, and music-driven storytelling without losing a precise dramatic spine.",
    aboutRoles: "Leigh Akin — producer, director, writer.",
    aboutCta: "More about us",
    contactEyebrow: "Contact",
    contactTitle: "Let's talk.",
    contactBody:
      "Screeners, packets, collaborators, festivals, and production conversations are all welcome.",
    contactCta: "Contact page",
    contactLocation: "British Columbia, Canada",
  },
  about: {
    title: "About",
    pageEyebrow: site.name,
    loglineHeading: "Logline",
    logline:
      "Two rival documentary crews investigating a haunted coastal lodge capture real ghost encounters—only for the lodge owners to sue the ghosts for lost revenue, forcing the living and the dead into a deadpan legal battle over who has the right to occupy the space.",
    descriptionHeading: "Description",
    descriptionParagraphs: [
      "Hostile Occupancy is a dark mockumentary set in a weathered coastal lodge along the West Coast Trail, where two rival documentary crews—one composed of earnest film purists, the other of fast-moving digital creators—arrive to capture a story about isolation and folklore. Instead, they encounter something far more direct: ghosts who are visible, articulate, and quietly present.",
      "What begins as fear quickly evolves into process. The crews begin interviewing the ghosts, who describe haunting not as terror but as routine—positioning, timing, presence. Complaints emerge, not from the living, but from the dead: noise, artificial scents, constant intrusion.",
      "As the lodge struggles with declining bookings, ownership intervenes. Lawyers are brought in. The footage becomes evidence. The ghosts become defendants.",
      "The film shifts from observational documentary to procedural inquiry, asking a simple but unanswerable question: if something has always been there, can it be removed?",
      "Through deadpan interviews, conflicting narratives, and a system struggling to categorize the impossible, Hostile Occupancy explores authorship, perception, and the limits of control—ending not with resolution, but with uneasy coexistence.",
    ],
    synopsisHeading: "Synopsis",
    synopsisParagraphs: [
      "Two rival documentary crews arrive at a remote coastal lodge on the West Coast Trail, each intending to capture a different story—one a serious study of isolation, the other a fast-paced, audience-driven exploration of the paranormal. Their immediate rivalry is marked by competing interviews, overlapping shots, and subtle territorial tension.",
      "The lodge staff speak calmly of strange occurrences—footsteps, shifting rooms, lingering smells—without dramatizing them. What begins as routine documentation shifts abruptly when both crews encounter a figure in the hallway: a tall, masked presence that moves toward them with quiet certainty.",
      "The moment cuts sharply to an interview.",
      "The figure introduces himself as Dave. He has been \"haunting\" the lodge for twenty-five years.",
      "From there, the film transforms. The crews begin interviewing multiple ghosts, who describe their existence not as haunting, but as routine—positioning, timing, remaining. They express mild frustrations with the living: noise, artificial scents, constant intrusion. Fear gives way to process, and the documentary becomes something neither crew anticipated.",
      "As the crews grow more comfortable—sharing drinks, interviewing each other, briefly dissolving their rivalry—the lodge's ownership intervenes. With bookings declining and reputation suffering, lawyers are brought in to pursue legal action against the ghosts for interference with business operations.",
      "The footage becomes evidence. Interviews become testimony.",
      "The ghosts do not deny their presence, but reject the premise of the lawsuit. They did not arrive—they have always been there. The living, they suggest, are the ones who entered.",
      "A formal hearing is conducted within the lodge itself, captured on camera. The living present financial loss and safety concerns. The dead respond with continuity and presence. As arguments unfold, it becomes clear that the legal system can define neither intent nor ownership in this context.",
      "A connection emerges: one of the ghosts may have legitimate lineage tied to the property.",
      "The ruling is delivered plainly. The court cannot establish exclusive control. The case fails to remove the ghosts. Occupancy remains unresolved—shared, by default.",
      "In the aftermath, the lodge reopens. Business resumes, carefully reframed. Guests return, unaware or unconvinced.",
      "In one of the rooms, a guest sits alone.",
      "Behind them, unseen at first, Dave stands exactly where he has always been.",
      "In a final interview, he offers no conclusion—only a simple observation:",
      "They wanted us gone. That wasn't realistic.",
      "The film ends not with resolution, but with quiet coexistence—an environment unchanged, only reinterpreted.",
    ],
    endNavHeading: "Also on this site",
  },
  contact: {
    title: "Let's talk",
    body: "Screeners, packets, and creative partnerships — reach out and we'll respond directly.",
  },
  cast: {
    eyebrow: "Hostile Occupancy",
    title: "Character bios",
    endNavHeading: "Also on this site",
    sections: hostileOccupancyCastSections,
  },
  sets: {
    eyebrow: "Hostile Occupancy",
    title: "Set list (low-budget optimized)",
    endNavHeading: "Also on this site",
  },
  scriptsPage: {
    screenplayIntro: "Feature screenplay — read below.",
    navLabel: "Contents",
    navAria: "Screenplay contents — acts and scenes",
    downloadPdf: "Download PDF",
  },
  scriptsActs: {
    "hostile-occupancy": {
      act1: "Act I — Arrival & apparition",
      act2: "Act II — Hearing & aftermath",
    },
    "the-10th-door": {
      act1: "Act I — The door",
      act2: "Act II — Beyond",
    },
    "the-silent-room": {
      act1: "Act I — The facility",
      act2: "Act II — The room",
    },
    ascent: {
      act1: "Act I — The ground",
      act2: "Act II — The rise",
    },
    transfer: {
      act1: "Act I — The alley",
      act2: "Act II — The bus",
    },
    "deep-pockets": {
      act1: "Act I — The stop",
      act2: "Act II — The court",
    },
  },
  screenplayDescriptions: Object.fromEntries(
    site.screenplays.map((p) => [p.href, p.description])
  ),
}

const fr: Messages = {
  metadata: {
    siteTitle: site.name,
    siteDescription:
      "Maison de production cinématographique indépendante — productrice, réalisatrice et scénariste : Leigh Akin.",
    ogSiteName: site.name,
    homeDescription:
      "Production cinéma indépendante au service d’histoires qui restent sous la peau.",
    aboutDescription: `Accroche, description et synopsis — ${site.name}, mockumentaire sombre sur la côte.`,
    contactDescription: `Contacter ${site.name} pour projections, dossiers et partenariats.`,
    screenplayDescription:
      "Scénario long métrage Hostile Occupancy — page de garde, actes et scènes dans le lecteur.",
    genericScriptReaderDescription:
      "Scénario long métrage dans le lecteur — page de garde, deux actes et ancres de scène.",
    castDescription: `Fiches personnages — ${site.name} : équipes de tournage, personnel, juridique et fantômes.`,
    setsDescription: `Liste des décors — ${site.name} : repères lodge, stratégie petit budget et règles de conception.`,
  },
  skipToContent: "Aller au contenu principal",
  header: {
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    siteMenu: "Menu du site",
    language: "Langue",
    switchToEn: "English",
    switchToFr: "Français",
    primaryNav: "Navigation principale",
    themeAriaToLight: "Utiliser le fond rouge clair",
    themeAriaToDark: "Utiliser le fond rouge profond",
    themeLabelLight: "Rouge clair",
    themeLabelDark: "Rouge",
  },
  nav: {
    home: "Accueil",
    screenplay: "Scénario",
    about: "À propos",
    cast: "Distribution",
    sets: "Décors",
    contact: "Contact",
  },
  footer: {
    aria: "Pied de page",
    home: "Accueil",
    about: "À propos",
    screenplay: "Scénario",
    contact: "Contact",
    copyrightName: "A Thousand Cuts Films",
  },
  home: {
    heroLine1: "Cinéma indépendant",
    heroLine2: "Hostile Occupancy",
    heroLang: "fr",
    screenplayEyebrow: "Scénario",
    screenplayTitle: "Lire le scénario",
    screenplayBlurb:
      "Version long métrage dans le lecteur — page de garde, deux actes et liens vers chaque scène.",
    screenplayCta: "Ouvrir le scénario",
    aboutEyebrow: "À propos",
    aboutTitle: "L’histoire d’abord.",
    aboutBody:
      "A Thousand Cuts Films développe des longs métrages et des courts indépendants en mettant l’accent sur la pression dramatique, le personnage et la tonalité. Le travail navigue entre thriller psychologique, fantaisie ancrée et récit porté par la musique, sans jamais perdre une colonne vertébrale dramatique précise.",
    aboutRoles: "Leigh Akin — productrice, réalisatrice, scénariste.",
    aboutCta: "En savoir plus",
    contactEyebrow: "Contact",
    contactTitle: "Parlons-en.",
    contactBody:
      "Projections, dossiers, collaborations, festivals et conversations de production : écrivez-nous.",
    contactCta: "Page contact",
    contactLocation: "Colombie-Britannique, Canada",
  },
  about: {
    title: "À propos",
    pageEyebrow: site.name,
    loglineHeading: "Accroche",
    logline:
      "Deux équipes de documentaristes rivales enquêtent sur un lodge côtier hanté et capturent de véritables apparitions — jusqu’à ce que les propriétaires poursuivent les fantômes en justice pour perte de revenus, plongeant vivants et morts dans un procès absurde sur le droit d’occuper les lieux.",
    descriptionHeading: "Description",
    descriptionParagraphs: [
      "Hostile Occupancy est un mockumentaire sombre situé dans un lodge côtier patiné le long du West Coast Trail, où deux équipes de documentaristes rivales — les uns cinéastes exigeants, les autres créateurs numériques pressés — arrivent pour raconter l’isolement et le folklore. Elles rencontrent bien autre chose : des fantômes visibles, articulés, et discrètement présents.",
      "Ce qui commence comme la peur devient vite une procédure. Les équipes interviewent les fantômes, qui décrivent la hantise non comme la terreur, mais comme une routine — placement, timing, présence. Les plaintes ne viennent pas des vivants, mais des morts : bruit, odeurs artificielles, intrusion constante.",
      "Alors que le lodge peine à remplir ses chambres, la direction intervient. On fait appel à des avocats. Les images deviennent des preuves. Les fantômes deviennent des défendeurs.",
      "Le film passe du documentaire d’observation à l’enquête procédurale, et pose une question simple mais sans réponse : si quelque chose a toujours été là, peut-on le retirer ?",
      "À travers des interviews impassibles, des récits contradictoires et un système qui peine à classer l’impossible, Hostile Occupancy explore la paternité, la perception et les limites du contrôle — sans conclusion nette, mais avec une coexistence inquiète.",
    ],
    synopsisHeading: "Synopsis",
    synopsisParagraphs: [
      "Deux équipes de documentaristes rivales arrivent dans un lodge côtier isolé du West Coast Trail, chacune avec un angle différent — l’une une étude sérieuse de l’isolement, l’autre une exploration paranormal rapide, pensée pour le public. Leur rivalité se joue en interviews qui se chevauchent, en plans qui se croisent, en tensions de territoire.",
      "Le personnel du lodge évoque calmement des phénomènes étranges — pas de pas, pièces qui bougent, odeurs persistantes — sans les dramatiser. Ce qui devait être une documentation de routine bascule quand les deux équipes croisent une silhouette dans le couloir : une présence grande, masquée, qui avance vers elles avec une certitude tranquille.",
      "Le plan coupe sec sur une interview.",
      "La figure se présente : Dave. Il « hante » le lodge depuis vingt-cinq ans.",
      "À partir de là, le film se transforme. Les équipes multiplient les interviews avec plusieurs fantômes, qui décrivent leur existence non comme la hantise, mais comme une routine — placement, timing, permanence. Ils expriment des frustrations mesurées envers les vivants : bruit, odeurs artificielles, intrusion constante. La peur laisse place au processus, et le documentaire devient autre chose que ce qu’aucune des deux équipes n’avait prévu.",
      "Alors que les équipes se détendent — verres partagés, interviews croisées, rivalité qui faiblit — la propriété du lodge intervient. Les réservations baissent, la réputation souffre : on mandate des avocats pour poursuivre les fantômes pour ingérence dans l’exploitation.",
      "Les images deviennent des preuves. Les interviews deviennent des témoignages.",
      "Les fantômes ne nient pas leur présence, mais rejettent le fondement du litige. Ils ne sont pas « arrivés » — ils ont toujours été là. Les vivants, suggèrent-ils, sont ceux qui sont entrés.",
      "Une audience formelle se tient dans le lodge elle-même, filmée. Les vivants présentent pertes financières et préoccupations de sécurité. Les morts répondent par la continuité et la présence. Au fil des arguments, il devient clair que le système juridique ne peut ni définir l’intention ni trancher la propriété.",
      "Un lien apparaît : l’un des fantômes pourrait avoir une légitimité familiale liée au bien.",
      "Le verdict tombe, sans détour. Le tribunal ne peut établir un contrôle exclusif. L’action échoue à faire sortir les fantômes. L’occupation reste indécise — partagée, par défaut.",
      "Après coup, le lodge rouvre. L’activité reprend, recadrée avec soin. Les clients reviennent, sceptiques ou indifférents.",
      "Dans une des chambres, un client est seul.",
      "Derrière lui, invisible au premier regard, Dave se tient exactement là où il a toujours été.",
      "Dans une dernière interview, il n’offre aucune conclusion — seulement une observation simple :",
      "Ils voulaient qu’on parte. Ce n’était pas réaliste.",
      "Le film ne se termine pas par une résolution, mais par une coexistence silencieuse — un environnement inchangé, seulement réinterprété.",
    ],
    endNavHeading: "Sur ce site",
  },
  contact: {
    title: "Parlons-en",
    body: "Projections, dossiers et partenariats créatifs : écrivez-nous et nous répondrons directement.",
  },
  cast: {
    eyebrow: "Hostile Occupancy",
    title: "Fiches personnages",
    endNavHeading: "Sur ce site",
    sections: hostileOccupancyCastSectionsFr,
  },
  sets: {
    eyebrow: "Hostile Occupancy",
    title: "Liste des décors (optimisé petit budget)",
    endNavHeading: "Sur ce site",
  },
  scriptsPage: {
    screenplayIntro:
      "Scénario long métrage — texte intégral ci-dessous (anglais).",
    navLabel: "Sommaire",
    navAria: "Sommaire du scénario — actes et scènes",
    downloadPdf: "Télécharger le PDF (anglais)",
  },
  scriptsActs: {
    "hostile-occupancy": {
      act1: "Acte I — Arrivée & apparition",
      act2: "Acte II — Audience & lendemain",
    },
    "the-10th-door": {
      act1: "Acte I — La porte",
      act2: "Acte II — Au-delà",
    },
    "the-silent-room": {
      act1: "Acte I — Le lieu",
      act2: "Acte II — La pièce",
    },
    ascent: {
      act1: "Acte I — Le sol",
      act2: "Acte II — L’élévation",
    },
    transfer: {
      act1: "Acte I — La ruelle",
      act2: "Acte II — Le bus",
    },
    "deep-pockets": {
      act1: "Acte I — Le contrôle",
      act2: "Acte II — Le tribunal",
    },
  },
  screenplayDescriptions: {
    "/scripts/hostile-occupancy":
      "Long métrage mockumentaire — équipes rivales, fantômes articulés, procès absurde sur l’occupation des lieux.",
  },
}

export function getDictionary(locale: Locale): Messages {
  return locale === "fr" ? fr : en
}

export function getLocalizedScreenplays(locale: Locale) {
  const dict = getDictionary(locale)
  return site.screenplays.map((item) => ({
    title: item.title,
    href: item.href,
    description:
      dict.screenplayDescriptions[item.href] ?? item.description,
  }))
}

export type LocalizedScreenplay =
  ReturnType<typeof getLocalizedScreenplays>[number]

export type { Messages }
