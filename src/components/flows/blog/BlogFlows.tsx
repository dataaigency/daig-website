import { useRef } from 'react'
import { FK, useFlowPause, ArrowDefs, Dot, FNode, EdgeLabel, FlowPanel } from '../kit'

/* Blog diagrams. Posts are per-language content files, so labels here are
 * literal English by design (unlike site diagrams, which go through t()). */

const amberTag = (x: number, y: number, text: string, anchor: 'start' | 'middle' | 'end' = 'middle') => (
  <g>
    <rect x={x - 4} y={y - 8} width={8} height={8} transform={`rotate(45 ${x} ${y - 4})`} fill={FK.AMBER} />
    <text x={anchor === 'middle' ? x : anchor === 'start' ? x + 14 : x - 14} y={y} fontSize={10.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor={anchor} dy={anchor === 'middle' ? 16 : 0}>{text.toUpperCase()}</text>
  </g>
)

const drop = (x: number, y1: number, y2: number) => (
  <line x1={x} y1={y1} x2={x} y2={y2} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="3 4" />
)

/** Where a first look at a data stack usually finds trouble. */
export function AuditStackMap() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const nodes = [
    { x: 20, w: 180, label: 'Sources', flag: 'manual exports' },
    { x: 280, w: 180, label: 'Pipelines', flag: 'untested joins' },
    { x: 540, w: 180, label: 'Warehouse / lake', flag: 'one person knows it' },
    { x: 800, w: 200, label: 'Dashboards', flag: 'numbers disagree' },
  ]
  return (
    <FlowPanel caption="The four places a first look goes, and the finding that keeps turning up in each." minWidth={760}>
      <svg ref={ref} viewBox="0 0 1020 175" role="img" aria-label="A data stack from sources to dashboards, with the typical trouble spot flagged under each part." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="am-arrow" />
        {nodes.slice(0, -1).map((n, i) => (
          <path key={i} id={`am-e${i}`} d={`M ${n.x + n.w} 56 L ${nodes[i + 1].x - 2} 56`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#am-arrow)" />
        ))}
        {nodes.map((n) => (
          <g key={n.label}>
            <FNode x={n.x} y={32} w={n.w} h={48} label={n.label} />
            {drop(n.x + n.w / 2, 80, 108)}
            {amberTag(n.x + n.w / 2, 112, n.flag)}
          </g>
        ))}
        <Dot path="am-e0" dur={1.7} begin={0.2} />
        <Dot path="am-e1" dur={1.7} begin={0.9} />
        <Dot path="am-e2" dur={1.7} begin={1.6} />
      </svg>
    </FlowPanel>
  )
}

/** Numbered amber diamond marker; the same mark appears on the map and in the key. */
const numDiamond = (cx: number, cy: number, n: number) => (
  <g>
    <rect x={cx - 6.5} y={cy - 6.5} width={13} height={13} transform={`rotate(45 ${cx} ${cy})`} fill={FK.AMBER} />
    <text x={cx} y={cy + 3.5} fontSize={9.5} fontWeight={700} fill="#061034" fontFamily="var(--font-mono)" textAnchor="middle">{n}</text>
  </g>
)

/** The five medallion mistakes: markers on the trunk, one aligned key below. */
export function MedallionMistakesMap() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const keyItem = (x: number, y: number, n: number, label: string) => (
    <g>
      {numDiamond(x + 7, y - 4, n)}
      <text x={x + 26} y={y} fontSize={10.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)">{label.toUpperCase()}</text>
    </g>
  )
  const keyHead = (x: number, y: number, text: string) => (
    <text x={x} y={y} fontSize={10} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">{text}</text>
  )
  return (
    <FlowPanel caption="The five failure patterns, placed where they live: three inside the layers, two in the seams between them." minWidth={760}>
      <svg ref={ref} viewBox="0 0 1020 320" role="img" aria-label="Bronze, Silver and Gold layers with numbered markers: failures 1 to 3 sit inside the layers, 4 and 5 sit on the seams between them; a key below names each one." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="mm-arrow" />
        <path id="mm-e1" d="M 320 76 L 388 76" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#mm-arrow)" />
        <path id="mm-e2" d="M 570 76 L 638 76" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#mm-arrow)" />
        <FNode x={140} y={50} w={180} h={52} label="Bronze" sub="raw, as it arrived" chip="#C9884A" />
        <FNode x={390} y={50} w={180} h={52} label="Silver" sub="cleaned and tested" chip="#AFB9C8" />
        <FNode x={640} y={50} w={180} h={52} label="Gold" sub="business-ready" chip="#E8B437" />
        <Dot path="mm-e1" dur={1.7} begin={0.3} />
        <Dot path="mm-e2" dur={1.7} begin={1.1} />
        {/* markers drawn after the dots so the pulse passes beneath the gate */}
        {numDiamond(230, 50, 1)}
        {numDiamond(480, 50, 2)}
        {numDiamond(730, 50, 3)}
        {numDiamond(354, 76, 4)}
        {numDiamond(604, 76, 5)}
        <line x1={140} y1={148} x2={880} y2={148} stroke={FK.NODE_STROKE} strokeWidth={1} strokeDasharray="3 5" />
        {keyHead(140, 186, 'INSIDE THE LAYERS')}
        {keyItem(140, 216, 1, 'edits in raw data')}
        {keyItem(140, 246, 2, 'renamed, never tested')}
        {keyItem(140, 276, 3, 'one table per dashboard')}
        {keyHead(600, 186, 'IN THE SEAMS')}
        {keyItem(600, 216, 4, 'folders, not contracts')}
        {keyItem(600, 246, 5, 'nobody owns the layout')}
      </svg>
    </FlowPanel>
  )
}

/** The surf platform in one picture: three sources, the shoebox, one clean table, one decision. */
export function SurfPipeline() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const srcY = [28, 100, 172]
  const labels = ['Buoy readings', 'Wind forecast', 'Tide table']
  return (
    <FlowPanel caption="The whole surf platform in one picture: everything lands untouched, gets cleaned once, and one chart answers the only question that matters." minWidth={760}>
      <svg ref={ref} viewBox="0 0 1020 245" role="img" aria-label="Three messy sources land raw in the shoebox, are cleaned once into one table, and feed a single paddle-out decision." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="sp-arrow" />
        {srcY.map((y, i) => (
          <path key={i} id={`sp-s${i}`} d={`M 200 ${y + 22} C 250 ${y + 22}, 244 122, 292 122`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#sp-arrow)" />
        ))}
        <path id="sp-e1" d="M 514 122 L 578 122" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#sp-arrow)" />
        <path id="sp-e2" d="M 788 122 L 850 122" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#sp-arrow)" />
        {labels.map((l, i) => (
          <FNode key={l} x={20} y={srcY[i]} w={180} h={44} label={l} />
        ))}
        <FNode x={294} y={94} w={220} h={56} label="The shoebox" sub="raw copies, never edited" chip="#C9884A" />
        <FNode x={580} y={94} w={208} h={56} label="One clean table" sub="fixed once, for everyone" chip="#AFB9C8" />
        <FNode x={852} y={94} w={148} h={56} label="Paddle out?" sub="one honest answer" stroke={FK.FLASH} />
        <EdgeLabel x={247} y={78} text="land" />
        <EdgeLabel x={546} y={110} text="clean once" />
        <EdgeLabel x={820} y={110} text="decide" />
        {srcY.map((_, i) => (
          <Dot key={i} path={`sp-s${i}`} dur={2.2} begin={i * 0.6} />
        ))}
        <Dot path="sp-e1" dur={1.6} begin={0.9} />
        <Dot path="sp-e2" dur={1.6} begin={1.7} />
      </svg>
    </FlowPanel>
  )
}

/** EU AI Act: a five-stop timeline, with the two deadlines that actually moved flagged. */
export function AiActTimeline() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const y = 90
  const h = 52
  const stops = [
    { x: 15, w: 175, year: 'FEB 2025', label: 'Prohibited practices', sub: 'banned since 2025' },
    { x: 220, w: 175, year: 'AUG 2025', label: 'GPAI provider rules', sub: 'model transparency' },
    { x: 425, w: 175, year: 'AUG 2026', label: 'Transparency rules', sub: 'Art. 50 + AI literacy' },
    { x: 630, w: 175, year: 'DEC 2027', label: 'Annex III high-risk', sub: 'HR, credit, insurance', moved: 'moved, was aug 2026' },
    { x: 835, w: 175, year: 'AUG 2028', label: 'Annex I high-risk', sub: 'AI in regulated products', moved: 'moved, was aug 2027' },
  ]
  const todayX = stops[2].x + stops[2].w / 2
  return (
    <FlowPanel caption="Only two deadlines moved: high-risk obligations under Annex III (to December 2027) and Annex I (to August 2028). Prohibited practices, GPAI provider rules, transparency labelling and the AI literacy duty stayed on schedule." minWidth={900}>
      <svg ref={ref} viewBox="0 0 1030 250" role="img" aria-label="A timeline from February 2025 to August 2028 with five EU AI Act obligations. Today, August 2026, is marked at the transparency and AI literacy stop; the two later stops, Annex III and Annex I high-risk rules, are flagged as moved from their original date." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="ai-arrow" />
        {stops.slice(0, -1).map((s, i) => (
          <path key={i} id={`ai-e${i}`} d={`M ${s.x + s.w} ${y + h / 2} L ${stops[i + 1].x - 2} ${y + h / 2}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ai-arrow)" />
        ))}
        {stops.map((s, i) => (
          <g key={s.label}>
            <text x={s.x + s.w / 2} y={54} fontSize={11} letterSpacing={1.2} fill={i === 2 ? FK.FLASH : FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">{s.year}</text>
            <FNode x={s.x} y={y} w={s.w} h={h} label={s.label} sub={s.sub} stroke={i === 2 ? FK.FLASH : FK.NODE_STROKE} />
            {s.moved && (
              <>
                {drop(s.x + s.w / 2, y + h, y + h + 28)}
                {amberTag(s.x + s.w / 2, y + h + 32, s.moved)}
              </>
            )}
          </g>
        ))}
        <text x={todayX} y={20} fontSize={10} letterSpacing={1.4} fill={FK.FLASH} fontFamily="var(--font-mono)" textAnchor="middle">TODAY</text>
        <line x1={todayX} y1={28} x2={todayX} y2={40} stroke={FK.FLASH} strokeWidth={1.2} strokeDasharray="2 3" />
        {stops.slice(0, -1).map((_, i) => (
          <Dot key={i} path={`ai-e${i}`} dur={2} begin={i * 0.5} color={i >= 2 ? FK.AMBER : FK.FLASH} />
        ))}
      </svg>
    </FlowPanel>
  )
}

/** The Power BI licensing cliff: what a Fabric capacity does and does not buy you. */
export function PowerBiLicensingCliff() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const viewerY = [52, 105, 158]
  return (
    <FlowPanel
      caption="Below F64, a Fabric capacity buys engines, not seats: every person who opens a Power BI report still needs their own Pro licence on top. At F64 and above that gate falls away for viewers, though the people who build the reports still need a seat."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1020 300" role="img" aria-label="Two halves side by side. On the left, an F2 to F32 capacity feeds its reports through a Power BI Pro seat gate that every viewer has to pass, so cost scales per head. On the right, an F64 or larger capacity feeds the same viewers with that gate removed, although report creators still need a Pro licence." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="pc-arrow" />

        {/* left half: the gate */}
        <text x={20} y={26} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">F2 TO F32</text>
        <path id="pc-l0" d="M 160 125 L 206 125" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pc-arrow)" />
        <FNode x={20} y={98} w={140} h={54} label="Capacity" sub="the engines" />
        <g>
          <rect x={210} y={68} width={110} height={114} rx={8} fill={FK.NODE_FILL} stroke={FK.AMBER} strokeWidth={1.5} />
          <text x={265} y={112} fontSize={12.5} fontWeight={600} fill={FK.TEXT} fontFamily="var(--font-body)" textAnchor="middle">Pro seat</text>
          <text x={265} y={130} fontSize={10.5} fill={FK.SUB} fontFamily="var(--font-body)" textAnchor="middle">per viewer</text>
          <text x={265} y={154} fontSize={10.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor="middle">~ €13 / MO</text>
        </g>
        <path id="pc-l1" d="M 320 125 L 362 125" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pc-arrow)" />
        <path d="M 320 125 C 344 125, 340 72, 362 72" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pc-arrow)" />
        <path d="M 320 125 C 344 125, 340 178, 362 178" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pc-arrow)" />
        {viewerY.map((y) => (
          <FNode key={`l${y}`} x={364} y={y} w={136} h={40} label="Viewer" />
        ))}
        {drop(432, 198, 222)}
        {amberTag(432, 226, 'cost scales per head')}

        <line x1={510} y1={16} x2={510} y2={284} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="4 5" />

        {/* right half: the gate is gone */}
        <text x={540} y={26} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">F64 AND ABOVE</text>
        <path id="pc-r0" d="M 680 125 L 726 125" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pc-arrow)" />
        <FNode x={540} y={98} w={140} h={54} label="Capacity" sub="the same engines" />
        <g>
          <rect x={730} y={68} width={110} height={114} rx={8} fill="none" stroke={FK.NODE_STROKE} strokeWidth={1.5} strokeDasharray="4 5" />
          <text x={785} y={112} fontSize={12.5} fontWeight={600} fill={FK.FLASH} fontFamily="var(--font-body)" textAnchor="middle">No seat</text>
          <text x={785} y={130} fontSize={10.5} fill={FK.SUB} fontFamily="var(--font-body)" textAnchor="middle">free licence</text>
          <text x={785} y={154} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">GATE GONE</text>
        </g>
        <path id="pc-r1" d="M 840 125 L 878 125" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pc-arrow)" />
        <path d="M 840 125 C 864 125, 860 72, 878 72" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pc-arrow)" />
        <path d="M 840 125 C 864 125, 860 178, 878 178" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pc-arrow)" />
        {viewerY.map((y) => (
          <FNode key={`r${y}`} x={880} y={y} w={134} h={40} label="Viewer" stroke={FK.FLASH} />
        ))}
        {drop(785, 182, 222)}
        {amberTag(785, 226, 'creators still need pro')}
        <text x={540} y={272} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)">BREAK-EVEN ABOUT 390 VIEWERS</text>

        <Dot path="pc-l0" dur={1.3} begin={0.2} color={FK.AMBER} />
        <Dot path="pc-l1" dur={1.3} begin={1.1} color={FK.AMBER} />
        <Dot path="pc-r0" dur={1.3} begin={0.2} />
        <Dot path="pc-r1" dur={1.3} begin={1.1} />
      </svg>
    </FlowPanel>
  )
}

/** RAG in one chain: a question triggers a search of your own archive, the
 *  matches land on the context window, the model plays using both trained
 *  patterns and those pages, and a good system says so when nothing matches. */
export function RagSheetMusic() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const nodes = [
    { x: 15, w: 155, label: 'Your question' },
    { x: 200, w: 195, label: 'Search the archive', sub: 'matches by meaning' },
    { x: 425, w: 175, label: 'On the stand', sub: 'the pages it found' },
    { x: 630, w: 180, label: 'The band plays', sub: 'patterns + your pages' },
    { x: 840, w: 165, label: 'Answer, sourced', stroke: FK.FLASH },
  ]
  const mid = 32 + 24
  return (
    <FlowPanel caption="How retrieval-augmented generation actually works: a question triggers a search of your own material, the matching pages sit in the context window like sheet music on a stand, and the model answers from both its training and those pages, saying so honestly when nothing relevant turns up." minWidth={860}>
      <svg ref={ref} viewBox="0 0 1020 160" role="img" aria-label="Five steps left to right: your question, a search of the archive, the matching pages on the context window, the model playing from both trained patterns and those pages, and a sourced answer. A note under the search step flags the honest fallback: no match found means it says so instead of guessing." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="rs-arrow" />
        {nodes.slice(0, -1).map((n, i) => (
          <path key={i} id={`rs-e${i}`} d={`M ${n.x + n.w} ${mid} L ${nodes[i + 1].x - 2} ${mid}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#rs-arrow)" />
        ))}
        {nodes.map((n) => (
          <FNode key={n.label} x={n.x} y={32} w={n.w} h={48} label={n.label} sub={n.sub} stroke={n.stroke ?? FK.NODE_STROKE} />
        ))}
        {drop(nodes[1].x + nodes[1].w / 2, 80, 108)}
        {amberTag(nodes[1].x + nodes[1].w / 2, 112, 'no match: says so')}
        {nodes.slice(0, -1).map((_, i) => (
          <Dot key={i} path={`rs-e${i}`} dur={1.7} begin={i * 0.6} />
        ))}
      </svg>
    </FlowPanel>
  )
}

