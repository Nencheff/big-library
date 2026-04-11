import Image from "next/image";
import HeroImageDesktop from "@/public/hero-image.png";
import HeroImageMobile from "@/public/hero-image-mobile.png";
import Link from 'next/link'

export default function Home() {
	return (
		<main className="m-auto flex flex-col md:flex-row gap-[12px] sm:gap-[40px] lg:gap-[100px] row-start-2 items-center sm:items-center pl-4 pr-4">
			<section className="flex flex-col gap-[20px] max-w-[600px]">
				<p className="font-medium uppercase">Browse books</p>
				<h1 className="text-[54px] font-bold leading-[54px] sm:leading-[54px] text-left sm:text-left">
					Find your next favourite book
				</h1>
				<p className="text-[28px] leading-[28px] text-left sm:text-left mt-4 mb-6">
					Tiny Library is a cosy corner of the web where readers discover hand-picked titles across every genre, from timeless classics to hidden indie gems.
				</p>
				<Link href="/books" className="self-baseline cursor-pointer px-6 py-3 sm:mt-[53px] min-w-[188px] uppercase border-solid border-[1px] border-[#000] text-[#000] hover:bg-[#000] hover:text-white text-center">
					browse books
				</Link>
			</section>

			<section>
				{/* Desktop image */}
				<Image
					src={HeroImageDesktop}
					className="min-w-[350px] hidden md:block"
					alt="Hero image"
					width={627}
					height={627}
				/>
				{/* Mobile image */}
				<Image
					src={HeroImageMobile}
					className="min-w-[350px] block md:hidden"
					alt="Hero image"
					width={627}
					height={627}
				/>

			</section>
		</main>
	);
}
