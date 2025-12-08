import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

export default function AboutUS() {
    const biographyParagraphs = [
        `Dr. Prasanga Mantilaka is a world-leading Senior Scientist, Senior Lecturer, and Innovator in Nanotechnology and Materials Science, ranking among the top 7% of researchers globally. He currently holds the position of Director of Research and Innovation at CodeGen International, a leading technology company with operations in Sri Lanka, the UK, and the USA. In addition to his role at CodeGen, Dr. Mantilaka is a Visiting Senior Lecturer in Nanotechnology at the Postgraduate Institute of Science (PGIS), University of Peradeniya, where he was once a Senior Lecturer. He is affiliated with Rajarata University of Sri Lanka and is a founding member of the Centre for Nanodevices Fabrication and Characterization at Sabaragamuwa University. Furthermore, he is a Board member of the Faculty of Technology at Uva Wellassa University.`,
        `Dr. Mantilaka's entrepreneurial spirit is reflected in his leadership of several successful ventures. He is the Founder and CEO of the Institute of Materials Engineering and Technopreneurships, which focuses on bridging the gap between research and commercialization. Additionally, he is the Founder and Director of Virtual Industrial Solutions (Pvt) Ltd, a company that focuses on industrial innovation based on his research. These ventures, alongside other startups driven by his innovations, have contributed to a wide array of groundbreaking technologies. Before these ventures, Dr. Mantilaka was a Senior Scientist and Head of the Advanced Materials division at the Sri Lanka Institute of Nanotechnology (SLINTEC), where he led cutting-edge research in materials science.`,
        `Dr. Mantilaka completed his Ph.D. in Nanotechnology at the Postgraduate Institute of Science, University of Peradeniya, collaborating with Loughborough University, UK, in 2015. He also holds a B.Sc. in Applied Sciences from the University of Peradeniya, which he earned in 2011. His academic prowess has been instrumental in advancing the field, and he currently mentors a thriving group of 3 Ph.D. candidates, 13 M.Phil. students, and 40 M.Sc. students at the University of Peradeniya.`,
        `His research focuses on synthesizing high-purity materials for industrial applications, including Precipitated Calcium Carbonate (PCC), magnesium-based nanoparticles, and polymer-nanocomposites using impure crystalline limestone. Additionally, he has made significant strides in developing nanostructured hollow materials for slow-release systems, such as drugs, fertilizers, and pigments, as well as flame-retardant and anti-corrosive coatings. His work has also led to the creation of hydroxyapatite nanoparticles for bone implants, superhydrophobic surfaces, and innovative solutions for industrial effluent treatment.`,
        `Dr. Mantilaka holds 19 patents and has authored over 50 published papers in prestigious international journals. His work extends to nearly 100 conference papers, alongside contributions to national and international magazines and newspapers. He has commercialized over 50 innovative products, including the VISViroshield antimicrobial solution range, the Atlas antibacterial book, the VISLotus self-cleaning product range, fertilizer enhancers, and mineral-based products under the Nhancer brand. His innovation portfolio also includes developments in battery technologies, composites, and essential oil-based product ranges at CodeGen.`,
        `In 2013, Dr. Mantilaka was awarded the P.G. Cooray Medal, recognizing him as Sri Lanka's most outstanding young earth scientist. He has since received numerous accolades, including several Presidential awards and an NRC Merit Award for his exceptional international publications. Dr. Mantilaka's achievements reflect his exceptional contributions to the academic and commercial sectors, making him a global figure in nanotechnology and materials science.`,
    ];

    const researchAreas = [
        {
            title: "Nanotechnology & Nanomaterials",
            description:
                "Development of novel, economical, and industrially viable techniques for nanomaterials synthesis, focusing on applications in energy, environment, and medicine.",
        },
        {
            title: "Advanced Materials",
            description:
                "Exploring advanced materials for industrial applications, including composites, battery technologies, antimicrobial solutions, and Adhesive technologies.",
        },
        {
            title: "Environmental Sustainability",
            description:
                "Research on waste management, resource optimization, and developing sustainable solutions using nanotechnology.",
        },
        {
            title: "Energy Solutions",
            description:
                "Innovating energy storage systems, battery technologies, and self-cleaning materials for industrial use.",
        },
    ];

    const contributions = [
        "Senate member of Academy of Sri Lanka Institute of Nanotechnology 2017-2019",
        "Introduction of new research areas including nanomaterials from minerals and self-healing composites to the country",
        "The attraction of research grants every year after graduation with a PhD (The first grant was attracted within a few months after the graduation) for capacity building and institutional development",
        "Contribution to produce qualified postgraduate researchers in various research areas",
        "Collaboration with foreign and national institutes and Universities to disseminate the knowledge",
        "Convener of Industrial Outreach subcommittee of PGIS, University of Peradeniya 2019/20",
        "Secretary of Research and Development subcommittee of PGIS, University of Peradeniya 2019/20",
        "Implementation of online administrative systems (Management Information System) at PGIS, University of Peradeniya 2019/20",
        "Establishment of units including Career guidance and development unit, Industrial and Entrepreneurship unit; Research grants, donations and scholarship support unit; Counselling unit, and media unit at PGIS, University of Peradeniya 2019/20",
        "Member of curriculum revision subcommittee of PGIS, University of Peradeniya 199/20",
        "Member of Quality Assurance Cell of the PGIS, University of Peradeniya 2019/20",
        "Implementation of PGIS Research Grant Programme 2020 as Secretary",
        "Coordinating Committee member of Business Linkage, innovation, Incubation, and Technology Transfer Office of University of Peradeniya 2020-2021",
        "Coordinating Committee Member of University Research Council of University of Peradeniya, 2020-2021",
        "Member of Quality Assurance Centre of University of Peradeniya, 2020-2021",
        "Coordinating Committee Member of International Relations Office of University of Peradeniya, 2021",
        "Member of Safety Committee of University of Peradeniya, 2021",
        "Board member of Faculty of Technological studies, Uva Wellassa University, Sri Lanka 2023-to date",
        "Senate member of Academy of Sri Lanka Institute of Nanotechnology 2017-2019",
    ];

    const awards = [
        {
            year: "2014",
            title: "P.G. Cooray Medal (2013)",
            description:
                "Awarded the Most Outstanding Young Earth Scientist in Sri Lanka for 2013 by the Geological Society of Sri Lanka.",
        },
        {
            year: "2011-2014",
            title: "Research Fellowship",
            description:
                "National Research Council (NRC), Sri Lanka. Awarded Research Grant No. 11-178, supporting Dr. Mantilaka's innovative research endeavors.",
        },
        {
            year: "2015",
            title: "Merit Award for International Publication in 2013",
            description:
                "Recognized by the National Research Council (NRC), Sri Lanka, for outstanding scientific publications and contributions to international research.",
        },
        {
            year: "2016",
            title: "Presidential Award for Scientific Publications in 2014",
            description:
                "Honored for publishing five papers in reputed, indexed journals by the Ministry of Science, Technology, and Research, Sri Lanka.",
        },
        {
            year: "2018",
            title: "Presidential Award for Scientific Publications in 2016",
            description:
                "Awarded for publishing papers in high-impact journals (impact factor over 3.5) by the Ministry of Science, Technology, and Research, Sri Lanka.",
        },
        {
            year: "2021",
            title: "Presidential Award for Scientific Publications in 2018",
            description:
                "Recognized for publishing in top high-impact journals, further solidifying his contributions to the global scientific community, awarded by the Ministry of Science, Technology, and Research, Sri Lanka.",
        },
    ];

    const professionalMemberships = [
        {
            title: "Royal Society of Chemistry (RSC), UK –",
            description: "Member since August 2018",
        },
        {
            title: "Toastmasters International",
            description: "",
            subItems: [
                "President and Charter Member of PGIS Toastmasters Club",
                "Charter Member and Founder Treasurer of Maharagama Toastmasters Club (October 2018 – September 2019)",
                "Member of Toastmasters International since October 2018",
            ],
        },
        {
            title: "Geological Society of Sri Lanka (GSSL) –",
            description: "Ordinary Member since 2012",
        },
        {
            title: "Alumni Association, University of Peradeniya –",
            description: "Member since 2014",
        },
        {
            title: "Sri Lanka Association for the Advancement of Science –",
            description: "Member since 2015",
        },
        {
            title: "Young Researchers' Forum, Postgraduate Institute of Science, University of Peradeniya –",
            description: "Member from 2013 to 2015",
        },
    ];

    const courseItems = [
        {
            title: "Advanced Characterization Techniques: ",
            description:
                "In-depth study of the methodologies used to characterize materials at the nano and micro scales.",
        },
        {
            title: "Advanced Materials: ",
            description:
                "Exploration of the properties, synthesis, and applications of advanced materials, including nanomaterials and composites.",
        },
        {
            title: "Industrial Nanotechnology: ",
            description:
                "Application of nanotechnology in industrial settings, covering areas such as materials innovation, energy solutions, and environmental sustainability.",
        },
        {
            title: "Seminar in Nanotechnology: ",
            description:
                "A seminar-based course offering students the opportunity to discuss and present current research trends and developments in nanotechnology.",
        },
    ];

    const courseListItems = [
        "Lectures on applications of nanotechnology in local industries (Course code: PHN 516) of M.Sc. in Nanoscience and Nanotechnology, PGIS, University of Peradeniya – 2015 to date",
        "Lectures on Introduction to Nanotechnology (Course code: PH 526) of M.Sc. in Physics of Materials, PGIS, University of Peradeniya – 2023 to date",
        "Lectures on Advanced Characterization Techniques (NAT 11101) course unit of SLINTEC Academy 2017-2019",
        'Guest Lecture on "Industrial Products from Carbonate Minerals and Graphite" conducted for B.Sc. in Applied Sciences fourth-year undergraduates in 2013 and 2014, University of Peradeniya',
        "Awareness lectures on nanotechnology for school students and teachers, undergraduate and graduate students at SLINTEC 2015-2019",
        "Training of advanced equipment and instruments for science and engineering employees of SLINTEC and students",
        "Organizing committee member of the international conference on structural engineering and construction management 2017",
        "Organizing committee member of the international conference on structural engineering and construction management 2017",
        "Session chair, Panellist, evaluator, and rapporteur of International Conference on Nanoscience and Nanotechnology 2018",
        "Committee member (Convener Logistics) of International Conference of Water Quality and Health 2019",
        "Coordinator of 3 credit short course on Innovative Products from Mineral Resources using Advanced Technologies at PGIS 2020",
        "Coordinator of 3 credit short course on Innovative Products from Mineral Resources using Advanced Technologies at PGIS 2020",
        "Establishment of a learned society of International Toastmasters Club at PGIS, University of Peradeniya 2021",
        'Invited talk on "Value addition on carbonates in Sri Lanka" at the symposium on "Scientists\' role in S & T innovation for national economic development: Current status & future trends in the use of indigenous knowledge and mineral resources" organized by SLAAS section D on 15th September 2017',
        "Lectures on Nanotechnology for Biosystems (Course code: CST32012) of B.Tec. in Biosystems Technology degree programme at South Eastern University of Sri Lanka – 2022",
        "Lectures on Introduction to Nanotechnology (Course code: CHE4206) of B.Sc. in Applied Sciences in Chemistry, Rajarata University of Sri Lanka – 2021 to date",
        "Lectures on Advanced Materials and Applications in Nanotechnology course unit of SLINTEC Academy- 2019",
        'Guest Lecture on "Scanning Electron Microscope and its use for the Characterization of Earth Materials" conducted for B.Sc. in Geology third-year undergraduates in 2014, University of Peradeniya',
        "Public awareness on nanotechnology by active participation in exhibitions stalls of SLINTEC from 2016 to 2019",
        "Invited talk on value addition to dolomite at the Workshop on Applications of Nanotechnology in Science & Technology organized by Uva Wellassa University on 9th June 2018",
        "Organizing committee member of the workshop on nanotechnology in mineral industry of PGIS congress 2017",
        "Panelist and reviewer of International Research Symposium of Uva Wellassa University in 2018 and 2019",
        "Invited plenary speaker at International Conference of Sabaragamuwa University of Sri Lanka 2019",
        "Overall Coordinator of University of Peradeniya summer school programme short courses at PGIS 2020",
        "Committee member and Session Coordinator of International Virtual Conference on Environmental Monitoring and Management 2020",
        "Co-secretary of PGIS Research Congress 2020",
        "Establishment of PGIS Alumni Association in 2021",
        "Guest lectures/seminers for schools in Sri Lanka as Chief Guest (Kingswood college Kandy 2021, Girls' Highschool Kandy 2023 and St Sylvesters college Kandy 2023)",
    ];

    return (
        <>
            <Head title="About Us" />
            <div className="min-h-screen flex flex-col">
                <Navbar />

                <div className="flex-1 flex flex-col px-4 md:px-10">
                    <div className="flex flex-col justify-center items-center my-5">
                        <h1
                            className="font-bold text-primary text-2xl"
                            data-aos="zoom-in"
                        >
                            Dr. Prasanga Mantilaka
                        </h1>

                        <img
                            src="images/doctor.png"
                            alt="Dr. Prasanga Mantilaka"
                            className="md:w-1/4 mx-2 my-5 rounded-lg"
                            data-aos="zoom-in"
                        />

                        <div className="w-full">
                            {biographyParagraphs.map((paragraph, idx) => (
                                <p
                                    key={idx}
                                    className="text-justify mb-4"
                                    data-aos="fade-up"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>

                        <h2
                            className="font-bold text-primary text-2xl"
                            data-aos="zoom-in"
                        >
                            Research Profiles
                        </h2>
                    </div>

                    <div className="flex max-w-4xl gap-4 items-stretch justify-center mx-auto">
                        <img
                            src="/images/research-profile.png"
                            alt="Research Profile Image"
                            className="w-1/3 md:w-1/2 lg:w-full rounded-lg object-cover"
                            data-aos="fade-right"
                        />

                        <p
                            className="text-justify md:text-xl md:leading-10 flex items-center"
                            data-aos="fade-right"
                        >
                            Dr. Prasanga Mantilaka is a world-renowned Senior
                            Scientist, Senior Lecturer, and Innovator in
                            Nanotechnology and Materials Science. With a strong
                            track record of over 19 patents, 50+ published
                            papers in prestigious international journals, and
                            numerous conference presentations, Dr. Mantilaka is
                            ranked among the top 7% of researchers globally. His
                            research spans various groundbreaking areas,
                            including nanomaterials, energy solutions, and
                            environmental sustainability, focusing on
                            industrial, environmental, and medical applications.
                        </p>
                    </div>

                    <div className="my-5">
                        <h2
                            className="font-bold text-primary text-2xl text-center"
                            data-aos="zoom-in"
                        >
                            Key Research Areas
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-5">
                            {researchAreas.map((area, index) => (
                                <div
                                    className="bg-secondary rounded-md p-4"
                                    key={index}
                                    data-aos="fade-up"
                                >
                                    <div className="mb-4">
                                        <h3 className="text-center font-bold text-xl md:min-h-16 flex items-center justify-center">
                                            {area.title}
                                        </h3>
                                    </div>
                                    <div>
                                        <p>{area.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="my-5">
                        <h2
                            className="font-bold text-primary text-2xl mb-4"
                            data-aos="fade-right"
                        >
                            Notable Achievements
                        </h2>

                        <div className="flex gap-4 items-start">
                            <h3
                                className="text-primary w-48 shrink-0"
                                data-aos="fade-right"
                            >
                                Research Innovations:
                            </h3>
                            <p
                                className="md:text-justify"
                                data-aos="fade-right"
                            >
                                Dr. Mantilaka has pioneered numerous
                                innovations, including the VISViroshield
                                antimicrobial solution, VISLotus self-cleaning
                                products, and various fertilizers and
                                mineral-based products.
                            </p>
                        </div>

                        <div className="flex gap-4 items-start mt-4">
                            <h3
                                className="text-primary w-48 shrink-0"
                                data-aos="fade-right"
                            >
                                Industrial Collaborations:
                            </h3>
                            <p
                                className="md:text-justify"
                                data-aos="fade-right"
                            >
                                He has successfully commercialized over 50
                                products in collaboration with both local and
                                international industries.
                            </p>
                        </div>

                        <div className="flex gap-4 items-start mt-4">
                            <h3
                                className="text-primary w-48 shrink-0"
                                data-aos="fade-right"
                            >
                                Global Recognition:
                            </h3>
                            <p
                                className="md:text-justify"
                                data-aos="fade-right"
                            >
                                His contributions have earned him several
                                Presidential Awards and the prestigious P.G.
                                Cooray Medal as the most outstanding young earth
                                scientist in Sri Lanka.
                            </p>
                        </div>

                        <div className="my-6 text-center" data-aos="fade-up">
                            <p>
                                For collaborations, research inquiries, or
                                academic opportunities, Dr. Mantilaka's profile
                                is a gateway to exploring cutting-edge
                                nanotechnology and materials science research.
                            </p>
                        </div>

                        <div className="my-6 space-y-6" data-aos="fade-right">
                            <p className="font-bold">
                                Google Scholar: h-index = 21, citations = 1484,
                                i10 index = 31 (Highest level of academic Tire
                                system UGC)
                            </p>
                            <p className="font-bold">
                                Scopus: h-index = 19, citations = 1163
                            </p>
                            <p className="font-bold">
                                ResearchGate: Research Interest score = 1105
                                (Higher than 93% of all ResearchGate members'
                                scores)
                            </p>
                        </div>
                    </div>

                    <div className="mb-5 text-center space-y-2">
                        <div
                            className="flex gap-2 justify-center"
                            data-aos="fade-right"
                        >
                            <span>LinkedIn profile:</span>
                            <a
                                href="https://lk.linkedin.com/in/mantilaka"
                                className="underline text-primary"
                            >
                                https://lk.linkedin.com/in/mantilaka
                            </a>
                        </div>
                        <div
                            className="flex gap-2 justify-center"
                            data-aos="fade-right"
                        >
                            <span>Research Gate:</span>
                            <a
                                href="https://www.researchgate.net/profile/Prasanga_Mantilaka3"
                                className="underline text-primary"
                            >
                                https://www.researchgate.net/profile/Prasanga_Mantilaka3
                            </a>
                        </div>
                        <div
                            className="flex gap-2 justify-center"
                            data-aos="fade-right"
                        >
                            <span>YouTube Channel:</span>
                            <a
                                href="https://www.youtube.com/@Mantilaka1"
                                className="underline text-primary"
                            >
                                https://www.youtube.com/@Mantilaka1
                            </a>
                        </div>
                        <div
                            className="flex gap-2 justify-center"
                            data-aos="fade-right"
                        >
                            <span>Google Scholar:</span>
                            <a
                                href="https://scholar.google.com/citations?user=0nq_1K0AAAAJ&hl=en&oi=ao"
                                className="underline text-primary"
                            >
                                https://scholar.google.com/citations?user=0nq_1K0AAAAJ&hl=en&oi=ao
                            </a>
                        </div>
                    </div>

                    <div className="my-5">
                        <h2
                            className="font-bold text-primary text-2xl text-center mb-6"
                            data-aos="zoom-in"
                        >
                            CONTRIBUTIONS TO NATIONAL & INSTITUTIONAL
                            DEVELOPMENT
                        </h2>

                        <div className="flex flex-col gap-3">
                            {contributions.map((contribution, index) => (
                                <div
                                    className="bg-gradient-to-r from-[#CFECFF] to-[#0070AD] p-3 rounded-xl"
                                    key={index}
                                    data-aos="fade-right"
                                >
                                    {contribution}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="my-5">
                        <h2
                            className="font-bold text-primary text-2xl text-center mb-6"
                            data-aos="zoom-in"
                        >
                            Medals and Awards
                        </h2>
                        <p className="text-justify" data-aos="slide-up">
                            Dr. Prasanga Mantilaka's remarkable achievements in
                            nanotechnology, materials science, and scientific
                            research have been recognized through several
                            prestigious awards and honors. These accolades
                            highlight his significant contributions to advancing
                            knowledge, fostering innovation, and enhancing Sri
                            Lanka's global scientific standing.
                        </p>

                        <div className="py-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center align-items-stretch gap-4">
                                {awards.map((award, index) => (
                                    <div
                                        key={index}
                                        className="shadow-md rounded-md p-4 border border-primary"
                                        data-aos="flip-left"
                                    >
                                        <div className="text-center text-xl text-primary font-bold mb-3">
                                            <h2>{award.year}</h2>
                                            <h2>{award.title}</h2>
                                        </div>
                                        <p>{award.description}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-5">
                                <p
                                    className="text-center"
                                    data-aos="fade-right"
                                >
                                    These prestigious awards reflect Dr.
                                    Mantilaka's continuous commitment to
                                    excellence in scientific research and his
                                    contributions to global innovation,
                                    particularly in nanotechnology and materials
                                    science.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mb-5">
                        <h2
                            className="font-bold text-primary text-2xl text-center mb-6"
                            data-aos="zoom-in"
                        >
                            Services and representation in committees
                        </h2>
                        <p className="text-justify" data-aos="fade-right">
                            Dr. Prasanga Mantilaka is an active member of
                            several prestigious professional organizations,
                            reflecting his commitment to advancing scientific
                            research and fostering global collaboration. His
                            memberships include:
                        </p>

                        <div className="py-5">
                            {professionalMemberships.map(
                                (membership, index) => (
                                    <div key={index} className="rounded-md p-4">
                                        <div
                                            className="flex gap-4 items-center"
                                            data-aos="fade-right"
                                        >
                                            <img
                                                src="/images/ic_outline-join-right.png"
                                                alt="Icon"
                                                className="w-10"
                                            />
                                            <h2 className="font-bold ">
                                                {membership.title}
                                            </h2>
                                            <p>{membership.description}</p>
                                        </div>
                                        {membership.subItems && (
                                            <div
                                                className="ml-20"
                                                data-aos="fade-right"
                                            >
                                                <ul className="list-disc">
                                                    {membership.subItems.map(
                                                        (sub, i) => (
                                                            <li key={i}>
                                                                {sub}
                                                            </li>
                                                        )
                                                    )}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                )
                            )}
                            <div className="my-5">
                                <p
                                    className="text-center"
                                    data-aos="fade-right"
                                >
                                    These affiliations underscore Dr.
                                    Mantilaka's dedication to professional
                                    growth, collaboration, and contribution to
                                    the global scientific and academic
                                    community.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mb-5">
                        <h2
                            className="font-bold text-primary text-2xl text-center mb-6"
                            data-aos="zoom-in"
                        >
                            Teaching career and courses
                        </h2>
                        <p className="text-justify" data-aos="fade-right">
                            Dr. Prasanga Mantilaka is deeply committed to
                            shaping the future of science and technology through
                            his teaching career. As an experienced academic, he
                            has dedicated his efforts to educating and mentoring
                            students in nanotechnology, materials science, and
                            environmental sustainability. His role as a lecturer
                            and supervisor spans undergraduate, postgraduate,
                            and doctoral levels, where he imparts knowledge,
                            fosters innovation, and guides research.
                        </p>

                        <div className="py-5">
                            <div className="flex gap-4">
                                <span
                                    className="font-bold"
                                    data-aos="fade-right"
                                >
                                    Courses Taught:
                                </span>
                                <p data-aos="fade-right">
                                    Dr. Mantilaka has designed and delivered
                                    various specialized courses at leading
                                    universities, focusing on advanced topics in
                                    nanotechnology and materials science:
                                </p>
                            </div>
                            <div className="py-4">
                                <ul className="list-disc px-10">
                                    {courseItems.map((course, index) => (
                                        <li key={index} data-aos="flip-up">
                                            <span className="text-primary font-bold">
                                                {course.title}
                                            </span>
                                            {course.description}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-bold" data-aos="fade-right">
                                    Course List
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {courseListItems.map(
                                        (courseItem, index) => (
                                            <div
                                                className="bg-secondary rounded-md p-4"
                                                key={index}
                                                data-aos="fade-up-right"
                                            >
                                                <div>
                                                    <p>{courseItem}</p>
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        </>
    );
}