/** Article 50: four duties, one clock. Three duties and the disclosure half
 *  of the fourth are live regardless of ship date; only content marking gets
 *  a runway, and only for features already on the market before Aug 2026. */
export function MarkingRunway() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const rowY = [40, 104, 168, 232]
  const duties = [
    { label: 'Bot disclosure', sub: 'you know it is AI' },
    { label: 'Biometric disclosure', sub: 'emotion & categorization' },
    { label: 'Deepfake & PI text', sub: 'deployer labels it' },
    { label: 'Content marking', sub: 'machine-readable' },
  ]
  const srcY = 130
  const half = (prefix: string, srcX: number, dutyX: number, markingLive: boolean) => (
    <g>
      <FNode x={srcX} y={srcY} w={170} h={56} label="Your AI feature" />
      {duties.map((d, i) => (
        <path
          key={`${prefix}p${i}`}
          id={`${prefix}e${i}`}
          d={`M ${srcX + 170} ${srcY + 28} C ${srcX + 200} ${srcY + 28}, ${srcX + 194} ${rowY[i] + 22}, ${dutyX} ${rowY[i] + 22}`}
          fill="none"
          stroke={FK.EDGE}
          strokeWidth={1.5}
          markerEnd="url(#mr-arrow)"
        />
      ))}
      {duties.map((d, i) => {
        const amber = i === 3 && !markingLive
        return (
          <g key={`${prefix}n${i}`}>
            <FNode x={dutyX} y={rowY[i]} w={250} h={44} label={d.label} sub={d.sub} stroke={amber ? FK.AMBER : FK.FLASH} />
            {amber && (
              <>
                {drop(dutyX + 125, rowY[i] + 44, rowY[i] + 68)}
                {amberTag(dutyX + 125, rowY[i] + 72, 'runway to 2 dec 2026')}
              </>
            )}
          </g>
        )
      })}
      {duties.map((d, i) => (
        <Dot key={`${prefix}d${i}`} path={`${prefix}e${i}`} dur={1.9} begin={i * 0.4} color={i === 3 && !markingLive ? FK.AMBER : FK.FLASH} />
      ))}
    </g>
  )
  return (
    <FlowPanel
      caption="Article 50 sets four duties, all enforceable since 2 August 2026 regardless of when a feature shipped. Only one of them, machine-readable content marking, gets a runway, and only for systems already live before that date: those get until 2 December 2026 to add the mark. Everything else, including telling people they are talking to AI, was never on that clock."
      minWidth={900}
    >
      <svg ref={ref} viewBox="0 0 1020 340" role="img" aria-label="Two halves. Left: an AI feature shipped before 2 August 2026, where bot disclosure, biometric disclosure and deepfake or public-interest labelling are live now in green, while content marking is flagged amber with a runway to 2 December 2026. Right: an AI feature shipped after 2 August 2026, where all four duties, including content marking, are live now with no runway." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="mr-arrow" />
        <text x={20} y={16} fontSize={11} letterSpacing={1.6} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="start">SHIPPED BEFORE 2 AUG 2026</text>
        {half('l', 20, 250, false)}
        <line x1={510} y1={10} x2={510} y2={330} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="4 5" />
        <text x={540} y={16} fontSize={11} letterSpacing={1.6} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="start">SHIPPED AFTER 2 AUG 2026</text>
        {half('r', 540, 770, true)}
      </svg>
    </FlowPanel>
  )
}

/** Residency vs sovereignty: one flow that forks on who legally controls
 *  the provider, not on which data center the bytes sit in. */
export function DataResidencyFork() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="An EU region answers where your data sits, not who can be legally compelled to hand it over. A US-owned provider can still be reached by a CLOUD Act warrant no matter which EU data center holds the bytes; only a provider with no US parent closes that gate, usually for a premium."
      minWidth={880}
    >
      <svg ref={ref} viewBox="0 0 1040 340" role="img" aria-label="Your data flows into an EU data center, which satisfies residency. The chain then asks who legally controls the provider. One branch, a US-owned provider, still lets a CLOUD Act warrant reach the data regardless of location, rare in practice but legally real. The other branch, an EU-incorporated entity with no US parent, keeps the data under EU law only, usually at a premium of ten to fifteen percent." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="rj-arrow" />

        <path id="rj-e1" d="M 145 139 L 173 139" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#rj-arrow)" />
        <path id="rj-e2" d="M 365 139 L 393 139" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#rj-arrow)" />
        <FNode x={15} y={112} w={130} h={54} label="Your data" />
        <FNode x={175} y={112} w={190} h={54} label="EU data center" sub="at rest: EU region" />
        <FNode x={395} y={112} w={210} h={54} label="Who legally controls it" sub="the provider's HQ" />
        <EdgeLabel x={159} y={118} text="stored in" />
        <EdgeLabel x={379} y={118} text="controlled by" />

        {/* upper branch: US-owned provider, CLOUD Act still reaches in */}
        <path id="rj-fa" d="M 605 139 C 630 100, 620 70, 650 54" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#rj-arrow)" />
        <path id="rj-ea" d="M 830 54 L 858 54" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#rj-arrow)" />
        <FNode x={650} y={30} w={180} h={48} label="US-owned provider" sub="EU region, US parent" stroke={FK.AMBER} />
        <FNode x={860} y={30} w={170} h={48} label="CLOUD Act reaches in" sub="regardless of location" stroke={FK.AMBER} />
        <text x={618} y={88} fontSize={9.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor="start">US PARENT</text>
        {drop(945, 78, 102)}
        {amberTag(945, 106, 'rare, still legal')}

        {/* lower branch: EU-incorporated entity, no US parent to compel */}
        <path id="rj-fb" d="M 605 139 C 630 180, 620 210, 650 252" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#rj-arrow)" />
        <path id="rj-eb" d="M 830 252 L 858 252" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#rj-arrow)" />
        <FNode x={650} y={228} w={180} h={48} label="EU-incorporated entity" sub="no US parent authority" stroke={FK.FLASH} />
        <FNode x={860} y={228} w={170} h={48} label="Stays under EU law" sub="true sovereign tier" stroke={FK.FLASH} />
        <text x={618} y={198} fontSize={9.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="start">EU ONLY</text>
        {drop(945, 276, 300)}
        {amberTag(945, 304, 'premium +10 to 15%')}

        <Dot path="rj-e1" dur={1.6} begin={0} />
        <Dot path="rj-e2" dur={1.6} begin={0.7} />
        <Dot path="rj-fa" dur={1.8} begin={1.4} color={FK.AMBER} />
        <Dot path="rj-ea" dur={1.2} begin={2.6} color={FK.AMBER} />
        <Dot path="rj-fb" dur={1.8} begin={1.4} />
        <Dot path="rj-eb" dur={1.2} begin={2.6} />
      </svg>
    </FlowPanel>
  )
}

/** Choosing an LLM in the EU: the same "pick a model" step forks three ways
 *  depending on who legally owns the provider and whether an EU-region host
 *  exists for that specific model, not on marketing language. */
