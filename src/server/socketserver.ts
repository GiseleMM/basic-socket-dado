import { Server } from "socket.io";

export function createSocketServer(httpServer:any){
    const io=new Server(httpServer,{cors:{origin:"*"}});
    
    //config and middleaware
    return io;
}