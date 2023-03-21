###
# Build stage
###
FROM node:16.13.0-alpine AS builder
WORKDIR /build

COPY package.json yarn.lock ./
RUN yarn --frozen-lockfile

COPY . .
RUN yarn build && rm -rf .next/cache

###
# Exec Stage
###
FROM node:16.13.0-alpine
WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn --frozen-lockfile --production

COPY --from=builder /build/.next .next
COPY --from=builder /build/.env.local .
COPY next.config.js .
RUN mkdir pages

CMD ["yarn", "start"]
