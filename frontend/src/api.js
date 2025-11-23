/**
 * API helper functions for communicating with the backend
 */
const API_BASE = "http://localhost:5000/api";

/**
 * Admin login
 */
export async function adminLogin(password) {
  const response = await fetch(`${API_BASE}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password })
  });
  return response.json();
}

/**
 * Set election name
 */
export async function setElectionName(name) {
  const response = await fetch(`${API_BASE}/admin/election`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name })
  });
  return response.json();
}

/**
 * Get election information
 */
export async function getElectionInfo() {
  const response = await fetch(`${API_BASE}/admin/election`);
  return response.json();
}

/**
 * Add a candidate
 */
export async function addCandidate(name) {
  const response = await fetch(`${API_BASE}/admin/candidates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name })
  });
  return response.json();
}

/**
 * Get all candidates
 */
export async function getCandidates() {
  const response = await fetch(`${API_BASE}/admin/candidates`);
  return response.json();
}

/**
 * Register a voter
 */
export async function registerVoter(voterId) {
  const response = await fetch(`${API_BASE}/admin/voters`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ voterId })
  });
  return response.json();
}

/**
 * Start the election
 */
export async function startElection() {
  const response = await fetch(`${API_BASE}/admin/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });
  return response.json();
}

/**
 * End the election
 */
export async function endElection() {
  const response = await fetch(`${API_BASE}/admin/end`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });
  return response.json();
}

/**
 * Get voter status
 */
export async function getVoterStatus(voterId) {
  const response = await fetch(`${API_BASE}/voter/status/${voterId}`);
  return response.json();
}

/**
 * Get candidates (public endpoint)
 */
export async function getVoterCandidates() {
  const response = await fetch(`${API_BASE}/voter/candidates`);
  return response.json();
}

/**
 * Cast a vote
 */
export async function vote(voterId, candidateId) {
  const response = await fetch(`${API_BASE}/voter/vote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ voterId, candidateId })
  });
  return response.json();
}

/**
 * Get election results
 */
export async function getResults() {
  const response = await fetch(`${API_BASE}/chain/results`);
  return response.json();
}

/**
 * Get the full blockchain
 */
export async function getChain() {
  const response = await fetch(`${API_BASE}/chain`);
  return response.json();
}

/**
 * Verify blockchain integrity
 */
export async function verifyChain() {
  const response = await fetch(`${API_BASE}/chain/verify`);
  return response.json();
}

/**
 * Get blockchain information (difficulty, block count, etc.)
 */
export async function getChainInfo() {
  const response = await fetch(`${API_BASE}/chain/info`);
  return response.json();
}

