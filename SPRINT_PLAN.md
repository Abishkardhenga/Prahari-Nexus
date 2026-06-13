# PRAHARI NEXUS - COMPLETE SPRINT PLAN
## AI-Powered Criminal Intelligence System

**Version:** 2.0  
**Total Duration:** 8-10 hours (Hackathon MVP)  
**Team:** 4 developers (parallel work possible)  
**Tech Stack:** Next.js 14 + Express + Gemini API + Neo4j + JSON

---

## 📚 PROJECT CONTEXT (For All AI Sessions)

**App:** Prahari Nexus - AI-Powered Criminal Intelligence System  

**Problem:** Nepal Police receives 8000+ cybercrime complaints annually, but treats each as isolated. Criminals exploit this by operating across districts using the same phone numbers, crypto wallets, and social media handles.

**Solution:** AI platform that auto-extracts criminal identifiers (NAME, PHONE, EMAIL, SOCIAL_MEDIA, CRYPTO_WALLET, BANK_ACCOUNT), links related cases, and visualizes hidden criminal networks.

**Tech Stack:**
- Frontend: Next.js 14 (App Router) + Tailwind CSS
- Backend: Node.js + Express
- AI: Gemini API (6 entity types)
- Database: JSON files + Neo4j (graph)
- Deployment: Vercel + Render + Neo4j Aura

---

## 🗂️ SPRINT OVERVIEW

| Sprint | Phase | Duration | Focus |
|--------|-------|----------|-------|
| **Sprint 0** | Foundation | 30 min | Environment setup |
| **Sprint 1** | Backend Core | 3 hours | AI & Database services + API |
| **Sprint 2** | Frontend Core | 2.5 hours | UI Components + Pages |
| **Sprint 3** | Advanced Features | 1.5 hours | Network Visualization |
| **Sprint 4** | Quality Assurance | 1.5 hours | Integration & Testing |
| **Sprint 5** | Production | 1 hour | Deployment |

**Total:** 10 hours

---
---
---

# 🔹 SPRINT 0: ENVIRONMENT SETUP

**Duration:** 30 minutes  
**Assigned to:** All team members  
**Can run in parallel:** Yes

---

## 📝 SPRINT 0 DESCRIPTION

Set up all development tools, services, and project structure before coding begins.

### Tasks Checklist
- [ ] Get Gemini API key
- [ ] Setup Neo4j Docker container
- [ ] Initialize backend project (Express)
- [ ] Initialize frontend project (Next.js)
- [ ] Configure environment variables

### Deliverables
- ✅ Neo4j running locally (Docker)
- ✅ Backend Express server initialized
- ✅ Frontend Next.js app initialized
- ✅ Gemini API key obtained
- ✅ Environment variables configured

### Acceptance Criteria
- [ ] `docker-compose up -d` starts Neo4j successfully
- [ ] Neo4j Browser accessible at http://localhost:7474
- [ ] Backend server runs on port 5000
- [ ] Frontend runs on port 3000
- [ ] Gemini API key is valid
- [ ] No dependency installation errors

---

## 🤖 AI IMPLEMENTATION PROMPT - SPRINT 0

**Copy this entire section and paste into Claude/ChatGPT:**

```markdown
# SPRINT 0: ENVIRONMENT SETUP

## Context
I'm building Prahari Nexus, an AI-powered criminal intelligence system for Nepal Police. Need to set up the complete development environment.

## Tech Stack
- Frontend: Next.js 14 (App Router) + Tailwind CSS
- Backend: Node.js + Express
- AI: Gemini API (FREE tier)
- Database: JSON files + Neo4j (Docker)

---

## TASK 1: Get Gemini API Key (5 min)

1. Visit https://aistudio.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the API key
5. Test it with this command:

```bash
curl -H "Content-Type: application/json" \
  -d '{"contents":[{"parts":[{"text":"Hello"}]}]}' \
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=YOUR_API_KEY"
```

If you get a valid JSON response, the key works!

Save the key securely - you'll need it in Task 4.

---

## TASK 2: Setup Neo4j Docker (10 min)

Create `backend/docker-compose.yml`:

```yaml
version: '3'
services:
  neo4j:
    image: neo4j:latest
    ports:
      - "7474:7474"  # Browser UI
      - "7687:7687"  # Bolt protocol
    environment:
      - NEO4J_AUTH=neo4j/password123
    volumes:
      - neo4j_data:/data

volumes:
  neo4j_data:
```

Start Neo4j:

```bash
cd backend
docker-compose up -d
```

Wait 30 seconds, then visit http://localhost:7474
- Username: neo4j
- Password: password123

If you see the Neo4j Browser interface, it's working!

---

## TASK 3: Initialize Backend Project (10 min)

Create backend structure:

```bash
mkdir -p backend/services backend/data
cd backend
npm init -y
npm install express cors @google/generative-ai neo4j-driver dotenv
```

Create `backend/.env`:

```
GEMINI_API_KEY=paste_your_key_from_task_1_here
NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=password123
PORT=5000
```

Create `backend/data/complaints.json`:

```json
{
  "complaints": []
}
```

Create `backend/server.js`:

```javascript
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Prahari Nexus Backend Running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
```

Test it:

```bash
node server.js
```

Visit http://localhost:5000/health - should return `{"status":"ok",...}`

---

## TASK 4: Initialize Frontend Project (10 min)

Create Next.js app with Tailwind:

```bash
npx create-next-app@latest frontend --typescript --tailwind --app --no-src-dir
```

When prompted:
- TypeScript? **Yes**
- ESLint? **Yes**
- Tailwind CSS? **Yes**
- `src/` directory? **No**
- App Router? **Yes**
- Import alias? **No**

Create `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Test it:

```bash
cd frontend
npm run dev
```

Visit http://localhost:3000 - should see Next.js default page

---

## DEFINITION OF DONE

