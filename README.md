# Data Hub - Microservices Architecture

A NestJS-based microservices system with MongoDB, Redis, and Kafka integration.

## Architecture

- **Service A**: Data processing, file upload, search APIs
- **Service B**: Logging, event subscription, PDF report generation
- **Shared Libraries**: Common database connections and messaging
- **Infrastructure**: MongoDB, Redis, Kafka, Docker Compose

## Quick Start

1. Clone the repository
2. Run `docker-compose up -d` to start all services
3. Access Service A at `http://localhost:3001`
4. Access Service B at `http://localhost:3002`
5. API documentation available at `/api` endpoint for each service

## Services

### Service A (Port 3001)
- Data fetching from external APIs
- File upload and processing (JSON/Excel)
- Search functionality with pagination
- RedisTimeSeries integration

### Service B (Port 3002)
- Event subscription from Service A
- Log storage and querying
- PDF report generation with charts

## Development

Each service can be developed independently:
- `cd service-a && npm install && npm run start:dev`
- `cd service-b && npm install && npm run start:dev`
- `cd shared && npm install && npm run build`
