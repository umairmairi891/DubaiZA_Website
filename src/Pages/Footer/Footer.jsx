import { MapPin, Phone, Mail } from 'lucide-react';
import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Footer() {
  const footerLinks = [
    {
      title: 'Company',
      links: [
        { label: 'About Us', to: '/about' },
        { label: 'Careers', to: '/careers' },
        { label: 'Press & News', to: '/press' },
        { label: 'Investors', to: '/investors' },
        { label: 'Terms of Service', to: '/terms' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', to: '/help' },
        { label: 'Safety Guidelines', to: '/safety' },
        { label: 'Contact Us', to: '/contact' },
        { label: 'How to Sell', to: '/how-to-sell' },
        { label: 'How to Buy', to: '/how-to-buy' },
      ],
    },
    {
      title: 'Quick Links',
      links: [
        { label: 'Classified', to: '/classified' },
        { label: 'Motors', to: '/motors' },
        { label: 'Property', to: '/property' },
        { label: 'Electronics', to: '/electronic' },
        { label: 'Jobs', to: '/jobs' },
      ],
    },
  ];

  return (
    <footer className="bg-white py-8 md:py-12 px-4 sm:px-6 md:px-10 w-full border-t border-gray-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-gray-200 pb-10 gap-8 lg:gap-10">
          
          <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-1.5 w-fit">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg -rotate-2 bg-red-700 flex justify-center items-center shadow-md font-bold text-white text-xl md:text-2xl">
                D
              </div>
              <div className="text-2xl md:text-3xl font-bold">
                <h1>
                  Dubai<span className="text-red-700">ZA</span>
                </h1>
              </div>
            </Link>

            <p className="py-2 text-gray-600 text-sm md:text-base leading-relaxed">
              The UAE's most trusted marketplace. Whether you're buying your first car, finding your dream home, or looking for a new job, we make it safe and easy.
            </p>

            <div className="flex items-start gap-3 text-sm md:text-base text-gray-700">
              <MapPin className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <span>Dubai Media City, Building 4, UAE</span>
            </div>

            <div className="flex items-center gap-3 text-sm md:text-base text-gray-700">
              <Phone className="w-5 h-5 text-red-600 shrink-0" />
              <span>+971 4 123 4567</span>
            </div>

            <div className="flex items-center gap-3 text-sm md:text-base text-gray-700">
              <Mail className="w-5 h-5 text-red-600 shrink-0" />
              <span>support@dubaiza.com</span>
            </div>

            <div className="flex gap-3 sm:gap-4 mt-3">
              {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  aria-label="Social link"
                  className="bg-gray-100 text-gray-600 hover:bg-red-700 hover:text-white transition-colors duration-200 rounded-full w-10 h-10 flex items-center justify-center"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((section, idx) => (
            <div key={idx}>
              <h2 className="text-xl md:text-2xl font-semibold font-[Poppins] text-gray-900">
                {section.title}
              </h2>
              <ul className="mt-4 flex flex-col space-y-2.5 text-sm md:text-base text-gray-600">
                {section.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link
                      to={link.to}
                      className="hover:text-red-600 transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-8 text-xs sm:text-sm text-gray-500 text-center md:text-left">
          <p>© {new Date().getFullYear()} DubaiZA. All rights reserved. The #1 Classifieds Platform in UAE.</p>
          <div className="flex flex-wrap justify-center gap-5 sm:gap-8">
            <Link to="/sitemap" className="hover:text-red-600 transition-colors">
              Sitemap
            </Link>
            <Link to="/privacy" className="hover:text-red-600 transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-red-600 transition-colors">
              Terms
            </Link>
            <span className="font-medium text-gray-700 cursor-pointer hover:text-red-600">
              English (UAE)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;