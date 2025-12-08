import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useState } from "react";

export default function ContcatUs() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    return (
        <>
            <Head title="Contact Us" />
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col px-2 md:px-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10">
                        <div className="space-y-2">
                            <p
                                className="font-bold text-xl"
                                data-aos="fade-right"
                            >
                                Reach Out for Academic Support, Scientific
                                Guidance, or Chemistry-Related Consultations
                            </p>
                            <p className="text-justify" data-aos="fade-right">
                                If you have questions about my work, need
                                clarification on a research topic, or wish to
                                discuss collaborative ideas, feel free to
                                contact me. I value each inquiry and aim to
                                respond promptly.
                            </p>
                        </div>
                        <div
                            className="border border-secondary p-4 rounded-md"
                            data-aos="zoom-in"
                        >
                            <form className="space-y-6">
                                <div className="space-y-2">
                                    <label htmlFor="name">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full rounded-md"
                                        placeholder="Your name"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="email">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        className="w-full rounded-md"
                                        placeholder="Your email"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message">
                                        Your Message
                                    </label>
                                    <textarea
                                        id="message"
                                        className="w-full rounded-md"
                                        placeholder="Type your message here"
                                        rows={5}
                                    />
                                </div>

                                <div className="flex flex-col items-center">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="cursor-pointer rounded-full bg-primary px-10 py-2 text-white hover:bg-blue-800"
                                    >
                                        {isSubmitting
                                            ? "Submitting..."
                                            : "Submit"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        </>
    );
}
