import { CategoryPageProps } from '@/app/types'
import { getCategoryBySlug } from '@/app/lib/books';
import BookCard from '@/app/components/BookCard';

export default async function BookDetailPage ({ params }: CategoryPageProps ) {
    const { categoryName } = await params;
    const books = await getCategoryBySlug(categoryName);

    return (
        <section>
            <h1 className="text-[34px] font-bold leading-[34px] sm:leading-[54px] text-left sm:text-left mb-4 mt-8">Category: {categoryName}</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 4xl:grid-cols-8 gap-4 m-auto md:m-0 ml-4 mr-4 mt-4">
                {books.map((book) => (
                    <BookCard key={book.id} book={book} />
                ))}
            </div>
        </section>
    )
}