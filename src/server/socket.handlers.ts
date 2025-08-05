import { Socket, Server } from "socket.io";
const mapUser = new Map<string, string>();

export function registerSocketHandler(io: Server) {
  io.on("connection", (socket: Socket) => {
    console.log("new cliente socket:", socket.id);

    //ON
    socket.on("client:roll", (username: string, idSocket: string) => {
      const result = Math.floor(Math.random() * 6) + 1;
      io.emit("server:result", { username, result, idSocket });
    });
    
    socket.on("disconnect", () => {
      console.log("cliente disconnected", socket.id);
      io.emit("server:disconnect", socket.id);
    });
  });
}
