'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
    const pathname = usePathname()
    
    return (
        <>
            <nav className='flex items-center justify-between width-full'>
                <Link href="/">
                    <Image
                    src="/biglibrary-logo.png"
                    alt="Big Library logo"
                    width={115}
                    height={115}
                    priority
                    />
                </Link>

                <ul className="flex flex-nowrap gap-8">
                    <li><Link href="/books">Books</Link></li>
                    <li><Link href="/about">About</Link></li>
                    {pathname === '/about' && (
                        <li><Link href="/about/contact">Contact</Link></li>
                    )}
                </ul>
            </nav>
        </>
    )
}