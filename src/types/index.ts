export interface PayloadOption {
  id: string;
  name: string;
  description: string;
  impact: string;
  payload: Record<string, unknown>;
}

export interface PollutionMarker {
  key: string;
  value: unknown;
}

export interface RuntimeImpact {
  adminBypass: boolean;
  adminMessage: string;
  debugMode: string;
  cacheBypass: boolean;
  cacheTtl: number;
}

export interface SimulationResult {
  success: boolean;
  mode: 'vulnerable' | 'secure';
  mergedConfig: Record<string, unknown>;
  pollution: Record<string, unknown>;
  runtimeImpact: RuntimeImpact;
  diff: Array<{ path: string; oldValue: unknown; newValue: unknown }>;
  prototypeKeysDelta: string[];
  gadgets: string[];
  suspiciousKeys: string[];
  pollutedKeys: string[];
  timeline: Array<{ timestamp: number; event: string; details: string }>;
  error?: string;
}

export type TabType = 'sim' | 'edu' | 'code';

export interface AppState {
  tab: TabType;
  selectedPayloadId: string;
  inputJson: string;
  jsonError: string;
  vulnerableResult: SimulationResult | null;
  secureResult: SimulationResult | null;
  payloads: PayloadOption[];
}