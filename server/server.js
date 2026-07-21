import 'dotenv/config'
import './config/instrument.js'

import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'
import * as Sentry from "@sentry/node";
import { clerkWebhooks } from './controllers/webhooks.js'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => res.send("API working"))
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});

app.post('/webhooks', clerkWebhooks)

Sentry.setupExpressErrorHandler(app);

const PORT = process.env.PORT || 5000

// Only listen locally — Vercel handles invocation itself
if (process.env.NODE_ENV !== 'production') {
    connectDB()
    app.listen(PORT, () => {
        console.log(`Server is running on the port ${PORT}`)
    })
} else {
    // In production (Vercel), connect once, don't block module export on it
    connectDB()
}

export default app