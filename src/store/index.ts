import { create } from 'zustand';
import { AppState, TabType, SimulationResult } from '@/types';
import { DEFAULT_PAYLOADS } from '@/data/payloads';

interface AppStore extends AppState {
  setTab: (tab: TabType) => void;
  setSelectedPayloadId: (id: string) => void;
  setInputJson: (json: string) => void;
  setJsonError: (error: string) => void;
  setVulnerableResult: (result: SimulationResult | null) => void;
  setSecureResult: (result: SimulationResult | null) => void;
  resetResults: () => void;
}

export const useStore = create<AppStore>((set) => ({
  // Initial state
  tab: 'sim',
  selectedPayloadId: 'proto-admin',
  inputJson: JSON.stringify(DEFAULT_PAYLOADS[0].payload, null, 2),
  jsonError: '',
  vulnerableResult: null,
  secureResult: null,
  payloads: DEFAULT_PAYLOADS,

  // Actions
  setTab: (tab) => set({ tab }),
  setSelectedPayloadId: (selectedPayloadId) => set({ selectedPayloadId }),
  setInputJson: (inputJson) => set({ inputJson }),
  setJsonError: (jsonError) => set({ jsonError }),
  setVulnerableResult: (vulnerableResult) => set({ vulnerableResult }),
  setSecureResult: (secureResult) => set({ secureResult }),
  resetResults: () => set({ vulnerableResult: null, secureResult: null }),
}));