- [ ] Gemini API key obtained and tested
- [ ] Neo4j running in Docker (accessible at http://localhost:7474)
- [ ] Backend server runs without errors (port 5000)
- [ ] Frontend dev server runs without errors (port 3000)
- [ ] All environment variables configured
- [ ] All dependencies installed
- [ ] No error messages in any terminal

**Next Sprint:** Sprint 1 - Backend Services
```

---
---
---

# 🔹 SPRINT 1: BACKEND - AI & DATABASE SERVICES

**Duration:** 3 hours  
**Phase:** Backend Core  
**Dependencies:** Sprint 0 complete

---

## 📝 SPRINT 1 OVERVIEW

Build the backend foundation: AI entity extraction with Gemini, Neo4j graph database service, and REST API endpoints.

### Sub-Sprints
1. **Sprint 1.1** - Gemini Entity Extraction Service (1 hour)
2. **Sprint 1.2** - Neo4j Graph Service (1.5 hours)
3. **Sprint 1.3** - REST API Endpoints (30 min)

**Parallel Work:** Sprint 1.1 and 1.2 can run simultaneously (assign to different developers)

---
---

# 🔹 SPRINT 1.1: GEMINI ENTITY EXTRACTION SERVICE

**Duration:** 1 hour  
**Assigned to:** Backend Developer 1  
**File to Create:** `backend/services/gemini.js`

---

## 📝 DESCRIPTION

Build the AI service that extracts criminal identifiers from complaint text using Gemini API. This is the core intelligence feature that automatically identifies names, phone numbers, emails, social media handles, crypto wallets, and bank accounts.

### Tasks Checklist
- [ ] Create `services/gemini.js`
- [ ] Import Gemini AI SDK
- [ ] Implement `extractEntities()` function
- [ ] Build prompt for 6 entity types
- [ ] Add JSON parsing logic
- [ ] Add error handling (return [] on failure)
- [ ] Test with sample complaint

### Deliverables
- ✅ `backend/services/gemini.js`
- ✅ Extracts 6 entity types: NAME, PHONE, EMAIL, SOCIAL_MEDIA, CRYPTO_WALLET, BANK_ACCOUNT
- ✅ Returns empty array on failure (no crashes)
- ✅ Normalizes Nepal phone numbers to +977 format

### Acceptance Criteria
- [ ] Extracts all 6 entity types correctly
- [ ] Handles Gemini API errors gracefully
- [ ] Parses JSON from response (even if wrapped in markdown)
- [ ] Normalizes phone numbers to +977-XXXXXXXXXX format
- [ ] Returns [] on failure (doesn't throw)
- [ ] Test script extracts entities successfully

---

## 🤖 AI IMPLEMENTATION PROMPT - SPRINT 1.1

```markdown
# TASK: Create Gemini Entity Extraction Service

## Context
Building Prahari Nexus criminal intelligence system. Need AI service to extract criminal identifiers from complaint text.

## Tech Stack
- Gemini API (gemini-1.5-flash model)
- Node.js backend

## Requirements

Create file: `backend/services/gemini.js`

### Function Specification

```javascript
async function extractEntities(complaintText)
// Input: String (complaint description)
// Output: Array of entity objects
// Example: [
//   {type: "NAME", value: "Ram Bahadur"},
//   {type: "PHONE", value: "+977-9812345678"},
//   {type: "SOCIAL_MEDIA", value: "@crypto_guru", platform: "Instagram"}
// ]
```

### Entity Types (6 total)
1. **NAME** - Suspect/scammer names and aliases
2. **PHONE** - Nepal phone numbers (normalize to +977-XXXXXXXXXX)
3. **EMAIL** - Email addresses
4. **SOCIAL_MEDIA** - Instagram, Facebook, TikTok, Twitter handles (include platform field)
5. **CRYPTO_WALLET** - Bitcoin/Ethereum wallet addresses
6. **BANK_ACCOUNT** - Bank account numbers

### Implementation Code

```javascript
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

async function extractEntities(complaintText) {
  try {
    const prompt = `Extract criminal identifiers from this complaint:

${complaintText}

Return ONLY a JSON array (no markdown, no explanation):
[
  {"type": "NAME", "value": "Ram Bahadur"},
  {"type": "PHONE", "value": "+977-9812345678"},
  {"type": "EMAIL", "value": "scammer@email.com"},
  {"type": "SOCIAL_MEDIA", "value": "@username", "platform": "Instagram"},
  {"type": "CRYPTO_WALLET", "value": "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"},
  {"type": "BANK_ACCOUNT", "value": "1234567890"}
]

Supported types: NAME, PHONE, EMAIL, SOCIAL_MEDIA, CRYPTO_WALLET, BANK_ACCOUNT
Extract suspect/scammer names as NAME type.
Normalize Nepal phones to +977 format.
For social media, include platform (Instagram, Facebook, TikTok, Twitter).`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    // Extract JSON from response (might be wrapped in markdown code blocks)
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      console.error('No JSON found in Gemini response:', text);
      return [];
    }
    
    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error('Gemini extraction failed:', error.message);
    return []; // Return empty array, complaint still saved
  }
}

module.exports = { extractEntities };
```

### Testing

Create `backend/test-gemini.js`:

```javascript
require('dotenv').config();
const { extractEntities } = require('./services/gemini');

const testComplaint = `A person named Ram Bahadur using Instagram @crypto_guru 
contacted me at victim1@email.com. He convinced me to invest. 
Sent NPR 50,000 to phone +977-9812345678 and crypto wallet 
bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh.`;

extractEntities(testComplaint).then(entities => {
  console.log('✅ Extracted entities:', JSON.stringify(entities, null, 2));
  console.log(`\n📊 Total extracted: ${entities.length} entities`);
}).catch(console.error);
```

Run test:

```bash
node test-gemini.js
```

Expected output should include:
- NAME: Ram Bahadur
- PHONE: +977-9812345678
- EMAIL: victim1@email.com
- SOCIAL_MEDIA: @crypto_guru (platform: Instagram)
- CRYPTO_WALLET: bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh

## Definition of Done
- [ ] File created at backend/services/gemini.js
- [ ] Test script extracts all 6 entity types
- [ ] No crashes on API errors
- [ ] Returns valid JSON array
- [ ] Phone numbers normalized to +977 format
```

---
---

# 🔹 SPRINT 1.2: NEO4J GRAPH SERVICE

**Duration:** 1.5 hours  
**Assigned to:** Backend Developer 2  
**File to Create:** `backend/services/neo4j.js`

**Can run in PARALLEL with Sprint 1.1**

---

## 📝 DESCRIPTION

Build the Neo4j graph database service that creates complaint nodes, entity nodes, and relationships between them. This powers the criminal network visualization.

### Tasks Checklist
- [ ] Create `services/neo4j.js`
- [ ] Setup Neo4j driver connection
- [ ] Implement `createComplaint()` - Create complaint + entity nodes
- [ ] Implement `linkComplaintsByEntities()` - Link complaints via shared entities
- [ ] Implement `getNetworkGraph()` - Query graph for visualization
- [ ] Implement `getLinkedComplaintsCount()` - Count linked complaints
- [ ] Add error handling
- [ ] Test with sample data

### Deliverables
- ✅ `backend/services/neo4j.js`
- ✅ 4 functions implemented
- ✅ Creates Complaint and Entity nodes
- ✅ Creates CONTAINS and LINKED_VIA relationships
- ✅ Returns graph data for react-force-graph

### Acceptance Criteria
- [ ] Connects to Neo4j successfully
- [ ] Creates Complaint nodes with id, title, district, createdAt
- [ ] Creates Entity nodes using MERGE (prevents duplicates)
- [ ] Links complaints via LINKED_VIA relationships
- [ ] Returns network graph in correct format
- [ ] Error handling prevents crashes
- [ ] Test creates nodes visible in Neo4j Browser

---

## 🤖 AI IMPLEMENTATION PROMPT - SPRINT 1.2

```markdown
# TASK: Create Neo4j Graph Service

## Context
Building Prahari Nexus. Need Neo4j service to store complaint graph and query criminal networks.

## Tech Stack
- Neo4j graph database (running in Docker)
- neo4j-driver npm package

## Requirements

Create file: `backend/services/neo4j.js`

### Database Schema

**Nodes:**
1. `(:Complaint {id, title, district, createdAt})`
2. `(:Entity {value, type, platform})`

**Relationships:**
1. `(Complaint)-[:CONTAINS]->(Entity)` - Complaint contains an entity
2. `(Complaint)-[:LINKED_VIA {entityValue, entityType}]->(Complaint)` - Complaints linked by shared entity

### Implementation

```javascript
const neo4j = require('neo4j-driver');

// Connect to Neo4j
const driver = neo4j.driver(
  process.env.NEO4J_URI || 'bolt://localhost:7687',
  neo4j.auth.basic(
    process.env.NEO4J_USER || 'neo4j',
    process.env.NEO4J_PASSWORD || 'password123'
  )
);

// FUNCTION 1: Create complaint and entity nodes
async function createComplaint(complaint) {
  const session = driver.session();
  try {
    // Create complaint node
    await session.run(`
      CREATE (c:Complaint {
        id: $id,
        title: $title,
        district: $district,
        createdAt: $createdAt
      })
    `, {
      id: complaint.id,
      title: complaint.title,
      district: complaint.district,
      createdAt: complaint.createdAt
    });
    
    // Create entity nodes and CONTAINS relationships
    for (const entity of complaint.extractedEntities) {
      await session.run(`
        MERGE (e:Entity {value: $value, type: $type})
        SET e.platform = $platform
        WITH e
        MATCH (c:Complaint {id: $complaintId})
        CREATE (c)-[:CONTAINS]->(e)
      `, {
        value: entity.value,
        type: entity.type,
        platform: entity.platform || null,
        complaintId: complaint.id
      });
    }
  } catch (error) {
    console.error('Neo4j createComplaint failed:', error.message);
    throw error;
  } finally {
    await session.close();
  }
}

// FUNCTION 2: Link complaints via shared entities
async function linkComplaintsByEntities(complaintId, entities) {
  const session = driver.session();
  try {
    for (const entity of entities) {
      // Find other complaints with same entity, create LINKED_VIA relationship
      await session.run(`
        MATCH (c1:Complaint {id: $complaintId})
        MATCH (c2:Complaint)-[:CONTAINS]->(e:Entity {value: $value})
        WHERE c1.id <> c2.id
        MERGE (c1)-[:LINKED_VIA {entityValue: $value, entityType: $type}]->(c2)
      `, {
        complaintId,
        value: entity.value,
        type: entity.type
      });
    }
  } catch (error) {
    console.error('Neo4j linking failed:', error.message);
    // Don't throw - linking failure shouldn't block complaint creation
  } finally {
    await session.close();
  }
}

// FUNCTION 3: Get network graph for visualization
async function getNetworkGraph() {
  const session = driver.session();
  try {
    const result = await session.run(`
      MATCH (c:Complaint)
      OPTIONAL MATCH (c)-[r:LINKED_VIA]->(linked:Complaint)
      RETURN c, collect({target: linked, entity: r.entityValue}) as links
    `);
    
    // Format for react-force-graph
    const nodes = [];
    const links = [];
    const addedLinks = new Set();
    
    result.records.forEach(record => {
      const complaint = record.get('c').properties;
      nodes.push({
        id: complaint.id,
        label: complaint.title,
        district: complaint.district
      });
      
      record.get('links').forEach(link => {
        if (link.target) {
          const linkId = `${complaint.id}-${link.target.properties.id}`;
          if (!addedLinks.has(linkId)) {
            links.push({
              source: complaint.id,
              target: link.target.properties.id,
              label: link.entity  // Shows which entity connects them
            });
            addedLinks.add(linkId);
          }
        }
      });
    });
    
    return { nodes, links };
  } catch (error) {
    console.error('Neo4j getNetworkGraph failed:', error.message);
    return { nodes: [], links: [] };
  } finally {
    await session.close();
  }
}

// FUNCTION 4: Count linked complaints
async function getLinkedComplaintsCount() {
  const session = driver.session();
  try {
    const result = await session.run(`
      MATCH (c:Complaint)-[:LINKED_VIA]->()
      RETURN count(DISTINCT c) as count
    `);
    return result.records[0].get('count').toNumber();
  } catch (error) {
    console.error('Neo4j count failed:', error.message);
    return 0;
  } finally {
    await session.close();
  }
}

module.exports = {
  createComplaint,
  linkComplaintsByEntities,
  getNetworkGraph,
  getLinkedComplaintsCount
};
```

### Testing

Create `backend/test-neo4j.js`:

```javascript
require('dotenv').config();
const neo4j = require('./services/neo4j');

const testComplaint = {
  id: 'test-1',
  title: 'Test Fraud Case',
  district: 'Kathmandu',
  createdAt: new Date().toISOString(),
  extractedEntities: [
    { type: 'NAME', value: 'Test Scammer' },
    { type: 'PHONE', value: '+977-9812345678' }
  ]
};

async function test() {
  console.log('Creating complaint in Neo4j...');
  await neo4j.createComplaint(testComplaint);
  
  console.log('Fetching network graph...');
  const graph = await neo4j.getNetworkGraph();
  console.log('✅ Graph data:', JSON.stringify(graph, null, 2));
  
  console.log('\n🌐 Visit http://localhost:7474 to see the node in Neo4j Browser');
  console.log('Run query: MATCH (n) RETURN n');
}

test().catch(console.error);
```

Run test:

```bash
node test-neo4j.js
```

Then visit http://localhost:7474 and run:

```cypher
MATCH (n) RETURN n
```

You should see the test complaint node and entity nodes.

## Definition of Done
- [ ] All 4 functions implemented
- [ ] Test creates nodes in Neo4j
- [ ] Can query graph data
- [ ] Nodes visible in Neo4j Browser
- [ ] Error handling works
- [ ] No crashes
```

---
---

# 🔹 SPRINT 1.3: BACKEND REST API

**Duration:** 30 minutes  
**Assigned to:** Backend Developer 1  
**File to Modify:** `backend/server.js`

**Dependencies:** Sprint 1.1 and 1.2 complete

---

## 📝 DESCRIPTION

Connect the Gemini and Neo4j services via REST API endpoints. This is the bridge between frontend and backend.

### Tasks Checklist
- [ ] Update `server.js` with API routes
- [ ] Implement POST /api/complaints (submit + extract + link)
- [ ] Implement GET /api/complaints (list all)
- [ ] Implement GET /api/network (graph data)
- [ ] Implement GET /api/stats (dashboard stats)
- [ ] Test all endpoints with curl/Postman

### Deliverables
- ✅ 4 working API endpoints
- ✅ JSON file integration
- ✅ Gemini + Neo4j integration
- ✅ Error handling on all routes

### Acceptance Criteria
- [ ] POST /api/complaints accepts {title, description, district}
- [ ] Gemini extraction runs automatically
- [ ] Neo4j nodes created FIRST, then linked
- [ ] All endpoints return valid JSON
- [ ] Error responses have proper status codes (500)
- [ ] All endpoints tested successfully

---

## 🤖 AI IMPLEMENTATION PROMPT - SPRINT 1.3

```markdown
# TASK: Create REST API Endpoints

## Context
Gemini and Neo4j services are ready. Now connect them via REST API.

## Current State
- ✅ `services/gemini.js` with extractEntities(text) function
- ✅ `services/neo4j.js` with 4 functions
- ✅ `data/complaints.json` with initial: `{"complaints": []}`

## Requirements

Update file: `backend/server.js`

### API Endpoints (4 total)

1. **POST /api/complaints** - Submit complaint + extract entities + link cases
2. **GET /api/complaints** - List all complaints
3. **GET /api/network** - Get graph data for visualization
4. **GET /api/stats** - Get dashboard statistics

### Implementation

```javascript
const express = require('express');
const fs = require('fs').promises;
const cors = require('cors');
const gemini = require('./services/gemini');
const neo4j = require('./services/neo4j');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// POST /api/complaints - Submit + extract + link
app.post('/api/complaints', async (req, res) => {
  try {
    const { title, description, district } = req.body;
    
    // 1. Extract entities with Gemini (returns [] on failure)
    const entities = await gemini.extractEntities(description);
    
    // 2. Create complaint object
    const complaint = {
      id: `c${Date.now()}`,
      title,
      description,
      district,
      createdAt: new Date().toISOString(),
      extractedEntities: entities,
      needsManualReview: entities.length === 0  // Flag if extraction failed
    };
    
    // 3. Save to JSON file
    const data = JSON.parse(await fs.readFile('data/complaints.json', 'utf8'));
    data.complaints.push(complaint);
    await fs.writeFile('data/complaints.json', JSON.stringify(data, null, 2));
    
    // 4. Create Neo4j nodes FIRST (important order!)
    await neo4j.createComplaint(complaint);
    
    // 5. THEN link complaints via shared entities
    if (entities.length > 0) {
      await neo4j.linkComplaintsByEntities(complaint.id, entities);
    }
    
    res.json(complaint);
  } catch (error) {
    console.error('Error creating complaint:', error);
    res.status(500).json({ error: 'Failed to create complaint', details: error.message });
  }
});

// GET /api/complaints - List all
app.get('/api/complaints', async (req, res) => {
  try {
    const data = JSON.parse(await fs.readFile('data/complaints.json', 'utf8'));
    res.json(data.complaints);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
});

// GET /api/network - Get graph
app.get('/api/network', async (req, res) => {
  try {
    const graphData = await neo4j.getNetworkGraph();
    res.json(graphData);
  } catch (error) {
    console.error('Network query failed:', error);
    res.status(500).json({ error: 'Failed to load network graph' });
  }
});

// GET /api/stats - Dashboard stats
app.get('/api/stats', async (req, res) => {
  try {
    const data = JSON.parse(await fs.readFile('data/complaints.json', 'utf8'));
    const linkedCount = await neo4j.getLinkedComplaintsCount();
    
    res.json({
      total: data.complaints.length,
      linked: linkedCount,
      districts: [...new Set(data.complaints.map(c => c.district))].length
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
```

### Testing with curl

```bash
# Test POST /api/complaints
curl -X POST http://localhost:5000/api/complaints \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Fraud",
    "description": "Ram Bahadur called from +977-9812345678",
    "district": "Kathmandu"
  }'

# Should return the created complaint with extracted entities

# Test GET /api/complaints
curl http://localhost:5000/api/complaints

# Should return array of all complaints

# Test GET /api/stats
curl http://localhost:5000/api/stats

# Should return {total: 1, linked: 0, districts: 1}

# Test GET /api/network
curl http://localhost:5000/api/network

# Should return {nodes: [...], links: [...]}
```

### Critical Order (Important!)

```
1. Create Neo4j nodes FIRST (createComplaint)
2. THEN link complaints (linkComplaintsByEntities)
```

If you link BEFORE creating nodes, you're searching for entities that don't exist yet!

## Definition of Done
- [ ] All 4 endpoints implemented
- [ ] POST creates complaint, extracts entities, creates graph nodes
- [ ] GET endpoints return valid data
- [ ] Server handles errors gracefully
- [ ] All curl tests pass
```

---
---
---

# 🔹 SPRINT 2: FRONTEND - UI COMPONENTS

**Duration:** 2.5 hours  
**Phase:** Frontend Core  
**Dependencies:** Sprint 1.3 complete (Backend API ready)

---

## 📝 SPRINT 2 OVERVIEW

Build the React/Next.js frontend components that users will interact with.

### Sub-Sprints
1. **Sprint 2.1** - Complaint Form Component (45 min)
2. **Sprint 2.2** - Complaint Card Component (30 min)
3. **Sprint 2.3** - Stats Bar Component (15 min)
4. **Sprint 2.4** - Dashboard Page (30 min)
5. **Sprint 2.5** - Submit Page (15 min)

**Parallel Work:** Sprint 2.1 and 2.2 can run simultaneously

---
---

# 🔹 SPRINT 2.1: COMPLAINT FORM COMPONENT

**Duration:** 45 minutes  
**Assigned to:** Frontend Developer 1  
**File to Create:** `frontend/components/ComplaintForm.tsx`

---

## 📝 DESCRIPTION

Build a React form component for submitting new complaints. The form calls the backend API which triggers Gemini AI extraction.

### Tasks Checklist
- [ ] Create `components/ComplaintForm.tsx`
- [ ] Add form fields (title, description, district)
- [ ] Add district dropdown with Nepal districts
- [ ] Implement form submission to POST /api/complaints
- [ ] Add loading state
- [ ] Add success/error messages
- [ ] Style with Tailwind CSS

### Deliverables
- ✅ `frontend/components/ComplaintForm.tsx`
- ✅ Working form with validation
- ✅ API integration
- ✅ Success/error message display

### Acceptance Criteria
- [ ] Form has title, description textarea, district dropdown
- [ ] District dropdown shows Nepal districts
- [ ] Submit button calls POST /api/complaints
- [ ] Shows loading spinner during submission
- [ ] Shows success/error messages
- [ ] Form clears after successful submit
- [ ] No TypeScript errors

---

## 🤖 AI IMPLEMENTATION PROMPT - SPRINT 2.1

```markdown
# TASK: Create Complaint Submission Form Component

## Context
Building Prahari Nexus frontend. Need a form for submitting complaints.

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Backend API: process.env.NEXT_PUBLIC_API_URL

## Requirements

Create file: `frontend/components/ComplaintForm.tsx`

### Component Specifications

**Props:**
```typescript
interface ComplaintFormProps {
  onSuccess?: () => void;  // Optional callback after successful submission
}
```

**Nepal Districts:**
```typescript
const NEPAL_DISTRICTS = [
  'Kathmandu', 'Pokhara', 'Biratnagar', 'Chitwan', 'Lalitpur', 
  'Bhaktapur', 'Dharan', 'Butwal', 'Hetauda', 'Janakpur'
];
```

### Form Fields

1. **Title** - Text input (required)
2. **Description** - Textarea, 5 rows (required)
3. **District** - Select dropdown (default: Kathmandu)

### Implementation

```typescript
'use client';

import { useState } from 'react';

const NEPAL_DISTRICTS = [
  'Kathmandu', 'Pokhara', 'Biratnagar', 'Chitwan', 'Lalitpur', 
  'Bhaktapur', 'Dharan', 'Butwal', 'Hetauda', 'Janakpur'
];

interface ComplaintFormProps {
  onSuccess?: () => void;
}

export default function ComplaintForm({ onSuccess }: ComplaintFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [district, setDistrict] = useState('Kathmandu');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/complaints`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, district })
      });

      if (!response.ok) throw new Error('Failed to submit complaint');

      setSuccess(true);
      setTitle('');
      setDescription('');
      setDistrict('Kathmandu');
      
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Complaint Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Brief title of the complaint"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={5}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Provide detailed information including names, phone numbers, accounts..."
        />
      </div>

      {/* District */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          District
        </label>
        <select
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {NEPAL_DISTRICTS.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
          Complaint submitted successfully! AI is extracting entities...
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
      >
        {loading ? 'Submitting...' : 'Submit Complaint'}
      </button>
    </form>
  );
}
```

## Definition of Done
- [ ] Component created at frontend/components/ComplaintForm.tsx
- [ ] All fields work correctly
- [ ] API integration successful
- [ ] Loading and error states work
- [ ] Tailwind styling applied
- [ ] No TypeScript errors
```

