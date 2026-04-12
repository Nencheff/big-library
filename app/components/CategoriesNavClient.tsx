'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";

interface CategoriesNavClientProps {
    categories: string[];
}

export default function CategoriesNavClient({ categories }: CategoriesNavClientProps) {
    const pathname = usePathname();

    return (
        <aside className="sticky top-0 w-full border-b border-gray-200 md:fixed md:w-64 md:top-1/2 md:-translate-y-1/2 md:border-none" >
            <div className="relative">
                {/* Fading edge/gradient for horizontal scroll hint on mobile */}
                <div className="absolute top-0 left-0 w-6 h-[40px] pointer-events-none bg-gradient-to-l from-transparent to-white md:hidden" />
                <nav className="w-full overflow-x-auto md:overflow-visible scrollbar-hide">
                    <ul className="flex px-4 py-3 whitespace-nowrap md:flex-col md:p-0 md:space-x-0 md:space-y-3">
                        <li>
                            <Link href="/books" className={`uppercase text-black-500 hover:underline mr-4 text-[14px] self-start ${pathname === '/books' ? 'underline' : ''}`}>
                                All
                            </Link>
                        </li>

                        {categories.map((category) => (
                            <li key={category}>
                                <Link
                                    href={`/books/categories/${category}`}
                                    className={`text-[14px] text-black-500 hover:underline mr-4 uppercase self-start ${pathname === `/books/categories/${category}` ? 'underline' : ''}`}
                                >
                                    {category}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                {/* Fading edge/gradient for horizontal scroll hint on mobile */}
                <div className="absolute top-0 right-0 w-6 h-[40px] pointer-events-none bg-gradient-to-l from-white to-transparent md:hidden" />
            </div>
        </aside>
    )
}