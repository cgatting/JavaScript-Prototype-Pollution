import { useState } from 'react';
import { Code, Bug, Shield, AlertTriangle, CheckCircle, Copy, Check } from 'lucide-react';

const VULNERABLE_CODE = `// VULNERABLE: Unsafe merge function
function vulnerableMerge(target, source) {
  const result = { ...target };
  
  for (const key in source) {
    if (source.hasOwnProperty(key)) {
      // DANGER: No validation of dangerous property names
      if (key === '__proto__' && typeof source[key] === 'object') {
        // This directly pollutes Object.prototype!
        Object.assign(result.__proto__, source[key]);
      } else if (typeof source[key] === 'object' && source[key] !== null) {
        result[key] = vulnerableMerge(result[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    }
  }
  
  return result;
}

// Usage example
const userInput = JSON.parse('{"__proto__": {"isAdmin": true}}');
const config = vulnerableMerge({}, userInput);

// Now ALL objects have isAdmin: true!
console.log({}.isAdmin); // true - POLLUTED!
console.log([].isAdmin); // true - POLLUTED!`;

const SECURE_CODE = `// SECURE: Safe merge function with protection
function secureMerge(target, source) {
  const result = { ...target };
  
  for (const key in source) {
    if (source.hasOwnProperty(key)) {
      // PROTECTION: Block dangerous property names
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        console.warn(\`Blocked dangerous property: \${key}\`);
        continue; // Skip dangerous properties
      }
      
      if (typeof source[key] === 'object' && source[key] !== null && !Array.isArray(source[key])) {
        result[key] = secureMerge(result[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    }
  }
  
  return result;
}

// Alternative: Using Object.freeze for extra protection
function ultraSecureMerge(target, source) {
  // Freeze Object.prototype to prevent any modifications
  if (!Object.isFrozen(Object.prototype)) {
    Object.freeze(Object.prototype);
  }
  
  return secureMerge(target, source);
}

// Usage example - safe from prototype pollution
const userInput = JSON.parse('{"__proto__": {"isAdmin": true}}');
const config = secureMerge({}, userInput);

// Object.prototype is NOT polluted
console.log({}.isAdmin); // undefined - SAFE!
console.log([].isAdmin); // undefined - SAFE!`;

const CODE_EXPLANATION = {
  vulnerable: [
    {
      line: 'if (key === \'__proto__\' && typeof source[key] === \'object\') {',
      issue: 'No validation before accessing __proto__',
      severity: 'critical'
    },
    {
      line: 'Object.assign(result.__proto__, source[key]);',
      issue: 'Directly modifies Object.prototype - causes pollution!',
      severity: 'critical'
    },
    {
      line: 'for (const key in source) {',
      issue: 'Does not check for dangerous property names',
      severity: 'high'
    }
  ],
  secure: [
    {
      line: 'if (key === \'__proto__\' || key === \'constructor\' || key === \'prototype\') {',
      issue: 'Blocks all dangerous property names',
      severity: 'protected'
    },
    {
      line: 'continue; // Skip dangerous properties',
      issue: 'Prevents prototype pollution by skipping dangerous keys',
      severity: 'protected'
    },
    {
      line: 'Object.freeze(Object.prototype);',
      issue: 'Freezes prototype to prevent any modifications',
      severity: 'extra-protection'
    }
  ]
};

