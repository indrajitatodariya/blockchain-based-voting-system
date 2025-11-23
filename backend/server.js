const express = require('express');
const cors = require('cors');
const config = require('./config/config');
const VotingBlockchain = require('./blockchain/VotingBlockchain');
const adminRoutes = require('./routes/adminRoutes');
const voterRoutes = require('./routes/voterRoutes');
const chainRoutes = require('./routes/chainRoutes');

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize blockchain with difficulty (default: 3 leading zeros)
// Difficulty can be adjusted in config.js if needed
const blockchain = new VotingBlockchain(3);

// Make blockchain available to routes
app.set('blockchain', blockchain);

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/voter', voterRoutes);
app.use('/api/chain', chainRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Voting system API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// Start server
const PORT = config.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Voting System Backend running on http://localhost:${PORT}`);
  console.log(`📊 Blockchain initialized with ${blockchain.chain.length} block(s)`);
  console.log(`⛏️  Proof-of-Work difficulty: ${blockchain.difficulty} (${'0'.repeat(blockchain.difficulty)}...)`);
  console.log(`🔐 Admin password: ${config.ADMIN_PASSWORD}`);
});

