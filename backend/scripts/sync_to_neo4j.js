const fs = require('fs').promises;
const path = require('path');
const neo4j = require('../services/neo4j');

async function syncToNeo4j() {
  try {
    console.log('🔄 Reading complaints from JSON...');
    const dataPath = path.join(__dirname, '../data/complaints.json');
    const fileContent = await fs.readFile(dataPath, 'utf8');
    const data = JSON.parse(fileContent);

    console.log(`📊 Found ${data.complaints.length} complaints to sync`);
    console.log('🗑️  Clearing existing Neo4j database...');

    // Clear existing data
    const neo4jDriver = require('neo4j-driver');
    const driver = neo4jDriver.driver(
      process.env.NEO4J_URI || 'bolt://localhost:7687',
      neo4jDriver.auth.basic(
        process.env.NEO4J_USER || 'neo4j',
        process.env.NEO4J_PASSWORD || 'password123'
      )
    );

    const clearSession = driver.session();
    await clearSession.run('MATCH (n) DETACH DELETE n');
    await clearSession.close();
    console.log('✅ Database cleared');

    console.log('📝 Creating complaint nodes...');
    let successCount = 0;
    let errorCount = 0;

    for (const complaint of data.complaints) {
      try {
        // Create complaint node and entities
        await neo4j.createComplaint(complaint);

        // Link with other complaints via shared entities
        if (complaint.extractedEntities.length > 0) {
          await neo4j.linkComplaintsByEntities(complaint.id, complaint.extractedEntities);
        }

        successCount++;
        if (successCount % 10 === 0) {
          console.log(`   ✓ Processed ${successCount}/${data.complaints.length} complaints`);
        }
      } catch (error) {
        console.error(`   ✗ Error processing complaint ${complaint.id}:`, error.message);
        errorCount++;
      }
    }

    await driver.close();

    console.log('\n✅ Neo4j sync completed!');
    console.log(`   ✓ Success: ${successCount} complaints`);
    console.log(`   ✗ Errors: ${errorCount} complaints`);

    // Get stats
    const linkedCount = await neo4j.getLinkedComplaintsCount();
    console.log(`   🔗 Linked complaints: ${linkedCount}`);

  } catch (error) {
    console.error('❌ Sync failed:', error);
    process.exit(1);
  }
}

syncToNeo4j();
