/**
 * Election model - manages election state in memory
 */
let electionName = '';
let started = false;
let ended = false;

/**
 * Set the election name
 * @param {string} name - The name of the election
 */
function setElectionName(name) {
  electionName = name.trim();
}

/**
 * Get election information
 * @returns {Object} Election info object
 */
function getElectionInfo() {
  return {
    name: electionName,
    started: started,
    ended: ended
  };
}

/**
 * Start the election
 */
function startElection() {
  started = true;
  ended = false;
}

/**
 * End the election
 */
function endElection() {
  ended = true;
}

/**
 * Check if the election is currently active
 * @returns {boolean} True if election is active (started and not ended)
 */
function isElectionActive() {
  return started && !ended;
}

/**
 * Reset election state (useful for testing/resetting)
 */
function resetElection() {
  electionName = '';
  started = false;
  ended = false;
}

module.exports = {
  setElectionName,
  getElectionInfo,
  startElection,
  endElection,
  isElectionActive,
  resetElection
};

