const mongoose = require('mongoose');

const rowMaterialsSchema = new mongoose.Schema({
    rowMaterialId: {
        type: String,
        required: true,
        unique: true
    },
    rowMaterialName: {
        type: String,
        required: true
    },
    rowMaterialImage: {
        type: String,
        required: true
    },
    tons: {
        type: Number,
        required: true
    },
    userName: {
        type: String,
        required: true
    },
    usedRowMaterial: {
        type: Boolean,
        required: true
    }
},
    {
        timestamps: true
    })

const rowMaterials = mongoose.model('rowMaterials', rowMaterialsSchema);
module.exports = rowMaterials;