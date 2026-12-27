import { Link } from "wouter";
import SectionLink from "@/components/shared/SectionLink";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#1E293B] text-white pt-12 md:pt-16 pb-6 md:pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 md:mb-12">
          <div className="mb-2 md:mb-0">
            <div className="flex items-center mb-4 md:mb-6">
              <div className="relative h-14 w-14 mr-3 bg-white rounded-md p-1 flex items-center justify-center">
                <img 
                  src="/images/brand/logo-ekdant-new.jpg" 
                  alt="Ekdant Logo" 
                  className="h-12 w-12 object-contain" 
                />
              </div>
              <div className="h-14 bg-white p-1 rounded-md">
                <img 
                  src="/images/brand/ekdant-text-styling.png" 
                  alt="Ekdant Multi Speciality and Implant Center" 
                  className="h-full object-contain" 
                />
              </div>
            </div>
            <p className="text-gray-400 text-sm md:text-base mb-4 md:mb-6">
              Providing exceptional dental care for patients of all ages in a
              comfortable, state-of-the-art environment.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-primary transition duration-300 text-lg md:text-xl">
                <FaFacebookF />
              </a>
              <a href="#" className="text-white hover:text-primary transition duration-300 text-lg md:text-xl">
                <FaTwitter />
              </a>
              <a 
                href="https://www.instagram.com/ekdantmultispecialitysanpada"
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Ekdant on Instagram"
                className="text-white hover:text-primary transition duration-300 text-lg md:text-xl cursor-pointer"
                onClick={(e) => {
                  // Try to handle mobile app deep linking
                  const userAgent = navigator.userAgent || navigator.vendor;
                  if (/android/i.test(userAgent)) {
                    e.preventDefault();
                    window.location.href = 'intent://instagram.com/_u/ekdantmultispecialitysanpada#Intent;package=com.instagram.android;scheme=https;end';
                  } else if (/iPad|iPhone|iPod/.test(userAgent)) {
                    e.preventDefault();
                    window.location.href = 'instagram://user?username=ekdantmultispecialitysanpada';
                    // Fallback for iOS after a timeout
                    setTimeout(() => {
                      window.location.href = 'https://www.instagram.com/ekdantmultispecialitysanpada';
                    }, 2000);
                  }
                  // Desktop browsers will just follow the href
                }}
              >
                <FaInstagram />
              </a>
              <a href="#" className="text-white hover:text-primary transition duration-300 text-lg md:text-xl">
                <FaYoutube />
              </a>
            </div>
          </div>

          <div className="mb-2 md:mb-0">
            <h3 className="font-heading font-semibold text-base md:text-lg text-white mb-3 md:mb-6">
              Quick Links
            </h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <SectionLink section="home" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Home
                </SectionLink>
              </li>
              <li>
                <SectionLink section="services" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Services
                </SectionLink>
              </li>
              <li>
                <SectionLink section="doctors" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  About Us
                </SectionLink>
              </li>
              <li>
                <SectionLink section="testimonials" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Testimonials
                </SectionLink>
              </li>
              <li>
                <SectionLink section="book-appointment" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Contact
                </SectionLink>
              </li>
              <li>
                <SectionLink section="book-appointment" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Book Appointment
                </SectionLink>
              </li>
            </ul>
          </div>

          <div className="mb-2 md:mb-0">
            <h3 className="font-heading font-semibold text-base md:text-lg text-white mb-3 md:mb-6">
              Medical Services
            </h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <Link href="/services/diabetes-management/" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Diabetes Management
                </Link>
              </li>
              <li>
                <Link href="/services/hypertension-management/" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Hypertension Management
                </Link>
              </li>
              <li>
                <Link href="/services/general-medical-consultation/" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  General Medical Consultation
                </Link>
              </li>
              <li>
                <Link href="/services/personalized-medical-care/" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Personalized Medical Care
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="mb-2 md:mb-0">
            <h3 className="font-heading font-semibold text-base md:text-lg text-white mb-3 md:mb-6">
              Dental Services
            </h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <Link href="/services/general-dentistry/" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  General Dentistry
                </Link>
              </li>
              <li>
                <Link href="/services/aesthetic-dentistry/" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Aesthetic Dentistry
                </Link>
              </li>
              <li>
                <Link href="/services/root-canal-treatment/" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Restorative and Root Canal Treatment
                </Link>
              </li>
              <li>
                <Link href="/services/dental-implants/" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Dental Implants
                </Link>
              </li>
              <li>
                <Link href="/services/orthodontics/" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Orthodontics
                </Link>
              </li>
              <li>
                <Link href="/services/pediatric-dentistry/" className="text-gray-400 hover:text-primary transition duration-300 text-sm md:text-base">
                  Pediatric Dentistry
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-base md:text-lg text-white mb-3 md:mb-6">
              Contact Information
            </h3>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-2 md:mr-3 text-primary text-base md:text-lg flex-shrink-0" />
                <span className="text-gray-400 text-sm md:text-base">
                  Office No 8 and 9, 1st Floor, Gami Terra<br />Sector-6, Sanpada, Navi Mumbai - 400 705
                </span>
              </li>
              <li className="flex items-center">
                <FaPhoneAlt className="mr-2 md:mr-3 text-primary text-base md:text-lg flex-shrink-0" />
                <div className="text-gray-400 text-sm md:text-base">
                  <p><a href="tel:+917900139417" className="hover:text-primary">+91 79001 39417</a></p>
                  <p><a href="tel:+912231439081" className="hover:text-primary">022-31439081</a></p>
                </div>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-2 md:mr-3 text-primary text-base md:text-lg flex-shrink-0" />
                <a href="mailto:ekdantsanpada@gmail.com" className="text-gray-400 hover:text-primary text-sm md:text-base break-all">ekdantsanpada@gmail.com</a>
              </li>
              <li className="flex items-start">
                <FaClock className="mt-1 mr-2 md:mr-3 text-primary text-base md:text-lg flex-shrink-0" />
                <div className="text-gray-400 text-sm md:text-base">
                  <p>Mon-Sat: 9AM - 9PM</p>
                  <p>Sun: 9AM - 2PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p suppressHydrationWarning className="text-gray-500 text-xs md:text-sm mb-4 md:mb-0 text-center md:text-left">
              &copy; {new Date().getFullYear()} Ekdant Multi Speciality and Implant Center. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center md:justify-end gap-4 md:space-x-6">
              <a href="#" className="text-gray-500 hover:text-primary text-xs md:text-sm transition duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-primary text-xs md:text-sm transition duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-primary text-xs md:text-sm transition duration-300">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
