
import Link from "next/link"
import Image from "next/image"
import { FaGlobe } from "react-icons/fa6"
import BigLibraryLogo from "@/public/biglibrary-logo.png"

export default function ContactPage() {
    return (
        <main className="relative ml-4 mr-4">
            <section>
                <div className="flex flex-col gap-[20px] max-w-[600px] m-auto">
                    <p className="font-medium uppercase">Ways to reach us</p>
                    <h1 className="text-[54px] font-bold leading-[54px] sm:leading-[54px] text-left sm:text-left">
                    Contact
                    </h1>
                    <ul className="list-disc ml-6">
                        <li>Book suggestions: Tell us what we should add to the shelf.</li>
                        <li>Corrections: Spotted an error? Let us know so we can fix it.</li>
                        <li>Careers: Interested in joining Tiny Library? Send a short note and we’ll get back to you.</li>
                    </ul>
                    <div className="flex items-center">
                        <span><FaGlobe /></span>
                        <span className="ml-2">Email:</span>
                        <Link href="mailto:hello@tinylibrary.example" className="ml-2 text-blue-500 hover:underline">
                            hello@tinylibrary.example
                        </Link>
                    </div>
                    <p className="mt-4 mb-6">
                        We’re a small team, so we don’t list a phone number—email is best.
                    </p>
                </div>
                <hr className="border-gray-400 my-6 m-auto"/>
                <Image
                    src={BigLibraryLogo}
                    alt="Big Library logo"
                    width={315}
                    height={315}
                    priority
                    className="m-auto"
                />

            </section>
        </main>
    )
}