FROM node:24-alpine

ENV NODE_ENV=production
WORKDIR /app

COPY EXPERIMENT-9/package.json EXPERIMENT-9/package-lock.json ./
RUN npm ci --omit=dev

COPY EXPERIMENT-9/server.js ./server.js
COPY EXPERIMENT-9/models ./models

ENV PORT=3000
EXPOSE 3000
USER node

CMD ["node", "server.js"]
