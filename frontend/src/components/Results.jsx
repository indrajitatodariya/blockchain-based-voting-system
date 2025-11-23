import { useState, useEffect } from 'react'
import { getResults } from '../api'

function Results() {
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const loadResults = async () => {
    setLoading(true)
    setMessage('')
    try {
      const result = await getResults()
      if (result.success) {
        setResults(result)
      } else {
        setMessage('Error loading results')
      }
    } catch (error) {
      setMessage('Error connecting to server')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadResults()
  }, [])

  return (
    <div className="panel">
      <h2>Election Results</h2>
      <button onClick={loadResults} disabled={loading} className="refresh-button">
        {loading ? 'Loading...' : '🔄 Refresh Results'}
      </button>
      {message && <div className="message">{message}</div>}

      {results && (
        <section className="section">
          <div className="info-box">
            <p><strong>Total Votes Cast:</strong> {results.totalVotes}</p>
          </div>

          {results.results && results.results.length > 0 ? (
            <div className="results-table">
              <table>
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Candidate Name</th>
                    <th>Vote Count</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {results.results.map((result, index) => {
                    const percentage = results.totalVotes > 0
                      ? ((result.voteCount / results.totalVotes) * 100).toFixed(2)
                      : '0.00'
                    return (
                      <tr key={result.candidateId}>
                        <td>{index + 1}</td>
                        <td>{result.candidateName}</td>
                        <td>{result.voteCount}</td>
                        <td>{percentage}%</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p>No votes have been cast yet.</p>
          )}
        </section>
      )}
    </div>
  )
}

export default Results

