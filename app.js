import express from 'express'
import { userLogin, userSignup } from './controller.js';
import userRoute from './route.js'

const app = express();
const PORT = 3000;

app.use(express.json());
// define a simple route
app.get('/',(req, res) => {
    res.send('hello world');
})

// //dynamic routes
// app.get('/users/:username', usernameController)

// // query routes
// app.get('/search' , searchController)


// this called user routes (prefix)
// app.get('/user/login', userLogin);
// app.get('/user/signup', userSignup);

// mendingan kalo prefix pake .use
app.use('/user', userRoute)

app.post('/users', (req, res) => {
    const {name , email} = req.body;
    // console.log("this is body", req.body);
    // console.log("name + email : ", name , email)
    res.json({
        message: `User ${name} with email ${email} created successfully`
    }) 
})

app.put('/users/:id', (req , res) => {
    const userId = req.params.id
    console.log(userId)
    const {name , email} = req.body
    res.json({
        message : `Users ${userId} updated to ${name} , ${email}`
    })
})

app.delete('/users/:id', (req, res) => {
    const userId = req.params.id
    res.json({
        message: `Users with ID ${userId} deleted successfully`
    })
})





// banyak parameter nya : 
app.get('/things/:name/:id', (req , res, next) => {
    const {name , id} = req.params
    const idRegex = /^[0-9]{5}$/
    if(idRegex.test(id)){
        res.json({
            id , name, 
            message: `Data ditemukan dengan ID ${id} dan nama ${name}`
        })
    }
})
// catch all invalid routes :  
app.use((req, res) => {
    res.status(400).send("Sorry this is invalid url");
})




app.listen(PORT, () => {
    console.log(`Running on http://localhost:${PORT}`);
})

