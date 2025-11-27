## 1. Architecture design

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[Vite Development Server]

  subgraph "Frontend Layer"
    B
    C
  end

  subgraph "Client-Side Logic"
    D[Prototype Pollution Engine]
    E[Simulation Engine]
    F[Security Scanner]
  end

  B --> D
  B --> E
  B --> F
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + TailwindCSS@3
- Initialization Tool: vite-init
- Build Tool: Vite
- Styling: TailwindCSS with custom utility classes
- Icons: Lucide React
- Backend: None (client-side only application)

## 3. Route definitions
| Route | Purpose |
|-------|---------|
| / | Main application with tab-based navigation (Simulation, Education, Code & Fix) |

Note: This is a single-page application with tab-based navigation, not traditional routing.

## 4. API definitions
No backend APIs required. All functionality is implemented client-side.

## 5. Server architecture diagram
No server architecture needed. This is a client-side only application that runs entirely in the browser.

## 6. Data model

### 6.1 Data model definition
```mermaid
classDiagram
  class PayloadOption {
    +string id
    +string name
    +string description
    +string impact
    +Record payload
  }

  class PollutionMarker {
    +string key
    +unknown value
  }

  class RuntimeImpact {
    +boolean adminBypass
    +string adminMessage
    +string debugMode
    +boolean cacheBypass
    +number cacheTtl
  }

  class SimulationResult {
    +boolean success
    +string mode
    +Record mergedConfig
    +object pollution
    +RuntimeImpact runtimeImpact
    +array diff
    +array prototypeKeysDelta
    +array gadgets
    +array suspiciousKeys
    +array pollutedKeys
    +array timeline
    +string error
  }

  SimulationResult ..> PollutionMarker : contains
  SimulationResult ..> RuntimeImpact : contains
```

### 6.2 Data Definition Language
No database required. All data is managed in React state:

```typescript
// Application state structure
interface AppState {
  // Current active tab
  tab: 'sim' | 'edu' | 'code';
  
  // Simulation state
  selectedPayloadId: string;
  inputJson: string;
  jsonError: string;
  vulnerableResult: SimulationResult | null;
  secureResult: SimulationResult | null;
  
  // Static payload definitions
  payloads: PayloadOption[];
}

// Default payloads (included in source code)
const PAYLOADS: PayloadOption[] = [
  {
    id: 'proto-admin',
    name: 'Privilege Escalation',
    description: 'Pollutes Object.prototype with { isAdmin: true }',
    impact: 'Bypasses auth checks throughout the application',
    payload: { __proto__: { isAdmin: true } }
  },
  // ... more payloads
];
```

## 7. Security Considerations
- The application intentionally simulates prototype pollution attacks in a controlled environment
- All prototype modifications are immediately cleaned up after each simulation
- The secure merge implementation demonstrates proper input validation and sanitization
- No user data is persisted or transmitted outside the browser
- The application runs entirely client-side with no external dependencies beyond development