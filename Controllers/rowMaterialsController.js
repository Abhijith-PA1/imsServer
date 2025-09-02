const rowMaterials = require('../Modals/rowMaterialsSchema')

//addRowMaterialController

exports.addRowMaterialController = async (req, res) => {
    console.log("inside addRowMaterialController function");
    const { rowMaterialId, rowMaterialName, rowMaterialImage, tons, userName, usedRowMaterial } = req.body;
    // console.log( rowMaterialId, rowMaterialName, rowMaterialImage, tons, userName, usedRowMaterial );
    try {
        const existingRowMaterial = await rowMaterials.findOne({ rowMaterialId })
        if (existingRowMaterial) {
            res.status(406).json("the row Material already exist");
        } else {
            const newRowMaterials = new rowMaterials({ rowMaterialId, rowMaterialName, rowMaterialImage, tons, userName, usedRowMaterial })
            await newRowMaterials.save()
            res.status(200).json(newRowMaterials)
        }
    } catch (err) {
        res.status(401).json(err)
    }

}

//getRowMaterialController

exports.getRowMaterialController = async (req, res) => {
    console.log("inside getRowMaterialController function");
    try {
        const getAllRowMaterials = await rowMaterials.find()
        res.status(200).json(getAllRowMaterials)
    } catch (err) {
        res.status(401).json(err)
    }
}

//editRowMaterialController

exports.editRowMaterialController = async (req, res) => {
    console.log("inside editRowMaterialController function");
    const { rowMaterialId, rowMaterialName, rowMaterialImage, tons, userName, usedRowMaterial } = req.body;
    const { id } = req.params;
    // console.log(rowMaterialId, rowMaterialName, rowMaterialImage, tons, userName, usedRowMaterial);
    // console.log(id);
    try {
        const existingRowMaterial = await rowMaterials.findByIdAndUpdate({ _id: id }, { rowMaterialId, rowMaterialName, rowMaterialImage, tons, userName, usedRowMaterial }, { new: true });
        res.status(200).json(existingRowMaterial);
    } catch (err) {
        res.status(401).json(err);
    }
}

//deleteRowMaterialController

exports.deleteRowMaterialController = async (req, res) => {
    console.log("inside deleteRowMaterialController function");
    const { id } = req.params;
    try {
        const deleteRowMaterial = await rowMaterials.findByIdAndDelete({ _id: id })
        res.status(200).json(deleteRowMaterial)
    } catch (err) {
        res.status(401).json(err)
    }
}