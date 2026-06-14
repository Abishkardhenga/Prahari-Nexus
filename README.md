# PRAHARI NEXUS

**AI-Powered Criminal Intelligence System for Nepal Police**

> "Every complaint is a clue. Prahari Nexus connects them."

---

## The Problem

Nepal Police receives thousands of cybercrime complaints every year, but faces critical challenges:

- ❌ **Isolated Cases**: Each complaint is treated as a separate, disconnected incident
- ❌ **Missed Patterns**: When 50 victims report the same phone number or crypto wallet, the system doesn't link them
- ❌ **Manual Analysis**: Investigators spend hours manually reviewing screenshots and documents
- ❌ **No Cross-District Coordination**: Cases from Kathmandu, Pokhara, and Chitwan remain siloed
- ❌ **Hidden Networks**: Organized fraud rings remain undetected and continue operating

### Current Reality: A Real Scenario

```
🔴 A scammer defrauds victims across Kathmandu, Pokhara, and Chitwan
   ├─ Each district files separate FIRs
   ├─ Investigators manually analyze evidence
   ├─ The connection is never discovered
   └─ The criminal continues operating

Result:
  • 3 separate complaints
  • 1 criminal network
  • 0 connections discovered
  • NPR 495,000 lost across victims
```

**The Gap**: Nepal Police has complaint registration systems, but lacks an intelligence layer that connects the dots.

---

## Our Solution

An **AI-powered intelligence platform** that automatically extracts criminal identifiers from complaints and evidence, links related cases across districts, and surfaces hidden criminal networks for investigators.

> **Transforming isolated cases into actionable intelligence**

---

## Core Capabilities & Features

### 🤖 1. Entity Extraction
AI analyzes complaint text, screenshots, and documents to automatically extract:
- Phone numbers
- Email addresses
- Social media handles (Instagram, Facebook, TikTok)
- Crypto wallets
- Bank accounts
- Names and identifiers

### 🔗 2. Automatic Case Linking
When a new complaint contains an identifier matching previous cases, the system:
- Automatically links them
- Alerts investigators
- Builds case clusters

### 🕸️ 3. Network Visualization
Interactive graph showing connections between:
- Criminals
- Victims
- Shared identifiers
- Revealing organized crime patterns

### 🌐 4. Cross-District Intelligence
Real-time intelligence sharing across all **77 districts** without manual coordination

### 📋 5. Investigation Summaries
AI-generated briefings for each case cluster:
- Timeline of events
- Victim count
- Total amount defrauded
- Geographic spread
- Common identifiers

---

## What Makes Prahari Nexus Powerful?

✅ **Hours of manual analysis become minutes**  
✅ **Police gain a national view of criminal activity**  
✅ **Hidden criminal organizations become visible**  
✅ **Faster decision-making and better situational awareness**

---

## How It Works

```
1. Citizen Files Complaint
   (via existing systems or Prahari Nexus app)
          ↓
2. AI Extracts Identifiers
   (phone, wallet, username, etc.)
          ↓
3. System Searches for Matches in Database
          ↓
4. Match Found?
   → Link Cases + Alert Investigators
          ↓
5. Build/Update Criminal Network Graph
          ↓
6. Generate Intelligence Report for Police
```

---

## Example Scenario

### Timeline of Detection

**Day 1**: Victim in Kathmandu reports fraud  
- Scammer used phone: `+977-98XXXXXXXX`
- Instagram handle: `@fake_trader`

**Day 3**: Victim in Pokhara reports similar fraud  
- Same Instagram handle detected: `@fake_trader`
- System auto-links cases

**Day 5**: Victim in Biratnagar reports fraud  
- Same phone number detected: `+977-98XXXXXXXX`
- Network pattern emerges

### Prahari Nexus Output:

```
🚨 ALERT: 3 complaints linked to organized fraud network

Operating across: 3 districts (Kathmandu, Pokhara, Biratnagar)
Common identifiers:
  • Phone: +977-98XXXXXXXX
  • Instagram: @fake_trader
  
Estimated loss: NPR 4,50,000
Recommendation: Coordinated investigation required
```

---

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **react-force-graph-2d** - D3-based network visualization
- **Firebase** - Authentication and real-time data sync

### Backend
- **Node.js + Express** - REST API server
- **Neo4j** - Graph database for network analysis
- **Google Gemini AI** - Entity extraction from text and images
- **Firebase** - Authentication, cloud functions, and storage
- **JWT** - Secure token-based authentication
- **bcryptjs** - Password hashing

