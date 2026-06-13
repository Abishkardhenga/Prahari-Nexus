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
