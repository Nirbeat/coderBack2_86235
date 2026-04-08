import express from "express";
import { __dirname } from "./utils.js";
import cookieParser from "cookie-parser";
import handlebars from "express-handlebars";
import session from "express-session";
import FileStore from "session-file-store";
import MongoStore from "connect-mongo";
import productsRouter from "./routers/products.routes.js";
import cartsRouter from "./routers/carts.routes.js";
import usersRouter from "./routers/users.routes.js";
import viewsRouter from "./routers/views.routes.js";
import sessionsRouter from "./routers/sessions.routes.js";
import { Server } from "socket.io";
import mongoose from "mongoose";

const app = express();

const httpServer = app.listen(3000, () => {
    console.log("server escuchando en 3000");
    mongoose.connect("mongodb://localhost:27017/86235")
        .then(() => console.log("conectado a DB"));
});

const socketServer = new Server(httpServer);
socketServer.on("connection", (socket) => { });

app.set("socketServer", socketServer);
app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", __dirname + "/views");

app.use(express.static(__dirname + "/public"));

app.use(cookieParser("soyelsecretodelacookie"));

// const FileStorage = FileStore(session);

app.use(session({
    secret: "soyelsecretodelasesion",
    cookie: {
        httpOnly: true,
        // IDEALMENTE LA COOKIE DEBE DURAR LO MISMO QUE LA SESIÓN
        maxAge: 120000,
        signed: true
    },
    resave: false,
    saveUninitialized: false,
    // LA CONFIG PARA FILE STORAGE O MONGO ES PRÁCTICAMENTE LA MISMA
    // store: new FileStorage({
    //     path: __dirname + "/sessions",
    //     ttl: 120,
    //     reapInterval: 60
    // })
    store: MongoStore.create({
        mongoUrl: "mongodb://localhost:27017/86235",
        ttl: 120,
        autoRemove: true,
        autoRemoveInterval: 60
    })
}));


app.use("/api/carts", cartsRouter);
app.use("/api/products", productsRouter);
app.use("/api/users", usersRouter);
app.use("/api/sessions", sessionsRouter);

// EL ROUTER DE VISTAS VA AL FINAL PARA NO AFECTAR AL FLUJO DE LOGIN
// QUE REQUIERE VERIFICAR LA NO-SESIÓN
app.use("/", viewsRouter);