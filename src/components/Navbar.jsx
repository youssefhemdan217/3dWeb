import { useState } from 'react';
import { Link } from 'react-router-dom';
import logoImage from '@/assets/images/logo.png';

const Navbar = ({ brandName = "الريف السعودي" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-[#025938]">
      <div className="max-w-7xl mx-auto px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand/Logo */}
          <div className="flex-shrink-0 flex items-center gap-4">
            <img src={logoImage} alt="logo" className=" h-50 flex-1 rounded-xl" />

          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="mr-10 flex items-center space-x-4">
              <Link to="/" className="text-white hover:bg-[#014a2e] px-3 py-2 rounded-md text-base font-medium">
                الرئيسية
              </Link>
              <Link to="/about" className="text-white hover:bg-[#014a2e] px-3 py-2 rounded-md text-base font-medium">
                من نحن
              </Link>
              <Link to="/contact" className="text-white hover:bg-[#014a2e] px-3 py-2 rounded-md text-base font-medium">
                اتصل بنا
              </Link>
              <div className="relative group">
                <button className="text-white hover:bg-[#014a2e] px-3 py-2 rounded-md text-base font-medium">
                  زيارات اليوم
                </button>
                <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-md mt-2 w-48">
                  <Link to="/today-visits" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                    طلبات الزيارة
                  </Link>
                  <Link to="/today-visits" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                    طلبات الحضانة
                  </Link>
                  <Link to="/today-visits" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                    طلبات الصيانة
                  </Link>
                  <Link to="/today-visits" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                    طلبات الضيافة
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-[#014a2e] focus:outline-none"
            >
              <span className="sr-only">فتح القائمة</span>
              {/* Hamburger Icon */}
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link to="/" className="text-white block hover:bg-[#014a2e] px-3 py-2 rounded-md text-base font-medium">
                الرئيسية
              </Link>
              <Link to="/about" className="text-white block hover:bg-[#014a2e] px-3 py-2 rounded-md text-base font-medium">
                من نحن
              </Link>
              <Link to="/services" className="text-white block hover:bg-[#014a2e] px-3 py-2 rounded-md text-base font-medium">
                خدماتنا
              </Link>
              <Link to="/contact" className="text-white block hover:bg-[#014a2e] px-3 py-2 rounded-md text-base font-medium">
                اتصل بنا
              </Link>
              <div className="text-white block hover:bg-[#014a2e] px-3 py-2 rounded-md text-base font-medium">
                زيارات اليوم
                <div className="mt-2 space-y-1">
                  <Link to="/today-visits" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                    طلبات الزيارة
                  </Link>
                  <Link to="/today-visits" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                    طلبات الحضانة
                  </Link>
                  <Link to="/today-visits" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                    طلبات الصيانة
                  </Link>
                  <Link to="/today-visits" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                    طلبات الضيافة
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;