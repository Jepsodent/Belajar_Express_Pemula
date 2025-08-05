import express from "express";
import bookRoute from "./route/books.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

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

const users = [];

app.get("/", (req, res) => {
  res.send("hello express");
});

app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  users.push({
    username,
    password: hashedPassword,
  });
  console.log(users);
  res.send("User Registered");
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.send("Not Authorized");
  }
  const token = jwt.sign({ username }, "test#Secret");
  console.log(token);
  res.json({ token });
  // res.send('User Log In');
});

app.get("/dashboard", (req, res) => {
  try {
    const token = req.header("Authorization");
    const decodedToken = jwt.verify(token, "test#Secret");
    if (decodedToken.username) {
      res.send(`Welcome, ${decodedToken.username}`);
    } else {
      res.send(`Access Denied`);
    }
  } catch (err) {
    res.send('Access Denied')
  }
});

app.listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});
