import { SimulationResult, RuntimeImpact } from '@/types';

// Utility to safely get Object.prototype properties before pollution
function getCleanPrototypeKeys(): string[] {
  return Object.getOwnPropertyNames(Object.prototype);
}

// Vulnerable merge implementation (demonstrates the vulnerability)
export function vulnerableMerge(target: Record<string, unknown>, source: Record<string, unknown>): Record<string, unknown> {
  const result = { ...target };
  
  const protoDescriptor = Object.getOwnPropertyDescriptor(source, '__proto__');
  if (protoDescriptor && typeof protoDescriptor.value === 'object' && protoDescriptor.value !== null) {
    Object.assign(Object.prototype, protoDescriptor.value as object);
  } else if ('__proto__' in source && typeof (source as Record<string, unknown>).__proto__ === 'object' && (source as Record<string, unknown>).__proto__ !== null) {
    Object.assign(Object.prototype, (source as Record<string, unknown>).__proto__ as object);
  }
  
  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      if (typeof source[key] === 'object' && source[key] !== null && !Array.isArray(source[key])) {
        result[key] = vulnerableMerge(
          (result[key] as Record<string, unknown>) || {},
          source[key] as Record<string, unknown>
        );
      } else {
        result[key] = source[key];
      }
    }
  }
  
  return result;
}

// Secure merge implementation (prevents prototype pollution)
export function secureMerge(target: Record<string, unknown>, source: Record<string, unknown>): Record<string, unknown> {
  const result = { ...target };
  
  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      // Block prototype pollution attempts
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        continue;
      }
      
      if (typeof source[key] === 'object' && source[key] !== null && !Array.isArray(source[key])) {
        result[key] = secureMerge(
          (result[key] as Record<string, unknown>) || {},
          source[key] as Record<string, unknown>
        );
      } else {
        result[key] = source[key];
      }
    }
  }
  
  return result;
}

// Simulate runtime impact of prototype pollution
function simulateRuntimeImpact(polluted: boolean): RuntimeImpact {
  if (polluted) {
    // Check if common prototype pollution gadgets work
    const testObj = {} as Record<string, unknown>;
    
    return {
      adminBypass: testObj.isAdmin === true,
      adminMessage: testObj.isAdmin === true ? 'Admin access granted via prototype pollution' : 'Normal user access',
      debugMode: testObj.debug === true ? 'enabled' : 'disabled',
      cacheBypass: testObj.cache === false,
      cacheTtl: typeof testObj.ttl === 'number' ? testObj.ttl : 3600
    };
  }
  
  return {
    adminBypass: false,
    adminMessage: 'Normal user access',
    debugMode: 'disabled',
    cacheBypass: false,
    cacheTtl: 3600
  };
}

// Detect prototype pollution
function detectPrototypePollution(originalKeys: string[]): {
  polluted: boolean;
  pollutedKeys: string[];
  prototypeKeysDelta: string[];
} {
  const currentKeys = Object.getOwnPropertyNames(Object.prototype);
  const pollutedKeys = currentKeys.filter(key => !originalKeys.includes(key));
  const prototypeKeysDelta = pollutedKeys;
  
  return {
    polluted: pollutedKeys.length > 0,
    pollutedKeys,
    prototypeKeysDelta
  };
}

