console.log("APP STARTING");

import dotenv from "dotenv";

dotenv.config();
import express from "express";
import authRoutes from "./routes/auth.routes";
import "./config/db";

const app = express();

app.use(express.json());

app.use("/auth", authRoutes);

console.log("BEFORE LISTEN");

app.listen(3000, () => {
    console.log("Server running on port 3000");


console.log("AFTER LISTEN");
});