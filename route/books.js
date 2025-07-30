import express from 'express'
import { books } from '../data/bookData.js';
import { validateBooks, validateNewBookInput } from '../middleware/bookMiddleware.js';
const router = express.Router();


router.get('/', (req, res) => {
    const author = req.query.author;
    const genre = req.query.genre;
    let filteredBooks = [...books];
    if(author){
        filteredBooks = filteredBooks.filter((book) => book.author.toLowerCase() === author.toLowerCase());
    }
    if(genre){
        filteredBooks = filteredBooks.filter((book) => book.genre.toLowerCase() === genre.toLowerCase());
    }
    
    res.status(202).json(filteredBooks);
    
});

router.post('/',validateNewBookInput ,(req, res) => {
    const {title , author, year, genre} = req.body;
    const id = books.reduce((max, book) => book.id > max ? book.id : max, 0);
    const book = {
        id, 
        title,
        author,
        year,
        genre
    }
    books.push(book)
    res.status(201).json({
        message: 'Buku berhasil ditambahkan',
        book,
    })
})

router.get('/:bookId',validateBooks,(req, res) => {
    res.status(200).json(req.book);
})

router.put('/:bookId',validateBooks, (req, res) => {
    Object.assign(req.book, req.body);
    const bookIndex = books.findIndex((book) =>book.id === req.book.id);
    books[bookIndex] = req.book;
    res.status(200).json({
        message: "Book updated",
        book : req.book
    })
})

router.delete('/:bookId', validateBooks, (req, res) => {
    const id = Number(req.params.bookId);
    // console.log(id);
    const indexBook = books.findIndex((book) => book.id === id);
    books.splice(indexBook, 1);
    console.log(books);
    res.status(204).json({
        message: `Deleted book id : ${id}`}, 
 
    )
})

export default router
