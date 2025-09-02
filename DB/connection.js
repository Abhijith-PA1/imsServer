const mongoose = require('mongoose');

const connection_string = process.env.connection_string;

mongoose.connect(connection_string).then(()=>{
    console.log("inventory-management-system server is successfully connected to MongoDB");
}).catch((err)=>{
    console.log("MongoDB connection failed...",err);
})
