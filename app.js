import express from 'express'
import bookRoute from './route/books.js'
const app = express();
const PORT = 3000;


app.use(express.json());
// define a simple route

app.use('/books', bookRoute);


app.listen(PORT, () => {
    console.log(`Running on http://localhost:${PORT}`);
})

