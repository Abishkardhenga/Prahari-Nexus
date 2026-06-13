const express = require('express');
const fs = require('fs').promises;
const cors = require('cors');
const gemini = require('./services/gemini');
const neo4j = require('./services/neo4j');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Prahari Nexus Backend Running' });
});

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

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
