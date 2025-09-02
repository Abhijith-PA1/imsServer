const setting = require('../Modals/settingSchema')

// addRowMeterial

exports.addRowMeterial = async (req, res) => {
    console.log(("inside setting addRowMeterial function"));
    const { rowMeterialName } = req.body
    const rowMeterialImage = req.file.filename
    const userId = req.payload
    console.log(rowMeterialName, rowMeterialImage, userId);
    try {
        const existingRowMeterals = await setting.findOne({ "rowMaterials.rowMeterialName": rowMeterialName })
        if (existingRowMeterals) {
            res.status(406).json("rowmaterials already exist")
        } else {
            // Find or create the setting document
            let settingsDoc = await setting.findOne();

            if (!settingsDoc) {
                settingsDoc = new setting({
                    rowMaterials: [{
                        rowMeterialName,
                        rowMeterialImage,
                        userId
                    }]
                });
            } else {
                settingsDoc.rowMaterials.push({
                    rowMeterialName,
                    rowMeterialImage,
                    userId
                });
            }

            await settingsDoc.save();
            return res.status(200).json(settingsDoc);
        }
    } catch (err) {
        res.status(401).json(err)
    }
}

// deleteRowMaterial

exports.deleteRowMaterial = async (req, res) => {
    console.log("inside deleteRowMaterial function");
    const { id } = req.params
    console.log(id);

    try {
        const deleteRowMaterial = await setting.findOneAndUpdate({ "rowMaterials._id": id }, { $pull: { rowMaterials: { _id: id } } }, { new: true })
        res.status(200).json(deleteRowMaterial)
    } catch (err) {
        res.status(401).json(err)
    }
}

// addProducts

exports.addProducts = async (req, res) => {
    console.log(("inside setting addProducts function"));
    const { productName,productDiameter } = req.body
    const productImage = req.file.filename
    const userId = req.payload
    console.log(productName, productDiameter, productImage, userId);
    try {
        const existingProduct = await setting.findOne({ "products.productName": productName })
        if (existingProduct) {
            res.status(406).json("product already exist")
        } else {
            // Find or create the setting document
            let settingsDoc = await setting.findOne();

            if (!settingsDoc) {
                settingsDoc = new setting({
                    products: [{
                        productName,
                        productDiameter,
                        productImage,
                        userId
                    }]
                });
            } else {
                settingsDoc.products.push({
                    productName,
                    productDiameter,
                    productImage,
                    userId
                });
            }

            await settingsDoc.save();
            return res.status(200).json(settingsDoc);
        }
    } catch (err) {
        res.status(401).json(err)
    }
}


// getSettingsData

exports.getSettingsData = async (req, res) => {
    console.log("inside getAllProducts function");
    try {
        const allProducts = await setting.find()
        res.status(200).json(allProducts)
    } catch (err) {
        res.status(401).json(err)
    }

}

// deleteProducts

exports.deleteProducts = async (req, res) => {
    console.log("inside deleteProducts function");
    const { id } = req.params
    console.log(id);

    try {
        const deleteProduct = await setting.findOneAndUpdate({ "products._id": id }, { $pull: { products: { _id: id } } }, { new: true })
        res.status(200).json(deleteProduct)
    } catch (err) {
        res.status(401).json(err)
    }
}

// Update totalStorage
exports.updateTotalStorage = async (req, res) => {
    console.log("Inside updateTotalStorage function");
    const { storage } = req.body;

    try {
        if (typeof storage !== 'number') {
            return res.status(400).json("Storage must be a number.");
        }

        let settingsDoc = await setting.findOne();

        if (!settingsDoc) {
            // If no settings document exists, create one
            settingsDoc = new setting({ totalStorage: storage });
        } else {
            // Update the existing document's totalStorage
            settingsDoc.totalStorage = storage;
        }

        await settingsDoc.save();
        return res.status(200).json(settingsDoc.totalStorage);

    } catch (err) {
        console.error(err);
        res.status(401).json( err );
    }
}
