FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
COPY prisma ./prisma
RUN npm install
RUN npx prisma generate
COPY tsconfig.json ./
COPY src ./src
RUN npm run build
FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
COPY prisma ./prisma
RUN npm install --omit=dev && npx prisma generate
COPY --from=build /app/dist ./dist
EXPOSE 4000
# Initial deployment bootstrap: db push applies the checked-in Prisma schema.
# Before production, establish reviewed SQL migrations and use prisma migrate deploy.
CMD ["sh", "-c", "npx prisma db push && node dist/server.js"]
