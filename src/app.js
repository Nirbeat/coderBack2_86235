import express from "express";
import { env } from "./config/env.js";
import { connectDB } from "./config/database.js";
import sessionRouter from "./routes/session.routes.js"

const app = express();

app.listen(env.PORT, () => {
    console.log("servidor levantado en " + env.PORT);
    connectDB()
        .then(() => console.log("conectado a DB"))
        .catch(error => console.log(error));
});

app.use(express.json());
app.use("/api/session", sessionRouter);