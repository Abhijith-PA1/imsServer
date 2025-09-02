const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    employeeid: {
        type: String,
        required: true,
        unique: true,
    },
    employeename: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    user: {
        type: Boolean,
        required: true,
    }
},
    {
        timestamps: true
    })

const users = mongoose.model('users', userSchema)
module.exports = users