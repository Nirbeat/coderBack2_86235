import express from "express";
import { __dirname } from "./utils.js";
import cookieParser from "cookie-parser";
import handlebars from "express-handlebars";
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

// RECIBE COMO ARGUMENTO UN STRING QUE HACE UNA CODIFICACION
app.use(cookieParser("soyelsecretodelacookie"));

app.use("/", viewsRouter);

app.use("/api/carts", cartsRouter);
app.use("/api/products", productsRouter);
app.use("/api/users", usersRouter);
app.use("/api/sessions", sessionsRouter);

// app.get("/set-cookie", async (req, res) => {

//     // PRIMER ARGUMENTO, NOMBRE DE LA COOKIE
//     // SEGUNDO ARGUMENTO, VALOR DE LA COOKIE
//     // TERCER ARGUMENTO, OPCIONES DE CONFIGURACION
//     res.cookie("user", { name: "Maxi", role: "profesor" },
//         {
//             // TIEMPO MAXIMO DE VIGENCIA EN MILISEGUNDOS
//             maxAge: 15000,
//             // ASEGURAMOS QUE SOLO SE LEA POR HTTP
//             httpOnly: true,
//             //FIRMA LA COOKIE CON EL STRING PASADO A
//             //COOKIEPARSER
//             signed: true
//         })
//         .cookie("key", "value")
//         .status(200)
//         .json({ message: "cookie almacenada" });
// });

// app.get("/get-cookie", async (req, res) => {
//     // LAS COOKIES SIN FIRMAR SE LEEN DE REQ.COOKIES
//     console.log(req.cookies.key);
//     // LAS COOKIES FIRMADAS SE LEEN DE SIGNED COOKIES
//     const { user } = req.signedCookies;
//     res.status(200).send(`soy el usuario ${user.name} con el rol de ${user.role}`);
// });

// app.get("/delete-cookie", async (req, res) => {
//     // BORRAMOS LA COOKIE POR EL NOMBRE
//     res.status(200).clearCookie("user").json({ message: "sesion finalizada" })
// });