---
---

# 🔹 SPRINT 2.2: COMPLAINT CARD COMPONENT

**Duration:** 30 minutes  
**Assigned to:** Frontend Developer 2  
**File to Create:** `frontend/components/ComplaintCard.tsx`

**Can run in PARALLEL with Sprint 2.1**

---

## 📝 DESCRIPTION

Build a card component that displays a single complaint with color-coded entity badges.

### Tasks Checklist
- [ ] Create `components/ComplaintCard.tsx`
- [ ] Display complaint details
- [ ] Show extracted entities as colored badges
- [ ] Add hover effect
- [ ] Truncate long descriptions
- [ ] Style with Tailwind CSS

### Deliverables
- ✅ `frontend/components/ComplaintCard.tsx`
- ✅ Displays all complaint data
- ✅ Color-coded entity badges (6 types)
- ✅ Responsive design

### Acceptance Criteria
- [ ] Card shows title, district, description, date
- [ ] Entity badges show with correct colors:
  - NAME: gray
  - PHONE: blue
  - EMAIL: green
  - SOCIAL_MEDIA: purple
  - CRYPTO_WALLET: yellow
  - BANK_ACCOUNT: red
- [ ] Description truncates if > 150 chars
- [ ] Hover effect works
- [ ] No TypeScript errors