### Mobile
- **React Native + Expo** - Cross-platform mobile app
- **TypeScript** - Type-safe mobile development
- **Expo Router** - File-based navigation
- **Firebase** - Backend services and authentication

### Infrastructure
- **Docker** - Containerization for Neo4j
- **Docker Compose** - Multi-container orchestration

---

## Project Structure

```
PrahariNexus/
├── frontend/                      # Next.js web application
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── login/                # Authentication
│   │   ├── dashboard/            # Complaints dashboard
│   │   ├── submit/               # Complaint submission
│   │   ├── network/              # Network visualization
│   │   ├── heatmap/              # Geographic heat map
│   │   └── complaint/[id]/       # Complaint details
│   ├── components/
│   │   ├── ComplaintForm.tsx     # Submission form
│   │   ├── NetworkGraph.tsx      # Force-directed graph
│   │   ├── StatsBar.tsx          # Statistics display
│   │   ├── DashboardLayout.tsx   # Layout wrapper
│   │   └── ProtectedRoute.tsx    # Auth guard
│   └── lib/
│       ├── api.ts                # API client
│       └── auth.ts               # Authentication utilities
│
├── backend/                       # Node.js Express API
│   ├── server.js                 # Main server
│   ├── middleware/
│   │   └── auth.js               # JWT authentication
│   ├── services/
│   │   ├── gemini.js             # AI entity extraction
│   │   └── neo4j.js              # Graph operations
│   ├── data/
│   │   └── complaints.json       # Complaint storage
│   └── scripts/
│       ├── comprehensive-seed-data.js
│       ├── inject-butwal-cases.js
│       └── sync-neo4j.js
│
└── appp/                          # React Native mobile app
    ├── app/
    │   ├── index.tsx             # Home screen
    │   ├── complaint/            # Multi-step form
    │   │   ├── step1.tsx         # Basic info
    │   │   ├── step2.tsx         # Incident details
    │   │   ├── step3.tsx         # Evidence upload
    │   │   ├── step4.tsx         # Additional info
    │   │   ├── step5.tsx         # Review
    │   │   └── success.tsx       # Confirmation
    │   └── _layout.tsx           # Root layout
    ├── components/
    │   ├── FormInput.tsx
    │   └── FormPicker.tsx
    ├── lib/
    │   ├── storage/
    │   │   └── complaints.ts     # Local persistence
    │   ├── utils/
    │   │   └── pdfGenerator.ts   # PDF generation
    │   └── validation/
    │       └── schemas.ts        # Form validation
    └── constants/
        └── nepalData.ts          # Districts & categories
```

---

## Quick Start

> 🐳 **Docker Setup**: For complete Docker deployment guide, see [DOCKER.md](./DOCKER.md)

### Prerequisites

- Node.js 18+ and npm
- Docker Desktop (for Neo4j)
- Google Gemini API key
- Firebase project (optional, for auth features)

### 1. Clone and Install

```bash
# Clone repository
git clone <repository-url>
cd Team-Prahari-Nexus

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Install mobile app dependencies (optional)
cd ../appp
npm install
```

### 2. Environment Setup

**Backend** (`backend/.env`):
```env
GEMINI_API_KEY=your_gemini_api_key_here
NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=password123
PORT=5001
JWT_SECRET=your_jwt_secret_here
```

