import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

export default function Home() {
    const timelineList = [
        {
            year: "2023-Present",
            position: "Director – Scientific Research and Innovation",
            organization:
                "CodeGen International (Pvt) Ltd (Sri Lanka, UK and USA)",
            description:
                "Oversee and lead the QBITS division, driving the company's scientific research and innovation across diverse fields such as materials science, energy, environment, biotechnology, and agriculture.",
        },
        {
            year: "2023-2024",
            position: "Research Fellow",
            organization: "Rabdan Academy, Abudhabi, UAE",
            description:
                "This research fellowship focused on innovative advancements and intellectual property protection through patent filings with the World Intellectual Property Office (WIPO).",
        },
        {
            year: "2021-2023",
            position: "Director/Chairman/CEO/Founder",
            organization:
                "(IMETECHNO) (www.imetechno.com), Sri Lanka. Institute of Materials Engineering and Technopreneurships",
            description:
                "Served as the owner and executive director, overseeing the institute's leadership and strategic direction. Manage all administrative operations and make key decisions to ensure smooth functioning.",
        },
        {
            year: "2019-2023",
            position: "Chief of Innovations/Co-founder and Executive Director",
            organization:
                "Virtual Industrial Solutions (Pvt) Ltd (www.vindsolutions.com), Sri Lanka",
            description:
                "Spearheaded the company's research and development initiatives, driving innovation and overseeing the creation of groundbreaking products.",
        },
        {
            year: "2022-2023",
            position: "Research Scientist/Co-investigato",
            organization:
                "Center for Nanodevices Fabrication and Characterization, Faculty of Technology, Sabaragamuwa University of Sri Lanka",
            description:
                "Focused on designing, executing, and overseeing research and development projects on nanotechnology and nanodevices utilizing natural mineral resources. Establish strategic industrial partnerships for the center and train researchers to enhance their expertise.",
        },
        {
            year: "2021-2023",
            position: "Director Board Member/Co-founder of Startups",
            organization:
                "Venus Innovative Productions (Pvt) Ltd, Victa Towers (Pvt) Ltd, Nanochem Technologies (Pvt) Ltd",
            description:
                "Served as the executive director, providing strategic leadership and direction for these manufacturing startups.",
        },
        {
            year: "2019-2021",
            position: "Senior Lecturer Gr. 2",
            organization:
                "Postgraduate Institute of Science (PGIS), University of Peradeniya, Peradeniya, Sri Lanka",
            description:
                "Taught and supervised postgraduate students, secured research grants, and collaborated with industries and institutions through PGIS.",
        },
        {
            year: "2018-2019",
            position:
                "Senior Research Scientist/Coordinator (Leader) of Advanced Materials (One out of four key focused areas of SLINTEC)",
            organization:
                "Sri Lanka Institute of Nanotechnology (SLINTEC), Nanotechnology and Science Park,Homagama, Sri Lanka",
            description:
                "Versaw and held full responsibility for all research and development projects in advanced materials, including materials science, nanotechnology, value addition to natural minerals, and waste management.",
        },
        {
            year: "Since 2018",
            position:
                "Senior Lecturer Gr. 2 (http://slintecacademy.lk/index.php/our-staff/)",
            organization:
                "Academy of Sri Lanka Institute of Nanotechnology, Nanotechnology, and Science Park, Homagama, Sri Lanka",
            description:
                'Taught and delivered comprehensive lectures for course units, including "NAT 11101: Advanced Characterization Techniques, Advanced Materials, and Industrial Nanotechnology, and Seminar," covering advanced topics in materials science and nanotechnology.',
        },
        {
            year: "2015-2019; Since 2021",
            position: "Senior Lecturer (Visiting)",
            organization:
                "Postgraduate Institute of Science (PGIS), University of Peradeniya, Peradeniya, Sri Lanka",
            description:
                "Taught advanced lectures as part of the M.Sc. in Nanoscience & Nanotechnology program, providing in-depth knowledge on the latest developments in nanoscience and its applications.",
        },
        {
            year: "2015-2018",
            position: "Post-Doctoral Fellow",
            organization:
                "Sri Lanka Institute of Nanotechnology, Nanotechnology and Science Park, Homagama, SriLanka",
            description: "",
        },
        {
            year: "2014-2015",
            position: "Research Assistant",
            organization:
                "ATG Intelligent Glove Solutions LTD., Katunayake Industrial Zone, Katunayake, Sri Lanka",
            description: "",
        },
        {
            year: "2013-2015",
            position: "Demonstrator of M.Sc. in Nanoscience and Nanotechnology",
            organization:
                "Postgraduate Institute of Science, University of Peradeniya, Peradeniya, Sri Lanka",
            description: "",
        },
        {
            year: "2014-2015",
            position: "Demonstrator of M.Sc. in Analytical Chemistry",
            organization:
                "Postgraduate Institute of Science, University of Peradeniya, Peradeniya, Sri Lanka",
            description: "",
        },
        {
            year: "2011-2014",
            position: "Graduate Research Assistant",
            organization: "University of Peradeniya, Peradeniya, Sri Lanka",
            description: "",
        },
        {
            year: "26th May 2019 to 1st June 2019",
            position: "FOREIGN TRAINING, Fully funded internship",
            organization:
                "All-Russian Scientific Research Institute of Mineral Resources, Moscow, Russia",
            description:
                "This opportunity allowed Dr. Mantilaka to collaborate with leading researchers and gain valuable insights into advanced mineral resource research, further enhancing his global network and knowledge in the field.",
        },
    ];

    const internationCollaborations = [
        {
            title: "Loughborough University, Loughborough, LE11 3TU, UK",
            description: "Published three research papers",
        },
        {
            title: "University College London, UK",
            description: "Published two research  papers",
        },
        {
            title: "Shizuoka University, Japan",
            description: "Published One  research papers",
        },
        {
            title: "Queensland University of Technology, Australia",
            description: "Published One research papers",
        },
        {
            title: "National Institute of Fundamental Studies, Sri Lanka",
            description: "Published One research papers",
        },
        {
            title: "Toyota Technological Institute, Japan",
            description: "Published One research papers",
        },
        {
            title: "Monash University, Malaysia Branch",
            description: "Collaborator of NRC 17-007 grant and EPSRC grant",
        },
        {
            title: "Newcastle University, UK and Singapore branches",
            description: "Collaborators of EPSRC grant",
        },
        {
            title: "University of Melbourne, Australia",
            description: "Collaboration with SLINTEC",
        },
        {
            title: "Fraunhofer Institute, Germany",
            description: "Collaboration with SLINTEC",
        },
        {
            title: "Arhus University, Denmark",
            description: "Collaboration with SLINTEC",
        },
        {
            title: "Rabdan Academy, UAE",
            description: "Patent Feollowship",
        },
        {
            title: "Khalifa University, UAE",
            description:
                "Published one research paper and several on going projects",
        },
        {
            title: "Bournemouth university, UK",
            description: "Published One research papers",
        },
    ];

    const researchGrants = [
        {
            title: "Principal Investigator",
            description:
                '"Synthesis of Value-added Products including Nanomaterials from Sri Lankan Laterite for Industrial Applications," National Research Council (No. 16-123), Sri Lanka – LKR 2.6 million. 2016. Grant was attracted as PI within a very short period after graduating with a Ph.D. and the 1st NRC grant of SLINTEC',
        },
        {
            title: "Co-investigator",
            description:
                '"Synthesis and commercialization of value-added products from Sri Lankan dolomitic lime" -National Science Foundation, Sri Lanka, Technology Grant, LKR 20 million. 2016',
        },
        {
            title: "Co-investigator",
            description:
                "Multi-channel hollow calcium carbonate-based self-healing composites”, National Research Council (No. 17-007), Sri Lanka, LKR 2.9 million. 2017",
        },
        {
            title: "Collaborator",
            description:
                "Clean drinking water: Nanostructured fibrous membranes for portable water filtration devices, Engineering and Physical Sciences Research Council (EPSRC) Global Challenges Research Fund 2017-2018, United Kingdome, (Collaboration between Newcastle University, UK and Singapore, Monash University Malaysia and SLINTEC), GB Pounds 20k. 2018",
        },
        {
            title: "Co-investigator",
            description:
                '"Extraction of Trace and Rare Earth Elements (REEs) from Eppawala Carbonatites, Sri Lanka for advanced technological applications," Accelerate Higher Education Development Expansion and Development (AHEAD) Innovations and Commercialization Enhancement (ICE) grant, LKR 4.09 million. 2018',
        },
        {
            title: "Collaborator",
            description:
                '"Commercial and Natural Asbestos fibers in the ambient environment of Sri Lanka: A Geological, Social and Environmental Perspective," National Research Council (Asbestos Grant 19-004), Sri Lanka through Russian Government Funds, LKR 4.392 Million. 2019',
        },
        {
            title: "Principal Investigator",
            description:
                '"Fabrication of Intelligent Textile Garment for Diabetes Patients with Features of Blood Glucose Sensing, Monitoring, Data storage, and Drug Delivery Systems combined with a mobile app," National Research Council (No. 19-064), Sri Lanka - LKR 4.91 Million. 2019.',
        },
        {
            title: "Co-investigator",
            description:
                '"Preparation of electrically conductive toner magnetic powders from Sri Lankan graphite and iron ores ," National Research Council (No. 22-127), Sri Lanka - LKR 3.46 Million. 2022',
        },
        {
            title: "Co-investigator/collaborator",
            description:
                "establishment of Nanodevice research center at Sabaragamuwa University. Asia Development Bank from Japan, 1 million USD. 2021 - 2025",
        },
    ];

    return (
        <>
            <Head title="Timeline" />
            <div className="min-h-screen flex flex-col">
                <Navbar />

                <div className="flex-1 flex flex-col px-2 md:px-10">
                    <div className="mt-5">
                        <h2
                            className="text-primary text-2xl font-bold mb-3 text-center"
                            data-aos="zoom-in"
                        >
                            Positions held
                        </h2>

                        <div
                            className="relative border-l-2 border-primary ml-4 pl-6"
                            data-aos="fade-right"
                        >
                            {timelineList.map((item, index) => (
                                <div
                                    key={index}
                                    className="mb-10 relative"
                                    data-aos="fade-right"
                                >
                                    <span className="absolute -left-[37px] top-0 w-6 h-6 bg-primary rounded-full border-4 border-primary-hover"></span>

                                    <h3 className="font-bold text-lg">
                                        {item.year}
                                    </h3>
                                    <p className="font-semibold">
                                        {item.position}
                                    </p>
                                    {item.organization && (
                                        <p className="font-semibold">
                                            {item.organization}
                                        </p>
                                    )}
                                    {item.description && (
                                        <p className="text-gray-500 text-sm mt-1">
                                            {item.description}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="my-5">
                        <h2
                            className="text-primary text-2xl font-bold mb-3 text-center"
                            data-aos="zoom-in"
                        >
                            International Collaborations
                        </h2>
                        <p className="text-justify" data-aos="fade-right">
                            Dr. Prasanga Mantilaka has established valuable
                            research collaborations with leading academic and
                            research institutions worldwide. These partnerships
                            have facilitated significant advancements in
                            nanotechnology, materials science, and industrial
                            innovations. Notable collaborations include:
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
                            {internationCollaborations.map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-secondary rounded-lg p-4"
                                    data-aos="flip-right"
                                >
                                    <h3 className="font-bold text-lg text-center">
                                        {item.title}
                                    </h3>
                                    <p className="text-justify">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <p className="text-justify" data-aos="fade-right">
                            These international collaborations have enhanced Dr.
                            Mantilaka's research efforts, fostering innovation
                            and enabling the development of cutting-edge
                            technologies across various scientific disciplines.
                        </p>
                    </div>

                    <div className="my-5">
                        <h2
                            className="text-primary text-2xl font-bold mb-3 text-center"
                            data-aos="zoom-in"
                        >
                            Research and Supervision
                        </h2>
                        <h3
                            className="text-primary font-bold text-lg mb-3"
                            data-aos="fade-right"
                        >
                            Research Grants
                        </h3>

                        <div className="space-y-4">
                            {researchGrants.map((item, index) => (
                                <div key={index} data-aos="fade-right">
                                    <h2 className="font-bold text-lg">
                                        {index + 1}. {item.title}
                                    </h2>
                                    <p className="pl-5">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="my-5">
                        <h3
                            className="text-primary font-bold text-lg mb-3"
                            data-aos="fade-right"
                        >
                            Supervision
                        </h3>

                        <div className="space-y-4">
                            <p className="text-justify" data-aos="fade-right">
                                Dr. Prasanga Mantilaka has played a pivotal role
                                in mentoring and supervising a diverse group of
                                postgraduate students. His supervision includes:
                            </p>
                            <ul
                                className="list-disc pl-8"
                                data-aos="fade-right"
                            >
                                <li>Two completed Ph.D. students</li>
                                <li>Three completed M.Phil. students</li>
                                <li>Eleven completed M.Sc. students</li>
                                <li>Seven current M.Phil./Ph.D. students</li>
                                <li>Twelve ongoing M.Sc. students</li>
                            </ul>
                            <p className="text-justify" data-aos="fade-right">
                                Through his guidance, these students have made
                                significant contributions to the fields of
                                nanotechnology, materials science, and
                                innovation, further advancing research in these
                                areas. Providing critical insight and support to
                                help them achieve their academic and research
                                goals. His approach to teaching combines
                                theoretical knowledge with practical
                                applications, ensuring that students are
                                well-prepared for real-world challenges in
                                science and technology. His role as a mentor
                                also extends beyond the classroom, where he
                                actively collaborates with students on research
                                projects, facilitating their academic and
                                professional development.
                            </p>
                            <p className="text-justify" data-aos="fade-right">
                                Dr. Mantilaka's dedication to education has
                                earned him respect as a lecturer and research
                                supervisor. He is influencing the next
                                generation of scientists and innovators.
                            </p>
                        </div>
                    </div>

                    <div className="my-5">
                        <h3
                            className="text-primary font-bold text-lg mb-3"
                            data-aos="fade-right"
                        >
                            List of Students
                        </h3>

                        <div className="space-y-4 mb-4">
                            <h2
                                className="font-bold text-center"
                                data-aos="zoom-in"
                            >
                                M.Phil./PhD students at Postgraduate Institute
                                of Science, University of Peradeniya
                            </h2>
                            <div
                                className="bg-gradient-to-r from-[#CFECFF] to-[#0070AD] p-4 rounded-lg"
                                data-aos="zoom-in-up"
                            >
                                <ul className="space-y-2">
                                    {[
                                        "Sandun Dissanayake - Ph.D. Candidate - Graduated in 2022",
                                        "Madupa Abeywardana - M.Phil. Graduate - Graduated in 2021",
                                        "Kapila Elkaduwe - M.Phil. Candidate - Thesis under Preparation after completing lab-work",
                                        "G. T. Dilhara Chandrakumara - M.Phil. Candidate - Ongoing and to be completed in 2021",
                                        "Sisara Dileshana Samaradiwakara - M.Phil. Candidate - Ongoing and to be completed in 2021",
                                    ].map((text, index) => (
                                        <li key={index} className="flex gap-3">
                                            <span className="w-2">
                                                {index + 1}.
                                            </span>
                                            <span className="flex-1">
                                                {text}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="space-y-4 mb-4">
                            <h2
                                className="font-bold text-center"
                                data-aos="zoom-in"
                            >
                                M.Phil./PhD students at the Academy of Sri Lanka
                                Institute of Nanotechnology
                            </h2>
                            <div
                                className="bg-gradient-to-r from-[#CFECFF] to-[#0070AD] p-4 rounded-lg"
                                data-aos="zoom-in-up"
                            >
                                <ul className="space-y-2">
                                    {[
                                        "Anoja Kawsihan - M.Phil. Candidate - Graduated in 2022",
                                        "Mihiri Ekanayake - M.Phil. Candidate - Graduated in 2022",
                                        "Nadeesha Hettiarachchi - PhD Candidate - Graduated in 2023",
                                    ].map((text, index) => (
                                        <li key={index} className="flex gap-3">
                                            <span className="w-2">
                                                {index + 1}.
                                            </span>
                                            <span className="flex-1">
                                                {text}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="space-y-4 mb-4">
                            <h2
                                className="font-bold text-center"
                                data-aos="zoom-in"
                            >
                                PhD students at Sri Jayawardhanapura University
                            </h2>
                            <div
                                className="bg-gradient-to-r from-[#CFECFF] to-[#0070AD] p-4 rounded-lg"
                                data-aos="zoom-in-up"
                            >
                                <ul className="space-y-2">
                                    {[
                                        "Ayanthi Rathnayake - PhD candidate - Ongoing and to be completed in 2025",
                                        "V. C. G. Samanmali - PhD Candidate - Ongoing and to be Completed in 2025",
                                    ].map((text, index) => (
                                        <li key={index} className="flex gap-3">
                                            <span className="w-2">
                                                {index + 1}.
                                            </span>
                                            <span className="flex-1">
                                                {text}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="space-y-4 mb-4">
                            <h2
                                className="font-bold text-center"
                                data-aos="zoom-in"
                            >
                                M.Sc. students of 1.5 years degree at
                                Postgraduate Institute of Science, University of
                                Peradeniya
                            </h2>
                            <div
                                className="bg-gradient-to-r from-[#CFECFF] to-[#0070AD] p-4 rounded-lg"
                                data-aos="zoom-in-up"
                            >
                                <ul className="space-y-2">
                                    {[
                                        "Asiri Rathnayake - M.Sc. in Materials Physics - Graduated 2015",
                                        "R. A. Amarasinghe - M.Sc. in Nanoscience and Nanotechnology - Graduated 2018",
                                        "Mahesh Chamara - M.Sc. in Nanoscience and Nanotechnology - Graduated 2018",
                                        "Mihiri Ekanayake - M.Sc. in Nanoscience and Nanotechnology - Graduated 2018",
                                        "Hasanuwan Ihalagedara - M.Sc. in Nanoscience and Nanotechnology - Graduated 2018",
                                        "Taniya Dayananda - M.Sc. in Nanoscience and Nanotechnology - Graduated 2018",
                                        "Shanika Udayangani - M.Sc. in Nanoscience and Nanotechnology - Graduated 2018",
                                        "Raagulan Kanthasami - M.Sc. in Nanoscience and Nanotechnology - Graduated 2018",
                                        "Nishantha Gunawardhana - M.Sc. in Nanoscience and Nanotechnology - Graduated 2019",
                                        "Jayani Seneviratne - M.Sc. in Nanoscience and Nanotechnology - Graduated 2019",
                                        "Gayathree Liyanage - M.Sc. in Nanoscience and Nanotechnology - Graduated 2020",
                                        "Fathima Rasmiya - M.Sc. in Nanoscience and Nanotechnology - Graduated 2022",
                                    ].map((text, index) => (
                                        <li key={index} className="flex gap-3">
                                            <span className="w-2">
                                                {index + 1}.
                                            </span>
                                            <span className="flex-1">
                                                {text}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="space-y-4 mb-4">
                            <h2
                                className="font-bold text-center"
                                data-aos="zoom-in"
                            >
                                M.Sc. students of 2 years MSc degree at
                                Postgraduate Institute of Science, University of
                                Peradeniya
                            </h2>
                            <div
                                className="bg-gradient-to-r from-[#CFECFF] to-[#0070AD] p-4 rounded-lg"
                                data-aos="zoom-in-up"
                            >
                                <ul className="space-y-2">
                                    {[
                                        "Shalomi Deepika - M.Sc. in Nanoscience and Nanotechnology - Graduated",
                                        "M. Dhanushka Madhuwantha - M.Sc. in Nanoscience and Nanotechnology - Thesis under examination",
                                        "P. A. Gihan S. M. Arachchige - M.Sc. in Nanoscience and Nanotechnology - Ongoing",
                                        "H. Aloka Hettiarachchi - M.Sc. in Nanoscience and Nanotechnology - Ongoing",
                                        "Rukshan Karunarathne - M.Sc. in Nanoscience and Nanotechnology - Ongoing",
                                    ].map((text, index) => (
                                        <li key={index} className="flex gap-3">
                                            <span className="w-2">
                                                {index + 1}.
                                            </span>
                                            <span className="flex-1">
                                                {text}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        </>
    );
}
