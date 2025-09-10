import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { LuInstagram } from "react-icons/lu";
import { FaInfoCircle } from 'react-icons/fa';

const socialLinks = [
  { href: "https://www.instagram.com/shlok_612/", icon: <LuInstagram /> },
  { href: "https://www.linkedin.com/in/shlok-katiyar-4847bb362/", icon: <FaLinkedinIn /> },
  { href: "https://github.com/shlok612", icon: <FaGithub /> },
];

const Footer = () => {
  return (
    <footer className="w-screen bg-[#CBDCF4] py-10 text-black">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row">
        <p className="text-center text-xl font-light md:text-left">
          ©Shlok Katiyar. No rights reserved
        </p>
        
        <div className="flex items-start gap-2 max-w-md text-black">
            <FaInfoCircle className="text-blue-700 mt-1 mr-2" size={100} />
            <p className="leading-relaxed text-lg">
              This website is a creative, sample project dedicated to Mahindra Automotive.
              All car images and content presented are for demonstration purposes only 
              and do not imply ownership or official association.
            </p>
          </div>

        <div className="flex justify-center gap-4  md:justify-start">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black text-5xl ml-5 transition-colors duration-500 ease-in-out hover:text-white"
            >
              {link.icon}
            </a>
          ))}
        </div>


      </div>
    </footer>
  );
};

export default Footer;