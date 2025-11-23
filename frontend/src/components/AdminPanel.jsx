import { useState, useEffect } from 'react'
import {
  adminLogin,
  setElectionName,
  getElectionInfo,
  addCandidate,
  getCandidates,
  registerVoter,
  startElection,
  endElection
} from '../api'

function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [electionName, setElectionNameInput] = useState('')
  const [electionInfo, setElectionInfo] = useState(null)
  const [candidateName, setCandidateName] = useState('')
  const [candidates, setCandidates] = useState([])
  const [voterId, setVoterId] = useState('')

  useEffect(() => {
    if (isLoggedIn) {
      loadElectionInfo()
      loadCandidates()
    }
  }, [isLoggedIn])

  const loadElectionInfo = async () => {
    try {
      const result = await getElectionInfo()
      if (result.success) {
        setElectionInfo(result.election)
      }
    } catch (error) {
      setMessage('Error loading election info')
    }
  }

  const loadCandidates = async () => {
    try {
      const result = await getCandidates()
      if (result.success) {
        setCandidates(result.candidates)
      }
    } catch (error) {
      setMessage('Error loading candidates')
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const result = await adminLogin(password)
      if (result.success) {
        setIsLoggedIn(true)
        setMessage('Login successful!')
        loadElectionInfo()
        loadCandidates()
      } else {
        setMessage(result.message || 'Login failed')
      }
    } catch (error) {
      setMessage('Error connecting to server')
    }
  }

  const handleSetElectionName = async (e) => {
    e.preventDefault()
    try {
      const result = await setElectionName(electionName)
      if (result.success) {
        setMessage('Election name set successfully')
        setElectionNameInput('')
        loadElectionInfo()
      } else {
        setMessage(result.message || 'Failed to set election name')
      }
    } catch (error) {
      setMessage('Error setting election name')
    }
  }

  const handleAddCandidate = async (e) => {
    e.preventDefault()
    try {
      const result = await addCandidate(candidateName)
      if (result.success) {
        setMessage('Candidate added successfully')
        setCandidateName('')
        loadCandidates()
      } else {
        setMessage(result.message || 'Failed to add candidate')
      }
    } catch (error) {
      setMessage('Error adding candidate')
    }
  }

  const handleRegisterVoter = async (e) => {
    e.preventDefault()
    try {
      const result = await registerVoter(voterId)
      if (result.success) {
        setMessage(`Voter "${voterId}" registered successfully`)
        setVoterId('')
      } else {
        setMessage(result.message || 'Failed to register voter')
      }
    } catch (error) {
      setMessage('Error registering voter')
    }
  }

  const handleStartElection = async () => {
    try {
      const result = await startElection()
      if (result.success) {
        setMessage('Election started successfully')
        loadElectionInfo()
      } else {
        setMessage(result.message || 'Failed to start election')
      }
    } catch (error) {
      setMessage('Error starting election')
    }
  }

  const handleEndElection = async () => {
    try {
      const result = await endElection()
      if (result.success) {
        setMessage('Election ended successfully')
        loadElectionInfo()
      } else {
        setMessage(result.message || 'Failed to end election')
      }
    } catch (error) {
      setMessage('Error ending election')
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="panel">
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit">Login</button>
        </form>
        {message && <div className="message">{message}</div>}
      </div>
    )
  }

  return (
    <div className="panel">
      <h2>Admin Panel</h2>
      {message && <div className="message">{message}</div>}

      <section className="section">
        <h3>Election Management</h3>
        <form onSubmit={handleSetElectionName}>
          <div className="form-group">
            <label>Election Name:</label>
            <input
              type="text"
              value={electionName}
              onChange={(e) => setElectionNameInput(e.target.value)}
              placeholder="Enter election name"
              required
            />
          </div>
          <button type="submit">Set Election Name</button>
        </form>

        {electionInfo && (
          <div className="info-box">
            <p><strong>Current Election:</strong> {electionInfo.name || 'Not set'}</p>
            <p><strong>Status:</strong> {electionInfo.ended ? 'Ended' : electionInfo.started ? 'Active' : 'Not Started'}</p>
          </div>
        )}

        <div className="button-group">
          <button onClick={handleStartElection} disabled={electionInfo?.started}>
            Start Election
          </button>
          <button onClick={handleEndElection} disabled={!electionInfo?.started || electionInfo?.ended}>
            End Election
          </button>
        </div>
      </section>

      <section className="section">
        <h3>Candidate Management</h3>
        <form onSubmit={handleAddCandidate}>
          <div className="form-group">
            <label>Candidate Name:</label>
            <input
              type="text"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              placeholder="Enter candidate name"
              required
            />
          </div>
          <button type="submit">Add Candidate</button>
        </form>

        <div className="list-box">
          <h4>Candidates ({candidates.length}):</h4>
          {candidates.length === 0 ? (
            <p>No candidates added yet</p>
          ) : (
            <ul>
              {candidates.map(candidate => (
                <li key={candidate.id}>{candidate.id}. {candidate.name}</li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="section">
        <h3>Voter Registration</h3>
        <form onSubmit={handleRegisterVoter}>
          <div className="form-group">
            <label>Voter ID:</label>
            <input
              type="text"
              value={voterId}
              onChange={(e) => setVoterId(e.target.value)}
              placeholder="Enter voter ID (e.g., email, roll number)"
              required
            />
          </div>
          <button type="submit">Register Voter</button>
        </form>
      </section>
    </div>
  )
}

export default AdminPanel

