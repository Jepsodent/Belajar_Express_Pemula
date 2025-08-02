import mongoose, { mongo } from "mongoose";
// db password = jeff123

const MONGODB_URL =
  "mongodb+srv://jeffersongs:jeff123@cluster0.wjxuuvu.mongodb.net/express?retryWrites=true&w=majority&appName=Cluster0";

export const connectDB = async () => {
  await mongoose.connect(MONGODB_URL);
  console.log("Database connected");
};

// const startServer = async() => {
//     try{
//         await mongoose.connect(MONGODB_URL);
//         console.log("Database Connect");
//     }catch(err){
//         console.log("Gagal : ", err);
//     }
// }
// startServer();

// await mongoose
//   .connect(MONGODB_URL)
//   .then(() => {
//     console.log("Database Connected");
//   })
//   .catch((err) => {
//     console.log("Gagal Terhubung : ", err);
//   });

