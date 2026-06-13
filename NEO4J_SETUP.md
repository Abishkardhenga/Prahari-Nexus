# Neo4j Setup Guide

Complete guide for setting up and accessing Neo4j graph database.

---

## 🚀 Quick Start

### Step 1: Start Neo4j

```bash
docker compose up -d neo4j
```
### Step 2: Access Neo4j Browser

Open in your browser: **http://localhost:7474**

### Step 3: Login

- **Connect URL**: `bolt://localhost:7687`
- **Username**: `neo4j`
- **Password**: `password123`

---

## 📊 Neo4j Browser GUI

### Initial Setup

1. **Open Browser**: http://localhost:7474
2. **Login Screen**: Enter credentials above
3. **First Time**: You may be asked to change password (you can skip or keep same)

### Interface Overview

```
┌─────────────────────────────────────────┐
│  [Neo4j Browser]          [User Menu]   │
├─────────────────────────────────────────┤
│  Database: neo4j                        │
│  > :play start                          │
│                                         │
│  [Query Editor]                         │
│  Type your Cypher queries here...       │
│                                         │
├─────────────────────────────────────────┤
│  [Results Panel]                        │
│  Graph visualization or table view      │
└─────────────────────────────────────────┘
```

---

## 🔍 Basic Cypher Queries

### View All Nodes

```cypher
MATCH (n) RETURN n LIMIT 25
```

### View All Complaints

```cypher
MATCH (c:Complaint) RETURN c
```

### View All Entities

```cypher
MATCH (e:Entity) RETURN e
```

### View Complaint with Entities

```cypher
MATCH (c:Complaint)-[r:CONTAINS]->(e:Entity)
RETURN c, r, e
LIMIT 10
```

### View Linked Complaints

```cypher
MATCH (c1:Complaint)-[r:LINKED_VIA]->(c2:Complaint)
RETURN c1, r, c2
```

### Count Statistics

```cypher
// Count complaints
MATCH (c:Complaint) RETURN count(c) as total_complaints

// Count entities
MATCH (e:Entity) RETURN count(e) as total_entities

// Count links
MATCH ()-[r:LINKED_VIA]->() RETURN count(r) as total_links
```

### Search by Entity Value

```cypher
MATCH (e:Entity {value: "+977-9841234567"})
OPTIONAL MATCH (e)<-[:CONTAINS]-(c:Complaint)
RETURN e, c
```

---

## 📦 Load Sample Data

### Step 1: Generate Seed Data

```bash
docker compose exec backend node scripts/seed-data.js
```

**Output:**
```
✅ Seed data created successfully!
📊 Created 8 sample complaints

🔗 Network connections:
  - Ramesh Kumar (+977-9841234567, account 1234567890): 3 complaints
  - Sita Sharma (+977-9823456789, account 5555666677): 2 complaints
  - Hari Prasad (+977-9812345678, account 7777888899): 2 complaints
```

### Step 2: Populate Neo4j

```bash
docker compose exec backend node scripts/populate-neo4j.js
```

**Output:**
```
📊 Found 8 complaints to process

Processing: Fraudulent Bank Transfer (c1718264400001)
  ✅ Created complaint node and 5 entity nodes
  🔗 Linked with related complaints

...

✅ Neo4j population complete!

📈 Stats:
  - Total complaints: 8
  - Linked complaints: 7
  - Network nodes: 8
  - Network links: 15
```

### Step 3: Verify in Browser

Run this query in Neo4j Browser:

```cypher
MATCH (c:Complaint)
RETURN c.id, c.title, c.district
ORDER BY c.createdAt DESC
```

---

## 🎨 Visualize the Network

### Full Network Graph

```cypher
MATCH (c:Complaint)-[r:LINKED_VIA]->(c2:Complaint)
RETURN c, r, c2
```

**This will show:**
- Blue circles: Complaints
- Lines: Connections via shared entities
- Click nodes to see details

### Specific District Network

```cypher
MATCH (c:Complaint {district: "Kathmandu"})-[r:LINKED_VIA]->(c2:Complaint)
RETURN c, r, c2
```

### Entity-Centric View

```cypher
MATCH (c:Complaint)-[:CONTAINS]->(e:Entity {type: "phone"})
RETURN c, e
```

---

## 🛠️ Docker Commands

### Basic Operations

```bash
# Start Neo4j
docker compose up -d neo4j

# Stop Neo4j
docker compose down neo4j

# Restart Neo4j
docker compose restart neo4j

# View logs
docker compose logs neo4j

# Follow logs in real-time
docker compose logs -f neo4j

# Check status
docker compose ps neo4j
```

### Advanced Operations

