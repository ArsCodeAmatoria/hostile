export type CastBioMember = {
  credit: string
  bio: string
}

export type CastBioSection = {
  heading: string
  members: readonly CastBioMember[]
}

/** English copy for `/en/cast`. French: `hostileOccupancyCastSectionsFr`. */
export const hostileOccupancyCastSections: readonly CastBioSection[] = [
  {
    heading: "DOCUMENTARY CREW A (ARTSY / PURIST)",
    members: [
      {
        credit: "DIRECTOR A — “Elliot Voss” (40s)",
        bio: "Elliot is a disciplined documentary filmmaker who believes in observation over intervention. He speaks carefully, choosing words as if they will be archived. His presence is controlled, almost rigid, and he rarely raises his voice. He sees filmmaking as preservation—capturing truth before it is distorted. The situation unsettles him not because of fear, but because it resists interpretation. He becomes quietly obsessed with getting it “right,” even as the concept of “right” begins to dissolve.",
      },
      {
        credit: "CAMERA OP A — “Jonas” (30s)",
        bio: "Jonas is technically precise and emotionally neutral. He rarely speaks unless necessary, but when he does, it’s practical—framing, focus, sound bleed. He is the most grounded person in the film. He adapts quickly to the presence of ghosts, treating them like any other subject: something to be captured cleanly. His calm makes everything else feel more real.",
      },
      {
        credit: "SOUND TECH — “Mara Kline” (30s)",
        bio: "Mara is perceptive and quietly intuitive. She notices things before others do—shifts in tone, subtle sounds, patterns. She’s less concerned with visuals and more with presence. She doesn’t dramatize what’s happening, but she feels it. As the film progresses, she becomes one of the first to accept the ghosts fully, not as anomalies, but as part of the environment.",
      },
    ],
  },
  {
    heading: "DOCUMENTARY CREW B (YOUNG / INFLUENCER)",
    members: [
      {
        credit: "HOST — “Kyle Mercer” (late 20s–30s)",
        bio: "Kyle is charismatic, quick-thinking, and used to performing for an audience. He speaks fluidly, often filling silence before it settles. Initially, he frames everything in terms of engagement and reaction, but as events unfold, his tone shifts—less performative, more uncertain. He doesn’t lose his confidence, but it becomes quieter, more observational.",
      },
      {
        credit: "CAMERA OP B — “Tess” (20s)",
        bio: "Tess is fast, reactive, and visually instinctive. She’s always adjusting—angles, movement, framing for impact. She treats filming as something dynamic rather than composed. As things become stranger, she’s one of the first to stop chasing “good shots” and start holding on moments longer than expected.",
      },
      {
        credit: "PRODUCER — “Liam” (30s)",
        bio: "Liam manages logistics, schedules, and access. He’s practical and grounded in reality—permits, timelines, deliverables. He doesn’t engage much with the creative side unless necessary. The ghosts frustrate him because they introduce variables he can’t control. He becomes increasingly focused on outcomes, especially when the legal angle emerges.",
      },
    ],
  },
  {
    heading: "LODGE STAFF",
    members: [
      {
        credit: "RECEPTIONIST — “Mara” (40s)",
        bio: "Mara is composed, polite, and emotionally neutral. She delivers information in the same tone regardless of content—check-in times, room assignments, or unexplained occurrences. She doesn’t deny the presence of ghosts, but she doesn’t emphasize them either. To her, they are part of the routine. Her calm is not comforting—it’s matter-of-fact.",
      },
      {
        credit: "CARETAKER — “Glen” (60s)",
        bio: "Glen handles maintenance, repairs, and general upkeep. He approaches everything physically—what can be fixed, reinforced, or adjusted. He rejects dramatic explanations, even when faced with something unexplainable. His view is simple: the structure is sound, the problem is occupancy. He treats ghosts as a condition, not a mystery.",
      },
      {
        credit: "COOK — “Ray” (50s)",
        bio: "Ray is quiet, observant, and detached. He’s seen enough that nothing surprises him. He rarely engages in conversation unless prompted, and even then, his responses are minimal. He doesn’t avoid the ghosts, but he doesn’t acknowledge them beyond necessity. His world is the kitchen, and everything else is background.",
      },
      {
        credit: "MAID #1 — “Elena” (30s)",
        bio: "Elena is methodical and detail-oriented. She notices small inconsistencies—objects moved, patterns disrupted, subtle changes in rooms. She doesn’t speculate; she reports. Her awareness creates a quiet tension, as she understands something is happening but doesn’t attempt to explain it.",
      },
      {
        credit: "MAID #2 — “Tasha” (20s)",
        bio: "Tasha is more open and reactive than the others. She hasn’t fully adjusted to the environment and still expresses discomfort, though she tries to mask it with humor. She avoids certain areas and admits it. Her honesty contrasts with the restraint of the rest of the staff.",
      },
    ],
  },
  {
    heading: "OWNERSHIP / BUSINESS",
    members: [
      {
        credit: "OWNER — “Martin Hale” (50s)",
        bio: "Martin is composed, professional, and focused entirely on the lodge as an asset. He speaks in terms of performance, occupancy rates, and sustainability. He does not engage with the supernatural aspect beyond its impact on business. His goal is resolution—whatever form that takes.",
      },
    ],
  },
  {
    heading: "LEGAL",
    members: [
      {
        credit: "LEAD LAWYER — “Carter Blythe” (50s)",
        bio: "Carter is precise, controlled, and analytical. He does not question whether the ghosts exist—he categorizes them. His approach is to reduce the situation to legal terms: interference, liability, intent. He maintains composure throughout, even when the framework begins to strain. His confidence comes from structure, not understanding.",
      },
      {
        credit: "JUNIOR ASSOCIATE — “Leah Chen” (late 20s)",
        bio: "Leah is intelligent, organized, and detail-driven. She documents everything meticulously. At first, she mirrors Carter’s structure, but over time, she begins to hesitate—pausing before conclusions, rechecking assumptions. She doesn’t break, but her certainty softens.",
      },
    ],
  },
  {
    heading: "JUDICIAL",
    members: [
      {
        credit: "JUDGE — “Justice Kline” (60s)",
        bio: "Justice Kline is measured, neutral, and careful. He does not overextend interpretation. Faced with an unprecedented situation, he avoids dramatics and focuses on what can be established. His ruling reflects limitation rather than authority—acknowledging that the system cannot fully resolve what it cannot define.",
      },
    ],
  },
  {
    heading: "GHOSTS",
    members: [
      {
        credit: "DAVE (THE MASKED ONE)",
        bio: "Dave is calm, deliberate, and consistent. He speaks plainly, without metaphor or exaggeration. His presence is visually unsettling, but his demeanor is not. He describes haunting as a process—positioning, timing, restraint. He does not see himself as aggressive or intrusive. He remains where he is.",
      },
      {
        credit: "THE DROWNED WOMAN",
        bio: "She speaks slowly, as if recalling language rather than using it naturally. Her tone is calm and reflective. She does not frame her presence as intentional. Her connection to water defines her, but she does not weaponize it. She remembers more than she acts.",
      },
      {
        credit: "THE SMILING MAN",
        bio: "He is polite, composed, and slightly too consistent. His tone never shifts, regardless of topic. His responses are direct but leave space for interpretation. He does not deny being unsettling—he simply does not consider it relevant.",
      },
      {
        credit: "THE PRESENCE",
        bio: "Rarely seen clearly. When it speaks, it is minimal. Its words carry weight not through content, but through timing. It does not engage in interviews in a conventional way. Its awareness feels broader than the others, though it never explains itself.",
      },
    ],
  },
]
