// VeriMatrix AI - Performance Benchmark Suite (100 verification iterations)
import { verifyCredentialRecord } from '../server/verificationEngine.js';

console.log('\n--- Running Performance Benchmark (100 Iterations) ---');

async function runBenchmark() {
  const iterations = 100;
  const durations = [];

  // Warmup
  await verifyCredentialRecord({ credentialId: 'VM-DEMO-001' });

  for (let i = 0; i < iterations; i++) {
    const start = process.hrtime.bigint();
    await verifyCredentialRecord({ credentialId: 'VM-DEMO-001' });
    const end = process.hrtime.bigint();
    durations.push(Number(end - start) / 1000000);
  }

  durations.sort((a, b) => a - b);
  const sum = durations.reduce((a, b) => a + b, 0);
  const avg = sum / iterations;
  const median = durations[Math.floor(iterations / 2)];
  const min = durations[0];
  const max = durations[iterations - 1];
  const p95 = durations[Math.floor(iterations * 0.95)];
  const opsPerSec = 1000 / avg;

  console.log(`\n======================================================`);
  console.log(`⚡ VERIMATRIX AI PERFORMANCE BENCHMARK REPORT`);
  console.log(`======================================================`);
  console.log(`  Iterations Evaluated:     ${iterations}`);
  console.log(`  Average Verification:    ${avg.toFixed(3)} ms`);
  console.log(`  Median Verification:     ${median.toFixed(3)} ms`);
  console.log(`  Min Latency:             ${min.toFixed(3)} ms`);
  console.log(`  Max Latency:             ${max.toFixed(3)} ms`);
  console.log(`  95th Percentile (p95):   ${p95.toFixed(3)} ms`);
  console.log(`  Engine Throughput:       ${opsPerSec.toFixed(1)} operations / sec`);
  console.log(`======================================================\n`);
}

await runBenchmark();
