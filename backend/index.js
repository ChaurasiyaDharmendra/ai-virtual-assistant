import express from "express";
import dotenv from "dotenv";
dotenv.config();

import connectDb from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";

import cors from "cors";
import cookieParser from "cookie-parser";

import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.use(cookieParser());

app.use("/api/auth", authRouter);

app.use("/api/user", userRouter);

const port = process.env.PORT || 8000;

app.listen(port, () => {
  connectDb();
  console.log("Server Started");
});