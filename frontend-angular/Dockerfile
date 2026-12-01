FROM node:18-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm install --no-audit --no-fund
COPY . .
ARG API_URL=http://localhost:4000/api
ENV API_URL=$API_URL
RUN npm run build
FROM nginx:alpine
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist/admin /usr/share/nginx/html
ENV PORT=80
EXPOSE 80
