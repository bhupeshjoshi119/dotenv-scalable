import express from 'express';
import {port} from './src/component/lib/dotenv.js'

const PORT=port();

const app=express()

app.get('/',(req,res)=>{
    res.send("Hello , how are you?")
})

app.get('/about',(req,res)=>{
    res.send("Hello , what about you?")
})

app.get('/contact',(req,res)=>{
    res.send("Hello , you can contact me:12345?")
})

app.listen(PORT,()=>{
    console.log(`App is running at ${PORT}`)
})