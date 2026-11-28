FROM node:24-alpine AS base
RUN apk add --no-cache libc6-compat && corepack enable pnpm
WORKDIR /usr/src/app

# Install all dependencies (dev deps are needed for the build). .npmrc carries the Font Awesome Pro token.
FROM base AS deps
COPY package.json pnpm-lock.yaml .npmrc* ./
RUN pnpm install --frozen-lockfile

FROM base AS build
# PUBLIC_* variables are inlined at build time.
ARG PUBLIC_PAYLOAD_URL=https://api.stefanscorner.dev
ENV PUBLIC_PAYLOAD_URL=${PUBLIC_PAYLOAD_URL}
COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY . .
RUN pnpm build && pnpm prune --prod

FROM node:24-alpine AS runner
WORKDIR /usr/src/app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000
COPY --from=build /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/dist ./dist
# Email templates are read from ./public at runtime by /api/contact
COPY --from=build /usr/src/app/public ./public
COPY package.json ./
EXPOSE 3000
USER node
CMD ["node", "./dist/server/entry.mjs"]
