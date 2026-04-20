/**
 * Renders `public/pdf/Hostile-Occupancy.pdf` from the canonical EN screenplay.
 * US Letter, Courier 12, standard margins (festival-style layout).
 */
import fs from "node:fs"
import path from "node:path"
import PDFDocument from "pdfkit"

import { hostileOccupancyScript } from "../src/content/scripts/hostile-occupancy"
import {
  hostileOccupancyParseConfig,
  localizeParseConfig,
  parseScreenplay,
  type ScreenplayLine,
} from "../src/lib/screenplay/parse-screenplay"

const PAGE_W = 612
const PAGE_H = 792
const M_TOP = 72
const M_BOTTOM = 72
const M_LEFT = 108
const M_RIGHT = 72
const ACTION_W = PAGE_W - M_LEFT - M_RIGHT
const DIALOGUE_X = 180
const DIALOGUE_W = PAGE_W - DIALOGUE_X - 180
const BODY_BOTTOM = PAGE_H - M_BOTTOM
const COVER_TEXT_W = PAGE_W - 144

const OUT_DIR = path.join(process.cwd(), "public", "pdf")
const OUT_PATH = path.join(OUT_DIR, "Hostile-Occupancy.pdf")

type PdfDoc = InstanceType<typeof PDFDocument>

/** Episode banner before FADE IN (e.g. SCENE 1 – …) — belongs on page 2, not the title page. */
function isPreFadeSceneBanner(t: string): boolean {
  return /^SCENE\s+\d+/i.test(t.trim())
}

function extractCoverLines(raw: string): string[] {
  const lines = raw.split(/\r?\n/)
  const fadeIdx = lines.findIndex((l) => /^FADE IN/i.test(l.trim()))
  if (fadeIdx === -1) return []
  const blocks: string[] = []
  for (let i = 0; i < fadeIdx; i++) {
    const t = lines[i].trim()
    if (!t) continue
    if (isPreFadeSceneBanner(t)) break
    blocks.push(t)
  }
  return blocks
}

function drawCover(doc: PdfDoc, coverLines: string[]) {
  if (coverLines.length === 0) return
  const left = 72
  let y = PAGE_H * 0.26
  doc.fillColor("#000000")
  doc.font("Courier-Bold").fontSize(22)
  doc.text(coverLines[0].toUpperCase(), left, y, {
    width: COVER_TEXT_W,
    align: "center",
    lineGap: 4,
  })
  y = doc.y + 32
  doc.font("Courier").fontSize(12)
  for (let i = 1; i < coverLines.length; i++) {
    doc.text(coverLines[i], left, y, {
      width: COVER_TEXT_W,
      align: "center",
      lineGap: 4,
    })
    y = doc.y + 14
    if (y > PAGE_H * 0.78) break
  }
}

function layoutBody(doc: PdfDoc, screenplayLines: ScreenplayLine[]) {
  let cursorY = M_TOP

  function ensureSpace(needed: number) {
    if (cursorY + needed > BODY_BOTTOM) {
      doc.addPage()
      doc.font("Courier").fontSize(12).fillColor("#000000")
      cursorY = M_TOP
    }
  }

  for (const line of screenplayLines) {
    if (line.kind === "meta") {
      const t = line.text.trim()
      if (!isPreFadeSceneBanner(t)) continue
      const txt = t.toUpperCase()
      doc.font("Courier-Bold").fontSize(12)
      const h = doc.heightOfString(txt, {
        width: COVER_TEXT_W,
        align: "center",
        lineGap: 2,
      })
      ensureSpace(h + 28)
      cursorY += 4
      doc.text(txt, 72, cursorY, {
        width: COVER_TEXT_W,
        align: "center",
        lineGap: 2,
      })
      cursorY = doc.y + 16
      doc.font("Courier")
      continue
    }

    if (line.kind === "blank") {
      ensureSpace(12)
      cursorY += 10
      continue
    }

    if (line.kind === "scene" || line.kind === "heading") {
      const txt = line.text.trim().toUpperCase()
      doc.font("Courier-Bold").fontSize(12)
      const h = doc.heightOfString(txt, { width: ACTION_W, lineGap: 2 })
      ensureSpace(h + 20)
      cursorY += 6
      doc.text(txt, M_LEFT, cursorY, { width: ACTION_W, lineGap: 2 })
      cursorY = doc.y + 8
      doc.font("Courier")
      continue
    }

    if (line.kind === "character") {
      const txt = line.text.trim()
      doc.font("Courier-Bold").fontSize(12)
      const h = doc.heightOfString(txt, {
        width: COVER_TEXT_W,
        align: "center",
        lineGap: 2,
      })
      ensureSpace(h + 12)
      doc.text(txt, 72, cursorY, {
        width: COVER_TEXT_W,
        align: "center",
        lineGap: 2,
      })
      cursorY = doc.y + 2
      doc.font("Courier")
      continue
    }

    if (line.kind === "parenthetical") {
      const txt = line.text.trim()
      doc.font("Courier-Oblique").fontSize(12)
      const innerW = DIALOGUE_W - 36
      const h = doc.heightOfString(txt, { width: innerW, lineGap: 2 })
      ensureSpace(h + 8)
      doc.text(txt, DIALOGUE_X + 18, cursorY, {
        width: innerW,
        align: "center",
        lineGap: 2,
      })
      cursorY = doc.y + 4
      doc.font("Courier")
      continue
    }

    if (line.kind === "dialogue") {
      const txt = line.text.trim()
      doc.font("Courier").fontSize(12)
      const h = doc.heightOfString(txt, { width: DIALOGUE_W, lineGap: 2 })
      ensureSpace(h + 8)
      doc.text(txt, DIALOGUE_X, cursorY, {
        width: DIALOGUE_W,
        lineGap: 2,
        align: "left",
      })
      cursorY = doc.y + 6
      continue
    }

    const txt = line.text.trimEnd()
    if (!txt.trim()) continue
    doc.font("Courier").fontSize(12)
    const h = doc.heightOfString(txt, { width: ACTION_W, lineGap: 2 })
    ensureSpace(h + 6)
    doc.text(txt, M_LEFT, cursorY, { width: ACTION_W, lineGap: 2 })
    cursorY = doc.y + 4
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const raw = hostileOccupancyScript.en
  const coverLines = extractCoverLines(raw)
  const parseConfig = localizeParseConfig(hostileOccupancyParseConfig, [
    "Act I — Arrival & apparition",
    "Act II — Hearing & aftermath",
  ])
  const { lines } = parseScreenplay(raw, parseConfig)

  const doc = new PDFDocument({ size: "LETTER", autoFirstPage: true })
  const stream = fs.createWriteStream(OUT_PATH)
  doc.pipe(stream)

  drawCover(doc, coverLines)
  doc.addPage()
  layoutBody(doc, lines)

  doc.end()
  await new Promise<void>((resolve, reject) => {
    stream.on("finish", () => resolve())
    stream.on("error", reject)
  })
  console.log(`Wrote ${OUT_PATH}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
