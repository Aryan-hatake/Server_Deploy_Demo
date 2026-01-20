const express = require("express")

const app = express(); // creating instance of server

app.get("/",(req,res)=>{
    res.send("Hello world")  // server programmed with agar user '/' pe request kare toh 'Hello world' as a response bhejna
})

app.get("/about",(req,res)=>{
    res.send("About ke bare mein jana tujhe?")
})

app.listen(3000);  // starting server

//common ports  = 3000, 5000, 5137, 7000, 8000, 8080, 6000

//listen(port) = port is an address of an server through which we can communicate with it;


//npx = package executor
//npm = package manager