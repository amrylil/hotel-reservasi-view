FROM node:20 AS builder

WORKDIR /app
COPY package*.json ./
COPY ../package.json ./ # untuk workspaces
RUN npm install --legacy-peer-deps

WORKDIR /app/view
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/view/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
