const multer = require('multer')

const storage = multer.diskStorage({
    destination:(req,file,callback)=>{
        callback(null,'./Uploads')
    },
    filename:(req,file,callback)=>{
    callback(null,`image-${file.originalname}-(${Date.now()})`)
    }
})

const fileFilter = (req,file,callback)=> {
    if(file.mimetype == 'image/png' || file.mimetype == 'image/jpeg' || file.mimetype == 'image/jpg'){
        callback(null,true)
    }else{
        callback(null,false)
        return callback("please upload following formats only (png/jpeg/jpg)")
    }
}
const multerConfig = multer({
    storage,fileFilter
})
module.exports=multerConfig