const crypto = require('crypto');

/**
 * Block class representing a single block in the blockchain
 */
class Block {
  constructor(index, timestamp, data, previousHash = '') {
    this.index = index;
    this.timestamp = timestamp;
    this.data = data; // e.g., { voterId, candidateId } or system messages
    this.previousHash = previousHash;
    this.nonce = 0; // Proof-of-Work nonce (starts at 0)
    this.hash = this.calculateHash();
  }

  /**
   * Calculate the hash of this block using SHA-256
   * Includes nonce for Proof-of-Work mining
   * @returns {string} The hash of the block
   */
  calculateHash() {
    const dataString = JSON.stringify(this.data);
    const hashString = this.index + this.previousHash + this.timestamp + dataString + this.nonce;
    return crypto.createHash('sha256').update(hashString).digest('hex');
  }

  /**
   * Mine the block using Proof-of-Work
   * Repeatedly changes nonce until hash starts with required number of leading zeros
   * @param {number} difficulty - Number of leading zeros required in the hash
   */
  mineBlock(difficulty) {
    const targetPrefix = '0'.repeat(difficulty);
    
    // Keep incrementing nonce until hash starts with required zeros
    while (!this.hash.startsWith(targetPrefix)) {
      this.nonce++;
      this.hash = this.calculateHash();
    }
    
    console.log(`Block mined: ${this.hash} (nonce: ${this.nonce})`);
  }
}

module.exports = Block;

