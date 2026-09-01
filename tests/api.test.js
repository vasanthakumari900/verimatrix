// VeriMatrix AI - REST API Endpoint Test Suite
import assert from 'node:assert';
import http from 'node:http';
import app from '../server/index.js';

console.log('\n--- Running REST API Endpoint Tests ---');

const server = http.createServer(app);

await new Promise((resolve) => {
  server.listen(0, resolve);
});

const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}`;

async function request(path, options = {}) {
  const res = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  const data = await res.json().catch(() => null);
  return { status: res.status, ok: res.ok, data };
}

try {
  // 1. GET /api/health
  {
    const res = await request('/api/health');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.status, 'HEALTHY');
    assert.strictEqual(res.data.verificationEngine, 'ONLINE');
    console.log('✓ GET /api/health passed');
  }

  // 2. GET /api/credentials
  {
    const res = await request('/api/credentials');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.ok(Array.isArray(res.data.data));
    assert.ok(res.data.data.length >= 4);
    console.log('✓ GET /api/credentials passed');
  }

  // 3. GET /api/credentials/:id (Valid and 404)
  {
    const valid = await request('/api/credentials/VM-DEMO-001');
    assert.strictEqual(valid.status, 200);
    assert.strictEqual(valid.data.success, true);
    assert.strictEqual(valid.data.data.studentName, 'Taylor Smith');

    const notFound = await request('/api/credentials/NONEXISTENT-999');
    assert.strictEqual(notFound.status, 404);
    assert.strictEqual(notFound.data.success, false);
    assert.strictEqual(notFound.data.error.code, 'CREDENTIAL_NOT_FOUND');
    console.log('✓ GET /api/credentials/:id passed (valid and 404 handled)');
  }

  // 4. POST /api/credentials/verify (Authentic)
  {
    const res = await request('/api/credentials/verify', {
      method: 'POST',
      body: JSON.stringify({ credentialId: 'VM-DEMO-001' })
    });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.strictEqual(res.data.data.status, 'VERIFIED');
    assert.ok(res.data.data.veriScore >= 95.0);
    assert.strictEqual(res.data.data.evidence.cryptoMatch, 'PASSED');
    console.log('✓ POST /api/credentials/verify passed (VM-DEMO-001 verified)');
  }

  // 5. POST /api/credentials/verify (Tampered Alex Miller)
  {
    const res = await request('/api/credentials/verify', {
      method: 'POST',
      body: JSON.stringify({ credentialId: 'VM-DEMO-002' })
    });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.data.status, 'SUSPICIOUS');
    assert.strictEqual(res.data.data.evidence.cryptoMatch, 'FAILED');
    console.log('✓ POST /api/credentials/verify passed (VM-DEMO-002 suspicious)');
  }

  // 6. Security Check: GET /api/institutions (Private keys NEVER leaked)
  {
    const res = await request('/api/institutions');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.ok(res.data.data.length >= 4);

    for (const inst of res.data.data) {
      assert.strictEqual(inst.privateKeyPem, undefined, `Security failure: privateKeyPem found on ${inst.name}`);
      assert.strictEqual(inst.privateKey, undefined, `Security failure: privateKey found on ${inst.name}`);
      assert.ok(inst.publicKey, 'Public key must be present');
    }
    console.log('✓ GET /api/institutions passed (Zero private keys exposed)');
  }

  // 7. POST /api/transfer/evaluate
  {
    const res = await request('/api/transfer/evaluate', {
      method: 'POST',
      body: JSON.stringify({
        studentName: 'Elena Rostova',
        sourceInstitution: 'Meridian Technical University',
        targetInstitution: 'Northstar Institute of Technology',
        sourceCourse: 'CS-106B: Programming Abstractions',
        sourceCredits: 4
      })
    });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.ok(res.data.data.syllabusMatchPercentage >= 70);
    assert.ok(res.data.data.breakdown);
    console.log('✓ POST /api/transfer/evaluate passed');
  }

  // 8. GET /api/transfer/evaluations
  {
    const res = await request('/api/transfer/evaluations');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.ok(Array.isArray(res.data.data));
    console.log('✓ GET /api/transfer/evaluations passed');
  }

  // 9. GET /api/passport/:id
  {
    const res = await request('/api/passport/user-elena');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.ok(res.data.data.holder);
    console.log('✓ GET /api/passport/:id passed');
  }

  // 10. POST /api/copilot/explain
  {
    const res = await request('/api/copilot/explain', {
      method: 'POST',
      body: JSON.stringify({
        candidateName: 'Alex Miller',
        status: 'SUSPICIOUS',
        veriScore: 12.2,
        issuer: 'Meridian Technical University'
      })
    });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.ok(res.data.data.explanation.length > 50);
    assert.ok(res.data.data.source.includes('EXPLANATION'));
    console.log('✓ POST /api/copilot/explain passed');
  }

  // 11. GET /api/benchmark
  {
    const res = await request('/api/benchmark');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.strictEqual(res.data.benchmark.iterations, 100);
    assert.ok(res.data.benchmark.averageVerificationMs > 0);
    console.log('✓ GET /api/benchmark passed');
  }

  // 12. GET /api/audit-logs
  {
    const res = await request('/api/audit-logs');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.ok(Array.isArray(res.data.data));
    console.log('✓ GET /api/audit-logs passed');
  }

  // 13. POST /api/credentials/revoke
  {
    const res = await request('/api/credentials/revoke', {
      method: 'POST',
      body: JSON.stringify({
        credentialId: 'VM-DEMO-001',
        reason: 'Integration test administrative nullification',
        revokedBy: 'Auditor Test Suite'
      })
    });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.strictEqual(res.data.data.status, 'REVOKED');
    console.log('✓ POST /api/credentials/revoke passed');
  }

  // 14. POST /api/demo/reset
  {
    const res = await request('/api/demo/reset', { method: 'POST' });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);

    // Verify VM-DEMO-001 is back to unrevoked
    const restored = await request('/api/credentials/VM-DEMO-001');
    assert.strictEqual(restored.data.data.status, 'VERIFIED');
    console.log('✓ POST /api/demo/reset passed (Repository restored to clean state)');
  }

} finally {
  server.close();
}

console.log('--- All REST API Endpoint Tests Passed! ---\n');
