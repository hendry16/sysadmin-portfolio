FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY src ./src

# Jalankan sebagai user non-root bawaan image node
USER node

EXPOSE 5000
CMD ["node", "src/server.js"]
