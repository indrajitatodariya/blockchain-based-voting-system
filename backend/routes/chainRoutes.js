const express = require('express');
const router = express.Router();
const candidates = require('../models/candidates');

/**
 * Get the full blockchain
 * GET /api/chain
 */
router.get('/', (req, res) => {
  const blockchain = req.app.get('blockchain');
  res.json({ success: true, chain: blockchain.chain, length: blockchain.chain.length });
});

/**
 * Verify blockchain integrity
 * GET /api/chain/verify
 */
router.get('/verify', (req, res) => {
  const blockchain = req.app.get('blockchain');
  const isValid = blockchain.isChainValid();
  res.json({ success: true, valid: isValid });
});

/**
 * Get election results
 * GET /api/chain/results
 */
router.get('/results', (req, res) => {
  const blockchain = req.app.get('blockchain');
  const voteBlocks = blockchain.getVoteBlocks();
  
  // Count votes per candidate
  const voteCounts = {};
  
  voteBlocks.forEach(block => {
    const candidateId = block.data.candidateId;
    if (candidateId) {
      voteCounts[candidateId] = (voteCounts[candidateId] || 0) + 1;
    }
  });
  
  // Format results with candidate names
  const results = Object.keys(voteCounts).map(candidateId => {
    const candidate = candidates.getCandidateById(parseInt(candidateId));
    return {
      candidateId: parseInt(candidateId),
      candidateName: candidate ? candidate.name : 'Unknown',
      voteCount: voteCounts[candidateId]
    };
  });
  
  // Include candidates with 0 votes
  const allCandidates = candidates.getCandidates();
  allCandidates.forEach(candidate => {
    if (!voteCounts[candidate.id]) {
      results.push({
        candidateId: candidate.id,
        candidateName: candidate.name,
        voteCount: 0
      });
    }
  });
  
  // Sort by vote count (descending)
  results.sort((a, b) => b.voteCount - a.voteCount);
  
  res.json({ success: true, results, totalVotes: voteBlocks.length });
});

/**
 * Get blockchain information
 * GET /api/chain/info
 */
router.get('/info', (req, res) => {
  const blockchain = req.app.get('blockchain');
  const latestBlock = blockchain.getLatestBlock();
  
  res.json({
    success: true,
    info: {
      difficulty: blockchain.difficulty,
      totalBlocks: blockchain.chain.length,
      latestBlockIndex: latestBlock.index,
      latestBlockTimestamp: latestBlock.timestamp,
      latestBlockHash: latestBlock.hash,
      chainValid: blockchain.isChainValid()
    }
  });
});

module.exports = router;

