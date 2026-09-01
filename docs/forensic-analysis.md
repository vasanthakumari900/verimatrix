# VeriMatrix AI — Document Forensic Analysis Architecture

## 1. Overview
Document Forensics in VeriMatrix AI combines client-side Canvas pixel-differential analysis with server-side Error Level Analysis (ELA). 

> **Important Principle**: Forensic analysis identifies visual and structural anomalies. It is an investigative signal, not standalone proof of fraud. Deterministic cryptographic verification (SHA-256 Merkle root inclusion and Ed25519 digital signatures) establishes legal authenticity.

---

## 2. Theoretical Principles of Error Level Analysis (ELA)

### 2.1 JPEG Compression Quantization
Lossy image formats like JPEG discard high-frequency chrominance and luminance data according to standardized quantization tables. When an authentic document is rendered and saved by an institutional issuer, the entire image matrix possesses a uniform error level across all 8x8 pixel blocks.

### 2.2 Re-compression Differential
When an adversary alters an image (e.g. changing GPA digits from `2.45` to `3.92`, splicing a foreign institutional seal, or modifying candidate names), the edited region is subjected to a secondary compression cycle. Because the altered pixels have different compression history than the untouched background, re-compressing the image at a known quality factor ($Q = 0.75$) reveals significant quantization variance.

$$\Delta(x, y) = |I_{\text{original}}(x, y) - I_{\text{recompressed}}(x, y)| \times S$$

Where $S = 20$ is the visual gain amplifier.

---

## 3. Real-Time Forensic Heatmap Pipeline

```
Uploaded Document Buffer / Canvas
               │
               ▼
   [Step 1: Original Canvas Memory]
   Extract uncompressed ImageData
               │
               ▼
   [Step 2: Re-compression Pass]
   Encode to JPEG (Quality: 0.75)
               │
               ▼
   [Step 3: Pixel Differential Matrix]
   Compute absolute RGB deltas per pixel
               │
               ▼
   [Step 4: Neon Heatmap Coloring]
   - Normal / Clean background: Slate / Dark Navy
   - Moderate Variance (>20): Amber / Yellow
   - Critical Quantization (>45): Crimson / Neon Red
               │
               ▼
   [Step 5: Structured Anomaly Extraction]
   Bounding boxes [X, Y, W, H] + Risk Rating
```

---

## 4. Structured Evidence Object

The forensic engine returns structured, machine-readable JSON evidence consumed by VeriScore and VeriCopilot:

```json
{
  "anomalyDetected": true,
  "forensicRisk": "HIGH",
  "disclaimer": "Forensic analysis identifies visual and structural anomalies. It is an investigative signal, not standalone proof of fraud.",
  "regions": [
    {
      "x": 420,
      "y": 398,
      "width": 180,
      "height": 45,
      "signal": "compression-inconsistency",
      "risk": "HIGH",
      "tag": "DEMONSTRATION TEST VECTOR",
      "evidence": "Compression quantization in the GPA bounding box differs significantly from surrounding document matrix."
    }
  ]
}
```

---

## 5. Implementation Status

| Component | Status | Details |
| :--- | :--- | :--- |
| **Canvas ELA Recompression** | **IMPLEMENTED** | Native HTML5 Canvas + Web API JPEG differential analysis with interactive split slider. |
| **Quantization Delta Mapping** | **IMPLEMENTED** | Multi-channel RGB difference calculation with gain amplification ($20\times$). |
| **Structured Anomaly Coordinates** | **IMPLEMENTED** | Bounding box telemetry `[X, Y, W, H]` with risk classification (`LOW`, `HIGH`). |
| **Demonstration Test Vectors** | **IMPLEMENTED** | Deterministic coordinate injection for controlled scenario `VM-DEMO-002`, labeled `DEMONSTRATION TEST VECTOR`. |
| **Neural Forgery Localization** | **PRODUCTION ROADMAP**| Deep learning convolution model trained on academic registrar templates for sub-pixel splice detection. |
