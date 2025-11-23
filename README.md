# Blockchain Voting System

A complete blockchain-style voting system built with pure JavaScript (Node.js + Express + React). This system simulates blockchain behavior using in-memory data structures and demonstrates core blockchain concepts like block hashing, chain linking, and integrity verification.

## 🎯 Features

- **Admin Panel**: Create elections, add candidates, register voters, start/end elections
- **Voter Panel**: Check status and cast votes
- **Results View**: Real-time election results with vote counts
- **Blockchain View**: Visualize the entire blockchain and verify integrity
- **Blockchain Implementation**: Custom JavaScript blockchain with SHA-256 hashing
- **Data Persistence**: Optional JSON file persistence for blockchain data

## 📁 Project Structure

```
js-blockchain-voting/
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── config/
│   │   └── config.js
│   ├── blockchain/
│   │   ├── Block.js
│   │   └── VotingBlockchain.js
│   ├── models/
│   │   ├── candidates.js
│   │   ├── voters.js
│   │   └── election.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── voterRoutes.js
│   │   └── chainRoutes.js
│   └── data/
│       └── blockchain.json (auto-generated)
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api.js
        ├── components/
        │   ├── Navbar.jsx
        │   ├── AdminPanel.jsx
        │   ├── VoterPanel.jsx
        │   ├── Results.jsx
        │   └── ChainView.jsx
        └── styles/
            └── global.css
```

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)

### Step 1: Set Up Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm start
   ```

   The backend will start on `http://localhost:5000`

   You should see:
   ```
   🚀 Voting System Backend running on http://localhost:5000
   📊 Blockchain initialized with 1 block(s)
   🔐 Admin password: admin123
   ```

### Step 2: Set Up Frontend

1. Open a **new terminal window** (keep the backend running)

2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will start on `http://localhost:5173` (Vite will automatically open it in your browser)

## 📖 How to Use

### 1. Admin Panel

1. Click on **"Admin"** in the navigation bar
2. **Login** with the default password: `admin123`
3. **Set Election Name**: Enter a name for your election (e.g., "Student Council Election 2024")
4. **Add Candidates**: 
   - Enter candidate names one by one
   - Click "Add Candidate" for each
   - You can add multiple candidates
5. **Register Voters**:
   - Enter voter IDs (can be email, roll number, or any unique string)
   - Click "Register Voter" for each voter
   - Register all voters who will participate
6. **Start Election**: 
   - Once candidates and voters are added, click "Start Election"
   - After starting, you cannot add more candidates
7. **End Election**: 
   - When voting is complete, click "End Election" to close voting

### 2. Voter Panel

1. Click on **"Voter"** in the navigation bar
2. **Enter Your Voter ID**: Type the ID you were registered with
3. **Check Status**: Click "Check Status" to see:
   - Whether the election is active
   - Whether you are registered
   - Whether you have already voted
4. **Cast Your Vote**:
   - If registered and election is active, you'll see a list of candidates
   - Click "Vote" next to your preferred candidate
   - You can only vote once per election
5. **View Your Vote**: After voting, the status will show which candidate you voted for

### 3. Results View

1. Click on **"Results"** in the navigation bar
2. View real-time election results:
   - Total votes cast
   - Vote count per candidate
   - Percentage of votes
   - Results sorted by vote count (highest first)
3. Click **"🔄 Refresh Results"** to update the results

### 4. Blockchain View

1. Click on **"Blockchain"** in the navigation bar
2. View the entire blockchain:
   - **Blockchain Integrity**: Shows whether the chain is valid (✅ VALID or ❌ INVALID)
   - **Block List**: All blocks in the chain
3. **Expand Blocks**: Click on any block to see details:
   - Block index
   - Timestamp
   - Previous hash (links to previous block)
   - Current hash (SHA-256 hash of block data)
   - Data (vote information or genesis message)
4. Click **"🔄 Refresh Blockchain"** to reload the chain

## 🔐 Default Credentials

- **Admin Password**: `admin123`

You can change this in `backend/config/config.js`

## 🧪 Testing the System

### Complete Workflow Example:

1. **Admin Setup**:
   - Login as admin
   - Set election name: "Test Election"
   - Add candidates: "Alice", "Bob", "Charlie"
   - Register voters: "voter1@test.com", "voter2@test.com", "voter3@test.com"
   - Start election

2. **Voting**:
   - Switch to Voter panel
   - Enter "voter1@test.com" → Check Status → Vote for "Alice"
   - Enter "voter2@test.com" → Check Status → Vote for "Bob"
   - Enter "voter3@test.com" → Check Status → Vote for "Alice"

3. **View Results**:
   - Go to Results page
   - See: Alice (2 votes), Bob (1 vote), Charlie (0 votes)

4. **Verify Blockchain**:
   - Go to Blockchain view
   - Verify integrity shows ✅ VALID
   - Expand blocks to see vote data
   - Each vote is stored as a separate block

5. **End Election**:
   - Go back to Admin panel
   - Click "End Election"

## 🔧 Technical Details

### Blockchain Implementation

- **Block Structure**:
  - `index`: Block position in chain
  - `timestamp`: When block was created
  - `data`: Vote data or system messages
  - `previousHash`: Hash of previous block (creates chain link)
  - `hash`: SHA-256 hash of current block

- **Hashing**: Uses Node.js built-in `crypto` module with SHA-256
- **Chain Validation**: Verifies each block's hash and links to previous block
- **Persistence**: Blockchain automatically saves to `backend/data/blockchain.json`

### API Endpoints

**Admin Routes** (`/api/admin`):
- `POST /login` - Admin login
- `POST /election` - Set election name
- `GET /election` - Get election info
- `POST /candidates` - Add candidate
- `GET /candidates` - Get all candidates
- `POST /voters` - Register voter
- `POST /start` - Start election
- `POST /end` - End election

**Voter Routes** (`/api/voter`):
- `GET /status/:voterId` - Get voter status
- `GET /candidates` - Get candidates list
- `POST /vote` - Cast a vote

**Chain Routes** (`/api/chain`):
- `GET /` - Get full blockchain
- `GET /verify` - Verify chain integrity
- `GET /results` - Get election results

## 🛠️ Development

### Backend Development

- Main server file: `backend/server.js`
- Blockchain logic: `backend/blockchain/`
- Data models: `backend/models/`
- API routes: `backend/routes/`

### Frontend Development

- Main app: `frontend/src/App.jsx`
- Components: `frontend/src/components/`
- API helper: `frontend/src/api.js`
- Styles: `frontend/src/styles/global.css`

## 📝 Notes

- This is a **demonstration system** for educational purposes
- Data is stored **in-memory** (except blockchain JSON file)
- Server restart will reset candidates, voters, and election state (but blockchain persists)
- No real blockchain network - this simulates blockchain concepts in JavaScript
- Admin authentication is simplified (no JWT) for demo purposes

## 🐛 Troubleshooting

**Backend won't start:**
- Check if port 5000 is already in use
- Ensure all dependencies are installed (`npm install` in backend folder)
- Check Node.js version (should be v14+)

**Frontend won't start:**
- Check if port 5173 is already in use
- Ensure all dependencies are installed (`npm install` in frontend folder)
- Check that backend is running on port 5000

**API calls fail:**
- Ensure backend server is running
- Check CORS settings in `backend/server.js`
- Verify API base URL in `frontend/src/api.js` matches backend port

**Can't vote:**
- Ensure election has been started
- Verify voter is registered
- Check that voter hasn't already voted

## 📄 License

MIT License - Feel free to use this for educational purposes.

---

**Built with ❤️ using pure JavaScript**

