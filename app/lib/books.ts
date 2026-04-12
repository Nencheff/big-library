import booksData from "../data/books.json"
import { Book } from "../types"

export default function getAllBooks(): Book[] {
    return booksData
}

export function getBookById(id: string | number): Book {
    const book = booksData.find((b) => b.id.toString() === id.toString() || b.name === id)
    if (!book) {
        throw new Error(`Book with ID ${id} not found`)
    }
    return book
}

export function getCategoryBySlug(categoryName: string): Book[] {
    const categoryBooks = booksData.filter((c) => c.category.toLowerCase() === categoryName.toLowerCase())
    if (categoryBooks.length === 0) {
        throw new Error(`No books found for category ${categoryName}`)
    }
    return categoryBooks
}