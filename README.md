# Logger Hub

Servicio centralizado de logging construido con **NestJS**, **Redis** y **Postgres**.  
Logger Hub recibe logs vía **HTTP**, los encola en **Redis** de forma asíncrona usando **Bull**, y los persiste en **Postgres** para análisis, auditoría o integración con otras herramientas.

---

## ✨ Características

- ✅ Recepción de logs vía endpoint HTTP (`/api/v1/logs`)
- ✅ Procesamiento **asíncrono** con Redis (Bull)
- ✅ Persistencia en Postgres con Prisma ORM
- ✅ Manejo de **traceId** para correlacionar requests
- ✅ Reintentos y backoff automático en caso de error
- ⚡ Diseñado para escalar y centralizar logs de múltiples servicios

---

## 🛠️ Stack

- [NestJS](https://nestjs.com/) — Framework backend
- [Redis](https://redis.io/) — Broker de colas
- [Bull](https://github.com/OptimalBits/bull) — Job queue sobre Redis
- [Postgres](https://www.postgresql.org/) — Base de datos
- [Prisma](https://www.prisma.io/) — ORM tipado para TypeScript

---

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/<tu-usuario>/logger-hub.git
cd logger-hub
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Levantar servicios con Docker Compose

```bash
docker compose up -d
```

Esto levanta:

- `postgres` en puerto `5432`
- `redis` en puerto `6379`
- `redisinsight` en puerto `5540` (UI opcional para Redis)

### 4. Configurar variables de entorno

Crea un archivo `.env` en la raíz con:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/logsdb?schema=public"
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
API_KEY=supersecreta
APP_NAME=logger-hub
```

### 5. Ejecutar migraciones de Prisma

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 6. Iniciar la aplicación

```bash
npm run start:dev
```

---

## 📡 Uso

### Enviar un log individual

```bash
curl -X POST http://localhost:3000/api/v1/logs   -H "Content-Type: application/json"   -H "x-api-key: supersecreta"   -d '{
    "app":"orders-api",
    "level":"info",
    "message":"Order created",
    "meta":{"orderId":"abc-123"}
  }'
```

### Enviar logs en batch

```bash
curl -X POST http://localhost:3000/api/v1/logs   -H "Content-Type: application/json"   -H "x-api-key: supersecreta"   -d '[
    {"app":"orders-api","level":"info","message":"Order #1 created"},
    {"app":"orders-api","level":"error","message":"Payment failed","meta":{"orderId":"2"}}
  ]'
```

---

## 🔍 Verificación

- **Consola de Nest** → verás los jobs activos y completados
- **RedisInsight** (`http://localhost:5540`) → verás la cola `logs`
- **Prisma Studio** (`npx prisma studio`) → verás los registros en la tabla `LogEntry`

---

## 📌 Próximos pasos

- [ ] Implementar **batching** con `createMany`
- [ ] Idempotencia con `eventId` único
- [ ] UI de administración de colas con `bull-board`
- [ ] Endpoints de consulta de logs (paginados, filtros)

---

## 🔗 Flujo del sistema

```mermaid
flowchart LR
    subgraph API_Producer["API Productora"]
        A[Request HTTP]
        B[Logger Client]
    end

    subgraph LoggerHub["Logger Hub (NestJS)"]
        C[Controller / Service]
        D[Redis Queue (Bull)]
        E[Processor]
    end

    subgraph DB["Postgres"]
        F[Tabla LogEntry]
    end

    A --> B --> C --> D --> E --> F
```
