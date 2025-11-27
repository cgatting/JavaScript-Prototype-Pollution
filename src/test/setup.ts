import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock clipboard API for testing
Object.defineProperty(global.navigator, 'clipboard', {
  value: {
    writeText: vi.fn().mockResolvedValue(undefined),
    readText: vi.fn().mockResolvedValue(''),
    read: vi.fn().mockResolvedValue([]),
    write: vi.fn().mockResolvedValue(undefined),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  },
  writable: true,
  configurable: true,
});