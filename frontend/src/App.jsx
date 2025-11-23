import { useState } from 'react'
import Navbar from './components/Navbar'
import AdminPanel from './components/AdminPanel'
import VoterPanel from './components/VoterPanel'
import Results from './components/Results'
import ChainView from './components/ChainView'

function App() {
  const [activeView, setActiveView] = useState('admin')

  return (
    <div className="app">
      <Navbar activeView={activeView} setActiveView={setActiveView} />
      <main className="main-content">
        {activeView === 'admin' && <AdminPanel />}
        {activeView === 'voter' && <VoterPanel />}
        {activeView === 'results' && <Results />}
        {activeView === 'chain' && <ChainView />}
      </main>
    </div>
  )
}

export default App

