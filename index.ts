import { createServer } from "http"
import { Server } from "socket.io"
import { app } from "./src/app"
import { socketRoutes } from "./src/socket.routes"
import { envs } from "./src/helpers/envs"

const httpServer = createServer(app)

const io = new Server(httpServer, {
    cors: {
        origin: envs.frontend_url,
        credentials: true
    }
})

socketRoutes(io)

httpServer.listen(envs.port, () => {
    console.log(`Servidor escuchando en el puerto ${envs.port}`)
})

// test de find users (service y route)
// test de logOut