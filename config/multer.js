import multer from "multer"
// third party storage 
export const storage = multer.diskStorage({
    // destinasi simpen di folder mana
    destination:'uploads',
    filename: (req,file,cb) => {
        cb(null, file.fieldname+'_'+Date.now()+file.originalname)
    }// logika penamaan filename , cb itu callback terima 2 , error dan namefiles
})