import express, { Application } from "express";
import http from "node:http";
import cors from "cors";
import { config } from "../config/config";
import path from "node:path";
export function createHttpServer() {
  const app: Application = express();
  app.use(cors());
  app.use(express.json());
  //routes
  app.get("/",(req:express.Request,res:express.Response)=>res.sendFile(path.resolve(__dirname,"..","public","index.html")));
  const httpServer = http.createServer(app);
  //listen port
  const port = Number(config.get("PORT") || 8888);
  httpServer.listen(port, () => console.log(` http Server run on port ${port}`));

  return httpServer;
}