export default function CodeFixPage() {
  const [activeTab, setActiveTab] = useState<'vulnerable' | 'secure'>('vulnerable');
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error('Failed to copy text');
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'high': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'protected': return 'text-green-600 bg-green-50 border-green-200';
      case 'extra-protection': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
      case 'high': return <AlertTriangle className="h-4 w-4" />;
      case 'protected':
      case 'extra-protection': return <CheckCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4 flex items-center justify-center space-x-3">
          <Code className="h-8 w-8 text-purple-600" />
          <span>Vulnerable vs Secure Code</span>
        </h2>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Compare vulnerable and secure implementations to understand how to prevent prototype pollution attacks.
        </p>
      </div>

      {/* Code Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200">
        <div className="border-b border-slate-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('vulnerable')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'vulnerable'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Bug className="h-4 w-4" />
                <span>Vulnerable Code</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('secure')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'secure'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4" />
                <span>Secure Code</span>
              </div>
            </button>
          </nav>
        </div>

        {/* Code Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">
              {activeTab === 'vulnerable' ? 'Vulnerable Merge Function' : 'Secure Merge Function'}
            </h3>
            <button
              onClick={() => copyToClipboard(activeTab === 'vulnerable' ? VULNERABLE_CODE : SECURE_CODE)}
              className="flex items-center space-x-2 px-3 py-1.5 text-sm text-slate-600 hover:text-slate-800 border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-green-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          <div className="relative">
            <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm">
              <code>{activeTab === 'vulnerable' ? VULNERABLE_CODE : SECURE_CODE}</code>
            </pre>
            <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-medium ${
              activeTab === 'vulnerable' 
                ? 'bg-red-100 text-red-800 border border-red-200' 
                : 'bg-green-100 text-green-800 border border-green-200'
            }`}>
              {activeTab === 'vulnerable' ? 'VULNERABLE' : 'SECURE'}
            </div>
          </div>
        </div>
      </div>

      {/* Code Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vulnerable Analysis */}
        <div className="bg-white rounded-lg shadow-sm border border-red-200">
          <div className="p-4 bg-red-50 border-b border-red-200 rounded-t-lg">
            <h3 className="text-lg font-semibold text-red-900 flex items-center space-x-2">
              <Bug className="h-5 w-5" />
              <span>Vulnerability Analysis</span>
            </h3>
          </div>
          <div className="p-4 space-y-3">
            {CODE_EXPLANATION.vulnerable.map((item, index) => (
              <div key={index} className={`p-3 rounded-md border ${getSeverityColor(item.severity)}`}>
                <div className="flex items-start space-x-2">
                  {getSeverityIcon(item.severity)}
                  <div className="flex-1">
                    <div className="font-mono text-xs mb-1 opacity-75">{item.line}</div>
                    <div className="text-sm font-medium">{item.issue}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Secure Analysis */}
        <div className="bg-white rounded-lg shadow-sm border border-green-200">
          <div className="p-4 bg-green-50 border-b border-green-200 rounded-t-lg">
            <h3 className="text-lg font-semibold text-green-900 flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Security Measures</span>
            </h3>
          </div>
          <div className="p-4 space-y-3">
            {CODE_EXPLANATION.secure.map((item, index) => (
              <div key={index} className={`p-3 rounded-md border ${getSeverityColor(item.severity)}`}>
                <div className="flex items-start space-x-2">
                  {getSeverityIcon(item.severity)}
                  <div className="flex-1">
                    <div className="font-mono text-xs mb-1 opacity-75">{item.line}</div>
                    <div className="text-sm font-medium">{item.issue}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Best Practices */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center space-x-2">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <span>Best Practices Checklist</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-slate-900">Validate Property Names</h4>
                <p className="text-sm text-slate-600 mt-1">
                  Always check for dangerous property names like __proto__, constructor, and prototype.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-slate-900">Use Safe Libraries</h4>
                <p className="text-sm text-slate-600 mt-1">
                  Use well-tested libraries like lodash with proper configuration for safe merging.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-slate-900">Freeze Prototypes</h4>
                <p className="text-sm text-slate-600 mt-1">
                  Consider freezing Object.prototype in production environments.
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-slate-900">Input Sanitization</h4>
                <p className="text-sm text-slate-600 mt-1">
                  Sanitize user input before processing, especially JSON data from external sources.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-slate-900">Regular Security Audits</h4>
                <p className="text-sm text-slate-600 mt-1">
                  Regularly audit your codebase for unsafe merge operations and update dependencies.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-slate-900">Security Testing</h4>
                <p className="text-sm text-slate-600 mt-1">
                  Include prototype pollution tests in your security testing suite.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}