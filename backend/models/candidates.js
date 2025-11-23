/**
 * Candidates model - manages candidate data in memory
 */
let candidates = [];
let nextId = 1;

/**
 * Add a new candidate
 * @param {string} name - The candidate's name
 * @returns {Object} The created candidate object
 */
function addCandidate(name) {
  const candidate = {
    id: nextId++,
    name: name.trim()
  };
  candidates.push(candidate);
  return candidate;
}

/**
 * Get all candidates
 * @returns {Array} Array of all candidates
 */
function getCandidates() {
  return candidates;
}

/**
 * Get a candidate by ID
 * @param {number} id - The candidate's ID
 * @returns {Object|null} The candidate object or null if not found
 */
function getCandidateById(id) {
  return candidates.find(c => c.id === id) || null;
}

/**
 * Clear all candidates (useful for resetting)
 */
function clearCandidates() {
  candidates = [];
  nextId = 1;
}

module.exports = {
  addCandidate,
  getCandidates,
  getCandidateById,
  clearCandidates
};

