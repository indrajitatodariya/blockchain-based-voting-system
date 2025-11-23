const express = require('express');
const router = express.Router();
const config = require('../config/config');
const candidates = require('../models/candidates');
const voters = require('../models/voters');
const election = require('../models/election');

// Simple admin authentication (for demo purposes)
let isAdminLoggedIn = false;

/**
 * Admin login endpoint
 * POST /api/admin/login
 */
router.post('/login', (req, res) => {
  const { password } = req.body;
  
  if (password === config.ADMIN_PASSWORD) {
    isAdminLoggedIn = true;
    res.json({ success: true, message: 'Admin logged in successfully' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid password' });
  }
});

/**
 * Check if admin is logged in (middleware)
 */
function requireAdmin(req, res, next) {
  if (!isAdminLoggedIn) {
    return res.status(401).json({ success: false, message: 'Admin authentication required' });
  }
  next();
}

/**
 * Set election name
 * POST /api/admin/election
 */
router.post('/election', requireAdmin, (req, res) => {
  const { name } = req.body;
  
  if (!name || name.trim() === '') {
    return res.status(400).json({ success: false, message: 'Election name is required' });
  }
  
  election.setElectionName(name);
  res.json({ success: true, message: 'Election name set successfully', election: election.getElectionInfo() });
});

/**
 * Get election information
 * GET /api/admin/election
 */
router.get('/election', requireAdmin, (req, res) => {
  res.json({ success: true, election: election.getElectionInfo() });
});

/**
 * Add a candidate
 * POST /api/admin/candidates
 */
router.post('/candidates', requireAdmin, (req, res) => {
  const { name } = req.body;
  
  if (!name || name.trim() === '') {
    return res.status(400).json({ success: false, message: 'Candidate name is required' });
  }
  
  // Only allow adding candidates if election hasn't started
  if (election.isElectionActive() || election.getElectionInfo().ended) {
    return res.status(400).json({ success: false, message: 'Cannot add candidates after election has started' });
  }
  
  const candidate = candidates.addCandidate(name);
  res.json({ success: true, message: 'Candidate added successfully', candidate });
});

/**
 * Get all candidates
 * GET /api/admin/candidates
 */
router.get('/candidates', requireAdmin, (req, res) => {
  res.json({ success: true, candidates: candidates.getCandidates() });
});

/**
 * Register a voter
 * POST /api/admin/voters
 */
router.post('/voters', requireAdmin, (req, res) => {
  const { voterId } = req.body;
  
  if (!voterId || voterId.trim() === '') {
    return res.status(400).json({ success: false, message: 'Voter ID is required' });
  }
  
  const voter = voters.registerVoter(voterId.trim());
  res.json({ success: true, message: 'Voter registered successfully', voter });
});

/**
 * Start the election
 * POST /api/admin/start
 */
router.post('/start', requireAdmin, (req, res) => {
  const electionInfo = election.getElectionInfo();
  
  if (electionInfo.name === '') {
    return res.status(400).json({ success: false, message: 'Please set an election name first' });
  }
  
  if (candidates.getCandidates().length === 0) {
    return res.status(400).json({ success: false, message: 'Please add at least one candidate first' });
  }
  
  election.startElection();
  res.json({ success: true, message: 'Election started successfully', election: election.getElectionInfo() });
});

/**
 * End the election
 * POST /api/admin/end
 */
router.post('/end', requireAdmin, (req, res) => {
  election.endElection();
  res.json({ success: true, message: 'Election ended successfully', election: election.getElectionInfo() });
});

module.exports = router;

