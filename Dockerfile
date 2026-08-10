# Multi-stage Dockerfile for Local and Production Deployment

# --- Build Stage ---
FROM node:20-alpine AS builder
WORKDIR /app

# Copy dependency specifications
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy project source files
COPY . .

# Build Vite frontend and esbuild server backend
RUN npm run build

# --- Production Stage ---
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Copy package manifest
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy built assets from builder stage
COPY --from=builder /app/dist ./dist

# Expose server port
EXPOSE 3000

# Start production Express server
CMD ["node", "dist/server.cjs"]
