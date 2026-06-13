# Docker Deployment Guide

Complete guide for running Prahari Nexus with Docker.

## Prerequisites

- Docker Desktop installed (https://www.docker.com/products/docker-desktop)
- Docker Compose v2+ (included with Docker Desktop)
- Gemini API key (https://makersuite.google.com/app/apikey)

## Quick Start

### 1. Environment Setup

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```env
GEMINI_API_KEY=your_actual_api_key_here
```

### 2. Start All Services

```bash
# Start all services (Neo4j, Backend, Frontend)
docker compose up -d

# View logs
docker compose logs -f

# Check status
docker compose ps
```

This will start:
- **Neo4j** on ports 7474 (browser) and 7687 (bolt)
- **Backend API** on port 5001
- **Frontend App** on port 3000

### 3. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5001
- **Neo4j Browser**: http://localhost:7474 (login: neo4j/password123)

### 4. Seed Test Data

```bash
# Generate seed data
docker compose exec backend node scripts/seed-data.js

# Populate Neo4j
docker compose exec backend node scripts/populate-neo4j.js
```

## Service Details

### Neo4j Graph Database

**Image**: `neo4j:5.15`
**Ports**: 
- 7474 (HTTP Browser UI)
- 7687 (Bolt protocol)

**Credentials**:
- Username: `neo4j`
- Password: `password123`

**Volumes**:
- `neo4j_data:/data` - Persistent database storage
- `neo4j_logs:/logs` - Log files

**Health Check**: Waits for Neo4j to be ready before starting backend

### Backend API Server

**Build**: `./backend/Dockerfile`
**Port**: 5001
**Environment**:
- `GEMINI_API_KEY` - From .env file
- `NEO4J_URI=bolt://neo4j:7687`
- `NEO4J_USER=neo4j`
- `NEO4J_PASSWORD=password123`

**Volume**: `./backend/data:/app/data` - Complaints JSON persistence

**Dependencies**: Waits for Neo4j health check

### Frontend Next.js App

**Build**: `./frontend/Dockerfile`
**Port**: 3000
**Environment**:
- `NEXT_PUBLIC_API_URL=http://localhost:5001`

**Dependencies**: Starts after backend

## Docker Commands

### Start Services

```bash
# Start all services in background
docker compose up -d

# Start and view logs
docker compose up

# Start specific service
docker compose up -d neo4j
```

### Stop Services

```bash
# Stop all services
docker compose down

# Stop and remove volumes (deletes data!)
docker compose down -v
```

### View Logs

```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f neo4j
```

### Rebuild Services

```bash
# Rebuild all images
docker compose build

# Rebuild specific service
docker compose build backend

# Rebuild and restart
docker compose up -d --build
```

### Execute Commands

```bash
# Run command in backend container
docker compose exec backend node scripts/seed-data.js

# Open shell in backend
docker compose exec backend sh

# Run Neo4j Cypher query
docker compose exec neo4j cypher-shell -u neo4j -p password123
```

### Check Status

```bash
# List running containers
docker compose ps

# View resource usage
docker stats
```

## Development vs Production

### Development Mode (Recommended for Development)

Use local Node.js without Docker for hot-reload:

```bash
# Terminal 1 - Neo4j only
docker compose up -d neo4j

# Terminal 2 - Backend (local)
cd backend
node server.js

# Terminal 3 - Frontend (local)
cd frontend
npm run dev
```

This gives you:
- Fast hot-reload for frontend
- Quick backend restarts
- Only Neo4j runs in Docker

### Production Mode

Use full Docker setup:

```bash
docker compose up -d
```

All services run in containers with proper isolation.

## Troubleshooting

### Neo4j Connection Failed

```bash
# Check Neo4j health
docker compose ps neo4j

# View Neo4j logs
docker compose logs neo4j

# Restart Neo4j
docker compose restart neo4j
```

### Backend Can't Connect to Neo4j

```bash
# Check if Neo4j is healthy
docker compose ps

# Verify network
docker network inspect prahari-nexus_prahari-network

# Restart backend
docker compose restart backend
```

### Frontend Can't Reach Backend

Check `NEXT_PUBLIC_API_URL` in docker-compose.yml. For Docker networking, use container name:

```yaml
environment:
  - NEXT_PUBLIC_API_URL=http://backend:5001
```

For browser access from host, use:

```yaml
environment:
  - NEXT_PUBLIC_API_URL=http://localhost:5001
```

### Port Already in Use

```bash
# Check what's using port 3000
lsof -ti:3000

# Kill process
kill -9 $(lsof -ti:3000)

# Or change port in docker-compose.yml
ports:
  - "3001:3000"  # Use different host port
```

### Clean Start

```bash
# Stop everything
docker compose down -v

# Remove images
docker compose down --rmi all

# Clean Docker system
docker system prune -a

# Start fresh
docker compose up -d --build
```

## Data Persistence

### Neo4j Data

Neo4j data persists in Docker volume `neo4j_data`. Data survives container restarts.

**Backup Neo4j**:
```bash
docker compose exec neo4j neo4j-admin database dump neo4j --to-path=/data
```

**Restore Neo4j**:
```bash
docker compose exec neo4j neo4j-admin database load neo4j --from-path=/data
```

### Complaints Data

Stored in `./backend/data/complaints.json`, mounted as volume.

**Backup**:
```bash
cp backend/data/complaints.json backend/data/complaints.backup.json
```

## Production Deployment

### Cloud Platforms

**Docker Hub**:
```bash
# Build and tag
docker build -t yourusername/prahari-backend:latest ./backend
docker build -t yourusername/prahari-frontend:latest ./frontend

# Push
docker push yourusername/prahari-backend:latest
docker push yourusername/prahari-frontend:latest
```

**AWS ECS / Azure Container Instances / Google Cloud Run**:
- Upload docker-compose.yml
- Configure environment variables
- Deploy services

### Environment Variables for Production

```env
# Production .env
GEMINI_API_KEY=production_key_here
NEO4J_URI=bolt://production-neo4j-host:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=strong_production_password
PORT=5001
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

## Security Considerations

1. **Change Neo4j Password**: Update in docker-compose.yml and backend .env
2. **Secure API Keys**: Never commit .env to git
3. **Use HTTPS**: Configure SSL certificates for production
4. **Network Security**: Use Docker networks, don't expose unnecessary ports
5. **Update Images**: Regularly update base images (`docker compose pull`)

## Performance Tuning

### Neo4j Memory

Adjust in docker-compose.yml:

```yaml
environment:
  - NEO4J_dbms_memory_pagecache_size=1G
  - NEO4J_dbms_memory_heap_max__size=2G
```

### Backend Scaling

Run multiple backend instances:

```bash
docker compose up -d --scale backend=3
```

Add load balancer (nginx) in docker-compose.yml.

## Monitoring

### Health Checks

```bash
# Backend health
curl http://localhost:5001/health

# Neo4j health
curl http://localhost:7474
```

### Logs

```bash
# Export logs
docker compose logs > logs.txt

# Watch logs in real-time
docker compose logs -f --tail=100
```

## Next Steps

1. ✅ Start services: `docker compose up -d`
2. ✅ Seed data: `docker compose exec backend node scripts/seed-data.js`
3. ✅ Populate Neo4j: `docker compose exec backend node scripts/populate-neo4j.js`
4. ✅ Open app: http://localhost:3000
5. ✅ Test features: Submit complaints, view dashboard, explore network

For more help, see main README.md or open an issue.
