import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

export default function Services() {
    const international_patents = [
        {
            title: "Value Addition to Natural Earth Materials",
        },
        {
            title: "Antimicrobial Products",
        },
        {
            title: "Air Purification Products",
        },
        {
            title: "Advanced Coatings",
        },
        {
            title: "Economical processes for Products and raw materials",
        },
    ];

    const dm_products = [
        {
            title: "Antimicrobial Product Range (VISViroshield)",
            description:
                "A 100% organic, non-toxic antimicrobial range designed to disinfect surfaces, textiles, and automobile interiors. The product kills viruses, including coronavirus, bacteria, and fungi, with 99.9% effectiveness over a month.",
            company:
                "Manufactured by Virtual Industrial Solutions (Pvt) Ltd. Branded under VISViroshield and Livinguard.",
            link: "https://m.facebook.com/LivinGuardSL/",
        },
        {
            title: "Antimicrobial Fabric Conditioner (VISViroshield Soft)",
            description:
                "An antimicrobial fabric conditioner for disinfecting textiles.",
            company:
                "Available under the VISViroshield Soft brand on Facebook.",
            link: "https://www.facebook.com/VIS-Viroshield-107831271252270",
        },
        {
            title: "Antibacterial Book (Atlas)",
            description:
                "Developed antimicrobial solutions for book cover coatings and ruling ink under the VISViroshield brand in collaboration with Atlas, a leading stationery brand in Sri Lanka.",
            company: "",
            link: "",
        },
        {
            title: "Antimicrobial Packaging for Kapruka",
            description:
                "Designed antimicrobial packaging for Kapruka, an e-commerce company.",
            company: "Watch the demonstration on YouTube.",
            link: "",
        },
        {
            title: "VISLotus Hydrophobic Solution",
            description:
                "A hydrophobic solution for roofing tiles, concrete, and automobile exteriors.",
            company:
                "Manufactured and marketed by Virtual Industrial Solutions (Pvt) Ltd under the VISLotus brand.",
            link: "",
        },
        {
            title: "VISLotus Soft Hydrophobic Fabric Conditioner",
            description:
                "A hydrophobic fabric conditioner under the VISLotus Soft brand.",
            company: "Manufactured by Virtual Industrial Solutions (Pvt) Ltd.",
            link: "",
        },
        {
            title: "MagGenome DNA Extraction Kits",
            description:
                "Co-Development of MagGenome DNA extraction kits, now commercially available.",
            company:
                "Available for purchase on the official MagGenome website.",
            link: "http://www.maggenome.com/shop/xpressdna-blood-mini-kit-50-rxn/",
        },
        {
            title: "Self-Cleaning Spray Coating for Lion Brewery",
            description:
                "Developed a self-cleaning spray coating for stainless steel containers at Lion Brewery PLC.",
            company: "",
            link: "",
        },
        {
            title: "Sterile Coatings for VOC and Microorganism Degradation",
            description:
                "Developed VOC and microorganism-degrading coatings, branded as Sterile, are now applied to industries by SLINTEC and marketed internationally.",
            company:
                "These coatings also produced 10,000 antimicrobial face shields for the healthcare sector during the COVID-19 pandemic.",
            link: "https://www.ipi-singapore.org/technology-offers/antimicrobial-transparent-coating-surfaces-and-surrounding-air",
        },
        {
            title: "Patents Transferred to Germany",
            description:
                "Ongoing negotiations for transferring two patents for implementation in overseas and Sri Lanka factories.",
            company: "",
            link: "",
        },
        {
            title: "Ceynara Essential Oil Products",
            description:
                "A range of products under the Ceynara brand, including essential oils, cosmetics, and insect repellents.",
            company: "",
            link: "",
        },
        {
            title: "Battery Technologies",
            description:
                "Research and development in advanced battery technologies, including sodium batteries, supercapacitors, flow batteries, and fuel cells at CodeGen International.",
            company: "",
            link: "",
        },
    ];
    return (
        <>
            <Head title="Paptents & Innovations" />
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col px-10">
                    <div className="my-5 flex justify-center">
                        <div>
                            <h2
                                className="text-primary text-2xl font-bold mb-3 text-center"
                                data-aos="zoom-in"
                            >
                                International patents
                            </h2>
                            <p
                                className="text-justify lg:text-xl lg:leading-10 flex items-center"
                                data-aos="fade-right"
                            >
                                Dr. Prasanga Mantilaka has filed seven
                                international patents in various cutting-edge
                                areas of nanotechnology. These patents cover
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 justify-center max-w-5xl mx-auto mb-5">
                        {international_patents.map((item, index) => (
                            <div
                                className="bg-gradient-to-r from-[#CFECFF] to-[#0070AD] p-3 rounded-xl"
                                key={index}
                                data-aos="flip-up"
                            >
                                {item.title}
                            </div>
                        ))}
                    </div>

                    <div className="mb-5">
                        <p className="text-justify" data-aos="fade-right">
                            These patents reflect Dr. Mantilaka's innovative
                            approach to solving global challenges, particularly
                            environmental sustainability, health, and industrial
                            applications.
                        </p>
                    </div>

                    <div className="mb-5 space-y-2">
                        <h2
                            className="font-bold text-primary text-2xl text-center"
                            data-aos="zoom-in"
                        >
                            International Patents
                        </h2>
                        <p className="text-justify" data-aos="fade-right">
                            In addition to international patents, Dr. Mantilaka
                            has secured numerous national patents in Sri Lanka.
                            These patents include various nanotechnology and
                            materials science applications, focusing on
                            developing products that improve the quality of life
                            and reduce environmental impact.
                        </p>

                        <h2
                            className="font-bold text-primary text-2xl text-center"
                            data-aos="zoom-in"
                        >
                            Developed and Marketed Products
                        </h2>
                        <p className="text-justify" data-aos="fade-right">
                            Dr. Mantilaka's research has resulted in several
                            commercialized products that have been successfully
                            brought to market. These products include:
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 mb-5 max-w-4xl mx-auto">
                        {dm_products.map((dm_product, index) => (
                            <div
                                className="bg-secondary rounded-md p-4"
                                key={index}
                                data-aos="fade-up"
                            >
                                <h3 className="text-center font-bold text-xl md:min-h-16 flex items-center justify-center">
                                    {dm_product.title}
                                </h3>
                                <p>{dm_product.description}</p>
                                {dm_product.company && (
                                    <p className="font-semibold">
                                        {dm_product.company}
                                    </p>
                                )}
                                {dm_product.link && (
                                    <a
                                        href={dm_product.link}
                                        target="_blank"
                                        className="underline"
                                    >
                                        {dm_product.link}
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>

                    <p className="text-justify mb-5" data-aos="fade-right">
                        These products testify to Dr. Mantilaka's ability to
                        transform scientific research into marketable solutions
                        that address critical needs in various sectors,
                        including healthcare, environmental protection, and
                        industrial applications.
                    </p>
                </div>

                <Footer />
            </div>
        </>
    );
}
