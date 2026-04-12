import booksData from "../data/books.json"
import { Book } from "../types"

export default async function getAllBooks(): Promise<Book[]> {
    return booksData
}

export async function getBookById(id: string | number): Promise<Book> {
    const book = booksData.find((b) => b.id.toString() === id.toString() || b.name === id)
    if (!book) {
        throw new Error(`Book with ID ${id} not found`)
    }
    return Promise.resolve(book)
}

export async function getCategoryBySlug(categoryName: string): Promise<Book[]> {
    const categoryBooks = booksData.filter((c) => c.category.toLowerCase() === categoryName.toLowerCase())
    if (categoryBooks.length === 0) {
        throw new Error(`No books found for category ${categoryName}`)
    }
    return Promise.resolve(categoryBooks)
}

export async function getAllCategories(): Promise<string[]> {
    const books = await getAllBooks()
    return [...new Set(books.map((book) => book.category.toLowerCase()))]
}