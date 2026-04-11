import getAllBooks from "@/app/lib/books";
import BookCard from "../components/BookCard";

export default async function BooksPage() {
    const books = await getAllBooks();

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {books.map((book) => (
                <BookCard key={book.id} book={book} />
            ))}
        </div>
    )
}