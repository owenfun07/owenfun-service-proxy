FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app

COPY package.json ./
COPY scripts ./scripts
RUN npm install --omit=dev

COPY public ./public
COPY src ./src

EXPOSE 8080
CMD ["node", "src/server.mjs"]
