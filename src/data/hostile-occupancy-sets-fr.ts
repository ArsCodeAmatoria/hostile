import type {
  SetDesignRule,
  SetListGroup,
} from "@/data/hostile-occupancy-sets"

/** French copy for `/fr/sets` — mirrors `hostile-occupancy-sets.ts`. */

export const hostileOccupancySetGroupsFr: readonly SetListGroup[] = [
  {
    groupHeading: "LIEU PRINCIPAL (80 % DU FILM)",
    entries: [
      {
        title: "1. EXTÉRIEUR DU LODGE",
        fields: [
          {
            key: "Fonction",
            value: "Installer l’isolement, le ton, la répétition",
          },
          {
            key: "Rendu",
            value:
              "bois patiné\nfalaise côtière ou ligne d’arbres\nbrume, vent, bruit de l’océan",
          },
          {
            key: "Usage",
            value:
              "arrivée\ntransitions entre les actes\nréouverture après le verdict",
          },
          {
            key: "Notes",
            value:
              "tourner plusieurs fois (jour / crépuscule / nuit / pluie)\ndevient plus « faux » avec le temps sans rien changer",
          },
        ],
      },
      {
        title: "2. RÉCEPTION / BUREAU D’ACCUEIL",
        fields: [
          { key: "Fonction", value: "Ancrer le film dans le normal" },
          {
            key: "Rendu",
            value: "comptoir en bois\nporte à clés ancienne\néclairage pratique",
          },
          {
            key: "Scènes",
            value:
              "enregistrement à l’arrivée\ninterviews du personnel\narrivées du propriétaire / des avocats",
          },
          {
            key: "Ton",
            value:
              "calme, procédural\nrien ne semble « hanté » ici",
          },
        ],
      },
      {
        title: "3. SALLE COMMUNE / ESPACE REPAS",
        fields: [
          {
            key: "Fonction",
            value: "Connexion humaine et décompression",
          },
          {
            key: "Rendu",
            value:
              "longue table\nchaises dépareillées\nbasse lumière (lampes, plafond)",
          },
          {
            key: "Scènes",
            value:
              "scène de groupe / verres\ninterviews décontractées\ndiscussions informelles",
          },
          {
            key: "Glissement de ton",
            value:
              "pièce la plus « sûre » du film\nrend la suite plus violente",
          },
        ],
      },
      {
        title: "4. COULOIR (DÉCOR LE PLUS IMPORTANT)",
        fields: [
          { key: "Fonction", value: "Espace central d’inquiétude" },
          {
            key: "Rendu",
            value:
              "étroit\nportes qui se répètent\nappliques murales\nlégère profondeur visuelle",
          },
          {
            key: "Scènes",
            value:
              "première rencontre avec un fantôme\npassages répétés\nretour final",
          },
          {
            key: "Astuce de conception",
            value:
              "changer subtilement entre les scènes :\npositions des portes\ntempérature de la lumière\nespacement (à peine visible)",
          },
        ],
      },
      {
        title: "5. CHAMBRE 3 (PIÈCE CLÉ)",
        fields: [
          { key: "Fonction", value: "Ancre de la « hantise »" },
          {
            key: "Rendu",
            value: "lit simple\nfenêtre à lumière faible\ndécor minimal",
          },
          {
            key: "Scènes",
            value:
              "avertissements du personnel\noccupation par un client (fin)\nimage finale",
          },
          {
            key: "Ton",
            value: "pas spectaculaire — juste faux",
          },
        ],
      },
      {
        title: "6. CAGE D’ESCALIER",
        fields: [
          { key: "Fonction", value: "Malaise de transition" },
          {
            key: "Rendu",
            value: "espace vertical serré\ngrisements, écho",
          },
          {
            key: "Scènes",
            value:
              "parcours\naperçus partiels de fantômes\ntension portée par le son",
          },
        ],
      },
      {
        title: "7. CUISINE",
        fields: [
          { key: "Fonction", value: "Réalisme ancré" },
          {
            key: "Rendu",
            value:
              "fonctionnelle, légèrement usée\nfluorescent ou lumière dure",
          },
          {
            key: "Scènes",
            value: "interview du cuisinier\nvie normale du personnel",
          },
          {
            key: "Ton",
            value: "les fantômes semblent hors sujet ici",
          },
        ],
      },
      {
        title: "8. COULOIR DE SERVICE / ARRIÈRE-COULOIR",
        fields: [
          { key: "Fonction", value: "Perturbation discrète" },
          {
            key: "Rendu",
            value: "plus étroit, moins entretenu\ntuyauterie, rangement",
          },
          {
            key: "Scènes",
            value:
              "observations des femmes de chambre\ndialogues sur « les choses qui bougent »",
          },
        ],
      },
    ],
  },
  {
    groupHeading: "LIEUX SECONDAIRES (UTILISATION LIMITÉE)",
    entries: [
      {
        title: "9. LITTORAL / ACCÈS PLAGE",
        fields: [
          { key: "Fonction", value: "Élargir légèrement le monde" },
          {
            key: "Rendu",
            value: "bois flotté\neau grise\nvent fort",
          },
          {
            key: "Scènes",
            value:
              "exploration précoce\nréférence à la noyée (sans grand révélateur)",
          },
          {
            key: "Ton",
            value: "ouvert, mais toujours oppressant",
          },
        ],
      },
      {
        title: "10. PASSERELLES EXTÉRIEURES / TERRASSE",
        fields: [
          { key: "Fonction", value: "Respiration" },
          {
            key: "Rendu",
            value: "garde-corps\nvue océan / forêt",
          },
          {
            key: "Scènes",
            value: "interviews\nconversations tendues entre équipes",
          },
        ],
      },
    ],
  },
  {
    groupHeading: "TRANSFORMATION JURIDIQUE DE L’ESPACE",
    entries: [
      {
        title: "11. SALLE COMMUNE → SALLE D’AUDIENCE",
        fields: [
          { key: "Fonction", value: "Transformation du dernier acte" },
          {
            key: "Changement",
            value:
              "même pièce\nréaménagée :\ntable centrée\nchaises structurées\ncaméras fixes",
          },
          {
            key: "Ton",
            value:
              "procédural\ncontrôlé\nabsurde sans changer de lieu",
          },
        ],
      },
    ],
  },
  {
    groupHeading: "DÉCORS ABSTRAITS / VISUELS (USAGE MINIMAL)",
    entries: [
      {
        title: "12. PLANS « CAMÉRA ABANDONNÉE »",
        fields: [
          { key: "Fonction", value: "Authenticité" },
          {
            key: "Rendu",
            value: "cadrage statique\nvue partielle des espaces",
          },
          {
            key: "Usage",
            value: "couloir\nchambre 3\nréception",
          },
        ],
      },
      {
        title: "13. COINS INTERVIEW (PLUSIEURS ESPACES)",
        fields: [
          { key: "Fonction", value: "Souplesse" },
          {
            key: "Rendu",
            value:
              "fonds différents :\nmur\nfenêtre\ncoin",
          },
          {
            key: "Utilisé pour",
            value: "fantômes\npersonnel\navocats",
          },
        ],
      },
    ],
  },
]

