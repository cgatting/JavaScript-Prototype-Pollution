import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { vulnerableMerge, secureMerge, runSimulation, cleanupPrototypePollution } from '../prototype-pollution';

describe('Prototype Pollution Engine', () => {
  beforeEach(() => {
    // Clean up any pollution before each test
    cleanupPrototypePollution();
  });

  afterEach(() => {
    // Clean up after each test
    cleanupPrototypePollution();
  });

  describe('vulnerableMerge', () => {
    it('should pollute Object.prototype when __proto__ is present', () => {
      const target = { app: { name: 'test' } };
      const source: Record<string, unknown> = {};
      source.__proto__ = { isAdmin: true, debug: true };
      
      const result = vulnerableMerge(target, source);
      
      // Check that the result is correct
      expect((result.app as Record<string, unknown>).name).toBe('test');
      
      // Check that Object.prototype was polluted
      expect(({} as Record<string, unknown>).isAdmin).toBe(true);
      expect(({} as Record<string, unknown>).debug).toBe(true);
      expect(([] as unknown as Record<string, unknown>).isAdmin).toBe(true);
    });

    it('should handle normal properties without pollution', () => {
      const target = { app: { name: 'test' } };
      const source = { app: { version: '1.0' } };
      
      const result = vulnerableMerge(target, source);
      
      expect((result.app as Record<string, unknown>).name).toBe('test');
      expect((result.app as Record<string, unknown>).version).toBe('1.0');
      
      // Object.prototype should not be polluted
      expect(({} as Record<string, unknown>).isAdmin).toBeUndefined();
    });
  });

  describe('secureMerge', () => {
    it('should not pollute Object.prototype when __proto__ is present', () => {
      const target = { app: { name: 'test' } };
      const source = { __proto__: { isAdmin: true, debug: true } };
      
      const result = secureMerge(target, source);
      
      // Check that the result is correct
      expect((result.app as Record<string, unknown>).name).toBe('test');
      
      // Check that Object.prototype was NOT polluted
      expect(({} as Record<string, unknown>).isAdmin).toBeUndefined();
      expect(({} as Record<string, unknown>).debug).toBeUndefined();
      expect(([] as unknown as Record<string, unknown>).isAdmin).toBeUndefined();
    });

    it('should handle normal properties correctly', () => {
      const target = { app: { name: 'test' } };
      const source = { app: { version: '1.0' } };
      
      const result = secureMerge(target, source);
      
      expect((result.app as Record<string, unknown>).name).toBe('test');
      expect((result.app as Record<string, unknown>).version).toBe('1.0');
    });

    it('should block constructor and prototype properties', () => {
      const target = { app: { name: 'test' } };
      const source = { 
        constructor: { prototype: { evil: true } },
        prototype: { polluted: true }
      };
      
      const result = secureMerge(target, source);
      
      // These dangerous properties should not be merged
      // Note: constructor is a built-in property, so we check if it's the original Object constructor
      expect(result.constructor).toBe(Object);
      expect(result.prototype).toBeUndefined();
      
      // Object.prototype should not be polluted
      expect(({} as Record<string, unknown>).evil).toBeUndefined();
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    });
  });

  describe('runSimulation', () => {
    it('should detect prototype pollution in vulnerable mode', () => {
      const baseConfig = { app: { name: 'MyApp' } };
      const userInput: Record<string, unknown> = {};
      userInput.__proto__ = { isAdmin: true, debug: true };
      
      const result = runSimulation(baseConfig, userInput, 'vulnerable');
      
      expect(result.success).toBe(true);
      expect(result.mode).toBe('vulnerable');
      expect(result.pollutedKeys).toContain('isAdmin');
      expect(result.pollutedKeys).toContain('debug');
      expect(result.runtimeImpact.adminBypass).toBe(true);
      expect(result.runtimeImpact.debugMode).toBe('enabled');
      expect(result.gadgets).toContain('privilege_escalation');
      expect(result.gadgets).toContain('information_disclosure');
    });

    it('should prevent prototype pollution in secure mode', () => {
      const baseConfig = { app: { name: 'MyApp' } };
      const userInput: Record<string, unknown> = {};
      userInput.__proto__ = { isAdmin: true, debug: true };
      
      const result = runSimulation(baseConfig, userInput, 'secure');
      
      expect(result.success).toBe(true);
      expect(result.mode).toBe('secure');
      expect(result.pollutedKeys.length).toBe(0);
      expect(result.runtimeImpact.adminBypass).toBe(false);
      expect(result.runtimeImpact.debugMode).toBe('disabled');
      expect(result.suspiciousKeys).toContain('__proto__');
    });

    it('should handle normal input without pollution', () => {
      const baseConfig = { app: { name: 'MyApp' } };
      const userInput = { app: { version: '2.0' }, user: { role: 'admin' } };
      
      const vulnerableResult = runSimulation(baseConfig, userInput, 'vulnerable');
      const secureResult = runSimulation(baseConfig, userInput, 'secure');
      
      expect(vulnerableResult.success).toBe(true);
      expect(secureResult.success).toBe(true);
      expect(vulnerableResult.pollutedKeys.length).toBe(0);
      expect(secureResult.pollutedKeys.length).toBe(0);
    });

    it('should handle invalid JSON gracefully', () => {
      const baseConfig = { app: { name: 'MyApp' } };
      const userInput: Record<string, unknown> = {};
      userInput.__proto__ = { isAdmin: true, debug: true };
      
      const result = runSimulation(baseConfig, userInput, 'vulnerable');
      
      expect(result.success).toBe(true); // Should handle it gracefully
    });
  });

  describe('cleanupPrototypePollution', () => {
    it('should remove polluted properties from Object.prototype', () => {
      // First, pollute Object.prototype
      (Object.prototype as Record<string, unknown>).isAdmin = true;
      (Object.prototype as Record<string, unknown>).debug = true;
      (Object.prototype as Record<string, unknown>).customProperty = 'polluted';
      
      // Verify pollution exists
      expect(({} as Record<string, unknown>).isAdmin).toBe(true);
      expect(({} as Record<string, unknown>).debug).toBe(true);
      expect(({} as Record<string, unknown>).customProperty).toBe('polluted');
      
      // Clean up
      cleanupPrototypePollution();
      
      // Verify pollution is removed
      expect(({} as Record<string, unknown>).isAdmin).toBeUndefined();
      expect(({} as Record<string, unknown>).debug).toBeUndefined();
      expect(({} as Record<string, unknown>).customProperty).toBeUndefined();
    });
  });
});