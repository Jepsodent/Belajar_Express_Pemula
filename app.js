import express from "express";
import bookRoute from "./route/books.js";
import multer from "multer";
import { storage } from "./config/multer.js";
import { connectDB } from "./config/db.js";
import { Person } from "./models/person.js";

const app = express();
const PORT = 3000;

// third party middleware , storage nya bisa define sendiri
// const upload = multer({
//     storage: storage,
//     limits: {
//         fileSize:1024000 // dia dalam bytes jadi buat 1024kb harus 1024000
//     }});
// app.use(upload.single('image'));

await connectDB();

// basic middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// define a simple route

// dari latihan
// app.use("/books", bookRoute);

// app.post("/form", (req, res) => {
//   console.log(req.body);
//   console.log(req.file);
//   res.send("Form Received");
// });


// dari yt dlu 
//saving data in mongo db (create also but not use .create())
app.post('/person', async (req,res) => {
    try{
        const {email , name ,age} = req.body;
        const newPerson = new Person({
            name,
            age,
            email
        })
        await newPerson.save()
        console.log(newPerson);
        res.send('Person Added');
    }catch(err){
        res.send(err.message);
    }
})

// updating data in mongodb
app.put('/person', async (req,res) => {
    const {id} = req.body;
    const personData = await Person.findByIdAndUpdate(id, {age: 28})
    console.log(personData);
    res.send('Person Updated');
})

// deleting data in mongodb

app.delete('/person/:id', async (req, res) => {
    const {id}= req.params;
    const personData = await Person.findByIdAndDelete(id);

    res.send("User Deleted");
})

























app.listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});
