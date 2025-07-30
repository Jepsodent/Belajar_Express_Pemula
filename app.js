import express from 'express'
import bookRoute from './route/books.js'
import multer from 'multer';
import { storage } from './config/multer.js';

const app = express();
const PORT = 3000;

// third party middleware , storage nya bisa define sendiri 
const upload = multer({
    storage: storage, 
    limits: {
        fileSize:1024000 // dia dalam bytes jadi buat 1024kb harus 1024000
    }});
app.use(upload.single('image'));



// basic middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));
// define a simple route

app.use('/books', bookRoute);

app.post('/form', (req, res)=> {
    console.log(req.body);
    console.log(req.file);
    res.send("Form Received");
})


app.listen(PORT, () => {
    console.log(`Running on http://localhost:${PORT}`);
})