// Run simulation for either vulnerable or secure mode
export function runSimulation(
  baseConfig: Record<string, unknown>,
  userInput: Record<string, unknown>,
  mode: 'vulnerable' | 'secure'
): SimulationResult {
  const timeline: Array<{ timestamp: number; event: string; details: string }> = [];
  const startTime = Date.now();
  
  timeline.push({
    timestamp: startTime,
    event: 'simulation_start',
    details: `Starting ${mode} merge simulation`
  });
  
  // Record original prototype state
  const originalPrototypeKeys = getCleanPrototypeKeys();
  timeline.push({
    timestamp: Date.now(),
    event: 'baseline_recorded',
    details: `Recorded ${originalPrototypeKeys.length} original prototype properties`
  });
  
  try {
    // Perform the merge
    const mergedConfig = mode === 'vulnerable' 
      ? vulnerableMerge(baseConfig, userInput)
      : secureMerge(baseConfig, userInput);
    
    timeline.push({
      timestamp: Date.now(),
      event: 'merge_completed',
      details: `${mode} merge operation completed`
    });
    
    // Detect pollution
    const pollutionDetection = detectPrototypePollution(originalPrototypeKeys);
    timeline.push({
      timestamp: Date.now(),
      event: 'pollution_scan',
      details: `Detected ${pollutionDetection.pollutedKeys.length} polluted prototype properties`
    });
    
    // Simulate runtime impact
    const runtimeImpact = simulateRuntimeImpact(pollutionDetection.polluted);
    timeline.push({
      timestamp: Date.now(),
      event: 'impact_assessment',
      details: `Runtime impact assessment completed`
    });
    
    // Build pollution object
    const pollution: Record<string, unknown> = {};
    pollutionDetection.pollutedKeys.forEach(key => {
      pollution[key] = (Object.prototype as Record<string, unknown>)[key];
    });
    
    // Calculate diff
    const diff = calculateDiff(baseConfig, mergedConfig);
    
    // Identify suspicious keys and gadgets
    const suspiciousKeys = findSuspiciousKeys(userInput);
    const gadgets = identifyGadgets(pollution);
    
    timeline.push({
      timestamp: Date.now(),
      event: 'simulation_complete',
      details: `Simulation completed successfully in ${Date.now() - startTime}ms`
    });
    
    return {
      success: true,
      mode,
      mergedConfig,
      pollution,
      runtimeImpact,
      diff,
      prototypeKeysDelta: pollutionDetection.prototypeKeysDelta,
      gadgets,
      suspiciousKeys,
      pollutedKeys: pollutionDetection.pollutedKeys,
      timeline
    };
    
  } catch (error) {
    timeline.push({
      timestamp: Date.now(),
      event: 'simulation_error',
      details: `Simulation failed: ${error instanceof Error ? error.message : 'Unknown error'}`
    });
    
    return {
      success: false,
      mode,
      mergedConfig: baseConfig,
      pollution: {},
      runtimeImpact: simulateRuntimeImpact(false),
      diff: [],
      prototypeKeysDelta: [],
      gadgets: [],
      suspiciousKeys: [],
      pollutedKeys: [],
      timeline,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// Calculate differences between objects
function calculateDiff(
  original: Record<string, unknown>,
  modified: Record<string, unknown>,
  path = ''
): Array<{ path: string; oldValue: unknown; newValue: unknown }> {
  const diff: Array<{ path: string; oldValue: unknown; newValue: unknown }> = [];
  
  for (const key in modified) {
    const currentPath = path ? `${path}.${key}` : key;
    
    if (!(key in original)) {
      diff.push({
        path: currentPath,
        oldValue: undefined,
        newValue: modified[key]
      });
    } else if (typeof modified[key] === 'object' && typeof original[key] === 'object' && modified[key] !== null && original[key] !== null) {
      diff.push(...calculateDiff(
        original[key] as Record<string, unknown>,
        modified[key] as Record<string, unknown>,
        currentPath
      ));
    } else if (original[key] !== modified[key]) {
      diff.push({
        path: currentPath,
        oldValue: original[key],
        newValue: modified[key]
      });
    }
  }
  
  return diff;
}

// Find suspicious keys in user input
function findSuspiciousKeys(obj: Record<string, unknown>, path = ''): string[] {
  const suspicious: string[] = [];
  
  for (const key in obj) {
    const currentPath = path ? `${path}.${key}` : key;
    
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
      suspicious.push(currentPath);
    }
    
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      suspicious.push(...findSuspiciousKeys(obj[key] as Record<string, unknown>, currentPath));
    }
  }
  
  return suspicious;
}

// Identify potential gadgets in polluted prototype
function identifyGadgets(pollution: Record<string, unknown>): string[] {
  const gadgets: string[] = [];
  
  // Common gadget patterns
  const gadgetPatterns = [
    { key: 'isAdmin', type: 'privilege_escalation' },
    { key: 'debug', type: 'information_disclosure' },
    { key: 'cache', type: 'denial_of_service' },
    { key: 'ttl', type: 'cache_manipulation' },
    { key: 'bypass', type: 'security_bypass' },
    { key: 'shell', type: 'command_injection' },
    { key: 'exec', type: 'code_execution' }
  ];
  
  gadgetPatterns.forEach(pattern => {
    if (pattern.key in pollution) {
      gadgets.push(pattern.type);
    }
  });
  
  return [...new Set(gadgets)]; // Remove duplicates
}

// Cleanup prototype pollution (for safety)
export function cleanupPrototypePollution(): void {
  const originalKeys = [
    'constructor', 'toString', 'valueOf', 'hasOwnProperty', 'isPrototypeOf',
    'propertyIsEnumerable', 'toLocaleString'
  ];
  
  const currentKeys = Object.getOwnPropertyNames(Object.prototype);
  const pollutedKeys = currentKeys.filter(key => !originalKeys.includes(key));
  
  pollutedKeys.forEach(key => {
    delete (Object.prototype as Record<string, unknown>)[key];
  });
}
