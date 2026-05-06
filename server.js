import express from "express";
import dotenv from "dotenv";
import getAllUsers, { insertUsers } from "./users.js";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/users", getAllUsers);
app.post("/register", insertUsers);

app.listen(process.env.PORT, () => {
    console.log(`our server is running on ${process.env.PORT}`);
});