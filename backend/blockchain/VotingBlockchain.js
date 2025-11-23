const Block = require('./Block');
const fs = require('fs');
const path = require('path');

/**
 * VotingBlockchain class - manages the blockchain for voting
 */
class VotingBlockchain {
  constructor(difficulty = 3) {
    this.difficulty = difficulty; // Proof-of-Work difficulty (number of leading zeros)
    this.dataFilePath = path.join(__dirname, '../data/blockchain.json');
    this.ensureDataDirectory();
    
    // Initialize with genesis block, then try to load from file
    this.chain = [this.createGenesisBlock()];
    this.loadFromFile();
  }

  /**
   * Ensure the data directory exists
   */
  ensureDataDirectory() {
    const dataDir = path.dirname(this.dataFilePath);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
  }

  /**
   * Create the first block (genesis block) in the chain
   * @returns {Block} The genesis block
   */
  createGenesisBlock() {
    const genesisBlock = new Block(0, Date.now(), {
      type: 'genesis',
      message: 'Initial block in the voting blockchain'
    }, '0');
    // Mine the genesis block with current difficulty
    genesisBlock.mineBlock(this.difficulty);
    return genesisBlock;
  }

  /**
   * Get the latest block in the chain
   * @returns {Block} The most recent block
   */
  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  /**
   * Add a new vote block to the blockchain
   * Creates block, mines it with Proof-of-Work, then adds to chain
   * @param {Object} voteData - The vote data { voterId, candidateId }
   * @returns {Block} The newly created and mined block
   */
  addVoteBlock(voteData) {
    const newBlock = new Block(
      this.chain.length,
      Date.now(),
      voteData,
      this.getLatestBlock().hash
    );
    
    // Mine the block with Proof-of-Work before adding to chain
    console.log(`Mining block ${newBlock.index} with difficulty ${this.difficulty}...`);
    newBlock.mineBlock(this.difficulty);
    
    // Add to chain after mining is complete
    this.chain.push(newBlock);
    
    // Persist to file after adding block
    this.saveToFile();
    
    return newBlock;
  }

  /**
   * Verify the integrity of the blockchain
   * Checks that each block's hash is correct and links properly to previous block
   * Also validates Proof-of-Work by checking hash starts with required zeros
   * @returns {boolean} True if the chain is valid, false otherwise
   */
  isChainValid() {
    // Check genesis block
    const genesis = this.chain[0];
    if (genesis.hash !== genesis.calculateHash()) {
      console.error('Genesis block hash is invalid');
      return false;
    }
    
    // Check that genesis block hash starts with required zeros (PoW validation)
    const targetPrefix = '0'.repeat(this.difficulty);
    if (!genesis.hash.startsWith(targetPrefix)) {
      console.error('Genesis block does not meet Proof-of-Work requirement');
      return false;
    }

    // Check all subsequent blocks
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      // Verify current block's hash matches calculated hash
      if (currentBlock.hash !== currentBlock.calculateHash()) {
        console.error(`Block ${currentBlock.index} hash is invalid`);
        return false;
      }

      // Verify Proof-of-Work: hash must start with required zeros
      if (!currentBlock.hash.startsWith(targetPrefix)) {
        console.error(`Block ${currentBlock.index} does not meet Proof-of-Work requirement`);
        return false;
      }

      // Verify link to previous block
      if (currentBlock.previousHash !== previousBlock.hash) {
        console.error(`Block ${currentBlock.index} previous hash does not match`);
        return false;
      }
    }
    
    return true;
  }

  /**
   * Save the blockchain to a JSON file
   * Serializes the entire chain including all block properties (index, timestamp, data, previousHash, nonce, hash)
   */
  saveToFile() {
    try {
      const json = JSON.stringify(this.chain, null, 2);
      fs.writeFileSync(this.dataFilePath, json, 'utf8');
      console.log(`Blockchain saved to ${this.dataFilePath}`);
    } catch (error) {
      console.error('Error saving blockchain to file:', error);
    }
  }

  /**
   * Load the blockchain from a JSON file
   * Reconstructs Block instances from JSON data, preserving nonce and hash values
   * @returns {boolean} True if loaded successfully, false otherwise
   */
  loadFromFile() {
    try {
      if (!fs.existsSync(this.dataFilePath)) {
        console.log('No existing blockchain file found, using genesis block');
        return false;
      }

      const fileData = fs.readFileSync(this.dataFilePath, 'utf8');
      if (!fileData || fileData.trim() === '') {
        console.log('Blockchain file is empty, using genesis block');
        return false;
      }

      const parsed = JSON.parse(fileData);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        console.log('Invalid blockchain data, using genesis block');
        return false;
      }

      // Reconstruct Block instances from JSON data
      // Important: We restore the nonce and hash from file, not re-mine
      this.chain = parsed.map(obj => {
        const block = new Block(
          obj.index,
          obj.timestamp,
          obj.data,
          obj.previousHash
        );
        // Restore nonce and hash from saved data (don't re-mine)
        block.nonce = obj.nonce || 0;
        block.hash = obj.hash || block.calculateHash();
        return block;
      });

      console.log(`Blockchain loaded from file: ${this.chain.length} blocks`);
      return true;
    } catch (error) {
      console.error('Error loading blockchain from file, using genesis block:', error);
      // Keep the genesis block that was already created
      return false;
    }
  }

  /**
   * Get all vote blocks (excluding genesis block)
   * @returns {Array} Array of vote blocks
   */
  getVoteBlocks() {
    return this.chain.filter(block => block.index > 0 && block.data && block.data.voterId);
  }
}

module.exports = VotingBlockchain;