---

## 🤖 AI IMPLEMENTATION PROMPT - SPRINT 2.2

```markdown
# TASK: Create Complaint Card Display Component

## Context
Building Prahari Nexus. Need a card component to display individual complaints.

## Tech Stack
- Next.js 14 with TypeScript
- Tailwind CSS

## Requirements

Create file: `frontend/components/ComplaintCard.tsx`

### Component Props

```typescript
interface Entity {
  type: string;
  value: string;
  platform?: string;
}

interface ComplaintCardProps {
  id: string;
  title: string;
  description: string;
  district: string;
  extractedEntities: Entity[];
  createdAt: string;
}
```

### Entity Color Mapping

```typescript
const entityColors: Record<string, string> = {
  NAME: 'bg-gray-100 text-gray-800',
  PHONE: 'bg-blue-100 text-blue-800',
  EMAIL: 'bg-green-100 text-green-800',
  SOCIAL_MEDIA: 'bg-purple-100 text-purple-800',
  CRYPTO_WALLET: 'bg-yellow-100 text-yellow-800',
  BANK_ACCOUNT: 'bg-red-100 text-red-800'
};
```

### Implementation

```typescript
'use client';

interface Entity {
  type: string;
  value: string;
  platform?: string;
}

interface ComplaintCardProps {
  id: string;
  title: string;
  description: string;
  district: string;
  extractedEntities: Entity[];
  createdAt: string;
}

