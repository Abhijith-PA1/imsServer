const express = require('express')
const router = express.Router();
const userController = require('../Controllers/userController')
const settingController = require('../Controllers/settingController')
const finshedproducts = require('../Controllers/finshedProductsController')
const newOrders = require('../Controllers/newOrdersController')
const rowMaterials = require('../Controllers/rowMaterialsController')
const jwtMiddileware = require('../Middileware/jwtMiddileware')
const multerConfig = require('../Middileware/multerMiddileware')

//register

router.post('/register',userController.registerController)

//login

router.post('/login',userController.loginController)

//getuser

router.get('/getuser',userController.getAllRegisterUser)

//deleteuser

router.delete('/:id/deleteuser',userController.deleteRegisterUser)

//settings

//settingAddRowMaterial

router.post('/setting/addrowmaterial',jwtMiddileware,multerConfig.single('rowMeterialImage'),settingController.addRowMeterial)

//settingDeleteRowMaterial

router.delete('/setting/:id/deleterowmaterial',jwtMiddileware,settingController.deleteRowMaterial)

//settingAddProducts

router.post('/setting/addproduct',jwtMiddileware,multerConfig.single('productImage'),settingController.addProducts)

//settingGetSettingData

router.get('/setting/getsettingsdata',jwtMiddileware,settingController.getSettingsData)

//settingDeleteProducts

router.delete('/setting/:id/deleteproduct',jwtMiddileware,settingController.deleteProducts)

//settingUpdatestorage

router.put('/setting/updatestorage', jwtMiddileware, settingController.updateTotalStorage);

//products

//addProduct

router.post('/finishedproducts/addProduct', jwtMiddileware,finshedproducts.addProductController);

//getProduct

router.get('/finishedproducts/getProduct', jwtMiddileware,finshedproducts.getProductsController);

//editProduct

router.put('/finishedproducts/:id/editProduct', jwtMiddileware,finshedproducts.editProductsController);

//deleteProduct

router.delete('/finishedproducts/:id/deleteProduct', jwtMiddileware,finshedproducts.deleteProductsController);

//orders

//addNewOrder

router.post('/newOrders/addNewOrder', jwtMiddileware,newOrders.addNewOrderController);

//getNewOrder

router.get('/newOrders/getNewOrder', jwtMiddileware,newOrders.getNewOrderController);

//editNewOrder

router.put('/newOrders/:id/editNewOrder', jwtMiddileware,newOrders.editNewOrderController);

//deleteNewOrder

router.delete('/newOrders/:id/deleteNewOrder', jwtMiddileware,newOrders.deleteNewOrderController);

//rowMaterials

//addRowMaterials

router.post('/rowMaterials/addRowMaterials', jwtMiddileware,rowMaterials.addRowMaterialController);

//getRowMaterials

router.get('/rowMaterials/getRowMaterials', jwtMiddileware,rowMaterials.getRowMaterialController);

//editRowMaterials

router.put('/rowMaterials/:id/editRowMaterials', jwtMiddileware,rowMaterials.editRowMaterialController);

//deleteRowMaterials

router.delete('/rowMaterials/:id/deleteRowMaterials', jwtMiddileware,rowMaterials.deleteRowMaterialController);

module.exports=router