FROM node:10.16.3-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY package.json ./
RUN npm install --production --no-audit --no-fund

COPY index.js ./

EXPOSE 3000

CMD ["node", "index.js"]