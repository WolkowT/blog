FROM node:18

WORKDIR /usr/src/app

# Копируем бэкенд
COPY backend/ ./
RUN npm install

# Копируем и собираем фронтенд
COPY frontend/ ./frontend
WORKDIR /usr/src/app/frontend
RUN npm install
RUN npm run build

# Перемещаем собранный фронтенд в public
WORKDIR /usr/src/app
RUN mv frontend/dist public

EXPOSE 3001

CMD ["node", "app.js"]