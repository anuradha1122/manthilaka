import CIcon from "@coreui/icons-react";
import {
    cibFacebook,
    cibInstagram,
    cibLinkedin,
    cibYoutube,
    cilLocationPin,
    cilPhone,
    cilScreenSmartphone,
    cilEnvelopeClosed,
} from "@coreui/icons";
import { Link } from "@inertiajs/react";

export default function Footer() {
    return (
        <footer className="bg-primary" data-aos="fade-up">
            <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <Link
                        href="/"
                        className="font-bold text-xl text-primary-dark bg-gray-200 p-4 inline-block"
                    >
                        Logo
                    </Link>

                    <p className="mb-4 text-white">
                        Advancing the future of chemistry through research,
                        innovation, and education. Explore groundbreaking
                        discoveries and learn with expert-led courses.
                    </p>

                    <div className="flex gap-3">
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white p-2 rounded-full flex items-center justify-center"
                        >
                            <CIcon
                                icon={cibFacebook}
                                className="text-blue-600"
                                height={24}
                            />
                        </a>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white p-2 rounded-full flex items-center justify-center"
                        >
                            <CIcon
                                icon={cibInstagram}
                                className="text-pink-500"
                                height={24}
                            />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white p-2 rounded-full flex items-center justify-center"
                        >
                            <CIcon
                                icon={cibLinkedin}
                                className="text-blue-700"
                                height={24}
                            />
                        </a>
                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white p-2 rounded-full flex items-center justify-center"
                        >
                            <CIcon
                                icon={cibYoutube}
                                className="text-red-600"
                                height={24}
                            />
                        </a>
                    </div>
                </div>

                <div className="text-white">
                    <h5 className="font-bold mb-3 text-xl">Our Company</h5>
                    <ul className="pl-4 space-y-4">
                        <li>
                            <Link href="/about-us" className="hover:underline">
                                About Us
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="hover:underline">
                                Publications
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="hover:underline">
                                Patents & Innovations
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="hover:underline">
                                Courses & Videos
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="hover:underline">
                                Contact Us
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className="text-white">
                    <h5 className="font-bold text-xl mb-3">Get In Touch</h5>
                    <ul className="pl-4 space-y-4">
                        <li className="flex gap-2">
                            <CIcon icon={cilLocationPin} height={24} /> No,100
                            Mosque Bridge Road, Kandy
                        </li>
                        <li className="flex gap-2">
                            <CIcon icon={cilPhone} height={24} /> 071 0533 733
                        </li>
                        <li className="flex gap-2">
                            <CIcon icon={cilScreenSmartphone} height={24} /> 071
                            0533 733
                        </li>
                        <li className="flex gap-2">
                            <CIcon icon={cilEnvelopeClosed} height={24} />
                            info.hasun.yz
                        </li>
                    </ul>
                </div>
            </div>
            <div className="text-white text-center pb-4">
                <p>
                    copyright &copy; {new Date().getFullYear()} All rights
                    reserved to xyzht
                </p>
            </div>
        </footer>
    );
}
