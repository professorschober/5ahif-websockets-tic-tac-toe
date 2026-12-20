import app from "./app.js";
import { WebSocketServer } from "ws";
import http from "http";

const port: number = 3001;

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

wss.on("connection", (socket) => {
    console.log("WebSocket verbunden");
    socket.on("close", () => {
        console.log("WebSocket getrennt");
    })
})

server.listen(port, () => {
    console.log(`HTTP und WS läuft auf Port ${port}`)
});


