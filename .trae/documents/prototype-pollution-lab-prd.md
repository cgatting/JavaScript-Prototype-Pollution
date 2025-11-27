## 1. Product Overview
Prototype Pollution Lab is an interactive educational web application that demonstrates JavaScript prototype pollution vulnerabilities and secure coding practices. The tool helps developers understand how prototype pollution attacks work and how to prevent them through hands-on simulation.

The application simulates both vulnerable and secure merge operations, showing real-time impact on system security, and provides educational content about attack vectors and prevention strategies.

## 2. Core Features

### 2.1 User Roles
This is a single-user educational tool with no authentication required.

### 2.2 Feature Module
The application consists of the following main pages:
1. **Simulation page**: Interactive payload selection, JSON editing, and side-by-side vulnerable vs secure merge comparison.
2. **Education page**: Comprehensive explanation of prototype pollution concepts, attack vectors, and impacts.
3. **Code & Fix page**: Vulnerable vs secure code implementations with explanations.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Simulation | Payload selector | Dropdown to select pre-configured attack payloads (privilege escalation, log exfiltration, DoS/cache bypass). |
| Simulation | JSON editor | Textarea for editing attack payload JSON with syntax highlighting and error validation. |
| Simulation | Run simulation | Button to execute both vulnerable and secure merge operations simultaneously. |
| Simulation | Results dashboard | Side-by-side comparison showing security impact, prototype chain inspector, configuration drift, and execution timeline. |
| Simulation | Status indicators | Visual badges showing pollution detection status and security state. |
| Education | Concept explanation | Detailed explanation of prototype pollution mechanics with code examples. |
| Education | Attack vectors | Numbered list explaining JSON parsing, recursive merge, and query parameter attack methods. |
| Education | Impact examples | Visual cards showing privilege escalation, DoS, and RCE impacts. |
| Code & Fix | Vulnerable code | Code display showing unsafe merge implementation with explanatory comments. |
| Code & Fix | Secure code | Code display showing protected merge implementation with security guardrails. |
| Code & Fix | Code comparison | Side-by-side layout highlighting differences between vulnerable and secure implementations. |

## 3. Core Process
**User Flow:**
1. User lands on Simulation page and sees pre-loaded attack payload
2. User can modify payload JSON or select different attack types from dropdown
3. User clicks "Run Simulation" to execute both vulnerable and secure merges
4. System displays real-time results showing pollution detection, security impact, and timeline
5. User can switch to Education tab to learn about concepts and attack vectors
6. User can switch to Code & Fix tab to see implementation differences

```mermaid
graph TD
  A[Landing Page] --> B[Simulation Tab]
  A --> C[Education Tab]
  A --> D[Code & Fix Tab]
  
  B --> E[Select Payload]
  B --> F[Edit JSON]
  B --> G[Run Simulation]
  G --> H[View Results]
  
  C --> I[Learn Concepts]
  C --> J[Understand Attacks]
  
  D --> K[See Vulnerable Code]
  D --> L[See Secure Code]
```

## 4. User Interface Design

### 4.1 Design Style
- **Primary colors**: Blue (#3B82F6) for primary actions, Red (#EF4444) for vulnerabilities, Green (#10B981) for security
- **Secondary colors**: Slate grays (#64748B, #475569) for neutral elements
- **Button style**: Rounded corners with subtle shadows and hover effects
- **Font**: System sans-serif with monospace for code sections
- **Layout style**: Card-based layout with clean borders and subtle shadows
- **Icons**: Lucide React icons for consistent visual language

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Simulation | Control panel | White card with blue accents, dropdown selector, JSON editor with dark theme, blue action button with play icon |
| Simulation | Results | Split panel layout with vulnerability cards showing red/green status, prototype chain inspector with dark terminal theme |
| Education | Content | White cards with red/green accent colors for vulnerability/secure sections, numbered attack vectors with monospace styling |
| Code & Fix | Code display | Dark theme code blocks with red/green headers, syntax highlighting, side-by-side comparison layout |

### 4.3 Responsiveness
Desktop-first design approach with responsive grid layouts that adapt to mobile screens. The simulation results panel stacks vertically on smaller screens while maintaining full functionality.