FROM oven/bun:latest

WORKDIR /app

COPY package.json .
RUN bun install

COPY . .

EXPOSE 13000

CMD ["bun", "run", "src/index.ts"]
