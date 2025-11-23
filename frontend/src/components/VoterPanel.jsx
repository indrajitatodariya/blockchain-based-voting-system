import { useState, useEffect } from 'react'
import { getVoterStatus, getVoterCandidates, vote } from '../api'

function VoterPanel() {
  const [voterId, setVoterId] = useState('')
  const [status, setStatus] = useState(null)
  const [candidates, setCandidates] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleCheckStatus = async (e) => {
    e.preventDefault()
    if (!voterId.trim()) {
      setMessage('Please enter a voter ID')
      return
    }

    setLoading(true)
    setMessage('')
    try {
      const statusResult = await getVoterStatus(voterId.trim())
      if (statusResult.success) {
        setStatus(statusResult)
      } else {
        setMessage('Error checking status')
      }

      const candidatesResult = await getVoterCandidates()
      if (candidatesResult.success) {
        setCandidates(candidatesResult.candidates)
      }
    } catch (error) {
      setMessage('Error connecting to server')
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async (candidateId) => {
    if (!voterId.trim()) {
      setMessage('Please enter a voter ID first')
      return
    }

    setLoading(true)
    setMessage('')
    try {
      const result = await vote(voterId.trim(), candidateId)
      if (result.success) {
        setMessage(`✅ Vote cast successfully for ${result.candidate.name}!`)
        // Refresh status
        const statusResult = await getVoterStatus(voterId.trim())
        if (statusResult.success) {
          setStatus(statusResult)
        }
      } else {
        setMessage(result.message || 'Failed to cast vote')
      }
    } catch (error) {
      setMessage('Error casting vote')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="panel">
      <h2>Voter Panel</h2>
      {message && <div className={`message ${message.includes('✅') ? 'success' : ''}`}>{message}</div>}

      <section className="section">
        <form onSubmit={handleCheckStatus}>
          <div className="form-group">
            <label>Enter Your Voter ID:</label>
            <input
              type="text"
              value={voterId}
              onChange={(e) => setVoterId(e.target.value)}
              placeholder="Enter your voter ID"
              required
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Checking...' : 'Check Status'}
          </button>
        </form>
      </section>

      {status && (
        <section className="section">
          <h3>Your Status</h3>
          <div className="info-box">
            <p><strong>Election Active:</strong> {status.electionActive ? '✅ Yes' : '❌ No'}</p>
            <p><strong>Registered:</strong> {status.isRegistered ? '✅ Yes' : '❌ No'}</p>
            <p><strong>Has Voted:</strong> {status.hasVoted ? '✅ Yes' : '❌ No'}</p>
            {status.hasVoted && status.votedCandidateId && (
              <p><strong>Voted For:</strong> Candidate ID {status.votedCandidateId}</p>
            )}
            {status.electionInfo && (
              <p><strong>Election:</strong> {status.electionInfo.name || 'Not set'}</p>
            )}
          </div>
        </section>
      )}

      {status && status.electionActive && status.isRegistered && !status.hasVoted && (
        <section className="section">
          <h3>Cast Your Vote</h3>
          {candidates.length === 0 ? (
            <p>No candidates available</p>
          ) : (
            <div className="candidates-list">
              {candidates.map(candidate => (
                <div key={candidate.id} className="candidate-card">
                  <div className="candidate-info">
                    <strong>{candidate.name}</strong>
                    <span>ID: {candidate.id}</span>
                  </div>
                  <button
                    onClick={() => handleVote(candidate.id)}
                    disabled={loading}
                    className="vote-button"
                  >
                    Vote
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {status && status.hasVoted && (
        <section className="section">
          <div className="info-box success">
            <p>✅ You have already voted!</p>
            {status.votedCandidateId && (
              <p>You voted for Candidate ID: {status.votedCandidateId}</p>
            )}
          </div>
        </section>
      )}
    </div>
  )
}

export default VoterPanel

