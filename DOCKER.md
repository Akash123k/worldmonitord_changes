# World Monitor Docker Deployment

This guide explains how to deploy World Monitor using Docker and Docker Compose.

## Prerequisites

- Docker 20.10+
- Docker Compose 1.29+
- At least 4GB RAM available

## Quick Start

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd worldmonitor
   ```

2. **Create environment file**:
   ```bash
   cp .env.example .env
   ```

3. **Configure your API keys** in the `.env` file:
   ```bash
   # Edit .env file with your actual API keys
   nano .env
   ```

4. **Build and start the services**:
   ```bash
   docker-compose up -d
   ```

5. **Access the application**:
   - Open your browser to `http://localhost:3000`
   - The application should be running with all configured services

## Configuration

### Environment Variables

The `.env` file contains all necessary configuration options:

```bash
# API Keys (required for various data sources)
GROQ_API_KEY=your_groq_api_key
OPENROUTER_API_KEY=your_openrouter_api_key
FINNHUB_API_KEY=your_finnhub_api_key
FRED_API_KEY=your_fred_api_key
ACLED_ACCESS_TOKEN=your_acled_token
ACLED_EMAIL=your_acled_email
CLOUDFLARE_API_TOKEN=your_cloudflare_token
NASA_FIRMS_API_KEY=your_nasa_firms_key

# Redis Cache (for rate limiting)
UPSTASH_REDIS_REST_URL=your_redis_url
UPSTASH_REDIS_REST_TOKEN=your_redis_token

# External Data Export (optional)
TARGET_SERVER_URL=https://your-target-server.com/webhook
TARGET_SERVER_API_KEY=your_target_api_key
```

### Services Overview

The docker-compose.yml defines these services:

1. **worldmonitor** - Main application service
2. **redis** - Redis cache for rate limiting (optional)
3. **nginx** - Reverse proxy (optional, for production)

## Usage

### Basic Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f worldmonitor

# Stop services
docker-compose down

# Restart services
docker-compose restart

# Rebuild and restart
docker-compose up -d --build
```

### Health Checks

The services include health checks:
- WorldMonitor: Checks `/api/version` endpoint
- Redis: Pings the Redis server

### Data Persistence

The following directories are mounted as volumes:
- `./data` - Application data
- `./logs` - Log files
- Redis data is stored in a named volume

## Production Deployment

For production deployment:

1. **Configure SSL** by uncommenting and configuring the nginx service
2. **Set up proper domain names** in your environment
3. **Configure all required API keys** for full functionality
4. **Adjust resource limits** based on your server capacity

### Production Environment File

Create a production `.env` file:

```bash
# Production configuration
NODE_ENV=production
VITE_VARIANT=full

# All your API keys
# ... (same as development but with production keys)

# Production URLs
WS_RELAY_URL=https://your-production-domain.com
TARGET_SERVER_URL=https://your-external-server.com/webhook
```

## Monitoring

### Check Service Status

```bash
# Check if services are running
docker-compose ps

# Check health status
docker-compose ps --services --filter "status=running"
```

### View Logs

```bash
# View all logs
docker-compose logs

# View specific service logs
docker-compose logs worldmonitor
docker-compose logs redis

# Follow logs in real-time
docker-compose logs -f
```

## Troubleshooting

### Common Issues

1. **Port conflicts**: Ensure ports 3000, 6379, 80, 443 are available
2. **Memory issues**: Allocate at least 4GB RAM to Docker
3. **API key errors**: Verify all required API keys are configured
4. **Build failures**: Check Docker has sufficient disk space

### Debug Commands

```bash
# Check Docker resources
docker info

# Check container resource usage
docker stats

# Inspect container configuration
docker inspect worldmonitor_worldmonitor_1

# Execute commands in running container
docker exec -it worldmonitor_worldmonitor_1 sh
```

## Customization

### Modify Docker Configuration

Edit `docker-compose.yml` to:
- Change port mappings
- Adjust resource limits
- Add additional services
- Modify volume mounts

### Build Custom Image

```bash
# Build the image
docker build -t worldmonitor:latest .

# Run with custom image
docker run -p 3000:3000 worldmonitor:latest
```

## Security Considerations

- Use strong, unique API keys
- Don't commit `.env` files to version control
- Regularly update Docker images
- Use HTTPS in production
- Implement proper firewall rules
- Monitor logs for suspicious activity

## Backup and Recovery

### Backup Data

```bash
# Backup volumes
docker run --rm -v worldmonitor_redis-data:/data -v $(pwd):/backup alpine tar czf /backup/redis-backup.tar.gz -C /data .

# Backup configuration
cp .env .env.backup
cp docker-compose.yml docker-compose.yml.backup
```

### Restore Data

```bash
# Restore volumes
docker run --rm -v worldmonitor_redis-data:/data -v $(pwd):/backup alpine tar xzf /backup/redis-backup.tar.gz -C /data
```

## Support

For issues with the Docker deployment:
1. Check the logs: `docker-compose logs`
2. Verify all services are healthy: `docker-compose ps`
3. Ensure all required API keys are configured
4. Check Docker resource allocation

The application should work with minimal configuration, but full functionality requires proper API key setup.