FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# On va créer le fichier index.js à l'étape suivante
CMD ["node", "src/index.js"]