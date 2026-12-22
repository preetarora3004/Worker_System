import { WebSocketServer } from "ws";
import { createServer, IncomingMessage } from "http";
import { authenticateReq } from "./utility/authenticate";
import type { AuthenticatedWebSocket } from "./types/types";
import { extractAuthToken } from "./utility/extractToken";
import "dotenv/config";

const PORT = process.env.PORT ?? 8080;
const server = createServer();
const wss = new WebSocketServer({ noServer: true });

const workerMap = new Map<
    string,
    { ws: AuthenticatedWebSocket; isActive: boolean }
>();
const queueMap = new Map<
    string,
    { ws: AuthenticatedWebSocket; isActive: boolean }
>();

wss.on("upgrade", (req, socket, head) => {
    const token = extractAuthToken(req.headers.authorization);

    if (!token) {
        console.log(`Invalid connection request`);
        return;
    }

    const serverId = authenticateReq(token);

    if (!serverId) {
        console.log(`Authentication failed`);
        return;
    }

    wss.handleUpgrade(req, socket, head, (ws) => {
        //can be extracted
        var authenticatedWebSocket = ws as AuthenticatedWebSocket;

        if (serverId.split("-")[0] === "worker") {
            authenticatedWebSocket.id = serverId;
            workerMap.set(serverId, { ws: authenticatedWebSocket, isActive: true });
        } else if (serverId.split("-")[0] === "queue") {
            authenticatedWebSocket.id = serverId;
            queueMap.set(serverId, { ws: authenticatedWebSocket, isActive: true });
        }
        wss.emit("connection", ws, req);
    });
});

wss.on(
    "connection",
    async (req: IncomingMessage, ws: AuthenticatedWebSocket) => {


        ws.on("pong", () => {
            if (ws.id.split("-")[0] === "worker") {
                const worker = workerMap.get(ws.id);
                worker ? (worker.isActive = true) : null;
            } else {
                const queue = queueMap.get(ws.id);
                queue ? (queue.isActive = true) : null;
            }
        });
    },
);

setInterval(() => {
    for (const [id, worker] of workerMap) {
        if (worker.isActive !== true) {
            workerMap.delete(id);
        }

        worker.isActive = false;
        worker.ws.ping();
    }
}, 30_000);

setInterval(() => {
    for (const [id, queue] of queueMap) {
        if (queue.isActive !== true) {
            workerMap.delete(id);
        }

        queue.isActive = false;
        queue.ws.ping();
    }
}, 30_000);

server.listen(PORT, () => {
    console.log(`Server is listening on the ${PORT}`);
});
