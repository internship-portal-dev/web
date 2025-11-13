FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:20-alpine AS final
ENV NODE_ENV production
USER node
WORKDIR /app
COPY --from=builder /app/build ./build/
COPY package.json ./
COPY --from=builder /app/node_modules ./node_modules/
EXPOSE 3000
CMD [ "node", "build/index.js" ]