const entityColors: Record<string, string> = {
  NAME: 'bg-gray-100 text-gray-800',
  PHONE: 'bg-blue-100 text-blue-800',
  EMAIL: 'bg-green-100 text-green-800',
  SOCIAL_MEDIA: 'bg-purple-100 text-purple-800',
  CRYPTO_WALLET: 'bg-yellow-100 text-yellow-800',
  BANK_ACCOUNT: 'bg-red-100 text-red-800'
};

export default function ComplaintCard({
  id,
  title,
  description,
  district,
  extractedEntities,
  createdAt
}: ComplaintCardProps) {
  const truncateText = (text: string, maxLength: number) => {
    return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
          {district}
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4">
        {truncateText(description, 150)}
      </p>

      {/* Entities */}
      {extractedEntities && extractedEntities.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-2 font-medium">Extracted Entities:</p>
          <div className="flex flex-wrap gap-2">
            {extractedEntities.map((entity, idx) => (
              <span
                key={idx}
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  entityColors[entity.type] || 'bg-gray-100 text-gray-800'
                }`}
              >
                {entity.type}: {entity.value}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Date */}
      <div className="text-xs text-gray-400">
        {new Date(createdAt).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        })}
      </div>
    </div>
  );
}
```

## Definition of Done
- [ ] Component displays all data
- [ ] Entity badges with correct colors
- [ ] Text truncation works
- [ ] Hover effect works
- [ ] No TypeScript errors
```

---
---

# 🔹 SPRINT 2.3: STATS BAR COMPONENT

**Duration:** 15 minutes  
**Assigned to:** Frontend Developer 1  
**File to Create:** `frontend/components/StatsBar.tsx`

---

## 📝 DESCRIPTION

Build a 3-column statistics bar for the dashboard header.

### Tasks Checklist
- [ ] Create `components/StatsBar.tsx`
- [ ] Display 3 metrics in responsive grid
- [ ] Add icons
- [ ] Style with Tailwind CSS

### Deliverables
- ✅ `frontend/components/StatsBar.tsx`
- ✅ 3-column responsive grid
- ✅ Clean design with icons

### Acceptance Criteria
- [ ] Shows total complaints, linked cases, districts
- [ ] Icons display (📄 🔗 🗺️)
- [ ] Responsive: 1 col mobile, 3 cols desktop
- [ ] Numbers colored correctly

---

## 🤖 AI IMPLEMENTATION PROMPT - SPRINT 2.3

```markdown
# TASK: Create Stats Bar Component

## Context
Building Prahari Nexus dashboard. Need statistics bar.

## Tech Stack
- Next.js 14 with TypeScript
- Tailwind CSS

## Requirements

Create file: `frontend/components/StatsBar.tsx`

### Component Props

```typescript
interface StatsBarProps {
  total: number;
  linked: number;
  districts: number;
}
```

### Implementation

```typescript
interface StatsBarProps {
  total: number;
  linked: number;
  districts: number;
}

export default function StatsBar({ total, linked, districts }: StatsBarProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Total Complaints */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">Total Complaints</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{total}</p>
          </div>
          <div className="text-4xl">📄</div>
        </div>
      </div>

      {/* Linked Cases */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">Linked Cases</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{linked}</p>
          </div>
          <div className="text-4xl">🔗</div>
        </div>
      </div>

      {/* Districts */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">Districts</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{districts}</p>
          </div>
          <div className="text-4xl">🗺️</div>
        </div>
      </div>
    </div>
  );
}
```

## Definition of Done
- [ ] Component displays 3 stats
- [ ] Responsive grid layout
- [ ] Icons show
- [ ] No TypeScript errors
```

---
---

# 🔹 SPRINT 2.4: DASHBOARD PAGE

**Duration:** 30 minutes  
**Assigned to:** Frontend Developer 2  
**File to Modify:** `frontend/app/page.tsx`

**Dependencies:** Sprint 2.1, 2.2, 2.3 complete

---

## 📝 DESCRIPTION

Build the main dashboard page that fetches data and uses all components.

### Tasks Checklist
- [ ] Update `app/page.tsx`
- [ ] Fetch complaints and stats from API
- [ ] Use StatsBar and ComplaintCard components
- [ ] Add loading state
- [ ] Add "New Complaint" button
- [ ] Create responsive grid

### Deliverables
- ✅ Working dashboard page
- ✅ Displays stats + complaints
- ✅ Auto-fetches data
- ✅ Navigation to submit page

### Acceptance Criteria
- [ ] Page fetches both API endpoints
- [ ] Shows loading state
- [ ] Displays StatsBar with data
- [ ] Displays complaints in 3-col grid
- [ ] "New Complaint" button links to /submit
- [ ] Shows empty state if no complaints
- [ ] No console errors

---

## 🤖 AI IMPLEMENTATION PROMPT - SPRINT 2.4

```markdown
# TASK: Create Dashboard Page

## Context
Building Prahari Nexus main dashboard. Components ready.

## Current State
- ✅ StatsBar at components/StatsBar.tsx
- ✅ ComplaintCard at components/ComplaintCard.tsx
- ✅ Backend API with GET /api/complaints and GET /api/stats

## Requirements

Update file: `frontend/app/page.tsx`

### Implementation

```typescript
'use client';

import { useState, useEffect } from 'react';
import StatsBar from '@/components/StatsBar';
import ComplaintCard from '@/components/ComplaintCard';

interface Complaint {
  id: string;
  title: string;
  description: string;
  district: string;
  extractedEntities: any[];
  createdAt: string;
}

interface Stats {
  total: number;
  linked: number;
  districts: number;
}

export default function Dashboard() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, linked: 0, districts: 0 });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [complaintsRes, statsRes] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/complaints`),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/stats`)
      ]);

      const complaintsData = await complaintsRes.json();
      const statsData = await statsRes.json();

      setComplaints(complaintsData);
      setStats(statsData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Prahari Nexus</h1>
          <p className="text-gray-600">AI-Powered Criminal Intelligence System</p>
        </div>

        {/* Stats */}
        <StatsBar total={stats.total} linked={stats.linked} districts={stats.districts} />

        {/* Section Header */}
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Recent Complaints</h2>
          <a
            href="/submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            + New Complaint
          </a>
        </div>

        {/* Complaints Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {complaints.map(complaint => (
            <ComplaintCard key={complaint.id} {...complaint} />
          ))}
        </div>

        {/* Empty State */}
        {complaints.length === 0 && (
          <div className="text-center text-gray-500 py-12">
            No complaints yet. Submit your first complaint to get started.
          </div>
        )}
      </div>
    </main>
  );
}
```

## Definition of Done
- [ ] Page fetches and displays data
- [ ] Stats bar shows correct numbers
- [ ] Complaints grid displays cards
- [ ] Loading state works
- [ ] "New Complaint" button works
- [ ] No console errors
```

---
---

# 🔹 SPRINT 2.5: SUBMIT PAGE

**Duration:** 15 minutes  
**Assigned to:** Frontend Developer 1  
**File to Create:** `frontend/app/submit/page.tsx`

**Dependencies:** Sprint 2.1 complete

---

## 📝 DESCRIPTION

Create a page for submitting complaints with redirect after success.

### Tasks Checklist
- [ ] Create `app/submit/page.tsx`
- [ ] Import ComplaintForm component
- [ ] Add page header
- [ ] Implement redirect after submit
- [ ] Style layout

### Deliverables
- ✅ Submit page with form
- ✅ Redirects to dashboard after submit
- ✅ Back button

### Acceptance Criteria
- [ ] Page displays ComplaintForm
- [ ] Back button links to /
- [ ] After submit, redirects to / after 2 seconds
- [ ] Clean centered layout
- [ ] No TypeScript errors

---

## 🤖 AI IMPLEMENTATION PROMPT - SPRINT 2.5

```markdown
# TASK: Create Submit Page

## Context
Building Prahari Nexus. Need dedicated submit page.

## Current State
- ✅ ComplaintForm at components/ComplaintForm.tsx

## Requirements

Create file: `frontend/app/submit/page.tsx`

### Implementation

```typescript
'use client';

import { useRouter } from 'next/navigation';
import ComplaintForm from '@/components/ComplaintForm';

export default function SubmitPage() {
  const router = useRouter();

  const handleSuccess = () => {
    setTimeout(() => {
      router.push('/');
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <a
            href="/"
            className="text-blue-600 hover:text-blue-700 mb-4 inline-block"
          >
            ← Back to Dashboard
          </a>
          <h1 className="text-3xl font-bold text-gray-900">Submit New Complaint</h1>
          <p className="text-gray-600 mt-2">
            AI will automatically extract criminal identifiers from your report
          </p>
        </div>

        <ComplaintForm onSuccess={handleSuccess} />
      </div>
    </main>
  );
}
```

## Definition of Done
- [ ] Page displays form
- [ ] Back button works
- [ ] Redirects after 2 seconds
- [ ] Layout centered
- [ ] No TypeScript errors
```

---
---
---

# 🔹 SPRINT 3: NETWORK VISUALIZATION

**Duration:** 1.5 hours  
**Phase:** Advanced Features  
**Dependencies:** Sprint 1.3 complete (API ready)

---

## 📝 SPRINT 3 DESCRIPTION

Build interactive network graph showing linked complaints across districts.

### Tasks Checklist
- [ ] Install react-force-graph-2d
- [ ] Create NetworkGraph component
- [ ] Create network page
- [ ] Add district-based coloring
- [ ] Add hover tooltips
- [ ] Add legend

### Deliverables
- ✅ `components/NetworkGraph.tsx`
- ✅ `app/network/page.tsx`
- ✅ Interactive force-directed graph
- ✅ Color-coded by district

### Acceptance Criteria
- [ ] Graph fetches data from GET /api/network
- [ ] Nodes colored by district
- [ ] Links show shared entities
- [ ] Hover shows labels
- [ ] Legend displays district colors
- [ ] Responsive canvas

---

## 🤖 AI IMPLEMENTATION PROMPT - SPRINT 3

```markdown
# SPRINT 3: NETWORK VISUALIZATION

## Context
Building Prahari Nexus. Need interactive network graph.

## Tech Stack
- Next.js 14 with TypeScript
- react-force-graph-2d package
- Backend API: GET /api/network returns {nodes: [...], links: [...]}

---

## TASK 1: Install Package (5 min)

```bash
cd frontend
npm install react-force-graph-2d
```

---

## TASK 2: Create NetworkGraph Component (1 hour)

Create file: `frontend/components/NetworkGraph.tsx`

```typescript
'use client';

import { useState, useEffect, useRef } from 'react';
import ForceGraph2D from 'react-force-graph-2d';

const districtColors: Record<string, string> = {
  Kathmandu: '#3b82f6',
  Pokhara: '#10b981',
  Biratnagar: '#f59e0b',
  Chitwan: '#ef4444',
  default: '#6b7280'
};

export default function NetworkGraph() {
  const [data, setData] = useState({ nodes: [], links: [] });
  const [loading, setLoading] = useState(true);
  const graphRef = useRef<any>();

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/network`)
      .then(res => res.json())
      .then(graphData => {
        setData(graphData);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch graph:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-96">Loading network...</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <ForceGraph2D
        ref={graphRef}
        graphData={data}
        width={1200}
        height={600}
        nodeLabel="label"
        nodeColor={(node: any) => districtColors[node.district] || districtColors.default}
        nodeRelSize={8}
        linkLabel="label"
        linkColor={() => '#999'}
        linkWidth={2}
        backgroundColor="#f9fafb"
      />
      
      <div className="mt-4 flex gap-4 justify-center text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-blue-500"></div>
          <span>Kathmandu</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-500"></div>
          <span>Pokhara</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
          <span>Biratnagar</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-red-500"></div>
          <span>Chitwan</span>
        </div>
      </div>
    </div>
  );
}
```

---

## TASK 3: Create Network Page (20 min)

Create file: `frontend/app/network/page.tsx`

```typescript
import NetworkGraph from '@/components/NetworkGraph';

export default function NetworkPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <a
            href="/"
            className="text-blue-600 hover:text-blue-700 mb-4 inline-block"
          >
            ← Back to Dashboard
          </a>
          <h1 className="text-3xl font-bold text-gray-900">Criminal Network Visualization</h1>
          <p className="text-gray-600 mt-2">
            Interactive graph showing linked complaints across districts
          </p>
        </div>

        <NetworkGraph />

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>How to use:</strong> Hover over nodes to see complaint titles. 
            Hover over links to see which criminal identifier connects the cases.
          </p>
        </div>
      </div>
    </main>
  );
}
```

---

## DEFINITION OF DONE

- [ ] react-force-graph-2d installed
- [ ] NetworkGraph component created
- [ ] Network page created
- [ ] Graph displays nodes and links
- [ ] Nodes colored by district
- [ ] Hover shows labels
- [ ] Legend visible
- [ ] No errors
```

---
---
---

# 🔹 SPRINT 4: INTEGRATION & TESTING

**Duration:** 1.5 hours  
**Phase:** Quality Assurance  
**Dependencies:** All previous sprints

---

## 📝 SPRINT 4 DESCRIPTION

Connect everything, add seed data, and test end-to-end flow.

### Tasks Checklist
- [ ] Verify CORS configuration
- [ ] Verify environment variables
- [ ] Create seed data script
- [ ] Submit 3 seed complaints
- [ ] Test end-to-end flow
- [ ] Fix bugs
- [ ] Polish UI

### Deliverables
- ✅ 3 seed complaints in system
- ✅ All complaints linked via shared entities
- ✅ Dashboard, submit, network pages work
- ✅ No console errors
- ✅ Demo-ready

### Acceptance Criteria
- [ ] Frontend connects to backend (no CORS errors)
- [ ] Stats API returns correct data
- [ ] Submit form works end-to-end
- [ ] Gemini extracts entities
- [ ] Neo4j creates and links nodes
- [ ] Network graph shows connections
- [ ] All 3 seed complaints linked
- [ ] No errors in browser or server console

---

## 🤖 AI IMPLEMENTATION PROMPT - SPRINT 4

```markdown
# SPRINT 4: INTEGRATION & TESTING

## Context
All components built. Now connect everything and test.

---

## TASK 1: Verify CORS & Environment (10 min)

**Backend - check server.js has:**
```javascript
const cors = require('cors');
app.use(cors());
```

**Backend - verify .env:**
```
GEMINI_API_KEY=your_actual_key
NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=password123
PORT=5000
```

**Frontend - verify .env.local:**
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Test connectivity:
```bash
# Terminal 1: Start backend
cd backend
node server.js

# Terminal 2: Test API
curl http://localhost:5000/api/stats
# Should return JSON, not CORS error
```

---

## TASK 2: Create Seed Data (30 min)

Create `backend/seed.js`:

```javascript
require('dotenv').config();
const fetch = require('node-fetch');

const complaints = [
  {
    title: "Crypto Investment Fraud",
    description: "A person named Ram Bahadur using Instagram @crypto_guru contacted me at victim1@email.com. He convinced me to invest. Sent NPR 50,000 to phone +977-9812345678 and crypto wallet bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh.",
    district: "Kathmandu"
  },
  {
    title: "Online Scam",
    description: "The scammer Ram Bahadur with account @crypto_guru scammed me. Phone: +977-9812345678. Transferred to bank account 1234567890. Lost NPR 75,000.",
    district: "Pokhara"
  },
  {
    title: "Investment Fraud",
    description: "Someone named Ram Bahadur called from +977-9812345678 about Bitcoin investment. Sent money to crypto wallet bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh. Lost NPR 1,25,000.",
    district: "Biratnagar"
  }
];

async function seedData() {
  for (const complaint of complaints) {
    console.log(`\n📝 Submitting: ${complaint.title}`);
    const response = await fetch('http://localhost:5000/api/complaints', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(complaint)
    });
    const data = await response.json();
    console.log(`✅ Created: ${data.id}`);
    console.log(`   Extracted entities: ${data.extractedEntities.length}`);
    await new Promise(resolve => setTimeout(resolve, 2000)); // Wait between requests
  }
  console.log('\n🎉 All seed data submitted!');
}

