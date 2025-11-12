import Image from "next/image"
import Link from 'next/link';

const Hero = () => {
    return (
        <div className="relative h-screen text-white overflow-hidden">
            <div className="absolute inset-0">
                <Image src="/hero.jpg" alt="Hero Image" fill className="object-cover object-center w-full h-full" quality={100} />
                <div className="absolute inset-0 bg-black opacity-50"></div>
            </div>
            <div className="relative flex flex-col justify-center items-center h-full text-center">
                <h1 className="text-7xl font-extrabold mb-3 leading-tight capitalize">Book Your Dream Luxury Room</h1>
                <p className="text-xl text-gray-300 mb-8">Get special services and offers for you today. Experience luxury and comfort like never before</p>
                <button className="flex gap-5">
                    <Link href="/room" className="px-6 py-2.5 bg-orange-400 text-white text-lg font-semibold rounded-md hover:bg-orange-500 md:px-10 hover:scale-105 hover:shadow-lg transition">Explore Rooms</Link>
                    <Link href="/contact" className="px-6 py-2.5 bg-transparent border border-orange-400 text-white text-lg font-semibold rounded-md hover:bg-orange-500 md:px-10 hover:scale-105 hover:shadow-lg transition">Contact Us</Link>
                </button>
            </div>
        </div>
    )
}

export default Hero