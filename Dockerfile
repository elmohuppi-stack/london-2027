# London 2027 – zwei Stufen: bauen (node) und ausliefern (nginx), Muster wie sari.
#
# Vor dem Build müssen auf dem Server untrackt vorhanden sein (Mode 600):
#   app/private/private.json   – Buchungen, Telefonnummern (wird beim Build verschlüsselt)
#   app/private/.password      – Familien-Passwort
# Fehlen sie, baut die App trotzdem, aber ohne Buchungsdaten (sichtbarer Hinweis in der App).

FROM node:22-alpine AS build
WORKDIR /src/app
COPY app/package.json app/package-lock.json ./
RUN npm ci --no-audit --no-fund
WORKDIR /src
COPY . .
WORKDIR /src/app
RUN npm run build

FROM nginx:alpine
COPY --from=build /src/app/dist /usr/share/nginx/html
COPY deploy/nginx-container.conf /etc/nginx/conf.d/default.conf
HEALTHCHECK --interval=30s --timeout=5s --retries=3 --start-period=10s \
  CMD wget -q -O /dev/null http://127.0.0.1/index.html || exit 1
