import { useState, useEffect } from 'react'
import { getChain, verifyChain, getChainInfo } from '../api'

function ChainView() {
  const [chain, setChain] = useState(null)
  const [isValid, setIsValid] = useState(null)
  const [chainInfo, setChainInfo] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [expandedBlocks, setExpandedBlocks] = useState(new Set())

  const loadChain = async () => {
    setLoading(true)
    setMessage('')
    try {
      const chainResult = await getChain()
      if (chainResult.success) {
        setChain(chainResult.chain)
      } else {
        setMessage('Error loading blockchain')
      }

      const verifyResult = await verifyChain()
      if (verifyResult.success) {
        setIsValid(verifyResult.valid)
      }

      const infoResult = await getChainInfo()
      if (infoResult.success) {
        setChainInfo(infoResult.info)
      }
    } catch (error) {
      setMessage('Error connecting to server')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadChain()
  }, [])

  const toggleBlock = (index) => {
    const newExpanded = new Set(expandedBlocks)
    if (newExpanded.has(index)) {
      newExpanded.delete(index)
    } else {
      newExpanded.add(index)
    }
    setExpandedBlocks(newExpanded)
  }

  const shortenHash = (hash) => {
    if (!hash) return 'N/A'
    return `${hash.substring(0, 10)}...${hash.substring(hash.length - 10)}`
  }

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString()
  }

  return (
    <div className="panel">
      <h2>Blockchain View</h2>
      <button onClick={loadChain} disabled={loading} className="refresh-button">
        {loading ? 'Loading...' : '🔄 Refresh Blockchain'}
      </button>
      {message && <div className="message">{message}</div>}

      {isValid !== null && (
        <section className="section">
          <div className={`info-box ${isValid ? 'success' : 'error'}`}>
            <h3>Blockchain Integrity: {isValid ? '✅ VALID' : '❌ INVALID'}</h3>
            <p>The blockchain integrity check verifies that all blocks are properly linked, their hashes are correct, and Proof-of-Work requirements are met.</p>
          </div>
        </section>
      )}

      {chainInfo && (
        <section className="section">
          <div className="info-box">
            <h3>Blockchain Information</h3>
            <p><strong>Proof-of-Work Difficulty:</strong> {chainInfo.difficulty} (hash must start with {chainInfo.difficulty > 0 ? '0'.repeat(chainInfo.difficulty) : 'none'}...)</p>
            <p><strong>Total Blocks:</strong> {chainInfo.totalBlocks}</p>
            <p><strong>Latest Block Index:</strong> {chainInfo.latestBlockIndex}</p>
            <p><strong>Latest Block Hash:</strong> <code className="hash-code">{chainInfo.latestBlockHash.substring(0, 20)}...</code></p>
          </div>
        </section>
      )}

      {chain && (
        <section className="section">
          <h3>Blockchain ({chain.length} blocks)</h3>
          <div className="chain-container">
            {chain.map((block, index) => {
              const isExpanded = expandedBlocks.has(block.index)
              const isGenesis = block.index === 0
              
              return (
                <div key={block.index} className="block-card">
                  <div className="block-header" onClick={() => toggleBlock(block.index)}>
                    <div className="block-title">
                      <span className="block-index">Block #{block.index}</span>
                      {isGenesis && <span className="genesis-badge">Genesis</span>}
                    </div>
                    <span className="toggle-icon">{isExpanded ? '▼' : '▶'}</span>
                  </div>
                  
                  {isExpanded && (
                    <div className="block-details">
                      <div className="block-field">
                        <strong>Index:</strong> {block.index}
                      </div>
                      <div className="block-field">
                        <strong>Timestamp:</strong> {formatTimestamp(block.timestamp)}
                      </div>
                      <div className="block-field">
                        <strong>Previous Hash:</strong> 
                        <code className="hash-code">{shortenHash(block.previousHash)}</code>
                      </div>
                      <div className="block-field">
                        <strong>Hash:</strong>
                        <code className="hash-code">{shortenHash(block.hash)}</code>
                      </div>
                      <div className="block-field">
                        <strong>Nonce (Proof-of-Work):</strong> {block.nonce !== undefined ? block.nonce : 'N/A'}
                        {block.nonce !== undefined && (
                          <span className="nonce-info"> (mined after {block.nonce} iterations)</span>
                        )}
                      </div>
                      <div className="block-field">
                        <strong>Data:</strong>
                        <pre className="data-pre">{JSON.stringify(block.data, null, 2)}</pre>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}

export default ChainView

