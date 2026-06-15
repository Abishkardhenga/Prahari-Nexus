# Prahari Nexus - Login Credentials

## Demo Users

### Admin User
- **Username**: `admin`
- **Password**: `admin123`
- **Role**: Admin
- **Department**: Intelligence Division
- **Access**: Full system access

### Police Officer
- **Username**: `officer`
- **Password**: `officer123`
- **Role**: Officer
- **Department**: Crime Investigation
- **Access**: Case management and reporting

### Data Analyst
- **Username**: `analyst`
- **Password**: `analyst123`
- **Role**: Analyst
- **Department**: Intelligence Division
- **Access**: Data analysis and network visualization

## Access URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5001
- **Neo4j Browser**: http://localhost:7474 (neo4j/password123)

## Features

### Authentication
- JWT-based authentication
- 24-hour token expiration
- Secure logout
- Auto-redirect to login for unauthenticated users

### Dashboard UI
- Modern sidebar navigation
- Collapsible sidebar
- User profile display
- Role-based access indicators
- Dark theme sidebar with blue accents

### Pages Available
1. **Overview** - System stats and quick actions
2. **Case Dashboard** - View and filter all cases
3. **File Report** - Submit new fraud complaints
4. **Network Graph** - Visualize fraud networks
5. **Heatmap** - Geographic fraud distribution

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login with username/password
- `GET /api/auth/verify` - Verify JWT token

### Complaints
- `GET /api/complaints` - List all complaints
- `POST /api/complaints` - Submit new complaint
- `GET /api/complaints/:id` - Get complaint details

### Statistics
- `GET /api/stats` - System statistics
- `GET /api/network` - Network graph data

## Notes
- No registration functionality (hardcoded users only)
- Tokens stored in browser localStorage
- Protected routes automatically redirect to login