seedData().catch(console.error);
```

Run:
```bash
cd backend
node seed.js
```

Expected output:
- 3 complaints created
- All have NAME: Ram Bahadur
- All have PHONE: +977-9812345678

---

## TASK 3: End-to-End Testing (45 min)

### Start All Services

```bash
# Terminal 1: Neo4j
cd backend
docker-compose up -d

# Terminal 2: Backend
node server.js

# Terminal 3: Frontend
cd frontend
npm run dev
```

### Test Checklist

**1. Dashboard (http://localhost:3000)**
- [ ] Page loads without errors
- [ ] Stats bar shows: 3 total, 3 linked, 3 districts
- [ ] 3 complaint cards visible
- [ ] Entity badges show on cards (NAME: gray, PHONE: blue, etc.)
- [ ] No console errors

**2. Submit (/submit)**
- [ ] Form loads
- [ ] Can enter title, description, district
- [ ] Submit button works
- [ ] Success message appears
- [ ] Redirects to dashboard after 2 seconds
- [ ] New complaint appears in list

**3. Network (/network)**
- [ ] Graph displays
- [ ] 4 nodes visible (3 seed + 1 new)
- [ ] Links connect nodes
- [ ] Hover shows complaint titles
- [ ] Hover on links shows entity values
- [ ] District colors visible

**4. API Direct Test**
```bash
curl http://localhost:5000/api/complaints | jq
curl http://localhost:5000/api/stats | jq
curl http://localhost:5000/api/network | jq
```

### Common Issues

| Problem | Solution |
|---------|----------|
| CORS error | Add app.use(cors()) in server.js |
| Gemini returns [] | Check API key in .env |
| Neo4j connection failed | Run docker-compose up -d |
| Graph doesn't show links | Check Neo4j LINKED_VIA relationships |
| Frontend can't reach backend | Verify NEXT_PUBLIC_API_URL |

---

## TASK 4: Bug Fixes & Polish (15 min)

- [ ] Fix any identified bugs
- [ ] Improve error messages
- [ ] Add missing loading states
- [ ] Polish UI spacing/colors
- [ ] Test on different screen sizes

---

## DEFINITION OF DONE

- [ ] All 3 seed complaints in system
- [ ] All complaints linked via shared entities
- [ ] Dashboard, submit, network pages work
- [ ] No errors in browser console
- [ ] No errors in server logs
- [ ] Demo-ready
```

