/**
 * Voters model - manages voter registration and voting status in memory
 */
const voters = {}; // voterId -> { id, isRegistered, hasVoted, votedCandidateId }

/**
 * Register a new voter
 * @param {string} voterId - The voter's unique identifier
 * @returns {Object} The voter object
 */
function registerVoter(voterId) {
  if (!voters[voterId]) {
    voters[voterId] = {
      id: voterId,
      isRegistered: true,
      hasVoted: false,
      votedCandidateId: null
    };
  } else {
    voters[voterId].isRegistered = true;
  }
  return voters[voterId];
}

/**
 * Check if a voter is registered
 * @param {string} voterId - The voter's unique identifier
 * @returns {boolean} True if registered, false otherwise
 */
function isRegistered(voterId) {
  return voters[voterId]?.isRegistered === true;
}

/**
 * Check if a voter has already voted
 * @param {string} voterId - The voter's unique identifier
 * @returns {boolean} True if voted, false otherwise
 */
function hasVoted(voterId) {
  return voters[voterId]?.hasVoted === true;
}

/**
 * Mark a voter as having voted for a candidate
 * @param {string} voterId - The voter's unique identifier
 * @param {number} candidateId - The candidate's ID
 */
function markVoted(voterId, candidateId) {
  if (voters[voterId]) {
    voters[voterId].hasVoted = true;
    voters[voterId].votedCandidateId = candidateId;
  }
}

/**
 * Get voter information
 * @param {string} voterId - The voter's unique identifier
 * @returns {Object|null} The voter object or null if not found
 */
function getVoter(voterId) {
  return voters[voterId] || null;
}

/**
 * Get all registered voters
 * @returns {Array} Array of all voter objects
 */
function getAllVoters() {
  return Object.values(voters);
}

/**
 * Clear all voters (useful for resetting)
 */
function clearVoters() {
  Object.keys(voters).forEach(key => delete voters[key]);
}

module.exports = {
  registerVoter,
  isRegistered,
  hasVoted,
  markVoted,
  getVoter,
  getAllVoters,
  clearVoters
};

