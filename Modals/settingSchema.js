const mongoose = require('mongoose')

const settingSchema = new mongoose.Schema({
    rowMaterials: [{
        rowMeterialName: {
            type: String,
            required: true,
        },
        rowMeterialImage: {
            type: String,
            required: true
        },
        userId: {
            type: String,
            required: true
        }
    }],
    products: [{
        productName: {
            type: String,
            required: true,
        },
        productImage: {
            type: String,
            required: true
        },
        productDiameter: {
            type: Number,
            required: true
        },
        userId: {
            type: String,
            required: true
        }
    }],
    totalStorage: {
        type: Number,
        required: true,
        default: 0
    },

})
const setting = mongoose.model('setting', settingSchema)
module.exports = setting