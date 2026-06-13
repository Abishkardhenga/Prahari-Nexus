# Prahari Nexus

AI-powered fraud complaint management system for Nepal Police. Submit complaints, detect patterns, and visualize fraud networks using AI entity extraction and graph database technology.

## Features

- 🤖 **AI Entity Extraction**: Automatically extract names, phone numbers, accounts, and locations from complaint text using Gemini AI
- 🔗 **Intelligent Linking**: Connect complaints sharing common entities to reveal fraud patterns
- 📊 **Interactive Dashboard**: Browse, filter, and sort complaints with real-time statistics
- 🕸️ **Network Visualization**: Explore fraud networks with force-directed graph visualization
- 🎯 **Manual Review Flags**: Automatically flag complaints that need manual attention
- 🗺️ **District-based Analysis**: Track fraud patterns across Nepal districts

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **react-force-graph-2d** - D3-based network visualization

### Backend
- **Node.js + Express** - REST API server
- **Neo4j** - Graph database for network analysis
- **Google Gemini AI** - Entity extraction
- **JSON File Storage** - Simple complaint persistence

## Project Structure

```
PrahariNexus/
├── frontend/              # Next.js frontend application
│   ├── app/              # App router pages
│   │   ├── page.tsx      # Home/landing page
│   │   ├── dashboard/    # Complaints dashboard
│   │   ├── submit/       # Submit complaint form
│   │   └── network/      # Network visualization
│   └── components/       # Reusable React components
│       ├── ComplaintForm.tsx
│       ├── ComplaintCard.tsx
│       ├── StatsBar.tsx
│       ├── NetworkGraph.tsx
│       └── Navigation.tsx
│
└── backend/              # Node.js backend server
    ├── server.js         # Express API server
    ├── services/         # Business logic
    │   ├── gemini.js     # AI entity extraction
    │   └── neo4j.js      # Graph database operations
    ├── data/             # JSON file storage
    └── scripts/          # Utility scripts
        ├── seed-data.js
        └── populate-neo4j.js
```

## Quick Start

> 🐳 **Docker Setup**: For complete Docker deployment guide, see [DOCKER.md](./DOCKER.md)

### Prerequisites

- Node.js 18+ and npm
- Docker Desktop (for Neo4j and optional full containerization)
- Google Gemini API key

### 1. Clone and Install

```bash
# Clone repository
git clone <repository-url>
cd PrahariNexus

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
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
```

**Frontend** (`frontend/.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:5001
```

### 3. Start Neo4j with Docker

```bash
cd backend
docker compose up -d
```

This starts Neo4j on `localhost:7687` with browser at `localhost:7474`.

### 4. Seed Test Data (Optional)

```bash
# Generate sample complaints
node backend/scripts/seed-data.js

# Populate Neo4j graph
node backend/scripts/populate-neo4j.js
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

### 6. Open Application

Navigate to [http://localhost:3000](http://localhost:3000)

## API Endpoints

### Backend REST API

- `GET /health` - Health check
- `POST /api/complaints` - Submit new complaint
- `GET /api/complaints` - List all complaints
- `GET /api/stats` - Dashboard statistics
- `GET /api/network` - Network graph data (Neo4j)

### Example: Submit Complaint

```bash
curl -X POST http://localhost:5001/api/complaints \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Fraudulent Transaction",
    "description": "Someone named Ramesh Kumar called from +977-9841234567...",
    "district": "Kathmandu"
  }'
```

## Usage

### Submit a Complaint

1. Go to **Submit** page
2. Fill in title, description, and district
3. Include specific details (names, phones, accounts)
4. Submit - AI extracts entities automatically

### View Dashboard

1. Go to **Dashboard** page
2. Filter by status (All, Linked, Needs Review)
3. Sort by date (Recent/Oldest)
4. Click cards to view details

### Explore Network

1. Go to **Network** page
2. View force-directed graph of connected complaints
3. Click nodes to see complaint details
4. Hover over links to see shared entities

## Development

### Seed Data

Sample complaints with shared entities for testing:

```bash
node backend/scripts/seed-data.js
node backend/scripts/populate-neo4j.js
```

### Demo Pages

- `/demo` - ComplaintCard component showcase
- `/demo-stats` - StatsBar component showcase
- `/demo-network` - NetworkGraph component showcase

### Build for Production

```bash
# Frontend
cd frontend
npm run build
npm start

# Backend
cd backend
node server.js
```

## Architecture

### Data Flow

1. User submits complaint via frontend form
2. Backend receives complaint, calls Gemini AI for entity extraction
3. Complaint saved to JSON file with extracted entities
4. Neo4j creates complaint node and entity nodes
5. Neo4j links complaints via shared entities
6. Frontend displays complaints and network graph

### Entity Types

- **Person**: Names of individuals
- **Phone**: Phone numbers (e.g., +977-98...)
- **Account**: Bank account numbers
- **Bank**: Financial institution names
- **Location**: Places and addresses
- **Organization**: Company names

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is developed for Nepal Police - Lumbini Province.

## Support

For issues or questions, please open an issue on GitHub.
