const express = require('express');
const router = express.Router();
const candidates = require('../models/candidates');
const voters = require('../models/voters');
const election = require('../models/election');

/**
 * Get voter status
 * GET /api/voter/status/:voterId
 */
router.get('/status/:voterId', (req, res) => {
  const { voterId } = req.params;
  const voter = voters.getVoter(voterId);
  const electionInfo = election.getElectionInfo();
  
  res.json({
    success: true,
    electionActive: election.isElectionActive(),
    isRegistered: voters.isRegistered(voterId),
    hasVoted: voters.hasVoted(voterId),
    votedCandidateId: voter?.votedCandidateId || null,
    electionInfo: electionInfo
  });
});

/**
 * Get all candidates (public endpoint)
 * GET /api/voter/candidates
 */
router.get('/candidates', (req, res) => {
  res.json({ success: true, candidates: candidates.getCandidates() });
});

/**
 * Cast a vote
 * POST /api/voter/vote
 */
router.post('/vote', (req, res) => {
  const { voterId, candidateId } = req.body;
  
  // Validate input
  if (!voterId || voterId.trim() === '') {
    return res.status(400).json({ success: false, message: 'Voter ID is required' });
  }
  
  if (!candidateId) {
    return res.status(400).json({ success: false, message: 'Candidate ID is required' });
  }
  
  // Check if election is active
  if (!election.isElectionActive()) {
    return res.status(400).json({ success: false, message: 'Election is not currently active' });
  }
  
  // Check if voter is registered
  if (!voters.isRegistered(voterId)) {
    return res.status(400).json({ success: false, message: 'Voter is not registered' });
  }
  
  // Check if voter has already voted
  if (voters.hasVoted(voterId)) {
    return res.status(400).json({ success: false, message: 'Voter has already voted' });
  }
  
  // Check if candidate exists
  const candidate = candidates.getCandidateById(parseInt(candidateId));
  if (!candidate) {
    return res.status(400).json({ success: false, message: 'Invalid candidate ID' });
  }
  
  // Get blockchain instance from app (will be set in server.js)
  const blockchain = req.app.get('blockchain');
  
  // Add vote to blockchain
  const voteBlock = blockchain.addVoteBlock({
    voterId: voterId.trim(),
    candidateId: parseInt(candidateId),
    timestamp: Date.now()
  });
  
  // Mark voter as voted
  voters.markVoted(voterId.trim(), parseInt(candidateId));
  
  res.json({
    success: true,
    message: 'Vote cast successfully',
    block: {
      index: voteBlock.index,
      hash: voteBlock.hash,
      timestamp: voteBlock.timestamp
    },
    candidate: candidate
  });
});

module.exports = router;

