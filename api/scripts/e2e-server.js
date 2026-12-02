process.env.NODE_ENV = 'test'
process.env.PORT = process.env.E2E_PORT || '4300'
process.env.CORS_ORIGIN = 'http://localhost:5177'
process.env.ADMIN_TOKEN = 'demo-operator-key'
process.env.MONGOMS_STARTUP_TIMEOUT = '180000'

import { MongoMemoryServer } from 'mongodb-memory-server'

const mongod = await MongoMemoryServer.create()

const { connectDb, disconnectDb } = await import('../src/db.js')
const { seedData } = await import('../src/seed.js')
const { engine } = await import('../src/engine.js')
const { createApp } = await import('../src/app.js')

await connectDb(mongod.getUri('vectorsearch_e2e'))
await seedData({ force: true })
await engine.rebuild()

const app = createApp()
const server = app.listen(Number(process.env.PORT), () => {
  console.log(`E2E VectorSearch API listening on http://localhost:${process.env.PORT}`)
})

const shutdown = async () => {
  server.close()
  await disconnectDb().catch(() => undefined)
  await mongod.stop().catch(() => undefined)
  process.exit(0)
}

process.on('SIGTERM', () => void shutdown())
process.on('SIGINT', () => void shutdown())
