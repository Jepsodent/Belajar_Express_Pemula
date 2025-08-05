import express from "express";
import bookRoute from "./route/books.js";
import multer from "multer";
import cookieParser from "cookie-parser";
import session from "express-session";

const app = express();
const PORT = 3000;

// third party middleware , storage nya bisa define sendiri
// const upload = multer({
//     storage: storage,
//     limits: {
//         fileSize:1024000 // dia dalam bytes jadi buat 1024kb harus 1024000
//     }});
// app.use(upload.single('image'));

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
//2.45.17
app.use(cookieParser());
app.use(
  session({
    secret: "sample-secret",
    resave: false,
    saveUninitialized: false,
  })
);

const users = [];

app.get("/", (req, res) => {
  res.send("hello express");
});


app.post("/register", async (req, res) => {
  const { username , password} = req.body;
  users.push({
    username,
    password
  })
  res.send('User Registered');
  console.log(users);
})

app.post("/login", async (req, res) => {
  const { username , password} = req.body;
  console.log(username , password);
  const user = users.find((u) => u.username === username);
  if(!user || password !== user.password){
    return res.send('Not Authorized');
  }

  req.session.user = user
  console.log(user);
  res.send('User Log In');
})

app.get("/dashboard", (req, res) => {
  if(!req.session.user){
    return res.send("Unauthorized");
  }
  res.send(`Welcome ${req.session.user.username}`);
})

app.listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});
