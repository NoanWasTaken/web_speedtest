FROM oven/bun:1-slim AS runner
WORKDIR /app

ENV PORT=3000

RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    ca-certificates \
    && curl -s https://packagecloud.io/install/repositories/ookla/speedtest-cli/script.deb.sh | bash \
    && apt-get install -y --no-install-recommends speedtest \
    && apt-get purge -y --auto-remove curl \
    && rm -rf /var/lib/apt/lists/*

RUN speedtest --version --accept-license --accept-gdpr

COPY package*.json bun.lock* ./
RUN bun install --frozen-lockfile


COPY /app/src ./src
COPY /tsconfig.json ./tsconfig.json

EXPOSE 3000

#/dist, /app and the .env file. There's also no bun run build command

CMD ["bun", "run", "src/index.ts"]