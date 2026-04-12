import Image from 'next/image'
import Link from 'next/link'
import { BookCardProps } from '@/app/types'

export default function BookCard({ book }: BookCardProps) {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <Link href={`/books/${book.id}`}>
                <Image
                    src={book.image}
                    alt={book.name}
                    className="w-full h-48 object-cover"
                    width={300}
                    height={300}
                />
                <div className="p-4">
                    <h2 className="text-lg font-semibold">{book.name}</h2>
                    <p className="text-gray-600">by {book.author}</p>
                    <p className="text-gray-500">{book.category}</p>
                    <p className="text-gray-500">{book.dateAdded}</p>
                </div>
            </Link>
        </div>
    )
}
