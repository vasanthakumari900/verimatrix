import { runCryptoTests } from "./crypto.test.js";
import { runScoringTests } from "./scoring.test.js";

async function main() {
  console.log("==========================================");
  console.log("  VERIMATRIX AI - AUTOMATED TEST SUITE   ");
  console.log("==========================================\n");

  try {
    await runCryptoTests();
    runScoringTests();
    console.log("🎉 ALL TEST SUITES PASSED CLEANLY!");
    process.exit(0);
  } catch (err) {
    console.error("❌ TEST FAILURE:", err);
    process.exit(1);
  }
}

main();
