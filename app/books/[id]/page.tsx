import Image from 'next/image';
import { FaRegHeart } from "react-icons/fa6"
import { BookDetailPageProps } from '@/app/types'
import { getBookById } from '@/app/lib/books';
import Pill from "@/app/components/Pill"

export default async function BookDetailPage ({ params }: BookDetailPageProps ) {
    const { id } = await params;
    const book = await getBookById(id);

    return (
<div className="container max-w-6xl px-4 py-8 mx-auto">
        <article className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Image Section */}
            <figure className="relative overflow-hidden rounded-lg shadow-lg aspect-square">
            <Image
                src={book.image}
                alt={`3D book of ${book.name}`}
                className="absolute inset-0 object-cover w-full h-full"
            />
            </figure>

            {/* Content Section */}
            <section className="flex flex-col justify-center h-full">
            <div
                className="flex items-center mb-2 text-2xl text-gray-600"
                role="status"
                aria-label="Likes count"
            >
                <FaRegHeart
                className="w-5 h-5 mr-2"
                aria-hidden="true"
                />
                <span className="font-light" aria-label={`${book.likes} likes`}>{book.likes}</span>
            </div>
            <h1 className="mb-6 text-4xl font-bold">{book.name}</h1>

            <Pill
                className="mb-6 w-fit"
                role="status"
                aria-label="Category"
            >
                {book.category}
            </Pill>

            {/* <div className="mb-6 prose prose-lg max-w-none">
                <p className="leading-relaxed text-gray-700">
                {book.description}
                </p>
            </div> */}

            <footer className="text-sm text-gray-500">
                <time dateTime={book.dateAdded}>
                Added on {new Date(book.dateAdded).toLocaleDateString()}
                </time>
            </footer>
            </section>
        </article>
        </div>
    )
}