---
---
---

# 🔹 SPRINT 5: DEPLOYMENT

**Duration:** 1 hour  
**Phase:** Production  
**Dependencies:** Sprint 4 (testing passed)

---

## 📝 SPRINT 5 DESCRIPTION

Deploy frontend to Vercel, backend to Render, and Neo4j to Aura.

### Tasks Checklist
- [ ] Deploy Neo4j to Aura (free tier)
- [ ] Deploy backend to Render
- [ ] Deploy frontend to Vercel
- [ ] Configure environment variables
- [ ] Final smoke test

### Deliverables
- ✅ Frontend live on Vercel
- ✅ Backend live on Render
- ✅ Neo4j Aura configured
- ✅ Public demo URL
- ✅ All features work in production

### Acceptance Criteria
- [ ] All 3 services deployed
- [ ] Environment variables configured
- [ ] Frontend can reach backend
- [ ] Backend can reach Neo4j Aura
- [ ] End-to-end flow works on live URLs
- [ ] HTTPS enabled

---

## 🤖 AI IMPLEMENTATION PROMPT - SPRINT 5

```markdown
# SPRINT 5: DEPLOYMENT

## Context
Local development complete. Now deploy to production.

---

## TASK 1: Deploy Neo4j Aura (20 min)

1. Go to https://neo4j.com/cloud/aura
2. Sign up / Sign in
3. Create new **AuraDB Free** instance
4. Save credentials:
   - URI: `neo4j+s://xxxxx.databases.neo4j.io`
   - Username: `neo4j`
   - Password: (generated password - save it!)
