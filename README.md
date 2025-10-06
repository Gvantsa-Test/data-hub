# Data Hub - Microservices Architecture

A NestJS-based microservices system with MongoDB, Redis, and Kafka integration, structured as a monorepo.

## Architecture

- **Data Processor Service**: Data processing, file upload, search APIs
- **Logging Service**: Event subscription, log storage, PDF report generation
- **Shared Libraries**: Common database connections and messaging
- **Infrastructure**: MongoDB, Redis, Kafka, Docker Compose

## Project Structure

```
data-hub/
├── apps/
│   ├── data-processor/            # Data processing service
│   └── logging-service/           # Logging and reporting service
├── libs/
│   └── shared/                    # Shared libraries
├── docker-compose.yml
└── package.json                   # Workspace configuration
```

## Quick Start

1. Clone the repository
2. Run `docker-compose up -d` to start all services
3. Access Data Processor Service at `http://localhost:3001`
4. Access Logging Service at `http://localhost:3002`
5. API documentation available at `/api` endpoint for each service

## Services

### Data Processor Service (Port 3001)
- Data fetching from external APIs
- File upload and processing (JSON/Excel)
- Search functionality with pagination
- RedisTimeSeries integration

### Logging Service (Port 3002)
- Event subscription from Data Processor Service
- Log storage and querying
- PDF report generation with charts

## Development

### Using Workspaces (Recommended)
```bash
# Install all dependencies
npm run install:all

# Start all services in development mode
npm run start:dev

# Start individual services
npm run start:data-processor
npm run start:logging
```

### Manual Development
```bash
# Data Processor Service
cd apps/data-processor && npm install && npm run start:dev

# Logging Service  
cd apps/logging-service && npm install && npm run start:dev

# Shared Library
cd libs/shared && npm install && npm run build
```
