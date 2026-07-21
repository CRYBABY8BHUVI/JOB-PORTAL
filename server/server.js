// 1. Load env vars FIRST (before Sentry init if DSN comes from env)
import 'dotenv/config'

// 2. Then import Sentry instrument (must be before express!)
import './config/instrument.js'

// 3. Now import everything else
import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'
import * as Sentry from "@sentry/node";
import { clerkWebhooks } from './controllers/webhooks.js'

const app = express()

await connectDB()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => res.send("API working"))
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});

app.post('/webhooks',clerkWebhooks)

// Add ALL your other routes here...

// 4. Sentry error handler MUST be after all routes
// but BEFORE any other custom error-handling middlewares
Sentry.setupExpressErrorHandler(app);

// If you have custom error handlers, place them AFTER Sentry's handler
// app.use((err, req, res, next) => { ... });

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server is running on the port ${PORT}`)
})