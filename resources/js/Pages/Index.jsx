import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

export default function Home() {
    const researchCards = [
        {
            image: "/images/greener.png",
            title: "Sustainable Polymers for a Greener Future",
            description:
                "Exploring bio-based materials for reducing plastic waste and enhancing sustainability.",
        },
        {
            image: "/images/nano.png",
            title: "Nanotechnology in Medicine",
            description:
                "Investigating how nanoscale materials can revolutionize drug delivery and diagnostics.",
        },
        {
            image: "/images/ai.png",
            title: "Artificial Intelligence in Chemical Analysis",
            description:
                "Using AI-driven models to predict chemical reactions and optimize synthesis pathways.",
        },
    ];

    const testimonials = [
        {
            img: "images/c1.png",
            text: `"Dr.Prasanga Mantilaka has been a game-changer in sustainable chemistry research. His/her passion and knowledge inspire the next generation of scientists."`,
            name: "Shakthi Aravinda",
        },
        {
            img: "images/c2.png",
            text: `"Dr.Prasanga Mantilaka has been a game-changer in sustainable chemistry research. His/her passion and knowledge inspire the next generation of scientists."`,
            name: "Dulaj Perera",
        },
        {
            img: "images/c3.png",
            text: `"Dr.Prasanga Mantilaka has been a game-changer in sustainable chemistry research. His/her passion and knowledge inspire the next generation of scientists."`,
            name: "Nimasha Fernando",
        },
    ];

    return (
        <>
            <Head title="Home" />
            <div className="min-h-screen flex flex-col">
                <Navbar />

                <div className="flex-1 flex flex-col">
                    <div className="relative w-full mb-5">
                        <img
                            src="/images/hero.png"
                            alt="Hero Image"
                            className="w-full h-auto"
                        />

                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#CFECFF]/50 to-[#0070AD]/50 flex items-center">
                            <div
                                className="p-10 max-w-lg text-left space-y-4"
                                data-aos="zoom-in"
                            >
                                <h3 className="text-xl md:text-3xl font-bold">
                                    Innovating the Future of Chemistry
                                </h3>
                                <p className="md:text-lg text-primary">
                                    Exploring groundbreaking research and
                                    chemical innovations for a better tomorrow.
                                </p>
                                <Link
                                    href="/Patents"
                                    className="bg-primary hover:bg-primary-dark rounded-full px-4 py-2 inline-block text-white"
                                >
                                    Innovations
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="px-10 mb-10">
                        <h2
                            className="text-primary text-2xl font-bold mb-3 text-center"
                            data-aos="zoom-in"
                        >
                            Welcome to the Official Website of Dr. Prasanga
                            Mantilaka
                        </h2>

                        <div className="flex max-w-5xl gap-4 items-stretch justify-center mx-auto">
                            <div data-aos="fade-right">
                                <p className="text-justify lg:text-xl flex items-center mb-3">
                                    Dr. Prasanga Mantilaka! A world-leading
                                    Senior Scientist, innovator, and educator.
                                    Dr. Mantilaka is renowned for his pioneering
                                    contributions to Nanotechnology and
                                    Materials Science. Recognized among the top
                                    7% of researchers globally, his
                                    groundbreaking work has transformed
                                    industries and inspired countless
                                    professionals. With over 19 patents
                                    (including seven international patents) and
                                    more than 50 publications in high-impact
                                    journals, Dr. Mantilaka's work has redefined
                                    how science can bridge the gap between
                                    academia and industry. Explore this space to
                                    discover the achievements, innovations, and
                                    services he offers to individuals and
                                    industries.
                                </p>

                                <Link
                                    href="/About-us"
                                    className="bg-primary hover:bg-primary-dark rounded-full px-4 py-2 inline-block text-white"
                                >
                                    About Us
                                </Link>
                            </div>

                            <img
                                src="/images/doctor.png"
                                alt="Profile"
                                className="w-1/3 md:w-1/2 lg:w-full rounded-lg object-cover"
                                data-aos="fade-left"
                            />
                        </div>
                    </div>

                    <div className="px-10 my-5">
                        <h2
                            className="text-primary text-2xl font-bold mb-3 text-center"
                            data-aos="zoom-in"
                        >
                            Latest Research & Discoveries
                        </h2>
                        <div
                            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5"
                            data-aos="fade-up"
                        >
                            {researchCards.map((card, index) => (
                                <div
                                    key={index}
                                    className="shadow-md rounded-lg p-4 flex flex-col justify-between space-y-4"
                                >
                                    <img
                                        src={card.image}
                                        alt={card.title}
                                        className="rounded-lg w-full"
                                    />

                                    <h3 className="text-center text-primary font-bold text-xl">
                                        {card.title}
                                    </h3>
                                    <p>{card.description}</p>

                                    <div>
                                        <Link
                                            href="/#"
                                            className="bg-primary hover:bg-primary-dark rounded-full px-4 py-2 text-white"
                                        >
                                            More Details
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative w-full mb-5 h-80">
                        <img
                            src="/images/quote.png"
                            alt="Quote Image"
                            className="w-full h-full object-cover"
                        />

                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#00659C99]/60 to-[#0070AD]/50 flex items-center justify-center">
                            <div
                                className="p-10 text-white text-center"
                                data-aos="zoom-in-up"
                            >
                                <h3 className="text-xl md:text-3xl font-bold">
                                    "Science and everyday life cannot and should
                                    not be separated." - Rosalind Franklin
                                </h3>
                            </div>
                        </div>
                    </div>

                    <div className="px-10 mb-10">
                        <h2
                            className="text-primary text-2xl font-bold mb-3 text-center"
                            data-aos="zoom-in"
                        >
                            What Our Clients Say
                        </h2>
                        <div className="flex flex-col gap-4 max-w-4xl items-center justify-center mx-auto">
                            {testimonials.map((client, index) => (
                                <div
                                    key={index}
                                    className={`shadow-lg rounded-lg p-3 max-w-xl w-full flex gap-4 
                                        ${
                                            index % 2 === 0
                                                ? "self-start"
                                                : "self-end"
                                        }`}
                                    data-aos={
                                        index % 2 === 0
                                            ? "fade-right"
                                            : "fade-left"
                                    }
                                >
                                    <div>
                                        <p>{client.text}</p>
                                        <h2 className="font-bold">
                                            {client.name}
                                        </h2>
                                    </div>
                                    <div>
                                        <img
                                            src={client.img}
                                            alt="Client Image"
                                            className="w-full"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        </>
    );
}
