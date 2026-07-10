import { Router } from "express";
import { sendResponse } from "../libs/responseHelpers.js";

export const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
    id:0
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
    id:1
  }
];

export const index = Router()

index.get('/',sendResponse("index",{data:messages}))
index.get('/new',sendResponse("newForm"))
index.post('/new',(req,res)=>{
    messages.push({text:req.body?.messageInput,user:req.body?.author,added:new Date(),id:messages.length+1})
    res.redirect("/")
})

