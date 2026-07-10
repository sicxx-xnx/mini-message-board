import { Router } from "express";
import { messages } from "./index.js";

export const message = Router()

message.get("/:id",(req,res)=>{
    const {id} = req.params
    const msg = messages.find(m=>m.id === Number(id))
    if (msg) {
    res.render("message",{msg:msg})    
    } else {
    res.status(404).send("<h1>Error Msg not found, go <a href="/">back</a></h1>")
    }
    
})