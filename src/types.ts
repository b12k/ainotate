interface AgentHarnessBreakdown {
  agentHarness: string;
  lines: number;
  percentageOfTotal: number;
}

// @ai codex:other
type AinotateErrorCode = 'FILESYSTEM_ERROR' | 'INTERNAL_ERROR' | 'INVALID_CONFIG' | 'INVALID_MARKERS';

interface AnalysisReport {
  byAgentHarness: Array<AgentHarnessBreakdown>;
  byModel: Array<ModelBreakdown>;
  byPair: Array<PairBreakdown>;
  files: FileCounts;
  lines: LineCounts;
  root: string;
  schemaVersion: 1;
}

interface Diagnostic {
  file: string;
  line?: number;
  message: string;
}

interface FileCounts {
  scanned: number;
  skippedBinary: number;
}

interface LineCounts {
  ai: number;
  aiPercentage: number;
  total: number;
  unattributed: number;
}

interface ModelBreakdown {
  lines: number;
  model: string;
  percentageOfTotal: number;
}

interface PairBreakdown {
  lines: number;
  pair: string;
  percentageOfTotal: number;
}
// @end-ai

export type {
  AgentHarnessBreakdown,
  AinotateErrorCode,
  AnalysisReport,
  Diagnostic,
  FileCounts,
  LineCounts,
  ModelBreakdown,
  PairBreakdown,
};
