const mongoose = require('mongoose');

const finshedProductSchema = new mongoose.Schema({
    productId: {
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
    }},
    {
        timestamps: true
    })

const products = mongoose.model('products', finshedProductSchema);
module.exports = products;