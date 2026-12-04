# Étape 1 : compilation (les variables PUBLIC_* et SITE_URL sont figées au build)
FROM node:22.23.4-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG PUBLIC_CONTACT_ENDPOINT=/api/contact
ARG SITE_URL=
ENV PUBLIC_CONTACT_ENDPOINT=$PUBLIC_CONTACT_ENDPOINT \
    SITE_URL=$SITE_URL
RUN npm run build

# Étape 2 : exécution (dist/ + dépendances de production)
FROM node:22.23.4-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=4321
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
EXPOSE 4321
USER node
CMD ["node", "dist/server/entry.mjs"]
