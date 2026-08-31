// VeriMatrix AI - Frontend API Service Layer
// Communicates with the Express REST API (http://localhost:4000/api) with resilient local fallbacks

const API_BASE_URL = typeof window !== 'undefined' && window.location.port === '5173'
  ? 'http://localhost:4000/api'
  : '/api';

async function fetchJson(url, options = {}) {
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    });
    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson?.error?.message || `HTTP ${res.status}: ${res.statusText}`);
    }
    return await res.json();
  } catch (err) {
    console.warn(`[VeriMatrix API] Request to ${url} failed:`, err.message);
    throw err;
  }
}

export const apiService = {
  // 1. Health
  async getHealth() {
    return fetchJson(`${API_BASE_URL}/health`);
  },

  // 2. Credentials
  async getCredentials() {
    return fetchJson(`${API_BASE_URL}/credentials`);
  },

  async getCredentialById(id) {
    return fetchJson(`${API_BASE_URL}/credentials/${id}`);
  },

  // 3. Verification
  async verifyCredential(credentialId, options = {}) {
    return fetchJson(`${API_BASE_URL}/credentials/verify`, {
      method: 'POST',
      body: JSON.stringify({
        credentialId,
        ...options
      })
    });
  },

  // 4. File Upload Pipeline
  async uploadCredentialDocument(file, credentialId = null) {
    const formData = new FormData();
    formData.append('file', file);
    if (credentialId) {
      formData.append('credentialId', credentialId);
    }

    try {
      const res = await fetch(`${API_BASE_URL}/credentials/upload`, {
        method: 'POST',
        body: formData
      });
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson?.error?.message || `Upload failed (HTTP ${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.warn('[VeriMatrix API] Upload endpoint error:', err.message);
      throw err;
    }
  },

  // 5. Revocation
  async revokeCredential(credentialId, reason, revokedBy) {
    return fetchJson(`${API_BASE_URL}/credentials/revoke`, {
      method: 'POST',
      body: JSON.stringify({ credentialId, reason, revokedBy })
    });
  },

  // 6. Institutions
  async getInstitutions() {
    return fetchJson(`${API_BASE_URL}/institutions`);
  },

  // 7. Transfer Credit Bridge
  async getTransferEvaluations() {
    return fetchJson(`${API_BASE_URL}/transfer/evaluations`);
  },

  async evaluateTransferCredit(evalData) {
    return fetchJson(`${API_BASE_URL}/transfer/evaluate`, {
      method: 'POST',
      body: JSON.stringify(evalData)
    });
  },

  // 8. Passport
  async getPassport(did = 'did:verimatrix:student:0x1928AaF990') {
    return fetchJson(`${API_BASE_URL}/passport/${encodeURIComponent(did)}`);
  },

  // 9. AI Copilot
  async explainEvidenceWithAI(evidencePayload) {
    return fetchJson(`${API_BASE_URL}/copilot/explain`, {
      method: 'POST',
      body: JSON.stringify(evidencePayload)
    });
  },

  // 10. Benchmark
  async runBenchmark() {
    return fetchJson(`${API_BASE_URL}/benchmark`);
  },

  // 11. Audit Logs & Reset
  async getAuditLogs() {
    return fetchJson(`${API_BASE_URL}/audit-logs`);
  },

  async resetDemoRegistry() {
    return fetchJson(`${API_BASE_URL}/demo/reset`, { method: 'POST' });
  }
};
