const mongoose = require('mongoose');

const newOrdersSchema = new mongoose.Schema({
    orderNo: {
        type: String,
        required: true,
        unique: true
    },
    productName: {
        type: String,
        required: true
    },
    productImage: {
        type: String,
        required: true
    },
    tons: {
        type: Number,
        required: true
    },
    Diameter: {
        type: Number,
        required: true
    },
    userName: {
        type: String,
        required: true
    },
    closedOrder: {
        type: Boolean,
        required: true
    }
},
    {
        timestamps: true
    })

const orders = mongoose.model('orders', newOrdersSchema);
module.exports = orders;