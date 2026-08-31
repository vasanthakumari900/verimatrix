// VeriMatrix AI - Comprehensive Master Test Runner
console.log(`
======================================================
  VERIMATRIX AI — AUTOMATED QUALITY GATE & TEST SUITE
======================================================
`);

try {
  await import('./crypto.test.js');
  await import('./scoring.test.js');
  await import('./verification.test.js');
  await import('./transfer.test.js');
  await import('./credibilityPatch.test.js');
  await import('./benchmark.js');

  console.log(`
======================================================
  ALL TEST SUITES PASSED (100% SUCCESS RATE)
======================================================
`);
  process.exit(0);
} catch (err) {
  console.error('\n❌ Test Suite Failed with Error:');
  console.error(err);
  process.exit(1);
}
