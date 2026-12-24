FROM node:24-alpine

WORKDIR /app

# Copy the package files first so the install layer is cached between builds
COPY package*.json ./
RUN npm ci --omit=dev

COPY app.js server.js stock.js ./

USER node
EXPOSE 3000

CMD ["node", "server.js"]
