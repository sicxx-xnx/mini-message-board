import express from "express"
import path from "node:path"
import { fileURLToPath } from "url";
import { dirname } from "path";

import { index as homeRoute } from "./routes/index.js";
import { message as messageRoute } from "./routes/newMessage.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);



const app = express()

app.set("view engine","ejs")
app.set("views",path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }))

app.use("/",homeRoute)
app.use("/messages",messageRoute)

app.listen(4000)


