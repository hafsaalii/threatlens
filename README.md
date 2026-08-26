# ThreatLens — Intelligent Digital Threat & Manipulation Risk Analyzer

> **"See the Threat Before You Trust It."**  
> *BSCS Final Year Project (FYP) — Defensive Cybersecurity & Digital Safety Platform*

---

## 🛡️ 1. Project Overview

**ThreatLens** is a modern, defensive cybersecurity analyzer designed to evaluate potentially hazardous digital content, compute explainable risk scores (0–100), identify concrete threat indicators, and provide actionable safety guidance.

### Analyzed Vectors:
1. **Website URLs & Domains**: Detects homoglyph brand spoofing, lookalike typosquatting, raw IP hostnames, non-standard network ports, high-risk TLDs, and open redirect parameters.
2. **Messages, Emails & Phishing**: Detects artificial urgency, fear appeals, authority impersonation, credential harvesting, and suspicious link matrices.
3. **Linguistic Manipulation (ManipulaSense)**: Identifies 10 psychological coercion techniques (guilt, manufactured scarcity, emotional pressure) and automatically generates objective, factual **Neutral Rewrites**.
4. **Safe Static Files**: Inspects filename deception, double extensions (e.g. `invoice.pdf.exe`), Right-to-Left Override (RLO) unicode spoofing, and macro-enabled Office formats without executing untrusted binaries.

---

## 🔒 2. Defensive Cybersecurity Scope

ThreatLens strictly adheres to defensive security principles:
- **Zero Local Execution**: Uploaded files and scripts are analyzed purely through static structural heuristics and are **never executed**.
- **No Offensive Exploitation**: Does not perform credential harvesting, vulnerability exploits, brute force attacks, or malware compilation.
- **Client-Side Privacy**: Input analysis is processed locally in-browser with zero credential transmission to external servers.

---

## 🚀 3. Quick Start & Execution

### Prerequisites:
- Node.js `v18.0.0` or higher
- npm

### Installation:
```bash
# Navigate to the project directory
cd threatlens

# Install dependencies
npm install
```

### Running the Development Server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Running Automated Unit Tests:
```bash
npm run test
# or: npx tsx tests/analyzers.test.ts
```

### Building for Production:
```bash
npm run build
npm run start
```

---

## 📐 4. System Architecture

```
User Input (URL / Message / File / Manipulation)
  │
  ▼
Safe Preprocessing & Tokenization
  │
  ▼
Specialized Heuristic Analyzers (48 Rule Signatures)
  ├─ URLAnalyzer (Syntax, TLD, IP, Homoglyphs, Ports)
  ├─ PhishingAnalyzer (Urgency, Credential Theft, Authority)
  ├─ ManipulationAnalyzer (10 Psychological Vectors + Neutral Rewrite)
  └─ FileAnalyzer (Static Metadata, Double Extensions, RLO)
  │
  ▼
Risk Scoring Engine (Weighted 0–100 Normalization)
  │
  ▼
Explainable Evidence & Mitigation Roadmap
  │
  ▼
Interactive 3D Security Core + Printable Security Audit Reports
```

---

## 📊 5. Risk Scoring Calibration

| Risk Score | Tier | Action Required | Visual Identity |
| :---: | :---: | :---: | :---: |
| **0 – 29** | **LOW** | Clean / Standard Digital Hygiene | Emerald / Cyan (`#10b981`) |
| **30 – 59** | **MEDIUM** | Caution / Needs Independent Verification | Amber (`#f59e0b`) |
| **60 – 79** | **HIGH** | Elevated Risk / Suspicious Indicators | Orange (`#f97316`) |
| **80 – 100** | **CRITICAL** | Severe Threat / Do Not Trust | Crimson / Red (`#ef4444`) |

---

## 🎓 6. FYP Presentation Demo Cases

ThreatLens includes a dedicated **Examiner Demo Center** (`/demo`) pre-configured with 6 presentation scenarios:
1. **Urgent Bank Phishing Notice** (Urgency + Credential Harvest &rarr; CRITICAL)
2. **Cyrillic Homoglyph Brand Spoofing URL** (`pаypal` with Cyrillic 'а' &rarr; CRITICAL)
3. **Deceptive Double Extension Malware Stager** (`Salary_Review.pdf.exe` &rarr; CRITICAL)
4. **High-Pressure Emotional & Scarcity Ad** (Family guilt + FOMO &rarr; HIGH + Neutral Rewrite)
5. **Legitimate University Research Portal URL** (Clean HTTPS `.edu` &rarr; LOW)
6. **Standard Colleague Meeting Message** (Benign project sync &rarr; LOW)

---

## 🔮 7. Future Extensibility

- **Google Gemini AI Layer** (`lib/ai/gemini-provider.ts`): Decoupled interface to enhance explanations and generate contextual natural-language summaries via `GEMINI_API_KEY`.
- **Threat Intelligence Feeds** (`lib/threat-intel/intel-provider.ts`): Extensible abstraction to query VirusTotal, Google Safe Browsing, or AlienVault OTX feeds.
