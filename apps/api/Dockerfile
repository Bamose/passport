FROM node:22-bookworm-slim AS build
WORKDIR /repo
RUN corepack enable
COPY . .
RUN pnpm install --frozen-lockfile --ignore-scripts --filter @photo-check/api... \
  && pnpm --filter @photo-check/api build

FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=staging API_HOST=0.0.0.0 API_PORT=8080 FACE_MODELS_DIR=/app/models FACE_THREADS=1
RUN npm init -y > /dev/null \
  && npm pkg set type=module \
  && npm install --omit=dev --no-audit --no-fund \
    onnxruntime-node@1.23.2 sharp@0.35.6 @cornerstonejs/codec-openjpeg@1.3.6
COPY --from=build /repo/apps/api/dist ./dist
RUN node dist/download-models.js
EXPOSE 8080
CMD ["node", "dist/index.js"]
