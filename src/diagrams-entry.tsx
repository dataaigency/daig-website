import { renderToStaticMarkup } from 'react-dom/server'
import './i18n'
import FlowDiagram from './components/FlowDiagram'
import { LakehouseFlow, PipelinesFlow, AiDataFlow, GovernanceFlow } from './components/flows/ServiceFlows'
import AboutFlow from './components/flows/AboutFlow'
import WorkFlow from './components/flows/WorkFlow'
import ProblemChain from './components/flows/ProblemChain'
import { AuditStackMap, MedallionMistakesMap, SurfPipeline, WarehouseVsLakehouse, AiActTimeline, PowerBiLicensingCliff, RagSheetMusic, MarkingRunway, DataResidencyFork, AvalancheConfidenceFork, LlmMenuFork, PlatformMeteringFork, SharedFormFork, AgentIncidentFork, ChatgptDoors, TideTableVsKpi, LiteracyTrail, SimpleStackTripwires, WindWindowGates, PilotProductionGap, BigQueryLocationLock, EvalSetFork, FabricGdprSplit, SlotsBreakEvenGate, PseudonymKeyFork, TransformRunnerFork, CloudExitToll, QueryGuardrailGates, EditOrGenerateGate, ConsultantOrChecklist, RecordStillAnswers, RentOrHireCrossover, LegitimateInterestGates, LayerCheckProbes, ProcessorSealScope, PowerBiGdprHandoff, VertexGdprGates, DatasetMoveSwitch, YearAheadLandings } from './components/flows/blog/BlogFlows'

/** Server-render every flow diagram to markup so scripts/export-diagrams.mjs
 *  can extract standalone SVG files into assets/diagrams/. */
export function renderAll(): Record<string, string> {
  const items: Record<string, React.ReactElement> = {
    'medallion-flow': <FlowDiagram />,
    'problem-chain': <ProblemChain />,
    'service-lakehouse': <LakehouseFlow />,
    'service-dataops': <PipelinesFlow />,
    'service-mlops': <AiDataFlow />,
    'service-llmops': <GovernanceFlow />,
    'about-engagement': <AboutFlow />,
    'work-before-after': <WorkFlow />,
    'blogs/audit-stack-map': <AuditStackMap />,
    'blogs/medallion-five-mistakes': <MedallionMistakesMap />,
    'blogs/surf-pipeline': <SurfPipeline />,
    'blogs/warehouse-vs-lakehouse': <WarehouseVsLakehouse />,
    'blogs/ai-act-timeline': <AiActTimeline />,
    'blogs/power-bi-licensing-cliff': <PowerBiLicensingCliff />,
    'blogs/rag-sheet-music': <RagSheetMusic />,
    'blogs/marking-runway': <MarkingRunway />,
    'blogs/data-residency-fork': <DataResidencyFork />,
    'blogs/avalanche-confidence-fork': <AvalancheConfidenceFork />,
    'blogs/llm-menu-fork': <LlmMenuFork />,
    'blogs/platform-metering-fork': <PlatformMeteringFork />,
    'blogs/shared-form-fork': <SharedFormFork />,
    'blogs/agent-incident-fork': <AgentIncidentFork />,
    'blogs/chatgpt-doors': <ChatgptDoors />,
    'blogs/powerbi-gdpr-handoff': <PowerBiGdprHandoff />,
    'blogs/vertex-gdpr-gates': <VertexGdprGates />,
    'blogs/tide-table-vs-kpi': <TideTableVsKpi />,
    'blogs/literacy-trail': <LiteracyTrail />,
    'blogs/simple-stack-tripwires': <SimpleStackTripwires />,
    'blogs/wind-window-gates': <WindWindowGates />,
    'blogs/pilot-production-gap': <PilotProductionGap />,
    'blogs/bigquery-location-lock': <BigQueryLocationLock />,
    'blogs/eval-set-fork': <EvalSetFork />,
    'blogs/fabric-gdpr-split': <FabricGdprSplit />,
    'blogs/slots-break-even-gate': <SlotsBreakEvenGate />,
    'blogs/pseudonym-key-fork': <PseudonymKeyFork />,
    'blogs/transform-runner-fork': <TransformRunnerFork />,
    'blogs/cloud-exit-toll': <CloudExitToll />,
    'blogs/query-guardrail-gates': <QueryGuardrailGates />,
    'blogs/edit-or-generate-gate': <EditOrGenerateGate />,
    'blogs/consultant-or-checklist': <ConsultantOrChecklist />,
    'blogs/record-still-answers': <RecordStillAnswers />,
    'blogs/rent-or-hire-crossover': <RentOrHireCrossover />,
    'blogs/legitimate-interest-gates': <LegitimateInterestGates />,
    'blogs/layer-check-probes': <LayerCheckProbes />,
    'blogs/processor-seal-scope': <ProcessorSealScope />,
    'blogs/dataset-move-switch': <DatasetMoveSwitch />,
    'blogs/year-ahead-landings': <YearAheadLandings />,
  }
  return Object.fromEntries(Object.entries(items).map(([name, el]) => [name, renderToStaticMarkup(el)]))
}
