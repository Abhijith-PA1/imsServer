const products = require('../Modals/finshedProductsSchema')

//addProductController

exports.addProductController = async (req, res) => {
    console.log("inside addProductController function");
    const { productId, productName, productImage, tons, Diameter, userName } = req.body
    // console.log(productId, productName, productImage, tons, Diameter, userName);
    try {
        const existingProducts = await products.findOne({ productId })
        if (existingProducts) {
            res.status(406).json("product Already Exist")
        } else {
            const newproducts = new products({ productId, productName, productImage, tons, Diameter, userName })
            await newproducts.save()
            res.status(200).json(newproducts)
        }
    } catch (err) {
        res.status(401).json(err)
    }

}

//getProductsController

exports.getProductsController = async (req, res) => {
    console.log("inside getProductsController function");
    try {
        const allproducts = await products.find()
        res.status(200).json(allproducts)
    } catch (err) {
        res.status(401).json(err)
    }

}

//editProductsController

exports.editProductsController = async (req, res) => {
    console.log("inside editProductsController function");
    const { productId, productName, productImage, tons, Diameter, userName } = req.body
    const { id } = req.params
    // console.log( productId, productName, productImage, tons, Diameter, userName);
    // console.log({id}); 
    try {
        const editProducts = await products.findByIdAndUpdate({ _id: id }, { productId, productName, productImage, tons, Diameter, userName }, { new: true })
        res.status(200).json(editProducts)
    } catch (err) {
        res.status(401).json(err)
    }
}

//deleteProductsController

exports.deleteProductsController = async (req, res) => {
    console.log("inside deleteProductsController function");
    const { id } = req.params
    try {
        const deleteproduct = await products.findByIdAndDelete({_id:id})
        res.status(200).json(deleteproduct)
    } catch (err) {
        res.status(401).json(err)
    }
}