import Form from "next/form"
import getAllBooks from "@/app/lib/books";
import { BooksPageProps } from "../types";
import BooksGrid from "../components/BooksGrid";

export default async function BooksPage({ searchParams }: BooksPageProps) {
    const books = await getAllBooks();
    const query = (await searchParams)?.query?.toLowerCase() || ""  


    const filteredBooks = query
    ? books.filter(book =>
        book.name.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query)
    )
    : books

    return (
        <section>
            <h1 className="text-[34px] font-bold leading-[34px] sm:leading-[54px] text-left sm:text-left mb-4 mt-8">All books</h1>
            <Form action="/books" className="w-full px-5 md:px-0 md:max-w-xl">
                <input
                    type="text"
                    name="query"
                    placeholder="E.g. dragon"
                    autoComplete="off"
                    defaultValue={query}
                    className="w-full py-3 pl-5 pr-5 text-sm placeholder-gray-500 bg-white border border-[#606060] rounded-full focus:border-[#606060] focus:outline-none focus:ring-0 md:text-base"
                />
            </Form>
            <BooksGrid title="All Books" books={filteredBooks} />
        </section>
    )
}