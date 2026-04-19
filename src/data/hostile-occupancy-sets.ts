export type SetListField = { key: string; value: string }

export type SetListEntry = {
  title: string
  fields: readonly SetListField[]
}

export type SetListGroup = {
  groupHeading: string
  entries: readonly SetListEntry[]
}

export type SetDesignRule = {
  title: string
  body: string
}

/** English copy for `/en/sets`. French: `hostile-occupancy-sets-fr.ts`. */
export const hostileOccupancySetGroups: readonly SetListGroup[] = [
  {
    groupHeading: "PRIMARY LOCATION (80% OF FILM)",
    entries: [
      {
        title: "1. LODGE EXTERIOR",
        fields: [
          {
            key: "Purpose",
            value: "Establish isolation, tone, repetition",
          },
          {
            key: "Look",
            value:
              "weathered wood\ncoastal cliff or tree line\nfog, wind, ocean sound",
          },
          {
            key: "Use",
            value:
              "arrival\ntransitions between acts\npost-ruling reopening",
          },
          {
            key: "Notes",
            value:
              "shoot multiple times (day / dusk / night / rain)\nbecomes more “wrong” over time without changing",
          },
        ],
      },
      {
        title: "2. RECEPTION / FRONT DESK",
        fields: [
          { key: "Purpose", value: "Ground the film in normalcy" },
          {
            key: "Look",
            value: "wood counter\nold key rack\npractical lighting",
          },
          {
            key: "Scenes",
            value:
              "check-in\nstaff interviews\nowner/lawyer arrivals",
          },
          {
            key: "Tone",
            value:
              "calm, procedural\nnothing feels “haunted” here",
          },
        ],
      },
      {
        title: "3. COMMON ROOM / DINING AREA",
        fields: [
          {
            key: "Purpose",
            value: "Human connection + decompression",
          },
          {
            key: "Look",
            value:
              "long table\nmismatched chairs\nlow lighting (lamps, overhead)",
          },
          {
            key: "Scenes",
            value:
              "crew bonding/drinking scene\ncasual interviews\ninformal discussions",
          },
          {
            key: "Tone shift",
            value:
              "safest-feeling room in film\nmakes later events hit harder",
          },
        ],
      },
      {
        title: "4. HALLWAY (MOST IMPORTANT SET)",
        fields: [
          { key: "Purpose", value: "Core horror space" },
          {
            key: "Look",
            value:
              "narrow\nrepeating doors\npractical wall lights\nslight visual depth",
          },
          {
            key: "Scenes",
            value:
              "first ghost encounter\nrepeated passes\nfinal return",
          },
          {
            key: "Design trick",
            value:
              "subtly change between scenes:\ndoor positions\nlighting warmth\nspacing (barely noticeable)",
          },
        ],
      },
      {
        title: "5. ROOM 3 (KEY ROOM)",
        fields: [
          { key: "Purpose", value: 'Anchor of “haunting”' },
          {
            key: "Look",
            value: "simple bed\nwindow with weak light\nminimal decor",
          },
          {
            key: "Scenes",
            value:
              "staff warnings\nguest occupancy (end)\nfinal image",
          },
          {
            key: "Tone",
            value: "not dramatic—just wrong",
          },
        ],
      },
      {
        title: "6. STAIRWELL",
        fields: [
          { key: "Purpose", value: "Transitional unease" },
          {
            key: "Look",
            value: "tight vertical space\ncreaks, echo",
          },
          {
            key: "Scenes",
            value:
              "walkthrough\npartial ghost glimpses\nsound-based tension",
          },
        ],
      },
      {
        title: "7. KITCHEN",
        fields: [
          { key: "Purpose", value: "Grounded realism" },
          {
            key: "Look",
            value:
              "functional, slightly worn\nfluorescent or harsh lighting",
          },
          {
            key: "Scenes",
            value: "cook interview\nstaff normal life",
          },
          {
            key: "Tone",
            value: "ghosts feel irrelevant here",
          },
        ],
      },
      {
        title: "8. STAFF CORRIDOR / BACK HALL",
        fields: [
          { key: "Purpose", value: "Subtle disturbance" },
          {
            key: "Look",
            value: "tighter, less maintained\npipes, storage",
          },
          {
            key: "Scenes",
            value:
              "maid observations\n“things shifting” dialogue",
          },
        ],
      },
    ],
  },
  {
    groupHeading: "SECONDARY LOCATIONS (USED SPARINGLY)",
    entries: [
      {
        title: "9. SHORELINE / BEACH ACCESS",
        fields: [
          { key: "Purpose", value: "Expand world slightly" },
          {
            key: "Look",
            value: "driftwood\ngrey water\nwind-heavy",
          },
          {
            key: "Scenes",
            value:
              "early exploration\ndrowned woman reference (no big reveal)",
          },
          {
            key: "Tone",
            value: "open, but still oppressive",
          },
        ],
      },
      {
        title: "10. EXTERIOR WALKWAYS / DECK",
        fields: [
          { key: "Purpose", value: "Breathing space" },
          {
            key: "Look",
            value: "railing\nview of ocean/forest",
          },
          {
            key: "Scenes",
            value: "interviews\ncrew tension conversations",
          },
        ],
      },
    ],
  },
  {
    groupHeading: "LEGAL TRANSFORMATION OF SPACE",
    entries: [
      {
        title: "11. COMMON ROOM → HEARING ROOM",
        fields: [
          { key: "Purpose", value: "Final act transformation" },
          {
            key: "Change",
            value:
              "same room\nrearranged:\ntable centered\nchairs structured\ncameras fixed",
          },
          {
            key: "Tone",
            value:
              "procedural\ncontrolled\nabsurd without changing location",
          },
        ],
      },
    ],
  },
  {
    groupHeading: "ABSTRACT / VISUAL MOMENT SETS (MINIMAL USE)",
    entries: [
      {
        title: "12. CAMERA ABANDONED SHOTS",
        fields: [
          { key: "Purpose", value: "Authenticity" },
          {
            key: "Look",
            value: "static framing\npartial view of spaces",
          },
          {
            key: "Use",
            value: "hallway\nroom 3\nreception",
          },
        ],
      },
      {
        title: "13. INTERVIEW CORNERS (MULTIPLE SPACES)",
        fields: [
          { key: "Purpose", value: "Flexibility" },
          {
            key: "Look",
            value:
              "different backgrounds:\nwall\nwindow\ncorner",
          },
          {
            key: "Used for",
            value: "ghosts\nstaff\nlawyers",
          },
        ],
      },
    ],
  },
]

