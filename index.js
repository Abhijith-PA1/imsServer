require('dotenv').config();
const express = require('express');
const cors = require('cors');
const router = require('./Router/router')
require('./DB/connection')

const imsServer = express();
imsServer.use(cors())
imsServer.use(express.json())
imsServer.use(router)
imsServer.use('/Uploads',express.static('./Uploads'))

const PORT = 3000;


imsServer.listen(PORT,()=>{
    console.log(`ims-Server started at PORT:${PORT},and weiting for client request`);
    
})

imsServer.get('/',(req,res)=>{
    res.send("<h1 style=color:blueviolet>Inventory Management System Server Start running successfully</h1>")
})