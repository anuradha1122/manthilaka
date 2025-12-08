import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

export default function Services() {
    const service_list = [
        {
            title: "Consultation packages for Business and Industries",
            img: "images/services/cooperation.png",
        },
        {
            title: "Personal coaching for career development in Science, Engineering and Technology",
            img: "images/services/engineering.png",
        },
        {
            title: "Teaching support and curriculum development",
            img: "images/services/teaching.png",
        },
        {
            title: "Supervising your research",
            img: "images/services/research.png",
        },
        {
            title: "Technologies for sale and licensing",
            img: "images/services/technology.png",
        },
        {
            title: "Serving in Director boards for decision-making assistance",
            img: "images/services/decision-support-system.png",
        },
        {
            title: "Recommendations for scholarships and employments",
            img: "images/services/scholarship.png",
        },
        {
            title: "Environmental Reports for approvals (EIA and IEE)",
            img: "images/services/report.png",
        },
    ];
    return (
        <>
            <Head title="Services" />
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col px-10">
                    <h2
                        className="font-bold text-primary text-2xl text-center my-10"
                        data-aos="zoom-in"
                    >
                        Services
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 my-5 gap-4 justify-center items-stretch">
                        {service_list.map((service, index) => (
                            <div
                                key={index}
                                className="shadow-md rounded-md p-4 flex flex-col gap-4 justify-between items-center h-full"
                                data-aos="flip-right"
                            >
                                <img
                                    src={service.img}
                                    alt="Service Image"
                                    className="w-40"
                                />
                                <h3 className="font-bold text-xl text-center">
                                    {service.title}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>

                <Footer />
            </div>
        </>
    );
}
