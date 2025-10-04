# Base stage: install dependencies and build
FROM node:18-alpine AS base

# Set working directory
WORKDIR /app

# Install build tools for native modules if needed
RUN apk add --no-cache python3 make g++

# Copy backend app package files (actual app is under ./backend)
COPY backend/package*.json ./

# Install all dependencies (including dev) with legacy-peer-deps
RUN npm ci --legacy-peer-deps

# Copy backend application source
COPY backend ./

# Runner stage: production ready image
FROM node:18-alpine AS runner

# Set working directory
WORKDIR /app

# Install curl for healthcheck
RUN apk add --no-cache curl

# Create non-root user for safety
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 farmtrace

# Copy built app from base stage
COPY --from=base /app /app

# Install only production dependencies ignoring peer deps conflicts
RUN npm install --only=production --legacy-peer-deps && npm cache clean --force

# Use non-root user
USER farmtrace

# Expose backend port
EXPOSE 3001

# Health check endpoint
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD curl -f http://localhost:3001/api/health || exit 1

# Start the app
CMD ["npm", "start"]