export const hostileOccupancySetsProductionFr = {
  heading: "STRATÉGIE DE PRODUCTION (IMPORTANT)",
  paragraphs: [
    "On peut tourner ce film dans :",
    "UN lodge (ou une maison retouchée pour évoquer un lodge)\n2–3 reprises de couloir\nconstructions de décors minimales",
  ] as const,
} as const

export const hostileOccupancySetsDesignRulesFr: {
  heading: string
  rules: readonly SetDesignRule[]
} = {
  heading: "RÈGLES DE CONCEPTION CLÉS",
  rules: [
    {
      title: "1. RIEN N’A L’AIR « HANTÉ » VOLONTAIREMENT",
      body: `Pas de :

toiles d’araignée en surcharge
artifices horrifiques

Tout doit être :

fonctionnel
crédible`,
    },
    {
      title: "2. LA RÉPÉTITION CRÉE LE MALAISE",
      body: `Le même couloir
La même pièce
Les mêmes angles

Mais :

un peu faux à chaque fois`,
    },
    {
      title: "3. L’ÉCLAIRAGE EST PRATIQUE",
      body: `lampes
appliques murales
lumière naturelle

Pas d’éclairage « horreur » stylisé.`,
    },
    {
      title: "4. L’ESPACE AVANT LES EFFETS",
      body: `Le décor doit :

d’abord sembler réel
ensuite sembler faux`,
    },
  ] as const,
} as const

export const hostileOccupancySetsPriorityFr = {
  heading: "PRIORITÉ DÉCORS (SI BUDGET SERRÉ)",
  intro: "Indispensable :",
  mustHave: [
    "Couloir",
    "Salle commune",
    "Réception",
    "Chambre 3",
  ] as const,
  closing: "Tout le reste est bonus.",
} as const
