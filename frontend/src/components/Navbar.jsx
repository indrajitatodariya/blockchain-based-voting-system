function Navbar({ activeView, setActiveView }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>🗳️ Blockchain Voting System</h1>
      </div>
      <div className="navbar-links">
        <button
          className={activeView === 'admin' ? 'active' : ''}
          onClick={() => setActiveView('admin')}
        >
          Admin
        </button>
        <button
          className={activeView === 'voter' ? 'active' : ''}
          onClick={() => setActiveView('voter')}
        >
          Voter
        </button>
        <button
          className={activeView === 'results' ? 'active' : ''}
          onClick={() => setActiveView('results')}
        >
          Results
        </button>
        <button
          className={activeView === 'chain' ? 'active' : ''}
          onClick={() => setActiveView('chain')}
        >
          Blockchain
        </button>
      </div>
    </nav>
  )
}

export default Navbar

