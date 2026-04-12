'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import BigLibraryLogo from "@/public/biglibrary-logo.png"

export default function Navbar() {
    const pathname = usePathname()
    
    return (
        <>
            <nav className='flex items-center justify-between width-full'>
                <Link href="/">
                    <Image
                    src={BigLibraryLogo}
                    alt="Big Library logo"
                    width={115}
                    height={115}
                    priority
                    />
                </Link>

                <ul className="flex flex-nowrap gap-8">
                    <li><Link href="/books" className={pathname.startsWith('/books') ? 'underline' : ''}>Books</Link></li>
                    <li>
                        <Link href="/about" className={pathname.startsWith('/about') ? 'underline' : ''}>
                            About
                        </Link>
                        {pathname.startsWith('/about') && (
                            <Link href="/about/contact" className={pathname === '/about/contact' ? 'underline' : ''}> : Contact</Link>
                        )}
                    </li>
  
                </ul>
            </nav>
        </>
    )
}