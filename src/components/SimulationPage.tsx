import { useState, useEffect } from 'react';
import { useStore } from '@/store';
import { runSimulation, cleanupPrototypePollution } from '@/lib/prototype-pollution';
import { Play, AlertCircle, CheckCircle, Bug, Shield } from 'lucide-react';

const DEFAULT_BASE_CONFIG = {
  app: {
    name: 'MyApp',
    version: '1.0.0',
    debug: false,
    cache: {
      enabled: true,
      ttl: 3600
    }
  },
  user: {
    role: 'user',
    permissions: ['read']
  },
  security: {
    isAdmin: false,
    bypass: false
  }
};

export default function SimulationPage() {
  const {
    selectedPayloadId,
    inputJson,
    jsonError,
    vulnerableResult,
    secureResult,
    payloads,
    setSelectedPayloadId,
    setInputJson,
    setJsonError,
    setVulnerableResult,
    setSecureResult,
    resetResults
  } = useStore();

  const [isRunning, setIsRunning] = useState(false);

  // Update JSON when payload selection changes
  useEffect(() => {
    const payload = payloads.find(p => p.id === selectedPayloadId);
    if (payload) {
      setInputJson(JSON.stringify(payload.payload, null, 2));
      resetResults();
    }
  }, [selectedPayloadId, payloads, setInputJson, resetResults]);

  // Validate JSON on input change
  useEffect(() => {
    try {
      JSON.parse(inputJson);
      setJsonError('');
    } catch (error) {
      setJsonError(error instanceof Error ? error.message : 'Invalid JSON');
    }
  }, [inputJson, setJsonError]);

  const handleRunSimulation = async () => {
    if (jsonError) return;
    
    setIsRunning(true);
    cleanupPrototypePollution(); // Clean up before running
    
    try {
      const userInput = JSON.parse(inputJson);
      
      // Run vulnerable simulation
      const vulnerable = runSimulation(DEFAULT_BASE_CONFIG, userInput, 'vulnerable');
      setVulnerableResult(vulnerable);
      
      // Run secure simulation
      cleanupPrototypePollution(); // Clean up between runs
      const secure = runSimulation(DEFAULT_BASE_CONFIG, userInput, 'secure');
      setSecureResult(secure);
      
    } catch (error) {
      console.error('Simulation error:', error);
    } finally {
      setIsRunning(false);
      cleanupPrototypePollution(); // Final cleanup
    }
  };

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center space-x-2">
          <Play className="h-5 w-5 text-blue-600" />
          <span>Simulation Controls</span>
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Payload Selector */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Select Attack Payload
            </label>
            <select
              value={selectedPayloadId}
              onChange={(e) => setSelectedPayloadId(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            >
              {payloads.map((payload) => (
                <option key={payload.id} value={payload.id}>
                  {payload.name}
                </option>
              ))}
            </select>
            <p className="mt-1 text-sm text-slate-600">
              {payloads.find(p => p.id === selectedPayloadId)?.description}
            </p>
          </div>

          {/* Impact Indicator */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Expected Impact
            </label>
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-md">
              <p className="text-sm text-amber-800">
                {payloads.find(p => p.id === selectedPayloadId)?.impact}
              </p>
            </div>
          </div>
        </div>

        {/* JSON Editor */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Attack Payload JSON
          </label>
          <textarea
            value={inputJson}
            onChange={(e) => setInputJson(e.target.value)}
            className={`w-full h-48 px-3 py-2 font-mono text-sm border rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              jsonError ? 'border-red-300 bg-red-50' : 'border-slate-300'
            }`}
            placeholder="Enter your JSON payload here..."
          />
          {jsonError && (
            <div className="mt-2 flex items-center space-x-2 text-red-600">
              <AlertCircle className="h-4 w-4" />
              <span className="text-sm">{jsonError}</span>
            </div>
          )}
        </div>

        {/* Run Button */}
        <div className="mt-6">
          <button
            onClick={handleRunSimulation}
            disabled={isRunning || !!jsonError}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Play className="h-4 w-4" />
            <span>{isRunning ? 'Running Simulation...' : 'Run Simulation'}</span>
          </button>
        </div>
      </div>

      {/* Results Dashboard */}
      {(vulnerableResult || secureResult) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Vulnerable Results */}
          {vulnerableResult && (
            <div className="bg-white rounded-lg shadow-sm border border-red-200">
              <div className="p-4 bg-red-50 border-b border-red-200 rounded-t-lg">
                <h3 className="text-lg font-semibold text-red-900 flex items-center space-x-2">
                  <Bug className="h-5 w-5" />
                  <span>Vulnerable Merge</span>
                </h3>
              </div>
              <div className="p-4 space-y-4">
                {/* Status */}
                <div className="flex items-center space-x-2">
                  {vulnerableResult.success ? (
                    <>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm text-green-700">Simulation completed</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-5 w-5 text-red-500" />
                      <span className="text-sm text-red-700">{vulnerableResult.error}</span>
                    </>
                  )}
                </div>

                {/* Pollution Detection */}
                <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <span className="text-sm font-medium text-red-900">Pollution Detected</span>
                  </div>
                  <p className="text-sm text-red-800">
                    {vulnerableResult.pollutedKeys.length > 0 
                      ? `${vulnerableResult.pollutedKeys.length} prototype properties polluted`
                      : 'No prototype pollution detected'
                    }
                  </p>
                  {vulnerableResult.pollutedKeys.length > 0 && (
                    <div className="mt-2">
                      <p className="text-xs text-red-700 font-mono">
                        {vulnerableResult.pollutedKeys.join(', ')}
                      </p>
                    </div>
                  )}
                </div>

                {/* Runtime Impact */}
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-md">
                  <h4 className="text-sm font-medium text-slate-900 mb-2">Runtime Impact</h4>
                  <div className="space-y-1 text-xs text-slate-600">
                    <p>Admin Bypass: {vulnerableResult.runtimeImpact.adminBypass ? 'Enabled' : 'Disabled'}</p>
                    <p>Debug Mode: {vulnerableResult.runtimeImpact.debugMode}</p>
                    <p>Cache Bypass: {vulnerableResult.runtimeImpact.cacheBypass ? 'Enabled' : 'Disabled'}</p>
                  </div>
                </div>

                {/* Gadgets */}
                {vulnerableResult.gadgets.length > 0 && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-md">
                    <h4 className="text-sm font-medium text-amber-900 mb-2">Attack Gadgets</h4>
                    <div className="flex flex-wrap gap-1">
                      {vulnerableResult.gadgets.map((gadget, index) => (
                        <span key={index} className="px-2 py-1 bg-amber-200 text-amber-800 text-xs rounded">
                          {gadget}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Secure Results */}
          {secureResult && (
            <div className="bg-white rounded-lg shadow-sm border border-green-200">
              <div className="p-4 bg-green-50 border-b border-green-200 rounded-t-lg">
                <h3 className="text-lg font-semibold text-green-900 flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Secure Merge</span>
                </h3>
              </div>
              <div className="p-4 space-y-4">
                {/* Status */}
                <div className="flex items-center space-x-2">
                  {secureResult.success ? (
                    <>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm text-green-700">Simulation completed</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-5 w-5 text-red-500" />
                      <span className="text-sm text-red-700">{secureResult.error}</span>
                    </>
                  )}
                </div>

                {/* Pollution Detection */}
                <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                  <div className="flex items-center space-x-2 mb-2">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-900">Protection Active</span>
                  </div>
                  <p className="text-sm text-green-800">
                    {secureResult.pollutedKeys.length === 0 
                      ? 'No prototype pollution - secure implementation protected against attacks'
                      : `${secureResult.pollutedKeys.length} prototype properties affected`
                    }
                  </p>
                </div>

                {/* Runtime Impact */}
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-md">
                  <h4 className="text-sm font-medium text-slate-900 mb-2">Runtime Impact</h4>
                  <div className="space-y-1 text-xs text-slate-600">
                    <p>Admin Bypass: {secureResult.runtimeImpact.adminBypass ? 'Enabled' : 'Disabled'}</p>
                    <p>Debug Mode: {secureResult.runtimeImpact.debugMode}</p>
                    <p>Cache Bypass: {secureResult.runtimeImpact.cacheBypass ? 'Enabled' : 'Disabled'}</p>
                  </div>
                </div>

                {/* Suspicious Keys Blocked */}
                {secureResult.suspiciousKeys.length > 0 && (
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
                    <h4 className="text-sm font-medium text-blue-900 mb-2">Threats Neutralized</h4>
                    <p className="text-sm text-blue-800">
                      Blocked {secureResult.suspiciousKeys.length} suspicious keys from polluting prototype
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
