import express from "express"
import path from "node:path"

const app = express()

app.set("views engine","ejs")
app.set("views",path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname, "public")));

app.listen(3000)


