FROM node:24.23.0-bookworm-slim@sha256:f3690d9da7fcdea20facb2f14f08cbd0f6e442164d8b4bae44f11e850597b48f AS build

WORKDIR /app

RUN npm install --global npm@11.19.1

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

# Public build-time configuration.
# Never pass credentials or private tokens as build arguments.
ARG VITE_APP_NAME=EnJuego
ARG VITE_APP_ENV=development
ARG VITE_API_BASE_URL=/api/v1
ARG VITE_PUBLIC_APP_URL=http://localhost:3045

RUN npm run build

FROM nginx:stable-alpine@sha256:8eb04fe3b385090e9aa02961f77398ad09b6bf33ab07f6669a5bb7acce22c0d3 AS runtime

RUN apk upgrade --no-cache

COPY nginx/default.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
