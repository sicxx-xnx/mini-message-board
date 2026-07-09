import { Router } from "express";
import { sendResponse } from "../libs/responseHelpers.js";

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

export const index = Router()

index.get('/',sendResponse("index",{data:messages}))
index.get('/new',sendResponse("newForm"))
index.post('/new',(req,res)=>{
    messages.push({text:req.body?.messageInput,user:req.body?.author,added:new Date()})
    res.redirect("/")
})