export const hostileOccupancySetsProduction = {
  heading: "PRODUCTION STRATEGY (IMPORTANT)",
  paragraphs: [
    "You can shoot this film in:",
    "ONE lodge (or house modified to feel like one)\n2–3 hallway redresses\nminimal set builds",
  ] as const,
} as const

export const hostileOccupancySetsDesignRules = {
  heading: "KEY DESIGN RULES",
  rules: [
    {
      title: "1. NOTHING LOOKS “HAUNTED” ON PURPOSE",
      body: `No:

cobweb overload
horror dressing

Everything:

functional
believable`,
    },
    {
      title: "2. REPETITION BUILDS UNEASE",
      body: `Same hallway
Same room
Same angles

But:

slightly off each time`,
    },
    {
      title: "3. LIGHTING IS PRACTICAL",
      body: `lamps
wall lights
natural light

No stylized horror lighting.`,
    },
    {
      title: "4. SPACE > EFFECTS",
      body: `The set should:

feel real first
feel wrong second`,
    },
  ] as const,
} as const

export const hostileOccupancySetsPriority = {
  heading: "SET PRIORITY (IF BUDGET TIGHT)",
  intro: "Must have:",
  mustHave: [
    "Hallway",
    "Common Room",
    "Reception",
    "Room 3",
  ] as const,
  closing: "Everything else is bonus.",
} as const
