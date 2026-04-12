import Image from "next/image"
import Link from "next/link"
import HeroImage from "@/public/hero-image-square.png"
import { FaGlobe, FaFlag, FaStackExchange } from "react-icons/fa6"

export default function AboutPage() {
    return (
        <div className="relative ml-4 mr-4">
            <h1 className="text-[34px] font-bold leading-[34px] sm:leading-[54px] text-left sm:text-left mb-4">About</h1>
            <main className="">
                <section className="flex gap-6">
                    <Image
                        src={HeroImage}
                        alt="Hero image of a about page"
                        width={300}
                        height={300}
                        className="inset-0 object-cover w-full h-full"
                    />
                    <div className="flex flex-col gap-4 text-lg leading-7 text-gray-700 mb-6">
                        <p>Tiny Library started as a simple idea: make it easier for curious readers to actually find books they&apos;ll love, 
                            not just scroll endless lists. Every title here is chosen with care, not algorithms.
                        </p>
                        <Link href="/about/contact" className="self-center cursor-pointer px-6 py-3 sm:mt-[53px] min-w-[188px] uppercase border-solid border-[1px] border-[#000] text-[#000] hover:bg-[#000] hover:text-white text-center">
                            contact us
                        </Link>
                    </div>
                </section>
                <section className="flex justify-center pt-8 pb-8 mt-8 mb-8 border-t border-gray-200 border-b">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 justify-center gap-6 max-w-[895px] w-full">
                        <div className="flex flex-col gap-4 self-center">
                            <div className="flex items-center">
                                <FaStackExchange className="w-5 h-5 mr-2"/>
                                <h2 className="font-bold text-[18px]">Curated, not crowded</h2>
                            </div>
                            <p>Tiny Library keeps the catalogue intentionally small so every book feels like a recommendation.</p>
                        </div>
                        <div className="flex flex-col gap-4 self-center">
                            <div className="flex items-center">
                                <FaGlobe className="w-5 h-5 mr-2"/>
                                <h2 className="font-bold text-[18px]">Easy to browse</h2>
                            </div>
                            <p>Clear categories and simple descriptions make it quick to choose what you actually want to read next.</p>
                        </div>
                        <div className="flex flex-col gap-4 self-center">
                            <div className="flex items-center">
                                <FaFlag className="w-5 h-5 mr-2" />
                                <h2 className="font-bold text-[18px]">Readers first</h2>
                            </div>
                            <p>Every part of Tiny Library is designed to help you spend less time searching and more time reading.</p>
                        </div>
                    </div>
                </section>
                <section className="max-w-[800px] w-full m-auto text-lg">
                    <h2 className="text-[34px] font-bold">Our ethos</h2>
                    <p>At Big Library, we believe a good book shouldn’t be hard to find. Our ethos is to create a small, carefully curated space where every title earns its place on the shelf and readers can trust that anything they pick up is worth their time.</p>
                    <hr className="border-gray-400 my-6 max-w-[200px] m-auto"/>
                    <p>Instead of overwhelming you with thousands of options, Big Library focuses on a modest collection that feels personal and approachable. We want readers to feel like they’ve stepped into a cosy, well‑loved library where someone has already done the hard work of sorting through the noise.</p>
                </section>
            </main>
        </div>
    )
}