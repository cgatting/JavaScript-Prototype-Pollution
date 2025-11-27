import { BookOpen, AlertTriangle, Shield, Bug, Target, Zap } from 'lucide-react';

export default function EducationPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4 flex items-center justify-center space-x-3">
          <BookOpen className="h-8 w-8 text-blue-600" />
          <span>Understanding Prototype Pollution</span>
        </h2>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Learn about JavaScript prototype pollution vulnerabilities, how they work, and how to prevent them.
        </p>
      </div>

      {/* What is Prototype Pollution */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center space-x-2">
          <Bug className="h-5 w-5 text-red-600" />
          <span>What is Prototype Pollution?</span>
        </h3>
        <div className="prose max-w-none">
          <p className="text-slate-700 mb-4">
            Prototype pollution is a vulnerability that allows attackers to modify JavaScript's built-in 
            Object.prototype, affecting all objects in the application. This happens when user input is 
            merged into objects without proper validation.
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
            <h4 className="font-medium text-slate-900 mb-2">Key Concept:</h4>
            <p className="text-sm text-slate-700">
              In JavaScript, all objects inherit from Object.prototype. If an attacker can add properties 
              to Object.prototype, those properties will be available on every object in the application.
            </p>
          </div>
        </div>
      </div>

      {/* Attack Vectors */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center space-x-2">
          <Target className="h-5 w-5 text-amber-600" />
          <span>Common Attack Vectors</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 font-semibold text-sm">1</span>
              </div>
              <div>
                <h4 className="font-medium text-slate-900">JSON Parsing</h4>
                <p className="text-sm text-slate-600 mt-1">
                  Malicious JSON with __proto__ properties is parsed and merged into application objects.
                </p>
                <div className="mt-2 bg-slate-900 text-slate-100 p-3 rounded-md font-mono text-xs">
                  {`{ "__proto__": { "isAdmin": true } }`}
                </div>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 font-semibold text-sm">2</span>
              </div>
              <div>
                <h4 className="font-medium text-slate-900">Recursive Merge</h4>
                <p className="text-sm text-slate-600 mt-1">
                  Deep object merging functions that don't validate property names allow prototype pollution.
                </p>
                <div className="mt-2 bg-slate-900 text-slate-100 p-3 rounded-md font-mono text-xs">
                  {`merge(target, { __proto__: { evil: true } })`}
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 font-semibold text-sm">3</span>
              </div>
              <div>
                <h4 className="font-medium text-slate-900">Query Parameters</h4>
                <p className="text-sm text-slate-600 mt-1">
                  URL query parameters with __proto__ keys are processed by application logic.
                </p>
                <div className="mt-2 bg-slate-900 text-slate-100 p-3 rounded-md font-mono text-xs">
                  {`?__proto__[isAdmin]=true`}
                </div>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 font-semibold text-sm">4</span>
              </div>
              <div>
                <h4 className="font-medium text-slate-900">Form Data</h4>
                <p className="text-sm text-slate-600 mt-1">
                  Form submissions containing prototype pollution payloads in nested objects.
                </p>
                <div className="mt-2 bg-slate-900 text-slate-100 p-3 rounded-md font-mono text-xs">
                  {`form[__proto__][shell] = "cmd"`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Examples */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center space-x-2">
          <Zap className="h-5 w-5 text-purple-600" />
          <span>Potential Impact</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <Shield className="h-5 w-5 text-red-600" />
              </div>
              <h4 className="font-medium text-red-900">Privilege Escalation</h4>
            </div>
            <p className="text-sm text-red-800">
              Attackers can gain admin privileges by polluting Object.prototype with 
              properties like <code className="bg-red-200 px-1 rounded">isAdmin: true</code>.
            </p>
            <div className="mt-3 bg-red-100 p-2 rounded font-mono text-xs text-red-900">
              if (user.isAdmin) {'{ /* Bypassed! */ }'}
            </div>
          </div>
          
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
              </div>
              <h4 className="font-medium text-orange-900">Denial of Service</h4>
            </div>
            <p className="text-sm text-orange-800">
              Polluting cache-related properties can disable caching mechanisms, 
              causing performance degradation or system crashes.
            </p>
            <div className="mt-3 bg-orange-100 p-2 rounded font-mono text-xs text-orange-900">
              cache: false, ttl: 0
            </div>
          </div>
          
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Bug className="h-5 w-5 text-purple-600" />
              </div>
              <h4 className="font-medium text-purple-900">Remote Code Execution</h4>
            </div>
            <p className="text-sm text-purple-800">
              In some cases, prototype pollution can lead to RCE through 
              gadget chains that execute arbitrary code.
            </p>
            <div className="mt-3 bg-purple-100 p-2 rounded font-mono text-xs text-purple-900">
              shell: "rm -rf /"
            </div>
          </div>
        </div>
      </div>

      {/* Prevention Strategies */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center space-x-2">
          <Shield className="h-5 w-5 text-green-600" />
          <span>Prevention Strategies</span>
        </h3>
        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-semibold text-sm">1</span>
            </div>
            <div>
              <h4 className="font-medium text-slate-900">Input Validation</h4>
              <p className="text-sm text-slate-600 mt-1">
                Block dangerous property names like __proto__, constructor, and prototype during object merging.
              </p>
              <div className="mt-2 bg-slate-900 text-slate-100 p-3 rounded-md font-mono text-xs">
                {`const dangerousKeys = ['__proto__', 'constructor', 'prototype'];
if (dangerousKeys.includes(key)) continue;`}
              </div>
            </div>
          </div>
          
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-semibold text-sm">2</span>
            </div>
            <div>
              <h4 className="font-medium text-slate-900">Safe Merge Functions</h4>
              <p className="text-sm text-slate-600 mt-1">
                Use library functions that are designed to prevent prototype pollution, 
                such as lodash's mergeWith with custom guards.
              </p>
              <div className="mt-2 bg-slate-900 text-slate-100 p-3 rounded-md font-mono text-xs">
                {`import mergeWith from 'lodash/mergeWith';
const safeMerge = (obj, src) => mergeWith(obj, src, (objValue, srcValue, key) => {
  if (key === '__proto__') return objValue;
});`}
              </div>
            </div>
          </div>
          
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-semibold text-sm">3</span>
            </div>
            <div>
              <h4 className="font-medium text-slate-900">Object.freeze()</h4>
              <p className="text-sm text-slate-600 mt-1">
                Freeze critical objects like Object.prototype to prevent modifications.
              </p>
              <div className="mt-2 bg-slate-900 text-slate-100 p-3 rounded-md font-mono text-xs">
                {`Object.freeze(Object.prototype);
Object.freeze(Array.prototype);`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}