// VeriMatrix AI - Transfer Credit Evaluation Test Suite
import assert from 'node:assert';
import { db } from '../server/db.js';

console.log('\n--- Running Transfer Credit Tests ---');

// Test 1: Retrieve Seed Transfer Evaluations
{
  const evals = await db.getTransferEvaluations();
  assert.ok(Array.isArray(evals), 'Transfer evaluations must be an array');
  assert.strictEqual(evals.length >= 4, true, 'At least 4 seed evaluations exist');
  console.log(`✓ Retrieved ${evals.length} transfer credit evaluations`);
}

// Test 2: Create Course Transfer Evaluation with Acceptance
{
  const newEval = await db.createTransferEvaluation({
    studentName: 'Elena Rostova',
    sourceInstitution: 'Meridian Technical University',
    targetInstitution: 'Northstar Institute of Technology',
    sourceCourse: 'CS-106B: Programming Abstractions',
    sourceCredits: 4,
    targetCourse: 'CS-401: Distributed & System Structures',
    targetCredits: 4,
    syllabusMatchPercentage: 96,
    status: 'ACCEPTED',
    reason: 'Syllabus mapping verified with high rigor.'
  });

  assert.ok(newEval.id.startsWith('eval-'), 'Evaluation ID generated');
  assert.strictEqual(newEval.status, 'ACCEPTED');
  assert.strictEqual(newEval.syllabusMatchPercentage, 96);
  console.log('✓ Course transfer evaluation created and accepted');
}

// Test 3: Create Course Transfer Evaluation with Rejection (Prerequisite Mismatch)
{
  const rejEval = await db.createTransferEvaluation({
    studentName: 'Jordan Lee',
    sourceInstitution: 'Community College',
    targetInstitution: 'Aura State University',
    sourceCourse: 'MATH-101: Basic Algebra',
    sourceCredits: 3,
    targetCourse: 'MATH-201: Real Analysis & Quantitative Methods',
    targetCredits: 4,
    syllabusMatchPercentage: 42,
    status: 'REJECTED_PREREQUISITE_MISMATCH',
    reason: 'Insufficient syllabus overlap.'
  });

  assert.strictEqual(rejEval.status, 'REJECTED_PREREQUISITE_MISMATCH');
  console.log('✓ Incompatible course transfer rejected appropriately');
}

console.log('--- All Transfer Credit Tests Passed! ---\n');
