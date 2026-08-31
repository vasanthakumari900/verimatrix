# VeriMatrix AI — AI & VeriCopilot Architecture

## 1. Non-Autonomous AI Design Philosophy

In high-stakes academic credential verification, **probabilistic Large Language Models (LLMs) must NEVER serve as the authoritative source of truth**. An LLM cannot be trusted to independently determine whether a diploma is genuine because LLMs are subject to hallucination, non-determinism, and prompt injection vulnerabilities.

Instead, VeriMatrix enforces a strict separation of concerns:
1. **Source of Truth**: The deterministic verification engine (cryptographic signatures, Merkle roots, database lookups, and ELA pixel quantization analysis).
2. **AI Role**: Explainability, narrative synthesis, and conversational query handling based strictly on structured evidence inputs.

```
+-------------------------------------------------------------+
|               Deterministic Verification Engine             |
|   (Cryptographic Hashes + Signatures + ELA Anomaly Metrics) |
+------------------------------+------------------------------+
                               |
                               | Output: Structured Evidence JSON
                               v
+-------------------------------------------------------------+
|                VeriCopilot Explanation Service              |
|  - Ingests structured JSON facts                            |
|  - Translates evidence into plain-English recruiter reports |
|  - Provides honest fallback when LLM API is unavailable     |
+-------------------------------------------------------------+
```

## 2. Structured Evidence Contract
When requesting explanations from VeriCopilot, the system supplies a structured evidence object containing:
- Credential identifier and candidate name
- Issuing institution name and accreditation body
- Computed VeriScore (0-100) and determination status (`VERIFIED`, `SUSPICIOUS`, `REVOKED`)
- Specific forensic bounding boxes and quantization scores
- Exact cryptographic signature match boolean

## 3. Honest Fallback Mode
When external LLM APIs (Gemini / OpenAI) are unconfigured or unreachable:
- VeriCopilot displays: `SYSTEM-GENERATED EXPLANATION`
- The system renders deterministic explanations derived directly from the verification signal breakdown.
- User visibility: Explicit badge informing users that the explanation was synthesized deterministically.
