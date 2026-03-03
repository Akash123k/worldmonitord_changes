# Minimal Dockerfile for WorldMonitor with export endpoint
FROM node:18-alpine

WORKDIR /app

# Copy the Docker-specific package file
COPY package-docker.json package.json

# Install dependencies
RUN npm install --production

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

# Copy only the necessary files for the export endpoint
COPY api/export-data.js ./api/export-data.js
COPY public ./public
COPY index.html ./
COPY settings.html ./
COPY live-channels.html ./
COPY server.js ./

# Change ownership
RUN chown -R nextjs:nodejs /app
USER nextjs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:3000/api/version || exit 1

# Start the application using our custom Express server
CMD ["npm", "start"]