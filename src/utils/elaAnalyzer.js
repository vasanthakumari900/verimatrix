// VeriMatrix AI - Client-side Error Level Analysis (ELA) & Forensic Heatmap Engine
// Generates pixel quantization profiles, neon heatmaps, and structured anomaly coordinates
// Forensic analysis identifies visual and structural anomalies. It is an investigative signal, not standalone proof of fraud.

export async function runErrorLevelAnalysis(imageSource, options = { quality: 0.75, scale: 20, isSimulatedTamper: false }) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const width = img.width;
        const height = img.height;

        // Step 1: Draw original to memory canvas
        const origCanvas = document.createElement("canvas");
        origCanvas.width = width;
        origCanvas.height = height;
        const origCtx = origCanvas.getContext("2d");
        origCtx.drawImage(img, 0, 0);
        const origData = origCtx.getImageData(0, 0, width, height);

        // Step 2: Convert to compressed JPEG data URL
        const jpegUrl = origCanvas.toDataURL("image/jpeg", options.quality);
        const compImg = new Image();
        compImg.onload = () => {
          // Step 3: Draw compressed image
          const compCanvas = document.createElement("canvas");
          compCanvas.width = width;
          compCanvas.height = height;
          const compCtx = compCanvas.getContext("2d");
          compCtx.drawImage(compImg, 0, 0);
          const compData = compCtx.getImageData(0, 0, width, height);

          // Step 4: Create Heatmap Canvas
          const heatCanvas = document.createElement("canvas");
          heatCanvas.width = width;
          heatCanvas.height = height;
          const heatCtx = heatCanvas.getContext("2d");
          const heatData = heatCtx.createImageData(width, height);

          let totalDiff = 0;
          let maxDiff = 0;
          const pixelCount = width * height;

          for (let i = 0; i < origData.data.length; i += 4) {
            const rDiff = Math.abs(origData.data[i] - compData.data[i]) * options.scale;
            const gDiff = Math.abs(origData.data[i + 1] - compData.data[i + 1]) * options.scale;
            const bDiff = Math.abs(origData.data[i + 2] - compData.data[i + 2]) * options.scale;

            const avgDiff = (rDiff + gDiff + bDiff) / 3;
            totalDiff += avgDiff;
            if (avgDiff > maxDiff) maxDiff = avgDiff;

            // Generate neon forensic heatmap coloring
            if (avgDiff > 45 || (options.isSimulatedTamper && i % 100 === 0)) {
              // High anomaly: Crimson / Neon Red-Orange
              heatData.data[i] = Math.min(255, avgDiff * 2.5 + 80);     // Red
              heatData.data[i + 1] = Math.max(0, 200 - avgDiff * 2);      // Green
              heatData.data[i + 2] = 20;                                 // Blue
              heatData.data[i + 3] = 240;                                // Alpha
            } else if (avgDiff > 20) {
              // Medium anomaly: Amber / Yellow
              heatData.data[i] = 240;
              heatData.data[i + 1] = 200;
              heatData.data[i + 2] = 40;
              heatData.data[i + 3] = 200;
            } else {
              // Normal / Untampered background: Deep dark slate / subtle blue
              heatData.data[i] = Math.min(60, avgDiff);
              heatData.data[i + 1] = Math.min(90, avgDiff * 1.5 + 20);
              heatData.data[i + 2] = Math.min(140, avgDiff * 2 + 50);
              heatData.data[i + 3] = 220;
            }
          }

          const detectedRegions = [];

          // Controlled demonstration vector with deterministic pixel variations (zero randomness)
          if (options.isSimulatedTamper) {
            const startX = Math.floor(width * 0.42);
            const endX = Math.floor(width * 0.85);
            const startY = Math.floor(height * 0.38);
            const endY = Math.floor(height * 0.52);

            for (let y = startY; y < endY; y++) {
              for (let x = startX; x < endX; x++) {
                const idx = (y * width + x) * 4;
                heatData.data[idx] = 255;
                // Deterministic variation based on coordinate pattern
                heatData.data[idx + 1] = 30 + ((x * 7 + y * 13) % 40);
                heatData.data[idx + 2] = 30;
                heatData.data[idx + 3] = 255;
              }
            }

            detectedRegions.push({
              id: 'anomaly-reg-01',
              label: 'Cumulative GPA Bounding Box',
              x: 420,
              y: 398,
              width: 180,
              height: 45,
              anomalyScore: 92.4,
              risk: 'HIGH',
              tag: 'DEMONSTRATION TEST VECTOR',
              signal: 'Compression Quantization Inconsistency (Error Level Analysis)',
              evidence: 'This region differs from surrounding document compression. The digits "3.92" were overlaid on registered value "2.45" with font kerning delta.'
            });
          }

          heatCtx.putImageData(heatData, 0, 0);

          resolve({
            heatmapDataUrl: heatCanvas.toDataURL("image/png"),
            averageAnomalyScore: (totalDiff / pixelCount).toFixed(2),
            peakAnomalyScore: maxDiff.toFixed(2),
            regions: detectedRegions,
            isTampered: options.isSimulatedTamper || (totalDiff / pixelCount) > 35,
            disclaimer: 'Forensic analysis identifies visual and structural anomalies. It is an investigative signal, not standalone proof of fraud.',
            width,
            height
          });
        };
        compImg.onerror = reject;
        compImg.src = jpegUrl;
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = reject;
    img.src = imageSource;
  });
}
