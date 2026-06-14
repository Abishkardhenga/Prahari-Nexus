const fs = require('fs').promises;
const neo4j = require('../services/neo4j');

async function syncAllComplaints() {
  try {
    console.log('🔄 Starting Neo4j sync...');

    // Read all complaints
    const data = JSON.parse(await fs.readFile('data/complaints.json', 'utf8'));
    const complaints = data.complaints;

    console.log(`📊 Found ${complaints.length} complaints to sync`);

    let synced = 0;
    let errors = 0;

    // Sync each complaint
    for (const complaint of complaints) {
      try {
        // Pass the full complaint object
        await neo4j.createComplaint(complaint);

        // Link complaints via shared entities
        if (complaint.extractedEntities && complaint.extractedEntities.length > 0) {
          await neo4j.linkComplaintsByEntities(complaint.id, complaint.extractedEntities);
        }

        synced++;
        if (synced % 10 === 0) {
          console.log(`  ✓ Synced ${synced}/${complaints.length}...`);
        }
      } catch (err) {
        errors++;
        console.error(`  ✗ Error syncing ${complaint.id}:`, err.message);
      }
    }

    console.log(`\n✅ Sync complete!`);
    console.log(`   - Successfully synced: ${synced} complaints`);
    console.log(`   - Errors: ${errors}`);

    // Get some stats
    const linkedCount = await neo4j.getLinkedComplaintsCount();
    console.log(`   - Linked complaints: ${linkedCount}`);

    const butwalgData = complaints.filter(c => c.district === 'Butwal');
    console.log(`\n📍 Butwal district: ${butwalgData.length} cases synced`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Fatal error during sync:', error);
    process.exit(1);
  }
}

syncAllComplaints();
