############################################
# 1) Builder: install, build & prune
############################################
FROM node:22-slim AS builder
WORKDIR /app
RUN npm install -g pnpm
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter admin build

############################################
# 2) Runner: Alpine + standalone + Chromium
############################################
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# 1) Install Alpine’s Chromium (and required deps)
RUN apk add --no-cache \
      nss \
      freetype \
      harfbuzz \
      ca-certificates \
      ttf-freefont


# 3) Copy the standalone bundle from builder
COPY --from=builder /app/apps/admin/.next/standalone ./
COPY --from=builder /app/apps/admin/.next/static   ./apps/admin/.next/static
COPY --from=builder /app/apps/admin/public          ./apps/admin/public

EXPOSE 3000
CMD ["node", "apps/admin/server.js"]

