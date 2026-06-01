import nodemailer from "nodemailer";
import { __dirname } from "../utils.js";
import { env } from "./env.js";

const transporter = nodemailer.createTransport({
    service: "gmail",
    port: 587,
    auth: {
        user: env.mailing.user,
        pass: env.mailing.pass
    }
});

export async function welcomeMail(email) {
    await transporter.sendMail({
        from: env.mailing.user,
        to: email,
        subject: "Bienvenido a la plataforma",
        text: "es un placer tenerte con nosotros, joven padawan"
    })
}
// transporter.sendMail({
//     from: env.mailing.user,
//     to: "maxinirbeat@gmail.com",
//     subject: "Mail de prueba",
//     // text: "hola, este es un mail mandado por nodemailer"
//     html: `
//     <style>
//     div{
//     background-color: yellow}
//     </style>
//     <div>
//     <h1>HOLA</h1>
//     <p>otro mensaje, html en este caso, y adjunto una imagen de un zorro</p>
//     </div>`,
//     attachments: [{
//         filename: "imagen de zorro",
//         path: __dirname + "/public/images/zorro.png",
//         cid: "zorrito1"
//     }]
// }).then(() => {
//     console.log("abersianda")
// })