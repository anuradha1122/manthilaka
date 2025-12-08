import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

export default function Startups() {
    const industrial_list = [
        {
            title: "Insee Cement Lanka Ltd",
            img: "images/industrial/insee.png",
        },
        {
            title: "Royal Ceramics",
            img: "images/industrial/rocell.png",
        },
        {
            title: "Lanka Tiles PLC",
            img: "images/industrial/lanka-tiles.png",
        },
        {
            title: "Associated Battery Manufacturers PLC",
            img: "images/industrial/abm.png",
        },
        {
            title: "BPPL Holding PLC",
            img: "images/industrial/bppl.png",
        },
        {
            title: "Dilmah Tea",
            img: "images/industrial/dilmah.png",
        },
        {
            title: "Phoenix",
            img: "images/industrial/phoenix.png",
        },
        {
            title: "Impra Tea",
            img: "images/industrial/impra.png",
        },
        {
            title: "WAPCO",
            img: "images/industrial/wapco.png",
        },
        {
            title: "Lion Brewery PLC",
            img: "images/industrial/lion.png",
        },
        {
            title: "Atlas Axillia (Pvt) Ltd",
            img: "images/industrial/atlas.png",
        },
        {
            title: "Verox Labs",
            img: "images/industrial/verox.png",
        },
        {
            title: "MagGenome, India",
            img: "images/industrial/maggenome.png",
        },
        {
            title: "Texco International (Pvt) Ltd",
            img: "images/industrial/texco.png",
        },
        {
            title: "Noritake Lanka Porcelain (Pvt) Ltd",
            img: "images/industrial/noritake.png",
        },
        {
            title: "GSMB Technical Services (Pvt) Ltd",
            img: "images/industrial/gsbm.png",
        },
    ];
    return (
        <>
            <Head title="Startups & Products" />
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col px-10">
                    <div className="my-5">
                        <h2
                            className="text-primary font-bold text-center my-5 text-2xl"
                            data-aos="zoom-in"
                        >
                            Startups
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                        <div
                            className="bg-primary-light rounded-md p-4 space-y-4"
                            data-aos="zoom-in"
                        >
                            <h2 className="font-bold text-xl text-center">
                                Institute of Materials Engineering and
                                Technopreneurships (Pvt) Ltd
                            </h2>
                            <p>
                                Research consultation, innovations and
                                technology education
                            </p>
                            <a
                                href="https://imetechno.com/"
                                className="underline hover:text-white"
                                target="_blank"
                            >
                                https://imetechno.com/
                            </a>
                        </div>
                        <div
                            className="bg-primary-light rounded-md p-4 space-y-4"
                            data-aos="zoom-in"
                        >
                            <h2 className="font-bold text-xl text-center">
                                Virtual Industrial Solutions (VIS) (Pvt) Ltd
                            </h2>
                            <p>
                                Product development, industrial solutions and
                                industrial consultation
                            </p>
                            <a
                                href="https://vindsolutions.com/"
                                className="underline hover:text-white"
                                target="_blank"
                            >
                                https://vindsolutions.com/
                            </a>
                        </div>
                        <div
                            className="bg-primary-light rounded-md p-4 space-y-4"
                            data-aos="zoom-in"
                        >
                            <h2 className="font-bold text-xl text-center">
                                Nanochem Technologies (Pvt) Ltd
                            </h2>
                            <p>Manufacturing party of VIS</p>
                        </div>
                        <div
                            className="bg-primary-light rounded-md p-4 space-y-4"
                            data-aos="zoom-in"
                        >
                            <h2 className="font-bold text-xl text-center">
                                Venus Innovations (Pvt) Ltd
                            </h2>
                            <p>Herbal product innovations</p>
                        </div>
                    </div>

                    <div className="my-5">
                        <h2
                            className="font-bold text-primary text-center text-xl"
                            data-aos="zoom-in"
                        >
                            Industrial Projects Handled
                        </h2>
                        <p className="text-justify my-5" data-aos="fade-right">
                            Dr. Prasanga Mantilaka has successfully managed and
                            overseen a diverse range of Research and Development
                            (R&D) projects for leading industrial organizations
                            across various sectors. His expertise has
                            contributed to the advancement of innovative
                            solutions in materials science and technology for
                            companies such as:
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-5 justify-center items-center">
                        {industrial_list.map((item, index) => (
                            <div
                                key={index}
                                className="shadow-md rounded-md p-4 flex flex-col gap-4 border border-primary justify-between items-center h-full"
                                data-aos="flip-right"
                            >
                                <img
                                    src={item.img}
                                    alt="Item Image"
                                    className="w-40"
                                />
                                <h3 className="font-bold text-xl text-center">
                                    {item.title}
                                </h3>
                            </div>
                        ))}
                    </div>

                    <div className="mb-6">
                        <p className="text-justify" data-aos="fade-right">
                            Through his leadership, Dr. Mantilaka has been
                            instrumental in developing cutting-edge technologies
                            and value-added products, driving industrial growth,
                            and enhancing sustainability across these major
                            enterprises. His extensive experience in handling
                            high-impact industrial projects has established him
                            as a key contributor to innovation in both the
                            private and public sectors.
                        </p>
                    </div>
                </div>

                <Footer />
            </div>
        </>
    );
}
