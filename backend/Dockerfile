FROM node:20

WORKDIR /usr/src/app

COPY package*.json ./
RUN rm -f package-lock.json && npm install

COPY prisma ./prisma
RUN npx prisma generate

COPY . .

EXPOSE 5000

CMD ["npm", "run", "dev"]