5. Wait for instance to become available (~5 min)

Test connection locally:
```bash
# Update backend/.env with Aura credentials
NEO4J_URI=neo4j+s://xxxxx.databases.neo4j.io
NEO4J_USER=neo4j
NEO4J_PASSWORD=your_aura_password

# Restart backend
node server.js

# Submit test complaint - should create nodes in Aura
```

Check Aura console - nodes should appear.

---

## TASK 2: Deploy Backend to Render (20 min)

1. Go to https://render.com
2. Sign up / Sign in
3. Click **"New +"** → **"Web Service"**
4. Connect your GitHub repo
5. Configure:
   - Name: `prahari-nexus-backend`
   - Region: Choose closest to Nepal (Singapore)
   - Branch: `main`
   - Root Directory: `backend` (if monorepo)
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Instance Type: **Free**

6. Add **Environment Variables:**
   ```
   GEMINI_API_KEY=your_actual_key
   NEO4J_URI=neo4j+s://xxxxx.databases.neo4j.io
   NEO4J_USER=neo4j
   NEO4J_PASSWORD=your_aura_password
   PORT=5000
   ```

7. Click **"Create Web Service"**

Wait ~5 minutes. Note the public URL:
`https://prahari-nexus-backend.onrender.com`

Test:
```bash
curl https://prahari-nexus-backend.onrender.com/api/stats
```

---

## TASK 3: Deploy Frontend to Vercel (15 min)

1. Go to https://vercel.com
2. Sign up / Sign in with GitHub
3. Click **"Add New"** → **"Project"**
4. Import your GitHub repo
5. Configure:
   - Framework Preset: **Next.js**
   - Root Directory: `frontend` (if monorepo)
   - Build Command: (auto-detected)
   - Output Directory: (auto-detected)

6. Add **Environment Variable:**
   ```
   NEXT_PUBLIC_API_URL=https://prahari-nexus-backend.onrender.com
   ```

7. Click **"Deploy"**

Wait ~2 minutes. Note the public URL:
`https://prahari-nexus.vercel.app`

---

## TASK 4: Final Smoke Test (5 min)

Visit production URL: https://prahari-nexus.vercel.app

**Test Checklist:**
- [ ] Dashboard loads
- [ ] Stats display
- [ ] Submit complaint works
- [ ] Gemini extracts entities
- [ ] Network graph displays
- [ ] No console errors
- [ ] All 3 services connected: Vercel → Render → Aura

**Congratulations! Prahari Nexus is live! 🎉**

---

## DEMO URLS

Save these for hackathon judges:

- **Frontend:** https://prahari-nexus.vercel.app
- **Backend API:** https://prahari-nexus-backend.onrender.com/api/stats
- **Neo4j Aura:** (admin access only)

## DEFINITION OF DONE

- [ ] Frontend deployed and accessible
- [ ] Backend deployed and accessible
- [ ] Neo4j Aura connected
- [ ] End-to-end flow works on production URLs
- [ ] No CORS errors
- [ ] HTTPS enabled
- [ ] Demo-ready
```

---
---
---

# 📊 FINAL COMPLETION CHECKLIST

## All Components Created
- [ ] `backend/services/gemini.js`
- [ ] `backend/services/neo4j.js`
- [ ] `backend/server.js` (complete with all endpoints)
- [ ] `frontend/components/ComplaintForm.tsx`
- [ ] `frontend/components/ComplaintCard.tsx`
- [ ] `frontend/components/StatsBar.tsx`
- [ ] `frontend/components/NetworkGraph.tsx`
- [ ] `frontend/app/page.tsx` (Dashboard)
- [ ] `frontend/app/submit/page.tsx`
- [ ] `frontend/app/network/page.tsx`

## All Features Working
- [ ] AI entity extraction (6 types: NAME, PHONE, EMAIL, SOCIAL_MEDIA, CRYPTO_WALLET, BANK_ACCOUNT)
- [ ] Automatic case linking via Neo4j
- [ ] Network visualization
- [ ] Dashboard with stats
- [ ] Submit form
- [ ] 3 seed complaints linked
- [ ] Production deployment

## Demo-Ready
- [ ] All services running
- [ ] No console errors
- [ ] Responsive design
- [ ] Clean UI
- [ ] Fast performance
- [ ] Public URLs accessible

---

## 🎯 DEMO SCRIPT (2 minutes)

**Show judges:**

1. **Dashboard** (20 sec)
   - "Here's the dashboard showing 3 complaints from different districts"
   - "Notice the stats: 3 total, 3 linked, 3 districts"

2. **Complaint Card** (15 sec)
   - "Each card shows AI-extracted entities with color coding"
   - "Gray = name, blue = phone, purple = social media, yellow = crypto wallet"

3. **Submit New Complaint** (30 sec)
   - "Let me submit a new complaint mentioning the same scammer"
   - [Submit form with Ram Bahadur + phone number]
   - "Watch - it automatically extracts the entities"

4. **Network Graph** (45 sec)
   - "Now the powerful part - the criminal network visualization"
   - "All 4 complaints are now linked because they share the same entities"
   - "This reveals that Ram Bahadur is operating across 3 districts"
   - "Without AI, police would never connect these cases"

5. **Impact** (10 sec)
   - "This would have caught the real scammer after complaint #2, not after 47 victims"

**Total Impact:** Turns 8000+ isolated complaints into connected intelligence.

---

## 🏆 SUCCESS METRICS

**Technical:**
- ✅ Working AI extraction (Gemini API)
- ✅ Graph database (Neo4j)
- ✅ Full-stack app (Next.js + Express)
- ✅ Production deployment (Vercel + Render + Aura)
- ✅ 10 hours coding time

**Functional:**
- ✅ Extracts 6 entity types
- ✅ Auto-links related cases
- ✅ Visualizes criminal networks
- ✅ 3 districts connected
- ✅ Demo-ready interface

**Impact:**
- ✅ Solves real Nepal Police problem
- ✅ Prevents criminals from exploiting gaps
- ✅ Enables cross-district coordination
- ✅ Scalable to 77 districts nationwide

---

**Congratulations on completing Prahari Nexus! 🚀🎉**

**Project:** Prahari Nexus  
**Status:** ✅ Complete  
**Duration:** 10 hours  
**Impact:** Transforming criminal investigation in Nepal
