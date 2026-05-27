import { config } from "dotenv";

config({ path: "../front.env" });

export const env = {
    PORT: process.env.PORT
}