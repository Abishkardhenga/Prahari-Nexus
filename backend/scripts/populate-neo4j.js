const fs = require('fs').promises;
const path = require('path');
const neo4j = require('../services/neo4j');

async function populateNeo4j() {
  try {
    // Read complaints from JSON file
    const dataPath = path.join(__dirname, '..', 'data', 'complaints.json');
    const data = JSON.parse(await fs.readFile(dataPath, 'utf8'));
    const complaints = data.complaints;

    console.log(`📊 Found ${complaints.length} complaints to process\n`);

    // Process each complaint
    for (const complaint of complaints) {
      console.log(`Processing: ${complaint.title} (${complaint.id})`);

      // Create complaint and entities in Neo4j
      await neo4j.createComplaint(complaint);
      console.log(`  ✅ Created complaint node and ${complaint.extractedEntities.length} entity nodes`);

      // Link with other complaints via shared entities
      if (complaint.extractedEntities.length > 0) {
        await neo4j.linkComplaintsByEntities(complaint.id, complaint.extractedEntities);
        console.log(`  🔗 Linked with related complaints`);
      }

      console.log('');
    }

    // Get stats
    const linkedCount = await neo4j.getLinkedComplaintsCount();
    const graphData = await neo4j.getNetworkGraph();

    console.log('✅ Neo4j population complete!');
    console.log(`\n📈 Stats:`);
    console.log(`  - Total complaints: ${complaints.length}`);
    console.log(`  - Linked complaints: ${linkedCount}`);
    console.log(`  - Network nodes: ${graphData.nodes.length}`);
    console.log(`  - Network links: ${graphData.links.length}`);

  } catch (error) {
    console.error('❌ Error populating Neo4j:', error);
    process.exit(1);
  }
}

populateNeo4j();