**Frontend** (`frontend/.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:5001
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
```

**Mobile App** (`appp/.env`):
```env
EXPO_PUBLIC_API_URL=http://localhost:5001
```

### 3. Start Neo4j with Docker

```bash
cd backend
docker compose up -d
```

Neo4j runs on:
- Bolt: `localhost:7687`
- Browser: `http://localhost:7474`

### 4. Seed Test Data (Optional)

```bash
# Generate comprehensive sample data
node backend/scripts/comprehensive-seed-data.js

# Inject Butwal-specific cases
node backend/scripts/inject-butwal-cases.js

# Sync data to Neo4j graph
node backend/scripts/sync-neo4j.js
```

### 5. Start Servers

**Terminal 1 - Backend:**
```bash
cd backend
node server.js
# Server runs on http://localhost:5001
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# App runs on http://localhost:3000
```

**Terminal 3 - Mobile App (Optional):**
```bash
cd appp
npx expo start
# Scan QR code with Expo Go app
```

### 6. Open Application

Navigate to [http://localhost:3000](http://localhost:3000)

**Default Login Credentials** (if auth is enabled):
```
Username: admin
Password: admin123
```

---

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Complaints
- `POST /api/complaints` - Submit new complaint
- `GET /api/complaints` - List all complaints
- `GET /api/complaints/:id` - Get complaint details
- `PATCH /api/complaints/:id` - Update complaint

### Analytics
- `GET /api/stats` - Dashboard statistics
- `GET /api/network` - Network graph data (Neo4j)
- `GET /api/heatmap` - Geographic distribution data

### Health
- `GET /health` - Health check

### Example: Submit Complaint

```bash
curl -X POST http://localhost:5001/api/complaints \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Fraudulent Investment Scheme",
    "description": "Someone named Ramesh Kumar called from +977-9841234567 offering fake investment. Asked to send money to Khalti wallet 9812345678.",
    "district": "Kathmandu",
    "category": "Financial Fraud",
    "amountLost": 50000
  }'
```

---

## Usage

### 🔐 Login
1. Navigate to `/login`
2. Enter credentials
3. Access protected features

### 📝 Submit a Complaint
1. Go to **Submit** page
2. Fill in title, description, and district
3. Include specific details (names, phones, accounts, social media handles)
4. Upload evidence (screenshots, documents)
5. Submit - AI extracts entities automatically

### 📊 View Dashboard
1. Go to **Dashboard** page
2. View statistics: Total, Pending, Resolved, Manual Review
3. Filter by status (All, Linked, Needs Review)
4. Sort by date (Recent/Oldest)
5. Click cards to view full complaint details

### 🕸️ Explore Network
1. Go to **Network** page
2. View force-directed graph of connected complaints
3. Node colors indicate complaint status
4. Click nodes to see complaint details
5. Hover over links to see shared entities
6. Use filters to focus on specific patterns

### 🗺️ View Heatmap
1. Go to **Heatmap** page
2. See geographic distribution of complaints
3. Identify high-risk districts
4. Track fraud hotspots

---

## Development

### Seed Data Scripts

```bash
# Comprehensive seed data with diverse cases
node backend/scripts/comprehensive-seed-data.js

# Butwal-specific test cases
node backend/scripts/inject-butwal-cases.js

# Sync all data to Neo4j
node backend/scripts/sync-neo4j.js
```

### Build for Production

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

**Backend:**
```bash
cd backend
node server.js
```

**Mobile:**
```bash
cd appp
npx expo build:android
npx expo build:ios
```

---

## Architecture

### Data Flow

```
1. User submits complaint
   ↓
2. Backend receives complaint
   ↓
3. Gemini AI extracts entities
   ↓
4. Save to JSON + Firebase
   ↓
5. Neo4j creates nodes & relationships
   ↓
6. Auto-link via shared entities
   ↓
7. Generate intelligence alerts
   ↓
8. Frontend displays graph + dashboard
```

### Entity Types Extracted

| Type | Examples |
|------|----------|
| **Person** | Names of individuals |
| **Phone** | +977-98XXXXXXXX |
| **Email** | scammer@example.com |
| **Social Media** | @fake_trader, facebook.com/scammer |
| **Crypto Wallet** | Bitcoin, Ethereum addresses |
| **Bank Account** | Account numbers |
| **Bank** | Financial institutions |
| **Location** | Districts, cities, addresses |
| **Organization** | Company names |

---

## Features Roadmap

### ✅ Implemented
- AI entity extraction
- Automatic case linking
- Network visualization
- Cross-district intelligence
- Authentication system
- Mobile app
- PDF generation

### 🚧 In Progress
- Real-time notifications
- Advanced search filters
- Case priority scoring

### 📋 Planned
- OCR for handwritten evidence
- Multi-language support (Nepali)
- WhatsApp bot integration
- SMS alerts for investigators
- ML-based fraud prediction

---

## Security

- 🔒 JWT-based authentication
- 🔒 Password hashing with bcryptjs
- 🔒 Protected routes on frontend
- 🔒 Environment variable management
- 🔒 CORS configuration
- 🔒 Input validation and sanitization

---

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## License

This project is developed for **Nepal Police - Lumbini Province**.

---

## Support

For issues or questions:
- Open an issue on GitHub
- Contact: Nepal Police - Lumbini Province

---

## Acknowledgments

Developed for **Nepal Police** to combat cybercrime and protect citizens through intelligent case analysis and network detection.

**Vision**: A safer Nepal through AI-powered criminal intelligence.
