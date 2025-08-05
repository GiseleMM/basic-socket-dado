import { createSocketServer } from "./server/socketserver";
import { createHttpServer } from "./server/httpserver";
import { registerSocketHandler } from "./server/socket.handlers";

console.log("Init app");
const httpServer = createHttpServer();
const io = createSocketServer(httpServer);
registerSocketHandler(io);
