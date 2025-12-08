import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

export default function Services() {
    const book_list = [
        {
            title: "Nanotechnology and its Industrial Applications",
            description:
                "This book offers a detailed exploration of nanotechnology's practical applications in various industries, including its potential for revolutionizing materials science, biotechnology, and environmental technologies.",
        },
        {
            title: "Advances in Sustainable Materials and Environmental Solutions",
            description:
                "A comprehensive guide to the latest advancements in materials science, focusing on developing eco-friendly, sustainable materials and technologies to solve global environmental challenges",
        },
        {
            title: "Nanomaterials in Biotechnology and Healthcare",
            description:
                "This book provides insights into the growing role of nanomaterials in the medical and biotechnology sectors, from drug delivery systems to diagnostics and therapeutic applications.",
        },
    ];
    const conference_papers = [
        {
            img: "/images/publications/Nanotechnology.png",
            title: "Nanotechnology in Environmental Solutions",
            description:
                "Dr. Mantilaka's presentations have explored the use of nanomaterials for environmental remediation, such as wastewater treatment, air purification, and waste management. His work in this area has gained significant attention from the scientific community and industrial sectors.",
        },
        {
            img: "/images/publications/Advanced-Materials.png",
            title: "Advanced Materials for Industrial Applications",
            description:
                "Dr. Mantilaka has also shared his findings on developing and applying advanced materials, such as antimicrobial coatings, hydrophobic materials, and nanocomposites. These materials have been designed to address pressing industrial needs and have potential for widespread commercial applications.",
        },
        {
            img: "/images/publications/Biotechnology.png",
            title: "Biotechnology and Nanomaterials",
            description:
                "His conference contributions have included discussions on the role of nanotechnology in biotechnology, particularly in drug delivery systems, diagnostics, and healthcare solutions. These papers have bridged the gap between materials science and the healthcare industry.",
        },
        {
            img: "/images/publications/Innovation.png",
            title: "Innovation and Commercialization of Nanotechnology",
            description:
                "Dr. Mantilaka has presented research on the commercialization of nanotechnology innovations, highlighting real-world applications, product development, and the pathway from research to market. His work on the industrialization of nanotechnology has made significant strides in advancing the use of these technologies in various sectors.",
        },
        {
            img: "/images/publications/Collaborative.png",
            title: "Collaborative Research and Global Networks",
            description:
                "Dr. Mantilaka has emphasized the importance of collaboration in advancing scientific knowledge. His presentations often highlight his collaborative work with leading institutions and industries worldwide, showcasing the global impact of his research.",
        },
    ];
    return (
        <>
            <Head title="Publications" />
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col px-10">
                    <div className="my-5">
                        <h2
                            className="text-primary text-2xl font-bold mb-3 text-center"
                            data-aos="zoom-in"
                        >
                            Publications in international journals
                        </h2>
                        <div className="flex max-w-4xl gap-4 items-stretch justify-center mx-auto">
                            <p
                                className="text-justify lg:text-xl lg:leading-10 flex items-center"
                                data-aos="fade-right"
                            >
                                Dr. Prasanga Mantilaka has published extensively
                                in high-impact international journals, covering
                                a range of topics such as nanotechnology,
                                materials science, advanced coatings,
                                environmental sustainability, and biotechnology.
                                Global researchers have widely cited his
                                research papers, further establishing his
                                authority in the scientific community. His work
                                has appeared in renowned journals, contributing
                                significantly to advancements in these fields.
                                Some of his publications focus on innovative
                                solutions, such as the value addition to natural
                                earth materials, antimicrobial coatings, and
                                sustainable technologies.
                            </p>
                            <img
                                src="/images/publications/publication-1.png"
                                alt="Publication Image"
                                className="w-1/3 md:w-1/2 lg:w-full rounded-lg object-cover"
                                data-aos="fade-left"
                            />
                        </div>
                    </div>

                    <div className="mb-5">
                        <h2
                            className="text-primary text-2xl font-bold mb-3 text-center"
                            data-aos="zoom-in"
                        >
                            Book chapters in international publishers
                        </h2>
                        <p className="text-justify" data-aos="fade-right">
                            Dr. Mantilaka has contributed to numerous book
                            chapters published by leading international academic
                            publishers. These chapters focus on emerging areas
                            of research, including:
                        </p>

                        <div className="space-y-4">
                            <div className="p-4">
                                <ul className="space-y-2 list-disc">
                                    {[
                                        {
                                            title: "Nanotechnology applications",
                                            description:
                                                " in materials science and environmental solutions.",
                                        },
                                        {
                                            title: "Advanced materials",
                                            description:
                                                " for energy, waste management, and sustainability.",
                                        },
                                        {
                                            title: "Innovative nanomaterial-based",
                                            description:
                                                " products for industrial use, particularly in environmental protection, health, and antimicrobial technologies.",
                                        },
                                    ].map((item, index) => (
                                        <li key={index} data-aos="fade-right">
                                            <span className="text-primary-light font-semibold">
                                                {item.title}
                                            </span>
                                            <span>{item.description}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <p className="text-justify" data-aos="fade-up">
                            His contributions to these books provide in-depth
                            discussions of his research findings and are
                            essential resources for graduate students,
                            researchers, and professionals in these specialized
                            fields. These chapters are featured in
                            internationally recognized books published by
                            academic presses and are widely referenced in the
                            scientific community.
                        </p>
                    </div>

                    <div className="mb-5">
                        <h2
                            className="text-primary text-2xl font-bold mb-3 text-center"
                            data-aos="zoom-in"
                        >
                            My Books
                        </h2>
                        <p className="text-justify" data-aos="fade-up">
                            Dr. Mantilaka is the author of several books and
                            International Book chapters focused on his research
                            and innovations in nanotechnology and materials
                            science. These books compile his extensive knowledge
                            and cover a variety of subjects, such as:
                        </p>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 my-4">
                            {book_list.map((book, index) => (
                                <div
                                    key={index}
                                    className="bg-secondary rounded-md p-4 space-y-4"
                                    data-aos="flip-up"
                                >
                                    <h2 className="font-semibold text-center text-lg">
                                        {book.title}
                                    </h2>
                                    <p className="text-justify">
                                        {book.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <p className="text-justify" data-aos="fade-right">
                            These books are designed for advanced students,
                            researchers, and professionals in nanotechnology,
                            materials science, and environmental science. They
                            offer valuable insights and are essential references
                            for anyone looking to explore cutting-edge research
                            in these domains.
                        </p>
                    </div>

                    <div className="mb-5">
                        <h2
                            className="text-primary text-2xl font-bold mb-3 text-center"
                            data-aos="zoom-in"
                        >
                            Conference abstracts and papers
                        </h2>
                        <p className="text-justify" data-aos="fade-right">
                            Dr. Prasanga Mantilaka has actively contributed to
                            numerous international conferences, presenting his
                            cutting-edge research in nanotechnology, materials
                            science, and sustainable technologies. His
                            conference abstracts and papers are a testament to
                            his leadership in these fields, covering a wide
                            array of topics such as:
                        </p>

                        <div className="flex flex-col items-center max-w-4xl gap-8 justify-center mx-auto my-5 space-y-4">
                            {conference_papers.map(
                                (conference_paper, index) => (
                                    <div
                                        key={index}
                                        className={`flex gap-8 rounded-md ${
                                            index % 2 === 1
                                                ? "flex-row-reverse"
                                                : "flex-row"
                                        }`}
                                        data-aos={
                                            index % 2 === 0
                                                ? "fade-right"
                                                : "fade-left"
                                        }
                                    >
                                        <img
                                            src={conference_paper.img}
                                            alt={conference_paper.title}
                                            className="w-2/5 md:w-1/2 lg:w-full rounded-lg object-cover object-center"
                                        />
                                        <div className="space-y-2">
                                            <h2 className="font-semibold text-center text-lg text-primary">
                                                {conference_paper.title}
                                            </h2>
                                            <p className="text-justify lg:leading-10">
                                                {conference_paper.description}
                                            </p>
                                        </div>
                                    </div>
                                )
                            )}
                        </div>

                        <p className="text-justify" data-aos="fade-up">
                            These abstracts and papers have been presented at
                            prestigious international materials science,
                            nanotechnology, and environmental sustainability
                            conferences. They reflect Dr. Mantilaka's ongoing
                            commitment to advancing scientific knowledge and
                            providing innovative solutions to global challenges.
                            His research has been widely recognized and
                            continues influencing academia and industry
                            worldwide.
                        </p>
                    </div>
                </div>

                <Footer />
            </div>
        </>
    );
}
