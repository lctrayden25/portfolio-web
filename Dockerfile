FROM node:21-alpine as base
RUN apk add — no-cache g++ make py3-pip libc6-compat
WORKDIR /app
COPY package.json  ./
COPY package-lock.json ./
EXPOSE 3000

FROM base as builder
WORKDIR /app
COPY . .
RUN npm run build


FROM base as production
WORKDIR /app

ENV NODE_ENV=production
RUN npm ci

RUN addgroup -g 1001 -S portfolio-web
RUN adduser -S  raydenli -u
USER raydenli

COPY --from=builder --chown=raydenli:portfolio /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/public ./public

CMD npm start


FROM base as dev
ENV NODE_ENV=development
RUN npm install
COPY . .
CMD npm run dev