import express from "express";
import viewsRouter from "./routes/views.router.js";
import { env } from "./config/env.js";

const app = express();

app.use("/", viewsRouter);

app.listen(env.PORT, () => {
    console.log("frontend levantado en " + env.PORT);
});