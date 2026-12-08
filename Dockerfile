# ==============================================================================
# KODALI HOSPITAL MANAGEMENT SYSTEM (TENALI)
# Production Container Image (Multi-Stage Node.js 20 Alpine)
# ==============================================================================

FROM node:20-alpine AS base

# Install curl for healthcheck
RUN apk add --no-cache curl tzdata

# Set Indian Standard Time (IST) for hospital operations
ENV TZ=Asia/Kolkata
RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && echo $TZ > /etc/timezone

WORKDIR /app

# Copy package manifests
COPY package*.json ./

# Install only production dependencies
RUN npm ci --omit=dev && npm cache clean --force

# Copy application source code
COPY . .

# Set environment
ENV NODE_ENV=production
ENV PORT=3000

# Expose HTTP port
EXPOSE 3000

# Health check to ensure hospital portal responsiveness
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -f http://localhost:3000/api/health || exit 1

# Start hospital server
CMD ["node", "server.js"]
