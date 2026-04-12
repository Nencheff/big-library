import booksData from "../data/books.json"
import { Book } from "../types"

export default function getAllBooks(): Promise<Book[]> {
    return Promise.resolve(booksData)
}

export function getBookById(id: string | number): Promise<Book> {
    const book = booksData.find((b) => b.id.toString() === id.toString() || b.name === id)
    if (!book) {
        throw new Error(`Book with ID ${id} not found`)
    }
    return Promise.resolve(book)
}