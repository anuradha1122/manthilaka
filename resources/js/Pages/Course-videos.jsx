import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

export default function CourseVideos() {
    return (
        <>
            <Head title="Course & Videos" />
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col px-10">
                    <div className="my-10">
                        <h2
                            className="text-primary font-bold text-center my-5 text-2xl"
                            data-aos="zoom-in"
                        >
                            Take a Professional Certificate today
                        </h2>
                        <p className="text-justify" data-aos="fade-right">
                            Certificate will be provided by Institute of
                            Materials Engineering and Technopreneurships.
                            Courses are available on Youtube Channel playlist.
                            After taking a short MCQ based exam in IMETECHNO you
                            can obtain the following professional certificates.
                        </p>
                        <div className="ml-10 py-4">
                            <ul className="list-disc" data-aos="zoom-in">
                                <li>
                                    Certificate course in Product Developments
                                    in Nanotechnology
                                </li>
                                <li>
                                    Certificate course in Introduction to
                                    Nanotechnology
                                </li>
                            </ul>
                        </div>
                        <div
                            className="text-center font-bold"
                            data-aos="zoom-in"
                        >
                            <h3 className="text-primary my-5 text-2xl">
                                Music
                            </h3>
                            <a
                                href="https://www.youtube.com/@fluteprasanga1113"
                                className="font-bold text-lg"
                                target="_blank"
                            >
                                https://www.youtube.com/@fluteprasanga1113
                            </a>
                        </div>
                        <div
                            className="text-center font-bold"
                            data-aos="zoom-in"
                        >
                            <h3 className="text-primary my-5 text-2xl">
                                Youtube and social media
                            </h3>
                            <a
                                href="https://www.youtube.com/@Mantilaka1"
                                className="font-bold text-lg"
                                target="_blank"
                            >
                                https://www.youtube.com/@Mantilaka1
                            </a>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        </>
    );
}
