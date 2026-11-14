import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import { routes } from "./app.routes.ts"
import { errorMiddleware } from "./middlewares/errorMiddleware/errorMiddleware.ts"
import { envs } from "./helpers/envs.ts"

export const app = express()

app.use(
    cors({
        origin: envs.frontend_url,
        credentials: true
    })
)

app.use(express.json())
app.use(cookieParser())

app.use(routes)

// SIEMPRE AL FINAL
app.use(errorMiddleware)