```bash
# Open Neo4j shell
docker compose exec neo4j cypher-shell -u neo4j -p password123

# Backup database
docker compose exec neo4j neo4j-admin database dump neo4j --to-path=/data

# Clear all data (⚠️ WARNING: Deletes everything!)
docker compose down -v neo4j
docker compose up -d neo4j
```

---

## 📈 Database Schema

### Node Types

**Complaint Node:**
```
(:Complaint {
  id: "c1718264400001",
  title: "Fraudulent Bank Transfer",
  district: "Kathmandu",
  createdAt: "2024-06-10T05:30:00.000Z"
})
```

**Entity Node:**
```
(:Entity {
  value: "Ramesh Kumar",
  type: "person",
  platform: null
})
```

### Relationship Types

**CONTAINS:**
```
(Complaint)-[:CONTAINS]->(Entity)
```
Complaint contains extracted entities.

**LINKED_VIA:**
```
(Complaint)-[:LINKED_VIA {
  entityValue: "Ramesh Kumar",
  entityType: "person"
}]->(Complaint)
```
Complaints connected through shared entities.

---

## 🐛 Troubleshooting

### Neo4j Not Starting

```bash
# Check Docker is running
docker ps

# Check Neo4j logs
docker compose logs neo4j

# Remove and restart
docker compose down neo4j
docker compose up -d neo4j
```

### Can't Access Browser (Port 7474)

```bash
# Check if port is in use
lsof -ti:7474

# Kill process if needed
kill -9 $(lsof -ti:7474)

# Restart Neo4j
docker compose restart neo4j
```

### Connection Failed (Bolt)

```bash
# Check Neo4j health
docker compose ps neo4j

# Wait for healthy status (may take 10-20 seconds)
# Status should show: "Up XX seconds (healthy)"
```

### Wrong Password

 Neo4j is running at: http://localhost:7474
  - Username: neo4j
  - Password: password123

Default password is `password123`. If you changed it:

```bash
# Reset Neo4j completely
docker compose down -v neo4j
docker compose up -d neo4j

# Wait 20 seconds, then login with: neo4j/password123
```

### No Data Showing

```bash
# Check if data was loaded
docker compose exec backend node scripts/populate-neo4j.js

# Verify in browser
# Run: MATCH (n) RETURN count(n)
# Should return > 0
```

---

## 📚 Useful Neo4j Commands

### Database Management

```cypher
// Show all node labels
CALL db.labels()

// Show all relationship types
CALL db.relationshipTypes()

// Show database schema
CALL db.schema.visualization()

// Count all nodes
MATCH (n) RETURN count(n)

// Count all relationships
MATCH ()-[r]->() RETURN count(r)
```

### Delete Operations (⚠️ Use Carefully)

```cypher
// Delete all nodes and relationships
MATCH (n) DETACH DELETE n

// Delete specific complaint
MATCH (c:Complaint {id: "c1718264400001"})
DETACH DELETE c

// Delete all entities of a type
MATCH (e:Entity {type: "phone"})
DETACH DELETE e
```

---

## 🔗 Integration with Prahari Nexus

### Backend Connection

Backend automatically connects to Neo4j at:
- **URI**: `bolt://neo4j:7687` (Docker network)
- **URI**: `bolt://localhost:7687` (Local)
- **User**: `neo4j`
- **Password**: `password123`

Configuration in `backend/server.js`:

```javascript
const neo4j = require('./services/neo4j');

// Creates nodes when complaint submitted
await neo4j.createComplaint(complaint);

// Links complaints via shared entities
await neo4j.linkComplaintsByEntities(complaint.id, entities);

// Gets network for visualization
const graphData = await neo4j.getNetworkGraph();
```

### API Endpoints Using Neo4j

- `GET /api/stats` - Uses `getLinkedComplaintsCount()`
- `GET /api/network` - Uses `getNetworkGraph()`
- `POST /api/complaints` - Uses `createComplaint()` and `linkComplaintsByEntities()`

---

## 🎯 Next Steps

1. ✅ **Neo4j Running**: http://localhost:7474
2. ✅ **Login**: neo4j / password123
3. ⏳ **Load Data**: Run seed scripts
4. ⏳ **Visualize**: View network in browser
5. ⏳ **Frontend**: Test network page at http://localhost:3000/network

---

## 📖 Resources

- **Neo4j Browser Guide**: http://localhost:7474 → Click `:help`
- **Cypher Query Language**: https://neo4j.com/docs/cypher-manual/current/
- **Neo4j Documentation**: https://neo4j.com/docs/
- **Prahari Nexus Docs**: See [README.md](./README.md) and [DOCKER.md](./DOCKER.md)

---

**Need help?** Run queries in Neo4j Browser or check the troubleshooting section above.
