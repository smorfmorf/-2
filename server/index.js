// server-socket.js
import { createServer } from "http"
import { Server } from "socket.io"

const httpServer = createServer()
const io = new Server(httpServer, { cors: { origin: "*" } })

io.on("connection", (socket) => {
    console.log("Client connected:", socket.id)
    socket.on("message", (msg) => socket.emit("reply", "Server ответ: " + msg))

})

httpServer.listen(3001, () => console.log("Socket.IO server listening on 3001"))
