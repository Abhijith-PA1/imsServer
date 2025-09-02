const orders = require('../Modals/newOrdersSchema')

//addNewOrderController

exports.addNewOrderController = async (req, res) => {
    console.log("inside addNewOrderController function");
    const { orderNo, productName, productImage, tons, Diameter, userName, closedOrder } = req.body
    // console.log(orderNo, productName, productImage, tons, Diameter, userName, closedOrder);
    try {
        const existingOrder = await orders.findOne({ orderNo })
        if (existingOrder) {
            res.status(406).json("the Order already exist")
        } else {
            const newOrder = new orders({ orderNo, productName, productImage, tons, Diameter, userName, closedOrder })
            await newOrder.save()
            res.status(200).json(newOrder)
        }
    } catch (err) {
        res.status(401).json(err)
    }
}

//getNewOrderController

exports.getNewOrderController = async (req, res) => {
    console.log("inside getNewOrderController function");
    try {
        const getAllOrders = await orders.find()
        res.status(200).json(getAllOrders)
    } catch (err) {
        res.status(401).json(err)
    }
}

//editNewOrderController

exports.editNewOrderController = async (req, res) => {
    console.log("inside editNewOrderController function");
    const { orderNo, productName, productImage, tons, Diameter, userName, closedOrder } = req.body
    const { id } = req.params
    // console.log(orderNo, productName, productImage, tons, Diameter, userName, closedOrder);
    // console.log(id);
    try {
        const existingOrder = await orders.findByIdAndUpdate({ _id: id }, { orderNo, productName, productImage, tons, Diameter, userName, closedOrder }, { new: true })
        res.status(200).json(existingOrder)
    } catch (err) {
        res.status(401).json(err);
    }
}

//deleteNewOrderController

exports.deleteNewOrderController = async (req, res) => {
    console.log("inside deleteNewOrderController function");
    try {
        const {id} = req.params
        const deleteExistingOrder = await orders.findByIdAndDelete({_id:id})
        res.status(200).json(deleteExistingOrder); 
    } catch (err) {
        res.status(401).json(err)
    }
}