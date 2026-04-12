import {Book, BooksGridProps} from "@/app/types"
import BookCard from "./BookCard"

export default function BooksGrid({ books }: BooksGridProps) {
    return (
        <div className="container px-4 py-8 mx-auto">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {books.map((book: Book) => (
                    <BookCard key={book.id} book={book} />
                ))}
            </div>
        </div>
    )
}
