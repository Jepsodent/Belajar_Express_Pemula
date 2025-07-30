import { books } from "../data/bookData.js";

export const validateBooks = (req, res, next) => {
    const idParams = req.params.bookId;
    const id = Number(idParams);
    const find = books.find((book) => book.id === id);
    if(!find){
        return res.status(404).json({
            message:`Buku tidak ditemukan`
        })
    }
    req.book = find;
    next();
}

export const validateNewBookInput = (req, res, next) => {
    const {title , author} = req.body;
    console.log(title,  author);
    if(!title || !author){
        return res.status(400).send("Harus ada title dan author")
    }
    next();
}