export function LlmMenuFork() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const mainY = 165
  const mainH = 54
  const mainMid = mainY + mainH / 2
  const rowA = { y: 16, mid: 40 }
  const rowB = { y: 168, mid: 192 }
  const rowC = { y: 320, mid: 344 }
  return (
    <FlowPanel
      caption="Picking a model forks three ways, and the fork runs on who legally owns the provider and whether an EU-region host exists for that exact model, not on the word 'EU' in a brochure. Only an EU-incorporated provider closes the CLOUD Act gate; an EU-region host on a US-owned model buys residency, not sovereignty; and some model versions still have no EU host at all."
      minWidth={900}
    >
      <svg ref={ref} viewBox="0 0 1020 432" role="img" aria-label="Your AI workload picks a model, which forks three ways. Top: an EU-incorporated provider like Mistral or Aleph Alpha closes CLOUD Act exposure entirely. Middle: a US-owned model such as Claude, GPT or Gemini hosted in an AWS Bedrock, Vertex AI or eu.api region buys data residency but the CLOUD Act can still reach it. Bottom: the same US-owned models called directly or on a version without an EU host default to US storage with no residency at all." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="lm-arrow" />

        <path id="lm-e1" d={`M 165 ${mainMid} L 183 ${mainMid}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#lm-arrow)" />
        <FNode x={15} y={mainY} w={150} h={mainH} label="Your AI workload" />
        <FNode x={185} y={mainY} w={190} h={mainH} label="Pick a model" sub="which provider, which host" />

        {/* fork into three rows */}
        <path id="lm-fa" d={`M 375 ${mainMid} C 388 100, 388 60, 400 ${rowA.mid}`} fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#lm-arrow)" />
        <path id="lm-fb" d={`M 375 ${mainMid} L 400 ${rowB.mid}`} fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#lm-arrow)" />
        <path id="lm-fc" d={`M 375 ${mainMid} C 388 260, 388 300, 400 ${rowC.mid}`} fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#lm-arrow)" />

        <FNode x={400} y={rowA.y} w={240} h={48} label="EU-incorporated model" sub="Mistral, Aleph Alpha" stroke={FK.FLASH} />
        <path id="lm-ea" d={`M 640 ${rowA.mid} L 668 ${rowA.mid}`} fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#lm-arrow)" />
        <FNode x={670} y={rowA.y} w={230} h={48} label="No CLOUD Act exposure" sub="true sovereign tier" stroke={FK.FLASH} />

        <FNode x={400} y={rowB.y} w={240} h={48} label="US-owned model, EU host" sub="Bedrock, Vertex, eu.api" stroke={FK.AMBER} />
        <path id="lm-eb" d={`M 640 ${rowB.mid} L 668 ${rowB.mid}`} fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#lm-arrow)" />
        <FNode x={670} y={rowB.y} w={230} h={48} label="Residency, not sovereignty" sub="CLOUD Act still reaches" stroke={FK.AMBER} />

        <FNode x={400} y={rowC.y} w={240} h={48} label="US-owned model, no EU host" sub="direct API, older version" stroke={FK.AMBER} />
        <path id="lm-ec" d={`M 640 ${rowC.mid} L 668 ${rowC.mid}`} fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#lm-arrow)" />
        <FNode x={670} y={rowC.y} w={230} h={48} label="Defaults to US storage" sub="no residency at all" stroke={FK.AMBER} />

        {drop(785, rowC.y + 48, rowC.y + 72)}
        {amberTag(785, rowC.y + 76, 'check per model version')}

        <Dot path="lm-e1" dur={1.2} begin={0} />
        <Dot path="lm-fa" dur={1.9} begin={0.6} color={FK.FLASH} />
        <Dot path="lm-ea" dur={1.1} begin={2.4} color={FK.FLASH} />
        <Dot path="lm-fb" dur={1.7} begin={0.6} color={FK.AMBER} />
        <Dot path="lm-eb" dur={1.1} begin={2.2} color={FK.AMBER} />
        <Dot path="lm-fc" dur={1.9} begin={0.6} color={FK.AMBER} />
        <Dot path="lm-ec" dur={1.1} begin={2.4} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** Warehouse vs lakehouse: the difference drawn, not described. */
export function WarehouseVsLakehouse() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const innerRow = (x: number, y: number, w: number, label: string) => (
    <g>
      <rect x={x} y={y} width={w} height={26} rx={5} fill="#0E2258" stroke={FK.NODE_STROKE} strokeWidth={1} />
      <text x={x + w / 2} y={y + 17} fontSize={11} fill={FK.TEXT} fontFamily="var(--font-body)" textAnchor="middle">{label}</text>
    </g>
  )
  return (
    <FlowPanel caption="The real difference: a warehouse stores tables for SQL; a lakehouse keeps files and tables in one governed store, so raw data and clean tables live under the same roof." minWidth={760}>
      <svg ref={ref} viewBox="0 0 1020 250" role="img" aria-label="Side by side: a warehouse accepting only structured tables, and a lakehouse holding open-format files and tables in one store." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="wl-arrow" />
        <text x={20} y={26} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">WAREHOUSE</text>
        <path d="M 200 122 L 248 122" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#wl-arrow)" />
        <FNode x={20} y={98} w={180} h={48} label="Structured tables" sub="only" />
        <g>
          <rect x={250} y={52} width={220} height={146} rx={10} fill={FK.NODE_FILL} stroke={FK.NODE_STROKE} strokeWidth={1.5} />
          <text x={266} y={76} fontSize={12.5} fontWeight={700} fill={FK.TEXT} fontFamily="var(--font-display)">Warehouse</text>
          {innerRow(266, 92, 188, 'tables')}
          {innerRow(266, 128, 188, 'SQL engine')}
          <text x={266} y={182} fontSize={10.5} fill={FK.SUB} fontFamily="var(--font-body)">structured data only</text>
        </g>
        <line x1={510} y1={20} x2={510} y2={230} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="4 5" />
        <text x={550} y={26} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">LAKEHOUSE</text>
        <path d="M 690 82 C 716 82, 712 100, 736 106" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#wl-arrow)" />
        <path d="M 690 166 C 716 166, 712 148, 736 140" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#wl-arrow)" />
        <FNode x={550} y={58} w={140} h={44} label="Tables" />
        <FNode x={550} y={144} w={140} h={44} label="Files · events" sub="logs, exports, json" />
        <g>
          <rect x={738} y={52} width={262} height={146} rx={10} fill={FK.NODE_FILL} stroke={FK.NODE_STROKE} strokeWidth={1.5} />
          <text x={754} y={76} fontSize={12.5} fontWeight={700} fill={FK.TEXT} fontFamily="var(--font-display)">Lakehouse</text>
          {innerRow(754, 92, 230, 'files, open formats (Delta, Iceberg)')}
          {innerRow(754, 128, 230, 'tables, same engine')}
          <text x={754} y={182} fontSize={10.5} fill={FK.SUB} fontFamily="var(--font-body)">one governed store for both</text>
        </g>
      </svg>
    </FlowPanel>
  )
}

/** Fabric rents an engine at a fixed wall-clock rate; BigQuery meters what a
 *  query actually scans. Same shape as the warehouse/lakehouse comparison,
 *  drawn as what happens to the bill, not as a feature list. */
export function PlatformMeteringFork() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="Fabric bills the capacity by the hour whether it is idle or busy, so the floor is fixed. BigQuery bills by the byte a query actually scans, with the first tebibyte each month free, so a quiet month costs next to nothing and a busy one costs more because it did more."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1020 240" role="img" aria-label="Two halves side by side. On the left, a Fabric capacity runs on wall-clock time and bills the same whether it sits idle or busy, landing on a fixed floor around one hundred sixty five to two hundred seventy eight euros a month. On the right, a BigQuery query is metered by bytes scanned, the first tebibyte each month is free, and the bill tracks actual usage." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="pm-arrow" />

        {/* left half: Fabric, fixed floor regardless of use */}
        <text x={20} y={26} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">FABRIC: RENT THE ENGINE</text>
        <path id="pm-l0" d="M 180 108 L 226 108" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pm-arrow)" />
        <FNode x={20} y={82} w={160} h={52} label="Capacity (F2+)" sub="pay as you go" />
        <FNode x={228} y={82} w={252} h={52} label="Runs on wall clock" sub="idle or busy, same meter" stroke={FK.AMBER} />
        {drop(354, 134, 158)}
        {amberTag(354, 162, 'floor ~€165 to €278 / mo')}

        <line x1={510} y1={16} x2={510} y2={224} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="4 5" />

        {/* right half: BigQuery, metered by what a query actually scans */}
        <text x={540} y={26} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">BIGQUERY: PAY PER QUERY</text>
        <path id="pm-r0" d="M 700 108 L 746 108" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pm-arrow)" />
        <FNode x={540} y={82} w={160} h={52} label="Query submitted" />
        <FNode x={748} y={82} w={252} h={52} label="Bytes scanned, metered" sub="bill tracks usage" stroke={FK.FLASH} />
        {drop(874, 134, 158)}
        <g>
          <rect x={874 - 4} y={162 - 8} width={8} height={8} transform={`rotate(45 874 ${162 - 4})`} fill={FK.FLASH} />
          <text x={874} y={178} fontSize={10.5} letterSpacing={0.8} fill={FK.FLASH} fontFamily="var(--font-mono)" textAnchor="middle">FIRST 1 TIB / MO FREE</text>
        </g>

        <Dot path="pm-l0" dur={1.5} begin={0.2} color={FK.AMBER} />
        <Dot path="pm-r0" dur={1.5} begin={0.2} />
      </svg>
    </FlowPanel>
  )
}

/** Two players who have never met can improvise together the moment someone
 *  states the key and the chord changes first; skip that one sentence and
 *  the same skilled playing converges on a clash instead of music. The
 *  company mechanism is the same fork, run on a data contract instead of a
 *  called key: the diagram stays literally about the band, on purpose. */
export function SharedFormFork() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="Two players who have never played together can improvise together only if someone calls the key and the chord changes first. Skip that one sentence and the same two players, playing just as well, converge on a clash instead of music."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1040 280" role="img" aria-label="Two halves. Left: no one calls the tune, so player one picks a key and player two picks different chord changes, and their two independently chosen paths converge into a clash of wrong notes. Right: someone calls the tune's key and chord changes first, so both players improvise on that shared form, and their two paths converge into music landing together." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="sf-arrow" />

        {/* left half: no tune called, independent guesses converge on a clash */}
        <text x={15} y={26} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">NO TUNE CALLED</text>
        <FNode x={15} y={104} w={145} h={56} label="No tune called" sub="nobody states the key" stroke={FK.AMBER} />
        <path id="sf-la" d="M 160 132 C 180 132, 180 42, 200 42" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#sf-arrow)" />
        <path id="sf-lb" d="M 160 132 C 180 132, 180 210, 200 210" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#sf-arrow)" />
        <FNode x={200} y={20} w={155} h={44} label="Player one" sub="picks a key" stroke={FK.AMBER} />
        <FNode x={200} y={188} w={155} h={44} label="Player two" sub="picks different changes" stroke={FK.AMBER} />
        <path id="sf-lc" d="M 355 42 C 372 42, 372 132, 385 132" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#sf-arrow)" />
        <path id="sf-ld" d="M 355 210 C 372 210, 372 132, 385 132" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#sf-arrow)" />
        <FNode x={385} y={104} w={145} h={56} label="Clash" sub="wrong notes, stalled tune" stroke={FK.AMBER} />

        <line x1={530} y1={10} x2={530} y2={270} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="4 5" />

        {/* right half: tune called first, independent play converges on music */}
        <text x={560} y={26} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">TUNE CALLED FIRST</text>
        <FNode x={560} y={104} w={145} h={56} label="Tune called first" sub="key + changes, once" stroke={FK.FLASH} />
        <path id="sf-ra" d="M 705 132 C 725 132, 725 42, 745 42" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#sf-arrow)" />
        <path id="sf-rb" d="M 705 132 C 725 132, 725 210, 745 210" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#sf-arrow)" />
        <FNode x={745} y={20} w={155} h={44} label="Player one" sub="plays the form" stroke={FK.FLASH} />
        <FNode x={745} y={188} w={155} h={44} label="Player two" sub="plays the form" stroke={FK.FLASH} />
        <path id="sf-rc" d="M 900 42 C 917 42, 917 132, 930 132" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#sf-arrow)" />
        <path id="sf-rd" d="M 900 210 C 917 210, 917 132, 930 132" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#sf-arrow)" />
        <FNode x={930} y={104} w={95} h={56} label="Music" sub="lands together" stroke={FK.FLASH} />

        <Dot path="sf-la" dur={1.5} begin={0.2} color={FK.AMBER} />
        <Dot path="sf-lb" dur={1.5} begin={0.5} color={FK.AMBER} />
        <Dot path="sf-lc" dur={1.3} begin={1.4} color={FK.AMBER} />
        <Dot path="sf-ld" dur={1.3} begin={1.7} color={FK.AMBER} />
        <Dot path="sf-ra" dur={1.5} begin={0.2} />
        <Dot path="sf-rb" dur={1.5} begin={0.5} />
        <Dot path="sf-rc" dur={1.3} begin={1.4} />
        <Dot path="sf-rd" dur={1.3} begin={1.7} />
      </svg>
    </FlowPanel>
  )
}

/** Two "considerable" days can carry the same headline number and very
 *  different certainty underneath, depending on which avalanche problem
 *  produced it. The fork is the whole lesson: read past the digit. */
export function AvalancheConfidenceFork() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="Two mornings can both show danger level 3, considerable, and mean very different things. A wind slab is visible and testable, so the forecaster's confidence is high. A deep persistent slab hides for weeks and resists direct testing, so the same headline number carries far less certainty. The digit alone never tells you which one you're reading."
      minWidth={780}
    >
      <svg ref={ref} viewBox="0 0 940 340" role="img" aria-label="Today's bulletin shows danger level 3, considerable. That single number forks depending on which avalanche problem produced it: a wind slab problem, which is observable and testable, carries high confidence; a deep persistent slab, which hides for weeks and resists direct testing, carries low confidence despite showing the same headline number." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="ac-arrow" />

        <path id="ac-e1" d="M 155 139 L 183 139" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ac-arrow)" />
        <FNode x={15} y={112} w={140} h={54} label="Today's bulletin" />
        <FNode x={185} y={112} w={230} h={54} label="Danger: 3, considerable" sub="the headline number" />
        <EdgeLabel x={169} y={118} text="reads" />

        {/* upper branch: wind slab, observable, high confidence */}
        <path id="ac-fa" d="M 415 139 C 430 100, 420 70, 445 54" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#ac-arrow)" />
        <path id="ac-e2" d="M 635 54 L 663 54" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ac-arrow)" />
        <FNode x={445} y={30} w={190} h={48} label="Wind slab problem" sub="visible, testable" stroke={FK.FLASH} />
        <FNode x={665} y={30} w={180} h={48} label="High confidence" sub="forecaster can point to it" stroke={FK.FLASH} />
        <text x={428} y={88} fontSize={9.5} letterSpacing={0.8} fill={FK.FLASH} fontFamily="var(--font-mono)" textAnchor="start">OBSERVABLE</text>

        {/* lower branch: deep persistent slab, hidden, low confidence */}
        <path id="ac-fb" d="M 415 139 C 430 180, 420 210, 445 252" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#ac-arrow)" />
        <path id="ac-e3" d="M 635 252 L 663 252" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ac-arrow)" />
        <FNode x={445} y={228} w={190} h={48} label="Deep persistent slab" sub="hidden weak layer" stroke={FK.AMBER} />
        <FNode x={665} y={228} w={180} h={48} label="Low confidence" sub="hides for weeks" stroke={FK.AMBER} />
        <text x={428} y={198} fontSize={9.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor="start">HARD TO TEST</text>
        {drop(755, 276, 300)}
        {amberTag(755, 304, 'same number, less sure')}

        <Dot path="ac-e1" dur={1.4} begin={0} />
        <Dot path="ac-fa" dur={1.8} begin={0.8} />
        <Dot path="ac-e2" dur={1.2} begin={2} />
        <Dot path="ac-fb" dur={1.8} begin={0.8} color={FK.AMBER} />
        <Dot path="ac-e3" dur={1.2} begin={2} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** Same incident, two outcomes. Without an identity and a log tied to the
 *  agent, "what did it touch" is unanswerable and the only lever left is a
 *  blanket lockdown. With them, the same incident is one query and a narrow
 *  fix, so the agent keeps working. */
export function AgentIncidentFork() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="Same incident, two outcomes. Without an identity and a log tied to the agent, review can't tell what it touched, so the only lever left is a blanket lockdown. With them, the same incident is one query and a narrow fix, and the agent keeps working."
      minWidth={780}
    >
      <svg ref={ref} viewBox="0 0 940 340" role="img" aria-label="An agent acts, and something breaks. That forks into two branches. Upper branch: no agent identity and no access log, shared credentials, so review can't reconstruct what happened and the only fix is a blanket lockdown. Lower branch: the agent has its own identity and a logged decision trace, so review is one query and the fix is narrow, agent stays in production." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="ai-arrow" />

        <path id="ai-e1" d="M 155 139 L 183 139" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ai-arrow)" />
        <FNode x={15} y={112} w={140} h={54} label="Agent acts" />
        <FNode x={185} y={112} w={230} h={54} label="Something breaks" sub="incident review opens" />
        <EdgeLabel x={169} y={118} text="triggers" />

        {/* upper branch: no identity, no log, review stalls */}
        <path id="ai-fa" d="M 415 139 C 430 100, 420 70, 445 54" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#ai-arrow)" />
        <path id="ai-e2" d="M 635 54 L 663 54" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ai-arrow)" />
        <FNode x={445} y={30} w={190} h={48} label="No identity, no log" sub="shared API key" stroke={FK.AMBER} />
        <FNode x={665} y={30} w={180} h={48} label="Can't reconstruct it" sub="goes to blanket lockdown" stroke={FK.AMBER} />
        <text x={428} y={88} fontSize={9.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor="start">NO LOG</text>

        {/* lower branch: own identity, logged, review is one query */}
        <path id="ai-fb" d="M 415 139 C 430 180, 420 210, 445 252" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#ai-arrow)" />
        <path id="ai-e3" d="M 635 252 L 663 252" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ai-arrow)" />
        <FNode x={445} y={228} w={190} h={48} label="Own identity, logged" sub="every call attributed" stroke={FK.FLASH} />
        <FNode x={665} y={228} w={180} h={48} label="One query answers it" sub="narrow fix, agent stays" stroke={FK.FLASH} />
        <text x={428} y={198} fontSize={9.5} letterSpacing={0.8} fill={FK.FLASH} fontFamily="var(--font-mono)" textAnchor="start">HAS LOG</text>

        <Dot path="ai-e1" dur={1.4} begin={0} />
        <Dot path="ai-fa" dur={1.8} begin={0.8} color={FK.AMBER} />
        <Dot path="ai-e2" dur={1.2} begin={2} color={FK.AMBER} />
        <Dot path="ai-fb" dur={1.8} begin={0.8} />
        <Dot path="ai-e3" dur={1.2} begin={2} />
      </svg>
    </FlowPanel>
  )
}

/** Power BI and GDPR: Microsoft's part ends at the service boundary; the three
 *  exits that decide whether personal data stays controlled are the buyer's. */
export function PowerBiGdprHandoff() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const mainY = 130
  const mainH = 54
  const mid = mainY + mainH / 2
  const rows = [
    { y: 20, mid: 44, stroke: FK.AMBER, a: 'Publish to web', as: 'public link, no sign-in', b: 'Anyone can open it', bs: 'not in usage metrics', tag: 'tenant setting: off' },
    { y: 130, mid: 154, stroke: FK.AMBER, a: 'Export to Excel', as: 'a copy leaves the service', b: 'Lives in inboxes', bs: 'one more copy to track', tag: 'limit by group' },
    { y: 240, mid: 264, stroke: FK.FLASH, a: 'Named seat + row filter', as: 'sign-in, Viewer role', b: 'Each reader sees their rows', bs: 'access you can show', tag: 'your design' },
  ]
  return (
    <FlowPanel
      caption="Microsoft's side of the GDPR handshake ends at the service boundary: where the data sits and how it is processed. What happens to a report after that is decided by three choices you own, and two of them are routes for personal data to walk out."
      minWidth={900}
    >
      <svg ref={ref} viewBox="0 0 1040 320" role="img" aria-label="Personal data flows into the Power BI service in an EU region, where Microsoft acts as processor under its data protection addendum. From there it forks three ways, all the customer's responsibility. Publish to web creates a public link anyone can open with no sign-in, and those views do not appear in usage metrics. Export to Excel puts a copy outside the service that you have to track. A named seat with the Viewer role and row-level security lets each reader see only their own rows." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="pg-arrow" />

        <path id="pg-e1" d={`M 160 ${mid} L 188 ${mid}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pg-arrow)" />
        <FNode x={10} y={mainY} w={150} h={mainH} label="Personal data" sub="customers, staff" />
        <FNode x={190} y={mainY} w={200} h={mainH} label="Power BI service" sub="EU region, processor" />
        <text x={290} y={mainY + mainH + 30} fontSize={9.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">MICROSOFT'S PART ENDS HERE</text>

        {rows.map((r, i) => (
          <g key={i}>
            <path id={`pg-f${i}`} d={`M 390 ${mid} C 410 ${mid}, 405 ${r.mid}, 430 ${r.mid}`} fill="none" stroke={r.stroke} strokeWidth={1.5} markerEnd="url(#pg-arrow)" />
            <path id={`pg-g${i}`} d={`M 640 ${r.mid} L 678 ${r.mid}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pg-arrow)" />
            <FNode x={432} y={r.y} w={208} h={48} label={r.a} sub={r.as} stroke={r.stroke} />
            <FNode x={680} y={r.y} w={190} h={48} label={r.b} sub={r.bs} stroke={r.stroke} />
            {r.stroke === FK.AMBER ? amberTag(885, r.mid + 4, r.tag, 'start') : (
              <text x={899} y={r.mid + 4} fontSize={10.5} letterSpacing={0.8} fill={FK.FLASH} fontFamily="var(--font-mono)" textAnchor="start">{r.tag.toUpperCase()}</text>
            )}
          </g>
        ))}

        <Dot path="pg-e1" dur={1.6} begin={0} />
        <Dot path="pg-f0" dur={1.8} begin={1.2} color={FK.AMBER} />
        <Dot path="pg-f1" dur={1.8} begin={1.2} color={FK.AMBER} />
        <Dot path="pg-f2" dur={1.8} begin={1.2} />
        <Dot path="pg-g0" dur={1.2} begin={2.6} color={FK.AMBER} />
        <Dot path="pg-g1" dur={1.2} begin={2.6} color={FK.AMBER} />
        <Dot path="pg-g2" dur={1.2} begin={2.6} />
      </svg>
    </FlowPanel>
  )
}

/** The tide table is fitted once from stable inputs and published as one
 *  agreed edition. A KPI left to each team is recomputed from raw rows with
 *  each team's own rules. Same reading, two kinds of trust. */
export function TideTableVsKpi() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="The tide table is fitted once from years of gauge records, published as one edition, and read by everyone. A KPI nobody has published gets recomputed from raw rows by each team with its own rules, so one question returns several answers."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1040 340" role="img" aria-label="Two rows. Top row, the tide table: years of gauge records and the moon and sun are fitted once into constants, published as one dated annual edition, and the skipper, the harbour and the surfer all read the same high water time. Bottom row, an unpublished KPI: raw orders are recomputed by the sales team, the finance team and an AI agent, each with its own rule for revenue, producing three different numbers." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="tt-arrow" />

        {/* top row: tide table */}
        <text x={15} y={22} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">TIDE TABLE</text>
        <FNode x={15} y={40} w={170} h={56} label="Gauge records" sub="years of readings" />
        <path id="tt-a" d="M 185 68 L 243 68" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#tt-arrow)" />
        <EdgeLabel x={214} y={52} text="fit once" />
        <FNode x={245} y={40} w={170} h={56} label="Constants" sub="moon and sun cycles" />
        <path id="tt-b" d="M 415 68 L 473 68" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#tt-arrow)" />
        <EdgeLabel x={444} y={52} text="compute" />
        <FNode x={475} y={40} w={190} h={56} label="Published edition" sub="dated, one for all" stroke={FK.FLASH} />
        <path id="tt-c" d="M 665 68 C 700 68, 700 68, 733 68" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#tt-arrow)" />
        <EdgeLabel x={699} y={52} text="read" />
        <FNode x={735} y={40} w={290} h={56} label="Skipper, harbour, surfer" sub="same high water time" stroke={FK.FLASH} />

        <line x1={15} y1={150} x2={1025} y2={150} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="4 5" />

        {/* bottom row: unpublished KPI */}
        <text x={15} y={176} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">UNPUBLISHED KPI</text>
        <FNode x={15} y={228} w={170} h={56} label="Raw orders" sub="rows, no agreed rule" />
        <path id="tt-d" d="M 185 256 C 220 256, 215 200, 245 200" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#tt-arrow)" />
        <path id="tt-e" d="M 185 256 L 243 256" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#tt-arrow)" />
        <path id="tt-f" d="M 185 256 C 220 256, 215 312, 245 312" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#tt-arrow)" />
        <FNode x={245} y={184} w={190} h={32} label="Sales rule" stroke={FK.AMBER} />
        <FNode x={245} y={240} w={190} h={32} label="Finance rule" stroke={FK.AMBER} />
        <FNode x={245} y={296} w={190} h={32} label="AI agent's guess" stroke={FK.AMBER} />
        <path id="tt-g" d="M 435 200 L 563 200" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#tt-arrow)" />
        <path id="tt-h" d="M 435 256 L 563 256" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#tt-arrow)" />
        <path id="tt-i" d="M 435 312 L 563 312" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#tt-arrow)" />
        <FNode x={565} y={184} w={170} h={32} label="Revenue, number one" stroke={FK.AMBER} />
        <FNode x={565} y={240} w={170} h={32} label="Revenue, number two" stroke={FK.AMBER} />
        <FNode x={565} y={296} w={170} h={32} label="Revenue, number three" stroke={FK.AMBER} />
        {amberTag(775, 262, 'three answers, one question', 'start')}

        <Dot path="tt-a" dur={1.2} begin={0} />
        <Dot path="tt-b" dur={1.2} begin={1} />
        <Dot path="tt-c" dur={1.2} begin={2} />
        <Dot path="tt-d" dur={1.2} begin={0.3} color={FK.AMBER} />
        <Dot path="tt-e" dur={1.2} begin={0.6} color={FK.AMBER} />
        <Dot path="tt-f" dur={1.2} begin={0.9} color={FK.AMBER} />
        <Dot path="tt-g" dur={1.4} begin={1.8} color={FK.AMBER} />
        <Dot path="tt-h" dur={1.4} begin={2.1} color={FK.AMBER} />
        <Dot path="tt-i" dur={1.4} begin={2.4} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** The Article 4 paper trail: from "which AI tools are in use" to a dated
 *  record. Each step has the gap that usually breaks it; the last node is the
 *  one an authority can actually be shown. */
export function LiteracyTrail() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const nodes = [
    { x: 10, label: 'AI tools in use', sub: 'the real list', flag: 'shadow use' },
    { x: 222, label: 'Who touches them', sub: 'staff and contractors', flag: 'contractors forgotten' },
    { x: 434, label: 'What each role needs', sub: 'sales is not finance', flag: 'one course for all' },
    { x: 646, label: 'A measure is taken', sub: 'session, guide, rule', flag: 'nothing scheduled' },
  ]
  const w = 170
  return (
    <FlowPanel
      caption="Article 4 in practice is a short chain: know which AI tools are in use, who touches them, what each role needs, then take a measure and write it down. Each step has a gap that usually breaks it, and the dated record at the end is the part you can show an authority."
      minWidth={780}
    >
      <svg ref={ref} viewBox="0 0 1040 175" role="img" aria-label="A chain of five steps: AI tools in use, who touches them, what each role needs, a measure is taken, and a dated record. Each of the first four steps is flagged with the gap that usually breaks it: shadow use, contractors forgotten, one course for everyone, nothing scheduled. The last step, the dated record, is the evidence you can show." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="lt-arrow" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} id={`lt-e${i}`} d={`M ${10 + i * 212 + w} 56 L ${10 + (i + 1) * 212 - 2} 56`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#lt-arrow)" />
        ))}
        {nodes.map((n) => (
          <g key={n.label}>
            <FNode x={n.x} y={32} w={w} h={48} label={n.label} sub={n.sub} />
            {drop(n.x + w / 2, 80, 108)}
            {amberTag(n.x + w / 2, 112, n.flag)}
          </g>
        ))}
        <FNode x={858} y={32} w={w} h={48} label="A dated record" sub="who, what, when" stroke={FK.FLASH} />
        <Dot path="lt-e0" dur={1.3} begin={0} />
        <Dot path="lt-e1" dur={1.3} begin={0.5} />
        <Dot path="lt-e2" dur={1.3} begin={1} />
        <Dot path="lt-e3" dur={1.3} begin={1.5} />
      </svg>
    </FlowPanel>
  )
}

/** The simple stack and its tripwires. Apps feed one database, Power BI reads
 *  it, readers pay a seat each. Three limits are the honest signals to move to
 *  Fabric; until one trips, Fabric only adds a bill. */
export function SimpleStackTripwires() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const trips = [
    { y: 168, label: 'Model over 1 GB' },
    { y: 222, label: 'Refresh over 8 times a day' },
    { y: 276, label: 'Sources nobody owns' },
  ]
  return (
    <FlowPanel
      caption="For a small team the plain stack is one database and Power BI Pro. Fabric earns its bill only when a tripwire trips: a model past 1 GB, refreshes past eight a day, or sources nobody owns."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1020 330" role="img" aria-label="A left to right chain: business apps feed one database, Power BI Pro reads it, and readers each hold a Pro seat. Below Power BI, three amber tripwires hang off the chain: a model over 1 GB, refreshes over 8 times a day, and sources nobody owns. Any of them leads to the final green node: now Fabric earns its bill." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="st-arrow" />

        <path id="st-e1" d="M 170 66 L 213 66" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#st-arrow)" />
        <path id="st-e2" d="M 385 66 L 433 66" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#st-arrow)" />
        <path id="st-e3" d="M 615 66 L 663 66" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#st-arrow)" />
        <FNode x={20} y={39} w={150} h={54} label="Business apps" sub="CRM, shop, finance" />
        <FNode x={215} y={39} w={170} h={54} label="One database" sub="Postgres or SQL" />
        <FNode x={435} y={39} w={180} h={54} label="Power BI Pro" sub="import, scheduled" />
        <FNode x={665} y={39} w={160} h={54} label="Readers" sub="about €12 a seat" />
        <EdgeLabel x={191} y={46} text="load" />
        <EdgeLabel x={409} y={46} text="import" />
        <EdgeLabel x={639} y={46} text="share" />

        {/* tripwires hang off Power BI */}
        <line x1={525} y1={93} x2={525} y2={140} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="3 4" />
        <text x={540} y={134} fontSize={9.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor="start">TRIPWIRES</text>
        {trips.map((t, i) => (
          <g key={t.label}>
            <FNode x={380} y={t.y} w={290} h={40} label={t.label} stroke={FK.AMBER} />
            <path id={`st-t${i}`} d={`M 670 ${t.y + 20} C 710 ${t.y + 20}, 720 238, 760 238`} fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#st-arrow)" />
          </g>
        ))}
        <line x1={380} y1={140} x2={670} y2={140} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="3 4" />
        <line x1={380} y1={140} x2={380} y2={188} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="3 4" />
        <FNode x={762} y={208} w={236} h={60} label="Now Fabric earns its bill" sub="pause it, size it small" stroke={FK.FLASH} />
        <text x={20} y={310} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)">UNTIL ONE TRIPS, FABRIC ONLY ADDS A BILL</text>

        <Dot path="st-e1" dur={1.2} begin={0} />
        <Dot path="st-e2" dur={1.2} begin={0.9} />
        <Dot path="st-e3" dur={1.2} begin={1.8} />
        <Dot path="st-t1" dur={1.6} begin={1} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** One number against one threshold rings on every gust and teaches the
 *  team to ignore the alarm. A window checks the same reading against the
 *  range for the gear in use, the gust spread and the direction, and only
 *  then says go. */
export function WindWindowGates() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="The same wind reading, two ways to judge it. One threshold rings on every gust until nobody listens. A window asks three questions in order (in range for the kite you rigged, gusts close to lulls, wind not blowing offshore) and any no keeps you on the beach."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1040 330" role="img" aria-label="Top row, one threshold: a wind reading feeds one alarm set above 20 knots, which rings on every gust, mostly harmless ones, so the alarm gets ignored, including the one that mattered. Bottom row, a window: the same reading passes three checks in order, in range for the kite you rigged, gust spread small, direction not offshore. If all pass, go out. Any no, stay on shore." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="ww-arrow" />

        <text x={15} y={22} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">ONE THRESHOLD</text>
        <path id="ww-a1" d="M 165 61 L 273 61" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ww-arrow)" />
        <path id="ww-a2" d="M 465 61 L 573 61" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#ww-arrow)" />
        <path id="ww-a3" d="M 765 61 L 873 61" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#ww-arrow)" />
        <FNode x={15} y={36} w={150} h={50} label="Wind reading" sub="gusts 14 to 26 kn" />
        <FNode x={275} y={36} w={190} h={50} label="One alarm" sub="above 20 knots" />
        <FNode x={575} y={36} w={190} h={50} label="Rings on every gust" sub="mostly harmless ones" stroke={FK.AMBER} />
        <FNode x={875} y={36} w={150} h={50} label="Ignored" sub="the real one too" stroke={FK.AMBER} />
        <EdgeLabel x={219} y={40} text="feeds" />
        <EdgeLabel x={519} y={40} text="fires" />
        <EdgeLabel x={819} y={40} text="teaches" />

        <line x1={15} y1={120} x2={1025} y2={120} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="4 5" />

        <text x={15} y={156} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">A WINDOW</text>
        <path id="ww-b1" d="M 145 201 L 183 201" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ww-arrow)" />
        <path id="ww-b2" d="M 345 201 L 383 201" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#ww-arrow)" />
        <path id="ww-b3" d="M 545 201 L 583 201" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#ww-arrow)" />
        <path id="ww-b4" d="M 745 201 L 833 201" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#ww-arrow)" />
        <FNode x={15} y={176} w={130} h={50} label="Wind reading" sub="same numbers" />
        <FNode x={185} y={176} w={160} h={50} label="In range?" sub="for the kite rigged" />
        <FNode x={385} y={176} w={160} h={50} label="Gusts near lulls?" sub="spread stays small" />
        <FNode x={585} y={176} w={160} h={50} label="Not offshore?" sub="direction checked" />
        <FNode x={835} y={176} w={190} h={50} label="Go out" sub="three yeses" stroke={FK.FLASH} />
        <EdgeLabel x={789} y={180} text="all pass" />
        {drop(465, 226, 262)}
        {amberTag(465, 266, 'any no: stay on shore')}

        <Dot path="ww-a1" dur={1.3} begin={0} />
        <Dot path="ww-a2" dur={1.3} begin={1.4} color={FK.AMBER} />
        <Dot path="ww-a3" dur={1.3} begin={2.8} color={FK.AMBER} />
        <Dot path="ww-b1" dur={0.8} begin={0} />
        <Dot path="ww-b2" dur={0.8} begin={0.9} />
        <Dot path="ww-b3" dur={0.8} begin={1.8} />
        <Dot path="ww-b4" dur={1.2} begin={2.7} />
      </svg>
    </FlowPanel>
  )
}

/** Same AI feature, two lives: the pilot runs on a hand-fixed extract and
 *  works; production runs on live sources nobody cleans and drifts. */
export function PilotProductionGap() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const xs = [130, 410, 690]
  const w = 210
  return (
    <FlowPanel
      caption="The same AI feature lives two lives. In the pilot, someone hand-fixes a small extract and the demo works. In production the live sources arrive unfixed, nobody owns the cleaning, and the answers drift. The model is identical in both rows; the data layer is not."
      minWidth={780}
    >
      <svg ref={ref} viewBox="0 0 1020 270" role="img" aria-label="Two rows. Pilot: a hand-picked extract, fixed by hand by someone, ends in a demo that works. Production: live sources, with nobody fixing them, end in answers that drift. A dashed line separates the rows." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="pg-arrow" />
        <text x={10} y={60} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)">PILOT</text>
        <text x={10} y={210} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)">PRODUCTION</text>
        <line x1={10} y1={135} x2={1010} y2={135} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="5 5" />

        {[0, 1].map((i) => (
          <path key={`t${i}`} id={`pg-t${i}`} d={`M ${xs[i] + w} 56 L ${xs[i + 1] - 2} 56`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pg-arrow)" />
        ))}
        <FNode x={xs[0]} y={32} w={w} h={48} label="Hand-picked extract" sub="a few thousand clean rows" />
        <FNode x={xs[1]} y={32} w={w} h={48} label="Someone fixes it" sub="by hand, quietly" />
        <FNode x={xs[2]} y={32} w={w} h={48} label="The demo works" sub="applause" stroke={FK.FLASH} />
        <EdgeLabel x={xs[0] + w + 35} y={48} text="clean" />
        <EdgeLabel x={xs[1] + w + 35} y={48} text="feeds" />

        {[0, 1].map((i) => (
          <path key={`b${i}`} id={`pg-b${i}`} d={`M ${xs[i] + w} 206 L ${xs[i + 1] - 2} 206`} fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#pg-arrow)" />
        ))}
        <FNode x={xs[0]} y={182} w={w} h={48} label="Live sources" sub="duplicates, gaps, renames" />
        <FNode x={xs[1]} y={182} w={w} h={48} label="Nobody fixes it" sub="no owner, no checks" stroke={FK.AMBER} />
        <FNode x={xs[2]} y={182} w={w} h={48} label="Answers drift" sub="trust drops, use stops" stroke={FK.AMBER} />
        <EdgeLabel x={xs[0] + w + 35} y={198} text="raw" />
        <EdgeLabel x={xs[1] + w + 35} y={198} text="feeds" />
        {amberTag(xs[1] + w / 2, 246, 'the missing layer')}

        <Dot path="pg-t0" dur={1.3} begin={0} />
        <Dot path="pg-t1" dur={1.3} begin={0.6} />
        <Dot path="pg-b0" dur={1.3} begin={0.3} color={FK.AMBER} />
        <Dot path="pg-b1" dur={1.3} begin={0.9} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** BigQuery locks a dataset to the location chosen at creation, and a query
 *  job runs in exactly one location, so mixed-location joins fail until the
 *  data is copied or replicated into one place first. */
export function BigQueryLocationLock() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="A BigQuery dataset is locked to the location you picked on day one, and each query job runs in a single location. Join data from two locations and the job fails; copy or replicate one side first and it runs."
      minWidth={880}
    >
      <svg ref={ref} viewBox="0 0 1040 310" role="img" aria-label="Two datasets, one in the EU multi-region and one in europe-west3 Frankfurt, feed a query job that runs in a single location. If the job joins both, it fails with a location mismatch. If one dataset is copied or replicated into the other's location first, the join runs in one place." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="bl-arrow" />

        <path id="bl-e1" d="M 215 67 C 270 67, 280 135, 328 140" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#bl-arrow)" />
        <path id="bl-e2" d="M 215 233 C 270 233, 280 165, 328 160" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#bl-arrow)" />
        <FNode x={15} y={40} w={200} h={54} label="EU multi-region" sub="BigQuery picks Belgium or NL" />
        <FNode x={15} y={206} w={200} h={54} label="europe-west3" sub="Frankfurt, locked at creation" />
        <FNode x={330} y={123} w={190} h={54} label="One query job" sub="runs in one location" />
        <EdgeLabel x={262} y={40} text="read" />
        <EdgeLabel x={262} y={282} text="read" />

        {/* upper branch: joined as-is, the locations disagree */}
        <path id="bl-fa" d="M 520 140 C 570 120, 590 80, 640 66" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#bl-arrow)" />
        <path id="bl-ea" d="M 830 66 L 858 66" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#bl-arrow)" />
        <FNode x={640} y={42} w={190} h={48} label="Join both as they are" sub="two locations, one job" stroke={FK.AMBER} />
        <FNode x={860} y={42} w={165} h={48} label="Job fails" sub="not found in location" stroke={FK.AMBER} />
        <text x={586} y={42} fontSize={9.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor="middle">AS IS</text>
        {drop(942, 90, 114)}
        {amberTag(942, 118, 'mismatch')}

        {/* lower branch: bring the data to one place first */}
        <path id="bl-fb" d="M 520 160 C 570 190, 590 232, 640 244" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#bl-arrow)" />
        <path id="bl-eb" d="M 830 244 L 858 244" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#bl-arrow)" />
        <FNode x={640} y={220} w={190} h={48} label="Copy or replicate first" sub="one side moves" stroke={FK.FLASH} />
        <FNode x={860} y={220} w={165} h={48} label="Join in one place" sub="the job runs" stroke={FK.FLASH} />
        <text x={590} y={282} fontSize={9.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">MOVE FIRST</text>

        <Dot path="bl-e1" dur={1.6} begin={0} />
        <Dot path="bl-e2" dur={1.6} begin={0.4} />
        <Dot path="bl-fa" dur={1.6} begin={1.6} color={FK.AMBER} />
        <Dot path="bl-ea" dur={1.0} begin={2.8} color={FK.AMBER} />
        <Dot path="bl-fb" dur={1.6} begin={1.6} />
        <Dot path="bl-eb" dur={1.0} begin={2.8} />
      </svg>
    </FlowPanel>
  )
}

/** Same prompt change, two outcomes. Checked by eye on three tries, the
 *  regression ships and a customer finds it. Run against a small saved set of
 *  real failures, one case goes red before release and the fix is small. */
export function EvalSetFork() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="Same prompt change, two outcomes. Checked by eye on three tries, the regression ships and a customer finds it. Run against thirty saved cases, one goes red before release and the fix is small."
      minWidth={780}
    >
      <svg ref={ref} viewBox="0 0 940 340" role="img" aria-label="A prompt change forks into two branches. Upper branch: checked by eye on three tries, it looks fine, ships, and a customer finds the regression. Lower branch: run against thirty saved cases built from real failures, one case fails before release and the fix is small." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="es-arrow" />

        <path id="es-e1" d="M 155 139 L 183 139" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#es-arrow)" />
        <FNode x={15} y={112} w={140} h={54} label="Prompt change" />
        <FNode x={185} y={112} w={230} h={54} label="Time to release" sub="how do you know it works?" />
        <EdgeLabel x={169} y={118} text="tweak" />

        <path id="es-fa" d="M 415 139 C 430 100, 420 70, 445 54" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#es-arrow)" />
        <path id="es-e2" d="M 635 54 L 663 54" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#es-arrow)" />
        <FNode x={445} y={30} w={190} h={48} label="Three tries by eye" sub="looks fine" stroke={FK.AMBER} />
        <FNode x={665} y={30} w={180} h={48} label="Customer finds it" sub="old bug is back" stroke={FK.AMBER} />
        <text x={428} y={88} fontSize={9.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor="start">VIBES</text>

        <path id="es-fb" d="M 415 139 C 430 180, 420 210, 445 252" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#es-arrow)" />
        <path id="es-e3" d="M 635 252 L 663 252" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#es-arrow)" />
        <FNode x={445} y={228} w={190} h={48} label="30 saved cases" sub="from real failures" stroke={FK.FLASH} />
        <FNode x={665} y={228} w={180} h={48} label="One goes red" sub="fixed before release" stroke={FK.FLASH} />
        <text x={428} y={198} fontSize={9.5} letterSpacing={0.8} fill={FK.FLASH} fontFamily="var(--font-mono)" textAnchor="start">EVAL SET</text>

        <Dot path="es-e1" dur={1.4} begin={0} />
        <Dot path="es-fa" dur={1.8} begin={0.8} color={FK.AMBER} />
        <Dot path="es-e2" dur={1.2} begin={2} color={FK.AMBER} />
        <Dot path="es-fb" dur={1.8} begin={0.8} />
        <Dot path="es-e3" dur={1.2} begin={2} />
      </svg>
    </FlowPanel>
  )
}

/** Fabric and GDPR: what the platform side covers, and what stays the buyer's job. */
export function FabricGdprSplit() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const lane = (id: string, y: number, color: string) => [235, 475].map((x, i) => (
    <path key={`${id}${i}`} id={`${id}${i}`} d={`M ${x + 210} ${y} L ${x + 238} ${y}`} fill="none" stroke={color} strokeWidth={1.5} markerEnd="url(#fg-arrow)" />
  ))
  return (
    <FlowPanel
      caption="Personal data enters Fabric and splits two ways. Microsoft's part is the platform: where capacity runs and the audited controls around it. Your part is everything about the data itself, including erasing it, which a plain delete does not finish."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1020 310" role="img" aria-label="Personal data enters Fabric and splits into two lanes. Microsoft's part: a capacity in an EU region, an audited platform with SOC 2 and ISO 27001 reports, and tenant metadata, some of which stays in the home region. Your part: what you load, who can see it, and erasure on request, where old table versions survive a plain delete until you vacuum them." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="fg-arrow" />

        <text x={235} y={22} fontSize={10.5} letterSpacing={1} fill={FK.SUB} fontFamily="var(--font-mono)">MICROSOFT'S PART: THE PLATFORM</text>
        <text x={235} y={205} fontSize={10.5} letterSpacing={1} fill={FK.SUB} fontFamily="var(--font-mono)">YOUR PART: THE DATA</text>
        <line x1={215} y1={165} x2={1005} y2={165} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="5 5" />

        <FNode x={15} y={138} w={150} h={54} label="Personal data" sub="customers, staff" />
        <path id="fg-up" d="M 165 160 C 200 140, 200 70, 233 60" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#fg-arrow)" />
        <path id="fg-dn" d="M 165 170 C 200 190, 200 235, 233 240" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#fg-arrow)" />

        {lane('fg-t', 60, FK.EDGE)}
        <FNode x={235} y={36} w={210} h={48} label="Capacity in an EU region" sub="storage and compute stay put" />
        <FNode x={475} y={36} w={210} h={48} label="Audited platform" sub="SOC 2, ISO 27001, 27018" />
        <FNode x={715} y={36} w={210} h={48} label="Tenant metadata" sub="some stays in home region" stroke={FK.AMBER} />
        {amberTag(820, 90, 'check what stays home')}

        {lane('fg-b', 240, FK.EDGE)}
        <FNode x={235} y={216} w={210} h={48} label="What you load" sub="minimise, document why" />
        <FNode x={475} y={216} w={210} h={48} label="Who can see it" sub="roles, labels, retention" />
        <FNode x={715} y={216} w={210} h={48} label="Erase on request" sub="delete, then vacuum" stroke={FK.AMBER} />
        {amberTag(820, 270, 'old versions survive a delete')}

        <Dot path="fg-up" dur={1.6} begin={0} />
        <Dot path="fg-dn" dur={1.6} begin={0} />
        <Dot path="fg-t0" dur={1.2} begin={1.4} />
        <Dot path="fg-t1" dur={1.2} begin={2.4} color={FK.AMBER} />
        <Dot path="fg-b0" dur={1.2} begin={1.4} />
        <Dot path="fg-b1" dur={1.2} begin={2.4} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** The same month of queries runs through two meters. On-demand counts the
 *  bytes scanned; capacity counts slot time, but bills what the autoscaler
 *  allocated (50-slot steps, one-minute minimum), not what was used. The two
 *  meet at one ratio from your own job logs: slot-hours per TiB scanned. */
export function SlotsBreakEvenGate() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="The same month of queries runs through two meters. On-demand counts the bytes your queries scan. Capacity counts slot time, but bills what the autoscaler allocated, rounded up in 50-slot steps, not what you used. One ratio from your own job logs decides it: in the EU multi-region on Standard edition, under about 142 slot-hours per TiB scanned, slots are cheaper; over it, on-demand is."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1020 290" role="img" aria-label="Your last 30 days of queries fork into two meters. Upper lane: bytes scanned, the on-demand meter, priced at 5.66 euros per tebibyte in the EU multi-region. Lower lane: slot-hours allocated by the autoscaler in 50-slot steps, marked as billed at or above what was used, priced at 0.040 euros per slot-hour on EU Standard edition. Both lanes meet at one gate, slot-hours per tebibyte, with a break-even of about 142: under it slots win, over it on-demand wins. The gate leads to the cheaper meter for your workload." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="sb-arrow" />

        <FNode x={15} y={122} w={140} h={56} label="Your queries" sub="last 30 days" />

        {/* upper lane: on-demand meter */}
        <path id="sb-fa" d="M 155 150 C 178 150, 176 56, 198 56" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#sb-arrow)" />
        <FNode x={200} y={32} w={170} h={48} label="Bytes scanned" sub="on-demand meter" />
        <path id="sb-a1" d="M 370 56 L 428 56" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#sb-arrow)" />
        <EdgeLabel x={399} y={48} text="× rate" />
        <FNode x={430} y={32} w={180} h={48} label="€5.66 per TiB" sub="EU multi-region" />

        {/* lower lane: capacity meter, billed on allocation */}
        <path id="sb-fb" d="M 155 150 C 178 150, 176 244, 198 244" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#sb-arrow)" />
        <FNode x={200} y={220} w={170} h={48} label="Slot-hours allocated" sub="autoscaler: 50-slot steps" stroke={FK.AMBER} />
        {amberTag(226, 206, 'billed ≥ used', 'start')}
        <path id="sb-b1" d="M 370 244 L 428 244" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#sb-arrow)" />
        <EdgeLabel x={399} y={236} text="× rate" />
        <FNode x={430} y={220} w={180} h={48} label="€0.040 per slot-hour" sub="EU Standard edition" />

        {/* both lanes meet at the one ratio that decides it */}
        <path id="sb-ga" d="M 610 56 C 636 56, 632 150, 658 150" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#sb-arrow)" />
        <path id="sb-gb" d="M 610 244 C 636 244, 632 150, 658 150" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#sb-arrow)" />
        <FNode x={660} y={118} w={190} h={64} label="Slot-hours per TiB" sub="break-even about 142" />
        <text x={755} y={206} fontSize={9.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">UNDER 142: SLOTS</text>
        <text x={755} y={222} fontSize={9.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">OVER 142: ON-DEMAND</text>
        <path id="sb-e" d="M 850 150 L 883 150" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#sb-arrow)" />
        <FNode x={885} y={118} w={125} h={64} label="Cheaper meter" sub="for your workload" stroke={FK.FLASH} />

        <Dot path="sb-fa" dur={1.4} begin={0} />
        <Dot path="sb-fb" dur={1.4} begin={0} />
        <Dot path="sb-a1" dur={1} begin={1.4} />
        <Dot path="sb-b1" dur={1} begin={1.4} color={FK.AMBER} />
        <Dot path="sb-ga" dur={1.3} begin={2.4} />
        <Dot path="sb-gb" dur={1.3} begin={2.4} />
        <Dot path="sb-e" dur={0.8} begin={3.7} />
      </svg>
    </FlowPanel>
  )
}

/** Pseudonymised data under the Council's proposed Article 25a: the same
 *  tokenised extract is personal data or not depending on who receives it,
 *  and it never stops being personal data for whoever holds the key. */
export function PseudonymKeyFork() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="One tokenised extract, three recipients. A processor working for you gets no exemption, and a recipient who can link the tokens back makes it personal data again. Only an independent party with nothing to join it to could fall outside the GDPR under the proposed rule. The key stays with you, so for you it is always personal data."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1030 360" role="img" aria-label="A customer table is pseudonymised, swapping IDs for tokens, while the key or lookup table is kept separately and stays personal data for you. The tokenised extract then forks three ways. To a processor under a data processing agreement, it is still personal data, with no exemption. To an independent party that holds nothing to join it to, it is not personal data for them. To a recipient who can link it, for example with its own customer list, it becomes personal data again." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="pk-arrow" />

        <path id="pk-e1" d="M 130 170 L 198 170" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pk-arrow)" />
        <path id="pk-e2" d="M 360 170 L 418 170" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pk-arrow)" />
        <FNode x={10} y={143} w={120} h={54} label="Customer table" sub="names, emails" />
        <FNode x={200} y={143} w={160} h={54} label="Pseudonymise" sub="swap IDs for tokens" />
        <FNode x={420} y={143} w={170} h={54} label="Tokenised extract" sub="what leaves your hands" />
        <EdgeLabel x={165} y={162} text="tokenise" />
        <EdgeLabel x={390} y={162} text="export" />

        {/* the key never leaves: personal data for its holder */}
        {drop(280, 197, 262)}
        <FNode x={200} y={262} w={160} h={48} label="Key / lookup table" sub="kept separately" />
        {amberTag(280, 330, 'yours: always personal')}

        {/* upper branch: processor, no exemption */}
        <path id="pk-fa" d="M 590 170 C 615 130, 620 70, 648 54" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#pk-arrow)" />
        <path id="pk-ea" d="M 830 54 L 853 54" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pk-arrow)" />
        <FNode x={650} y={30} w={180} h={48} label="Processor under DPA" sub="agency, BI vendor" stroke={FK.AMBER} />
        <FNode x={855} y={30} w={165} h={48} label="Still personal data" sub="Art. 25a(4): no exemption" stroke={FK.AMBER} />
        <text x={600} y={112} fontSize={9.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor="end">PROCESSOR</text>

        {/* middle branch: independent party with nothing to join */}
        <path id="pk-fm" d="M 590 170 L 648 170" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#pk-arrow)" />
        <path id="pk-em" d="M 830 170 L 853 170" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pk-arrow)" />
        <FNode x={650} y={146} w={180} h={48} label="Independent party" sub="holds nothing to join" />
        <FNode x={855} y={146} w={165} h={48} label="Not personal for them" sub="if truly no means" stroke={FK.FLASH} />
        <EdgeLabel x={619} y={162} text="no key" />

        {/* lower branch: recipient who can link the tokens back */}
        <path id="pk-fb" d="M 590 170 C 615 210, 620 270, 648 286" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#pk-arrow)" />
        <path id="pk-eb" d="M 830 286 L 853 286" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#pk-arrow)" />
        <FNode x={650} y={262} w={180} h={48} label="Recipient who can link" sub="e.g. own customer list" stroke={FK.AMBER} />
        <FNode x={855} y={262} w={165} h={48} label="Personal data again" sub="the handover counts too" stroke={FK.AMBER} />
        <text x={600} y={236} fontSize={9.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor="end">CAN LINK</text>

        <Dot path="pk-e1" dur={1.4} begin={0} />
        <Dot path="pk-e2" dur={1.2} begin={0.8} />
        <Dot path="pk-fa" dur={1.6} begin={1.6} color={FK.AMBER} />
        <Dot path="pk-ea" dur={1} begin={2.8} color={FK.AMBER} />
        <Dot path="pk-fm" dur={1.2} begin={1.6} />
        <Dot path="pk-em" dur={1} begin={2.8} />
        <Dot path="pk-fb" dur={1.6} begin={1.6} color={FK.AMBER} />
        <Dot path="pk-eb" dur={1} begin={2.8} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** Dataform, dbt Core and the hosted dbt platform all compile the same SQL
 *  files and send them to the same BigQuery project. The fork is only about
 *  who runs the compile-and-schedule step in the middle, and what that
 *  costs: nothing to run, a runner you own, or a per-seat subscription. */
export function TransformRunnerFork() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const mono = (x: number, y: number, text: string) => (
    <text x={x} y={y} fontSize={9.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="start">{text.toUpperCase()}</text>
  )
  return (
    <FlowPanel
      caption="All three routes compile the same SQL files and send them to the same BigQuery project, so the query bill follows your SQL, not the tool. What you are choosing is who runs the step in the middle: Google, you, or a second vendor."
      minWidth={800}
    >
      <svg ref={ref} viewBox="0 0 1020 345" role="img" aria-label="SQL models in Git fork into three routes that all end in the same BigQuery project. Dataform runs inside Google Cloud at no licence cost with nothing to run, but works with BigQuery only. dbt Core has no licence cost but runs on a runner you maintain, including its secrets and upgrades. The hosted dbt platform costs about 91 euros per seat per month and adds a second vendor and a second data processing agreement. BigQuery bills the SQL, not the tool." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="tr-arrow" />

        <FNode x={15} y={143} w={170} h={54} label="Your SQL models" sub="in Git, linked by ref()" />

        <path id="tr-a1" d="M 185 170 C 241 170, 241 56, 298 56" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#tr-arrow)" />
        <path id="tr-b1" d="M 185 170 L 298 170" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#tr-arrow)" />
        <path id="tr-c1" d="M 185 170 C 241 170, 241 284, 298 284" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#tr-arrow)" />

        <FNode x={300} y={30} w={250} h={52} label="Dataform" sub="runs inside Google Cloud" />
        <FNode x={300} y={144} w={250} h={52} label="dbt Core" sub="open source, on a runner you own" />
        <FNode x={300} y={258} w={250} h={52} label="dbt platform" sub="hosted for you, as a subscription" />

        <path id="tr-a2" d="M 550 56 C 674 56, 674 170, 798 170" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#tr-arrow)" />
        <path id="tr-b2" d="M 550 170 L 798 170" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#tr-arrow)" />
        <path id="tr-c2" d="M 550 284 C 674 284, 674 170, 798 170" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#tr-arrow)" />

        {mono(565, 44, '€0, nothing to run')}
        {mono(565, 162, '€0 licence, you run it')}
        {mono(565, 306, 'about €91 a seat a month')}

        {amberTag(312, 102, 'BigQuery only', 'start')}
        {amberTag(312, 216, 'runner, secrets, upgrades: yours', 'start')}
        {amberTag(312, 330, 'second vendor, second DPA', 'start')}

        <FNode x={800} y={143} w={205} h={54} label="BigQuery" sub="bills the SQL, not the tool" stroke={FK.FLASH} />

        <Dot path="tr-a1" dur={1.4} begin={0} />
        <Dot path="tr-b1" dur={1.4} begin={0.3} />
        <Dot path="tr-c1" dur={1.4} begin={0.6} />
        <Dot path="tr-a2" dur={1.8} begin={1.4} />
        <Dot path="tr-b2" dur={1.8} begin={1.7} />
        <Dot path="tr-c2" dur={1.8} begin={2} />
      </svg>
    </FlowPanel>
  )
}

/** Leaving a cloud after 12 January 2027: the Data Act clears the data lane
 *  (no switching charge, egress included), while everything built on top of
 *  the data still has to be rebuilt by people. */
export function CloudExitToll() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="Two things leave a cloud when you switch. Your data travels the top lane: after a notice of two months at most and a 30-day transition, it moves out with no switching charge from 12 January 2027. Everything you built on top travels the bottom lane, and no law pays for that: your team rebuilds it. A fixed-term contract can still carry an exit penalty, and running both clouds side by side still costs egress at the provider's cost."
      minWidth={880}
    >
      <svg ref={ref} viewBox="0 0 1020 340" role="img" aria-label="A current provider on the left and a new provider on the right, joined by two lanes. Top lane, free from 12 January 2027: notice of at most two months, then a 30-day transition, then your data moves out with a switching charge of zero euros. Bottom lane, not covered by the law, in amber: pipelines, models and reports built on the old platform have to be rebuilt by your team. Two amber flags: a fixed-term contract can still carry an exit penalty, and running both clouds in parallel still costs egress at the provider's cost." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="ce-arrow" />

        <FNode x={15} y={130} w={180} h={60} label="Current provider" sub="you give notice" />
        <FNode x={805} y={130} w={200} h={60} label="New provider" sub="data in, logic rebuilt" stroke={FK.FLASH} />

        {/* top lane: what the Data Act makes free */}
        <text x={255} y={34} fontSize={11} letterSpacing={1.6} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="start">FREE FROM 12 JAN 2027</text>
        <path id="ce-a" d="M 195 150 C 232 150, 220 74, 253 74" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#ce-arrow)" />
        <FNode x={255} y={48} w={210} h={52} label="Notice, then transition" sub="max 2 months, then 30 days" />
        <path id="ce-b" d="M 465 74 L 543 74" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#ce-arrow)" />
        <EdgeLabel x={504} y={60} text="no fee" />
        <FNode x={545} y={48} w={200} h={52} label="Your data moves out" sub="switching charge: €0" />
        <path id="ce-c" d="M 745 74 C 790 74, 770 150, 803 150" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#ce-arrow)" />

        {/* bottom lane: what nobody pays for you */}
        <text x={255} y={208} fontSize={11} letterSpacing={1.6} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor="start">NOT COVERED BY THE LAW</text>
        <path id="ce-d" d="M 195 170 C 232 170, 220 246, 253 246" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#ce-arrow)" />
        <FNode x={255} y={220} w={210} h={52} label="Pipelines, models, reports" sub="built on the old platform" stroke={FK.AMBER} />
        <path id="ce-e" d="M 465 246 L 543 246" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#ce-arrow)" />
        <EdgeLabel x={504} y={232} text="by hand" />
        <FNode x={545} y={220} w={200} h={52} label="Rebuilt by your team" sub="the real cost of leaving" stroke={FK.AMBER} />
        <path id="ce-f" d="M 745 246 C 790 246, 770 170, 803 170" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#ce-arrow)" />

        {/* costs the charge ban leaves alone */}
        {drop(105, 190, 284)}
        {amberTag(105, 292, 'fixed term: exit penalty')}
        {drop(645, 272, 284)}
        {amberTag(645, 292, 'parallel run: egress at cost')}

        <Dot path="ce-a" dur={1.5} begin={0} />
        <Dot path="ce-b" dur={1.2} begin={1.2} />
        <Dot path="ce-c" dur={1.5} begin={2.2} />
        <Dot path="ce-d" dur={1.9} begin={0.4} color={FK.AMBER} />
        <Dot path="ce-e" dur={2.4} begin={2} color={FK.AMBER} />
        <Dot path="ce-f" dur={1.9} begin={4} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** Where BigQuery's cost controls sit relative to the money: the per-query
 *  cap and the daily quota are gates a query has to pass before it runs, so
 *  a refusal costs nothing. The budget alert sits after the bill and only
 *  reports on it. */
export function QueryGuardrailGates() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const edges = [
    { id: 'qg-e0', x1: 130, x2: 198, label: 'estimate' },
    { id: 'qg-e1', x1: 360, x2: 428, label: 'under cap' },
    { id: 'qg-e2', x1: 590, x2: 658, label: 'in quota' },
    { id: 'qg-e3', x1: 780, x2: 848, label: 'the bill' },
  ]
  return (
    <FlowPanel
      caption="A BigQuery query passes two gates before it costs anything: a per-query cap on bytes billed and a daily quota per user and per project. A query refused at either gate is not charged. The budget alert sits after the bill: it tells you what was spent, hours later, and stops nothing."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1020 200" role="img" aria-label="A query flows left to right through two gates before it runs. The first gate is the maximum bytes billed setting, checked per query: a query estimated over the cap fails with no charge. The second gate is the daily custom quota, per user and per project: once the quota is spent, queries are blocked until the daily reset. A query that passes both gates runs and is billed. Only after that does the budget alert fire, by email and hours later, and it warns without stopping anything." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="qg-arrow" />

        <text x={200} y={26} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">BEFORE THE QUERY RUNS</text>
        <text x={1000} y={26} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="end">AFTER THE SPEND</text>

        {edges.map((e) => (
          <g key={e.id}>
            <path id={e.id} d={`M ${e.x1} 91 L ${e.x2} 91`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#qg-arrow)" />
            <EdgeLabel x={(e.x1 + e.x2) / 2} y={80} text={e.label} />
          </g>
        ))}

        <FNode x={20} y={64} w={110} h={54} label="Query" sub="on-demand" />
        <FNode x={200} y={64} w={160} h={54} label="Max bytes billed" sub="cap per query" />
        <FNode x={430} y={64} w={160} h={54} label="Daily quota" sub="per user, per project" />
        <FNode x={660} y={64} w={120} h={54} label="Query runs" sub="bytes billed" stroke={FK.FLASH} />
        <FNode x={850} y={64} w={150} h={54} label="Budget alert" sub="email, hours later" stroke={FK.AMBER} />

        {drop(280, 118, 146)}
        {amberTag(280, 150, 'fails, no charge')}
        {drop(510, 118, 146)}
        {amberTag(510, 150, 'blocked until reset')}
        {drop(925, 118, 146)}
        {amberTag(925, 150, 'warns, stops nothing')}

        <Dot path="qg-e0" dur={1.2} begin={0} />
        <Dot path="qg-e1" dur={1.2} begin={0.5} />
        <Dot path="qg-e2" dur={1.2} begin={1} />
        <Dot path="qg-e3" dur={1.2} begin={1.5} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** Article 50(2): an AI step that keeps the meaning is standard editing; one that changes it must mark its output. */
export function EditOrGenerateGate() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="The marking duty sorts AI steps by what they do to meaning. A faithful translation or a grammar fix is standard editing and needs no mark. A summary, a rewrite or a fresh draft is new content and has to carry one. A translation that drifts from the source falls into the second lane."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1020 360" role="img" aria-label="Text written by people enters an AI step, which forks. The upper lane, keeps the meaning, covers translating, spellchecking and grammar fixes, and ends in a green node: no mark needed, standard editing. The lower amber lane, changes the meaning, covers summarising, rewriting and drafting, and ends in an amber node: mark the output, machine-readable, every system. A dashed amber arrow drops from the upper lane to the lower one, tagged translation drifts. A note below says public-interest text has its own visible label rule in Article 50(4)." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="eg-arrow" />

        <path id="eg-e1" d="M 160 180 L 208 180" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#eg-arrow)" />
        <path id="eg-up" d="M 380 180 C 415 180, 415 90, 448 90" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#eg-arrow)" />
        <path id="eg-down" d="M 380 180 C 415 180, 415 270, 448 270" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#eg-arrow)" />
        <path id="eg-ok" d="M 690 90 L 778 90" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#eg-arrow)" />
        <path id="eg-mark" d="M 690 270 L 778 270" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#eg-arrow)" />
        <path id="eg-drift" d="M 570 120 L 570 238" fill="none" stroke={FK.AMBER} strokeWidth={1.5} strokeDasharray="3 4" markerEnd="url(#eg-arrow)" />

        <FNode x={20} y={153} w={140} h={54} label="Your text" sub="written by people" />
        <FNode x={210} y={153} w={170} h={54} label="The AI step" sub="what does it do?" />
        <FNode x={450} y={60} w={240} h={60} label="Keeps the meaning" sub="translate · spellcheck · grammar" />
        <FNode x={450} y={240} w={240} h={60} label="Changes the meaning" sub="summarise · rewrite · draft" stroke={FK.AMBER} />
        <FNode x={780} y={60} w={220} h={60} label="No mark needed" sub="standard editing" stroke={FK.FLASH} />
        <FNode x={780} y={240} w={220} h={60} label="Mark the output" sub="machine-readable, every system" stroke={FK.AMBER} />

        <EdgeLabel x={184} y={170} text="into" />
        <EdgeLabel x={415} y={78} text="faithful" />
        <EdgeLabel x={415} y={292} text="new text" />
        <EdgeLabel x={735} y={80} text="exempt" />
        <EdgeLabel x={735} y={260} text="applies" />
        {amberTag(586, 184, 'translation drifts', 'start')}

        <text x={20} y={342} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)">PUBLIC-INTEREST TEXT HAS ITS OWN VISIBLE LABEL RULE: ARTICLE 50(4)</text>

        <Dot path="eg-e1" dur={1.2} begin={0} />
        <Dot path="eg-up" dur={1.4} begin={0.9} />
        <Dot path="eg-ok" dur={1.2} begin={2} />
        <Dot path="eg-down" dur={1.4} begin={1.4} color={FK.AMBER} />
        <Dot path="eg-mark" dur={1.2} begin={2.5} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** Two questions sort an AI system under the EU AI Act: does it touch an
 *  Annex III area, and did you build, rebrand or repurpose it. Two no's is
 *  a checklist, one yes is the deployer list, two yeses is provider work. */
export function ConsultantOrChecklist() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="Two questions sort almost every company under the EU AI Act. If the system touches no Annex III area, a checklist covers it. If it does and you only use it, you add the Article 26 deployer list. If you built, rebranded or repurposed it, you are treated as its provider, and that is where outside help earns its fee."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1040 315" role="img" aria-label="A left to right sort. An AI system you use reaches the first question: does it touch an Annex III area such as hiring, credit or insurance? If no, the path drops to the green end node: a checklist covering literacy, disclosure and banned uses. If yes, it reaches the second question: did you build, rebrand or repurpose it, the Article 25 test? If no, the path drops to high-risk deployer, with the Article 26 list and one review. If yes, it ends in amber: treated as provider, where outside help earns its fee. The same answer applies when a rights assessment is due. Annex III duties apply from 2 December 2027." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="cc-arrow" />

        <path id="cc-e1" d="M 185 65 L 253 65" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#cc-arrow)" />
        <path id="cc-e2" d="M 445 65 L 523 65" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#cc-arrow)" />
        <path id="cc-e3" d="M 755 65 L 833 65" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#cc-arrow)" />
        <path id="cc-n1" d="M 350 92 L 350 208" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#cc-arrow)" />
        <path id="cc-n2" d="M 640 92 L 640 208" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#cc-arrow)" />

        <FNode x={15} y={38} w={170} h={54} label="An AI system you use" sub="bought or built" />
        <FNode x={255} y={38} w={190} h={54} label="Annex III area?" sub="hiring, credit, insurance" />
        <FNode x={525} y={38} w={230} h={54} label="Built, rebranded, repurposed?" sub="the Article 25 test" />
        <FNode x={835} y={38} w={190} h={54} label="Treated as provider" sub="outside help earns its fee" stroke={FK.AMBER} />
        <EdgeLabel x={219} y={45} text="sort" />
        <EdgeLabel x={484} y={45} text="yes" />
        <EdgeLabel x={794} y={45} text="yes" />
        <EdgeLabel x={368} y={154} text="no" />
        <EdgeLabel x={658} y={154} text="no" />

        <FNode x={240} y={210} w={220} h={54} label="A checklist" sub="literacy, disclosure, banned uses" stroke={FK.FLASH} />
        <FNode x={525} y={210} w={230} h={54} label="High-risk deployer" sub="Article 26 list, one review" />

        {drop(930, 92, 140)}
        {amberTag(930, 146, 'rights assessment due: same')}

        <text x={15} y={300} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)">ANNEX III DUTIES APPLY FROM 2 DECEMBER 2027</text>

        <Dot path="cc-e1" dur={1.1} begin={0} />
        <Dot path="cc-n1" dur={1.4} begin={1.1} />
        <Dot path="cc-e2" dur={1.1} begin={1.1} />
        <Dot path="cc-n2" dur={1.4} begin={2.2} />
        <Dot path="cc-e3" dur={1.1} begin={2.2} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** Four questions that keep arriving whether or not Article 30 obliges a
 *  record: each one is answered by looking up the same data map. Without the
 *  map, every question starts from zero. */
export function RecordStillAnswers() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const asks = [
    { y: 34, label: 'Access request', sub: 'one month to answer' },
    { y: 96, label: 'Data breach', sub: '72 hours to notify' },
    { y: 158, label: 'Is this high risk?', sub: 'the new exemption test' },
    { y: 220, label: 'New AI tool', sub: 'what may it read?' },
  ]
  const w = 220
  const h = 44
  const mapX = 410
  const mapY = 119
  const mapH = 60
  const mid = mapY + mapH / 2
  return (
    <FlowPanel
      caption="The duty to keep a record may go for organisations under 1,000 staff, but the four questions on the left keep arriving. Each one is answered by looking up the same map of what data you hold, why, where and for how long. Without the map, every question starts from zero."
      minWidth={780}
    >
      <svg ref={ref} viewBox="0 0 1020 290" role="img" aria-label="Four questions on the left: an access request with one month to answer, a data breach with 72 hours to notify, whether a processing activity is high risk, and what a new AI tool may read. All four lead into one node, your data map, which leads to an answer in time. A warning under the map says that without it every question starts from zero." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="rs-arrow" />
        <text x={10} y={18} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)">THE QUESTIONS THAT STAY</text>
        <text x={mapX + w / 2} y={mapY - 14} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">RECORD OR INVENTORY</text>

        {asks.map((a, i) => (
          <path key={i} id={`rs-q${i}`} d={`M ${10 + w} ${a.y + h / 2} C ${330} ${a.y + h / 2}, ${320} ${mid}, ${mapX - 2} ${mid}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#rs-arrow)" />
        ))}
        <path id="rs-out" d={`M ${mapX + w} ${mid} L ${788} ${mid}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#rs-arrow)" />
        <EdgeLabel x={mapX + w + 80} y={mid - 8} text="looked up" />

        {asks.map((a) => (
          <FNode key={a.label} x={10} y={a.y} w={w} h={h} label={a.label} sub={a.sub} />
        ))}
        <FNode x={mapX} y={mapY} w={w} h={mapH} label="Your data map" sub="what, why, where, who, how long" />
        <FNode x={790} y={mapY} w={w} h={mapH} label="An answer in time" sub="from one sheet" stroke={FK.FLASH} />

        {drop(mapX + w / 2, mapY + mapH, 214)}
        {amberTag(mapX + w / 2, 218, 'no map: start from zero')}

        <Dot path="rs-q0" dur={1.6} begin={0} />
        <Dot path="rs-q1" dur={1.6} begin={0.4} />
        <Dot path="rs-q2" dur={1.6} begin={0.8} />
        <Dot path="rs-q3" dur={1.6} begin={1.2} />
        <Dot path="rs-out" dur={1.4} begin={1.6} />
      </svg>
    </FlowPanel>
  )
}

/** Day-rate work costs nothing when unused and climbs with every day bought;
 *  an employee costs the same whether the week is full or empty. The two
 *  lines cross at about ten days a month with the post's public figures. */
export function RentOrHireCrossover() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const ticks = [4, 8, 12, 16, 20]
  const px = (d: number) => 90 + d * 40
  return (
    <FlowPanel
      caption="A day rate starts at zero and climbs with every day you buy. An employee costs the same whether the week is full or empty. With a €864 day rate and an employee at about €9,000 a month all in, the lines cross at about ten days a month: below that, rent by the day, above it and steady, hire."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1020 364" role="img" aria-label="A cost chart with days of work needed per month along the bottom, from 0 to 20, and monthly cost up the side. A flat line shows an employee at about 9,000 euros a month however many days are needed. A rising line shows day-rate work at 864 euros a day, starting at zero and reaching about 17,000 euros at 20 days. The lines cross at about 10 days a month, marked in amber. Below the chart, the range left of the crossover is labelled rent by the day, consultant if the work ends and fractional if it stays, and the range right of it is labelled hire." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <text x={20} y={26} fontSize={11} letterSpacing={2} fill={FK.SUB} fontFamily="var(--font-mono)">MONTHLY COST, BY DAYS OF WORK YOU NEED</text>

        {/* axes */}
        <line x1={90} y1={270} x2={890} y2={270} stroke={FK.EDGE} strokeWidth={1.5} />
        <line x1={90} y1={50} x2={90} y2={270} stroke={FK.EDGE} strokeWidth={1.5} />
        {ticks.map((d) => (
          <g key={d}>
            <line x1={px(d)} y1={270} x2={px(d)} y2={276} stroke={FK.EDGE} strokeWidth={1.5} />
            <text x={px(d)} y={290} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">{d}</text>
          </g>
        ))}
        <text x={906} y={274} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)">DAYS A MONTH</text>
        <text x={80} y={274} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="end">€0</text>
        <text x={80} y={166} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="end">€9K</text>
        <text x={80} y={67} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="end">€17K</text>

        {/* employee: flat whatever the week holds */}
        <path id="rh-hire" d="M 90 162 L 890 162" fill="none" stroke={FK.SUB} strokeWidth={1.5} />
        <text x={102} y={150} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)">EMPLOYEE, ALL IN: ABOUT €9,000 A MONTH</text>

        {/* day rate: zero when unused, climbs per day bought */}
        <path id="rh-rate" d="M 90 270 L 890 62.6" fill="none" stroke={FK.TEXT} strokeWidth={1.5} />
        <text x={760} y={70} fontSize={10.5} letterSpacing={0.8} fill={FK.TEXT} fontFamily="var(--font-mono)" textAnchor="end">DAY RATE: €864 A DAY</text>

        {/* crossover */}
        {drop(506, 170, 270)}
        <rect x={501} y={157} width={10} height={10} transform="rotate(45 506 162)" fill={FK.AMBER} />
        <text x={522} y={186} fontSize={10.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)">CROSSOVER: ABOUT 10 DAYS A MONTH</text>

        {/* the two ranges */}
        <FNode x={90} y={304} w={406} h={48} label="Rent by the day" sub="consultant if the work ends, fractional if it stays" />
        <FNode x={516} y={304} w={374} h={48} label="Hire" sub="steady work that fills most of the week" />

        <Dot path="rh-rate" dur={4} begin={0.2} />
        <Dot path="rh-hire" dur={4} begin={0.2} color={FK.SUB} />
      </svg>
    </FlowPanel>
  )
}

/** Legitimate interest as three gates in a row, each with its own way to fail. */
export function LegitimateInterestGates() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="Legitimate interest is three gates in a row, and a data use has to clear all of them. A vague purpose stops at the first. A use that works with less data goes back to be trimmed at the second. A use people would not expect fails the third, and then you ask for consent or drop it. Clearing all three is not the end: anyone can still object."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1040 315" role="img" aria-label="A left to right run of three gates. One data use with one purpose reaches gate one: is there a real interest, meaning lawful, specific and present? If no, the path drops in amber to no basis here, because the purpose is vague or speculative. If yes, it reaches gate two: is the processing necessary, meaning no gentler way works? If no, it drops to trim it first, with less data and fewer people. If yes, it reaches gate three: does your interest outweigh their rights and their surprise? If no, it drops to ask consent or drop it. If yes, it ends in the green node: the basis holds, and objection stays open. A note at the bottom says tracking cookies need ePrivacy consent first and this test does not replace it." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="lg-arrow" />

        <path id="lg-e0" d="M 175 65 L 223 65" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#lg-arrow)" />
        <path id="lg-e1" d="M 395 65 L 443 65" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#lg-arrow)" />
        <path id="lg-e2" d="M 615 65 L 663 65" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#lg-arrow)" />
        <path id="lg-e3" d="M 835 65 L 883 65" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#lg-arrow)" />
        <path id="lg-n1" d="M 310 92 L 310 208" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#lg-arrow)" />
        <path id="lg-n2" d="M 530 92 L 530 208" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#lg-arrow)" />
        <path id="lg-n3" d="M 750 92 L 750 208" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#lg-arrow)" />

        <FNode x={15} y={38} w={160} h={54} label="One data use" sub="one purpose" />
        <FNode x={225} y={38} w={170} h={54} label="1. A real interest?" sub="lawful, specific, present" />
        <FNode x={445} y={38} w={170} h={54} label="2. Necessary?" sub="no gentler way works" />
        <FNode x={665} y={38} w={170} h={54} label="3. Does it outweigh?" sub="their rights, their surprise" />
        <FNode x={885} y={38} w={140} h={54} label="The basis holds" sub="objection stays open" stroke={FK.FLASH} />
        <EdgeLabel x={199} y={45} text="test" />
        <EdgeLabel x={419} y={45} text="yes" />
        <EdgeLabel x={639} y={45} text="yes" />
        <EdgeLabel x={859} y={45} text="yes" />
        <EdgeLabel x={328} y={154} text="no" />
        <EdgeLabel x={548} y={154} text="no" />
        <EdgeLabel x={768} y={154} text="no" />

        <FNode x={215} y={210} w={190} h={54} label="No basis here" sub="vague or speculative purpose" stroke={FK.AMBER} />
        <FNode x={435} y={210} w={190} h={54} label="Trim it first" sub="less data, fewer people" stroke={FK.AMBER} />
        <FNode x={655} y={210} w={190} h={54} label="Ask consent, or drop it" sub="people would not expect it" stroke={FK.AMBER} />

        <text x={15} y={300} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)">TRACKING COOKIES NEED EPRIVACY CONSENT FIRST. THIS TEST DOES NOT REPLACE IT.</text>

        <Dot path="lg-e0" dur={1} begin={0} />
        <Dot path="lg-e1" dur={1} begin={1} />
        <Dot path="lg-e2" dur={1} begin={2} />
        <Dot path="lg-e3" dur={1} begin={3} />
        <Dot path="lg-n1" dur={1.6} begin={1} color={FK.AMBER} />
        <Dot path="lg-n2" dur={1.6} begin={2} color={FK.AMBER} />
        <Dot path="lg-n3" dur={1.6} begin={3} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** Numbered probe marker for the layer check: outlined, so it does not read as a fault. */
const probeMark = (cx: number, cy: number, n: number) => (
  <g>
    <circle cx={cx} cy={cy} r={9} fill={FK.NAVY} stroke={FK.SUB} strokeWidth={1.2} />
    <text x={cx} y={cy + 3.5} fontSize={9.5} fontWeight={700} fill={FK.TEXT} fontFamily="var(--font-mono)" textAnchor="middle">{n}</text>
  </g>
)

/** Five probes into a medallion flow: where each 3 minute check looks and what a pass is. */
export function LayerCheckProbes() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const probe = (x: number, n: number, tool: string, pass: string) => (
    <g>
      {probeMark(x, 198, n)}
      <text x={x} y={226} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">{tool.toUpperCase()}</text>
      <text x={x} y={244} fontSize={11.5} fill={FK.TEXT} fontFamily="var(--font-body)" textAnchor="middle">{pass}</text>
    </g>
  )
  return (
    <FlowPanel
      caption="Five checks, each aimed at one spot in the flow. Three look inside a layer: is bronze append-only, does silver hold one row per key, does a metric have one home in gold. One looks for the shortcut that skips a layer, drawn in amber. One looks at the files the dashboard actually reads. Each takes about three minutes and ends in a pass or a fail."
      minWidth={860}
    >
      <svg ref={ref} viewBox="0 0 1020 262" role="img" aria-label="Data flows left to right from Bronze to Silver to Gold to a dashboard. Five numbered probes mark where each check looks. Probe 1, under Bronze, uses describe history and passes when the table shows appends only. Probe 2, under Silver, groups by the key and passes with one row per customer. Probe 3, under Gold, queries the information schema and passes when revenue has one home. Probe 4 sits on an amber dashed shortcut that runs from Bronze straight to Gold, over Silver: the lineage graph passes when no arrow skips a layer. Probe 5, on the path from Gold to the dashboard, uses describe detail and passes when the table is not a heap of tiny files. Four or five passes means the layers are real." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="lc-arrow" />

        <path id="lc-e0" d="M 190 136 L 268 136" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#lc-arrow)" />
        <path id="lc-e1" d="M 430 136 L 508 136" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#lc-arrow)" />
        <path id="lc-e2" d="M 670 136 L 828 136" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#lc-arrow)" />
        <path id="lc-skip" d="M 110 110 C 110 44, 590 44, 590 108" fill="none" stroke={FK.AMBER} strokeWidth={1.5} strokeDasharray="5 5" markerEnd="url(#lc-arrow)" />
        <EdgeLabel x={229} y={126} text="conform" />
        <EdgeLabel x={469} y={126} text="model" />
        <EdgeLabel x={720} y={126} text="reads" />

        {drop(110, 162, 189)}
        {drop(350, 162, 189)}
        {drop(590, 162, 189)}
        {drop(770, 136, 189)}

        <FNode x={30} y={110} w={160} h={52} label="Bronze" sub="raw, as it arrived" chip="#C9884A" />
        <FNode x={270} y={110} w={160} h={52} label="Silver" sub="one version of each thing" chip="#AFB9C8" />
        <FNode x={510} y={110} w={160} h={52} label="Gold" sub="business-ready" chip="#E8B437" />
        <FNode x={830} y={110} w={170} h={52} label="Dashboard" sub="one number, one source" stroke={FK.FLASH} />

        <text x={350} y={20} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">LINEAGE GRAPH</text>
        <text x={350} y={38} fontSize={11.5} fill={FK.TEXT} fontFamily="var(--font-body)" textAnchor="middle">no arrow skips a layer</text>
        {probeMark(350, 60, 4)}
        <text x={610} y={72} fontSize={10.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)">THE SHORTCUT</text>

        {probe(110, 1, 'describe history', 'appends only, no edits')}
        {probe(350, 2, 'group by the key', 'one row per customer')}
        {probe(590, 3, 'information_schema', 'one home for revenue')}
        {probe(770, 5, 'describe detail', 'no heap of tiny files')}

        <text x={915} y={226} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">THE TALLY</text>
        <text x={915} y={244} fontSize={11.5} fill={FK.TEXT} fontFamily="var(--font-body)" textAnchor="middle">4 or 5 passes: real layers</text>

        <Dot path="lc-e0" dur={1.4} begin={0.2} />
        <Dot path="lc-e1" dur={1.4} begin={0.9} />
        <Dot path="lc-e2" dur={1.8} begin={1.6} />
        <Dot path="lc-skip" dur={2.6} begin={0.6} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** A GDPR processor seal attaches to one named service for three years.
 *  Other services of the same vendor, transfers outside the EU and the
 *  customer's own duty to check all sit outside the dashed line. */
export function ProcessorSealScope() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const y = 96
  const h = 60
  const mid = y + h / 2
  const bY = 222
  const bH = 48
  return (
    <FlowPanel
      caption="The seal attaches to one named service, for at most three years. Data you send to that service is handled under criteria an independent body has checked, and the law makes the vendor pass the same terms down to its sub-processors. Everything outside the dashed line stays unproven: the vendor's other services, transfers outside the EU, and your own duty to check."
      minWidth={780}
    >
      <svg ref={ref} viewBox="0 0 1020 300" role="img" aria-label="You, the controller, send data to a vendor. One path leads to vendor service A, which sits inside a dashed green boundary labelled seal covers one service for three years, and continues to a sub-processor bound by the same terms. A second path leads to vendor service B from the same vendor, which is outside the boundary and not certified. Warnings mark what the seal does not cover: your own duty to check, and transfers outside the EU, which need a separate tool." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="ps-arrow" />
        <rect x={330} y={y - 22} width={260} height={h + 44} rx={10} fill="none" stroke={FK.FLASH} strokeWidth={1.2} strokeDasharray="5 5" />
        <text x={460} y={y - 34} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">SEAL COVERS: ONE SERVICE, 3 YEARS</text>

        <path id="ps-a" d={`M 210 ${mid} L 348 ${mid}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ps-arrow)" />
        <EdgeLabel x={270} y={mid - 8} text="your data" />
        <path id="ps-sub" d={`M 570 ${mid} L 788 ${mid}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ps-arrow)" />
        <EdgeLabel x={690} y={mid - 8} text="passed down" />
        <path id="ps-b" d={`M 210 ${mid + 14} C 290 ${mid + 14}, 270 ${bY + bH / 2}, 348 ${bY + bH / 2}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ps-arrow)" />

        <FNode x={10} y={y} w={200} h={h} label="You, the controller" sub="your customers' data" />
        <FNode x={350} y={y} w={220} h={h} label="Vendor service A" sub="named on the certificate" stroke={FK.FLASH} />
        <FNode x={790} y={y} w={220} h={h} label="Sub-processor" sub="bound by the same terms" />
        <FNode x={350} y={bY} w={220} h={bH} label="Vendor service B" sub="same vendor, not certified" stroke={FK.AMBER} />

        {drop(110, y + h, 204)}
        {amberTag(110, 208, 'still yours to check')}
        {drop(900, y + h, 204)}
        {amberTag(900, 208, 'non-EU transfer: other tool')}

        <Dot path="ps-a" dur={1.4} begin={0} />
        <Dot path="ps-sub" dur={1.6} begin={1.4} />
        <Dot path="ps-b" dur={1.8} begin={0.6} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** Post: "Can your team use ChatGPT with customer data?" One prompt with customer
 *  data, three doors, three very different contract positions. */
export function ChatgptDoors() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  return (
    <FlowPanel
      caption="The same prompt, three doors. A personal account has no data processing agreement and may train on the chat. A Business workspace has the agreement and no training by default, but any region choice covers storage only and OpenAI keeps a temporary copy in the US. An API project set to Europe adds in-region handling with zero retention, once OpenAI approves you for it."
      minWidth={780}
    >
      <svg ref={ref} viewBox="0 0 940 340" role="img" aria-label="A prompt containing customer data can go through three doors. Personal account: no data processing agreement, training on by default, so you have handed personal data to a third party. Business workspace: agreement available and no training by default, but any storage region choice covers storage only and a temporary copy of prompts and responses is kept in the United States. API project set to Europe: agreement, in-region handling and zero data retention, once OpenAI has approved you for it." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="cd-arrow" />

        <FNode x={15} y={116} w={190} h={54} label="Prompt with" sub="customer data" />

        {/* top door: personal account */}
        <path id="cd-a" d="M 205 143 C 225 100, 230 60, 255 54" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#cd-arrow)" />
        <path id="cd-a2" d="M 455 54 L 503 54" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#cd-arrow)" />
        <FNode x={257} y={30} w={198} h={48} label="Personal account" sub="Free, Plus, Pro" stroke={FK.AMBER} />
        <FNode x={505} y={30} w={350} h={48} label="No DPA, training on by default" sub="you handed data to a third party" stroke={FK.AMBER} />

        {/* middle door: business workspace */}
        <path id="cd-b" d="M 205 143 L 253 143" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#cd-arrow)" />
        <path id="cd-b2" d="M 455 143 L 503 143" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#cd-arrow)" />
        <FNode x={257} y={119} w={198} h={48} label="Business workspace" sub="chat interface" />
        <FNode x={505} y={119} w={350} h={48} label="DPA, no training by default" sub="any region choice is storage only, US copy kept" />

        {/* bottom door: API with EU project */}
        <path id="cd-c" d="M 205 143 C 225 190, 230 245, 255 252" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#cd-arrow)" />
        <path id="cd-c2" d="M 455 252 L 503 252" fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#cd-arrow)" />
        <FNode x={257} y={228} w={198} h={48} label="API, Europe project" sub="you build the product" stroke={FK.FLASH} />
        <FNode x={505} y={228} w={350} h={48} label="DPA, in-region, zero retention" sub="once OpenAI approves you for it" stroke={FK.FLASH} />

        <Dot path="cd-a" dur={1.6} begin={0} color={FK.AMBER} />
        <Dot path="cd-a2" dur={1.4} begin={1.6} color={FK.AMBER} />
        <Dot path="cd-b" dur={1.0} begin={0.3} />
        <Dot path="cd-b2" dur={1.4} begin={1.3} />
        <Dot path="cd-c" dur={1.6} begin={0} />
        <Dot path="cd-c2" dur={1.4} begin={1.6} />
      </svg>
    </FlowPanel>
  )
}

/** A prompt to Gemini on Vertex AI passes three settings you own before it is EU-resident and unretained. */
export function VertexGdprGates() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const gates = [
    { x: 205, label: 'Endpoint', sub: 'choose the EU one', flag: 'global: any location' },
    { x: 415, label: 'Retention', sub: 'cache off, contract checked', flag: 'cache and abuse logs' },
    { x: 625, label: 'Grounding', sub: 'no Google Search grounding', flag: 'search logs: 3 days' },
  ]
  const w = 170
  const y = 40
  const mid = y + 27
  return (
    <FlowPanel
      caption="A signed agreement is only the start. A prompt to Gemini on Vertex AI passes three settings that are yours to get right: which endpoint it hits, what gets retained, and whether it touches Search grounding. Miss one and the prompt is processed or kept somewhere you did not plan for."
      minWidth={780}
    >
      <svg ref={ref} viewBox="0 0 1020 190" role="img" aria-label="A prompt travels left to right through three gates: endpoint, retention and grounding. Under each gate an amber tag names what goes wrong: a global endpoint can process in any location, the cache and abuse logs can keep prompts, and Google Search grounding stores search logs for up to three days. The prompt ends at a green node: processed in the EU, nothing kept." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="vg-arrow" />
        <path id="vg-e0" d={`M 150 ${mid} L ${gates[0].x - 3} ${mid}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#vg-arrow)" />
        {gates.slice(0, -1).map((g, i) => (
          <path key={i} id={`vg-e${i + 1}`} d={`M ${g.x + w} ${mid} L ${gates[i + 1].x - 3} ${mid}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#vg-arrow)" />
        ))}
        <path id="vg-e3" d={`M ${gates[2].x + w} ${mid} L 827 ${mid}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#vg-arrow)" />
        <FNode x={20} y={y} w={130} h={54} label="Your prompt" sub="with personal data" />
        {gates.map((g) => (
          <g key={g.label}>
            <FNode x={g.x} y={y} w={w} h={54} label={g.label} sub={g.sub} />
            {drop(g.x + w / 2, y + 54, y + 90)}
            {amberTag(g.x + w / 2, y + 94, g.flag)}
          </g>
        ))}
        <FNode x={830} y={y} w={170} h={54} label="EU-processed, not kept" sub="the goal" stroke={FK.FLASH} />
        <EdgeLabel x={178} y={y + 10} text="sent" />
        <Dot path="vg-e0" dur={1.2} begin={0} />
        <Dot path="vg-e1" dur={1.2} begin={1} />
        <Dot path="vg-e2" dur={1.2} begin={2} />
        <Dot path="vg-e3" dur={1.2} begin={3} />
      </svg>
    </FlowPanel>
  )
}

/** Moving a BigQuery dataset by replication: the data travels the top lane
 *  under one name (replicate, promote, drop the old replica). Everything
 *  pinned to the old location stays behind and reaches the new location only
 *  by hand. */
export function DatasetMoveSwitch() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const pinned = [
    { x: 15, label: 'Scheduled queries', sub: 'bound to the old location' },
    { x: 222, label: 'Slot reservations', sub: 'bought per region' },
    { x: 429, label: 'External table buckets', sub: 'must sit next to the data' },
    { x: 636, label: 'Policy tags', sub: 'not replicated' },
  ]
  return (
    <FlowPanel
      caption="The data moves in three steps under one dataset name: add a replica in the EU, promote it to primary, drop the old US replica. Writes fail while the switch runs, which is a few seconds if the replica has caught up. Scheduled queries, slot reservations, buckets behind external tables and policy tags do not follow the switch. They stay pinned to the old location until someone recreates them in the new one."
      minWidth={880}
    >
      <svg ref={ref} viewBox="0 0 1020 285" role="img" aria-label="Top lane, one dataset name from start to finish: a dataset in the US as writable primary is replicated to a read-only replica in the EU, the replica is promoted so the EU becomes the primary under the same name, and the US replica is dropped, leaving the dataset in the EU. An amber flag on the promote step says writes fail during the switch. Bottom lane in amber, pinned to the old location: scheduled queries, slot reservations, external table buckets and policy tags. One amber arrow leads from them to the EU dataset, labelled by hand." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="dm-arrow" />

        {/* top lane: what the three statements move */}
        <text x={15} y={18} fontSize={11} letterSpacing={1.6} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="start">ONE DATASET NAME, START TO FINISH</text>
        <path id="dm-a" d="M 205 75 L 273 75" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#dm-arrow)" />
        <path id="dm-b" d="M 475 75 L 543 75" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#dm-arrow)" />
        <path id="dm-c" d="M 745 75 L 813 75" fill="none" stroke={FK.FLASH} strokeWidth={1.5} markerEnd="url(#dm-arrow)" />
        <FNode x={15} y={48} w={190} h={54} label="Dataset in the US" sub="primary, writable" />
        <FNode x={275} y={48} w={200} h={54} label="Replica in the EU" sub="read-only, catching up" />
        <FNode x={545} y={48} w={200} h={54} label="EU becomes primary" sub="same name, writes resume" />
        <FNode x={815} y={48} w={190} h={54} label="Dataset in the EU" sub="old replica dropped" stroke={FK.FLASH} />
        <EdgeLabel x={239} y={40} text="replicate" />
        <EdgeLabel x={509} y={40} text="promote" />
        <EdgeLabel x={779} y={40} text="drop us" />
        {drop(509, 80, 118)}
        {amberTag(509, 126, 'writes fail mid-switch')}

        {/* bottom lane: what stays pinned to the old location */}
        <line x1={15} y1={166} x2={1005} y2={166} stroke={FK.NODE_STROKE} strokeWidth={1.2} strokeDasharray="3 4" />
        <text x={15} y={194} fontSize={11} letterSpacing={1.6} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor="start">PINNED TO THE OLD LOCATION</text>
        {pinned.map((p) => (
          <FNode key={p.label} x={p.x} y={210} w={195} h={52} label={p.label} sub={p.sub} stroke={FK.AMBER} />
        ))}
        <path id="dm-d" d="M 831 236 C 910 236, 910 170, 910 104" fill="none" stroke={FK.AMBER} strokeWidth={1.5} markerEnd="url(#dm-arrow)" />
        <text x={924} y={214} fontSize={9.5} letterSpacing={0.8} fill={FK.AMBER} fontFamily="var(--font-mono)" textAnchor="start">BY HAND</text>

        <Dot path="dm-a" dur={1.2} begin={0} />
        <Dot path="dm-b" dur={1.2} begin={1.2} />
        <Dot path="dm-c" dur={1.2} begin={2.4} />
        <Dot path="dm-d" dur={2.2} begin={3.4} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}

/** 2027 as one axis: five dated EU rules, each dropping onto whoever has to
 *  act. Three land on vendors or regulators, two can land on the reader. */
export function YearAheadLandings() {
  const ref = useRef<SVGSVGElement>(null)
  useFlowPause(ref)
  const x0 = 30
  const span = 960
  const axisY = 58
  const nodeY = 112
  const w = 188
  const h = 52
  const stops = [
    { day: 11, date: '12 Jan', x: 10, label: 'Switching fees end', sub: "your cloud vendor's job", yours: '' },
    { day: 91, date: '2 Apr', x: 213, label: 'GDPR cases get clocks', sub: "the regulators' job", yours: '' },
    { day: 213, date: '2 Aug', x: 416, label: 'Older AI models comply', sub: "the model maker's job", yours: '' },
    { day: 254, date: '12 Sep', x: 619, label: 'Old data contracts in scope', sub: 'both sides of the contract', yours: 'check old contracts' },
    { day: 335, date: '2 Dec', x: 822, label: 'High-risk AI rules apply', sub: 'providers and deployers', yours: 'yours, if annex iii' },
  ].map((s) => ({ ...s, mx: Math.round(x0 + (span * s.day) / 365), cx: s.x + w / 2 }))
  return (
    <FlowPanel
      caption="Five EU data and AI dates in 2027, placed where they fall in the year. Three of them are work for your vendors or for the regulators and ask nothing of you. Two can land on your own desk: the Data Act's unfair-terms rules reaching older contracts in September, and the high-risk AI rules in December if you work in an Annex III area."
      minWidth={900}
    >
      <svg ref={ref} viewBox="0 0 1020 232" role="img" aria-label="A horizontal axis for the year 2027 with five dates marked: 12 January, 2 April, 2 August, 12 September and 2 December. Each date drops to a box naming the rule and who has to act. Switching fees ending is the cloud vendor's job, GDPR case deadlines are the regulators' job, and older AI models complying is the model maker's job; all three are tagged nothing to file. Old data contracts coming into scope is tagged check old contracts, and the high-risk AI rules are tagged yours, if Annex III." style={{ width: '100%', height: 'auto', display: 'block' }}>
        <ArrowDefs id="ya-arrow" />
        <text x={10} y={16} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)">2027, JANUARY TO DECEMBER</text>
        <path id="ya-axis" d={`M ${x0} ${axisY} L ${x0 + span} ${axisY}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ya-arrow)" />
        {Array.from({ length: 12 }, (_, m) => (
          <line key={m} x1={x0 + (span * m) / 12} y1={axisY - 4} x2={x0 + (span * m) / 12} y2={axisY + 4} stroke={FK.NODE_STROKE} strokeWidth={1.2} />
        ))}

        {stops.map((s, i) => (
          <g key={s.date}>
            <text x={s.mx} y={40} fontSize={10.5} letterSpacing={0.8} fill={s.yours ? FK.AMBER : FK.TEXT} fontFamily="var(--font-mono)" textAnchor="middle">{s.date.toUpperCase()}</text>
            <path id={`ya-d${i}`} d={`M ${s.mx} ${axisY + 5} C ${s.mx} ${axisY + 34}, ${s.cx} ${nodeY - 34}, ${s.cx} ${nodeY - 2}`} fill="none" stroke={FK.EDGE} strokeWidth={1.5} markerEnd="url(#ya-arrow)" />
            <circle cx={s.mx} cy={axisY} r={4.5} fill={FK.NAVY} stroke={s.yours ? FK.AMBER : FK.SUB} strokeWidth={1.5} />
            <FNode x={s.x} y={nodeY} w={w} h={h} label={s.label} sub={s.sub} stroke={s.yours ? FK.AMBER : FK.NODE_STROKE} />
            {drop(s.cx, nodeY + h, nodeY + h + 22)}
            {s.yours
              ? amberTag(s.cx, nodeY + h + 26, s.yours)
              : <text x={s.cx} y={nodeY + h + 42} fontSize={10.5} letterSpacing={0.8} fill={FK.SUB} fontFamily="var(--font-mono)" textAnchor="middle">NOTHING TO FILE</text>}
          </g>
        ))}

        <Dot path="ya-axis" dur={7} begin={0} />
        <Dot path="ya-d3" dur={1.6} begin={4.6} color={FK.AMBER} />
        <Dot path="ya-d4" dur={1.6} begin={6.1} color={FK.AMBER} />
      </svg>
    </FlowPanel>
  )
}
