# syntax=docker/dockerfile:1
FROM node:24-alpine

ENV NODE_ENV=production \
    PORT=3000
WORKDIR /app

# Install production dependencies only (there are none today; Playwright is a dev dependency).
# Copied first so this layer is cached until package files change.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY src ./src

# Run as the image's unprivileged "node" user instead of root.
USER node

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT}/api/add?a=1&b=1" || exit 1

CMD ["node", "src/index.js"]
