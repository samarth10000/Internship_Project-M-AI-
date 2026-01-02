import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/NextSaaSlogo.svg";

export default function Header() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="mx-4 my-3">
        <nav className="bg-white/90 backdrop-blur-md shadow-md rounded-full">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="shrink-0 flex items-center">
                <Link
                  to="/"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  <img
                    src={logo}
                    alt="NextSaaS Logo"
                    className="h-10 w-auto object-contain"
                  />
                </Link>
              </div>

              {/* Desktop Links */}
              <ul className="hidden md:flex flex-1 justify-center items-center space-x-6">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigation("/")}
                    className="nav-link"
                  >
                    Home
                  </button>
                </li>

                <li>
                  <a href="#pages" className="nav-link">
                    Pages
                  </a>
                </li>

                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigation("/about")}
                    className="nav-link"
                  >
                    About
                  </button>
                </li>

                <li>
                  <a href="#services" className="nav-link">
                    Services
                  </a>
                </li>

                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigation("/blog-page")}
                    className="nav-link"
                  >
                    Blog
                  </button>
                </li>

                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigation("/contact")}
                    className="nav-link"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>

              {/* CTA Desktop */}
              <div className="hidden md:block shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation("/signup")}
                  className="bg-gray-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-black transition-all duration-300"
                >
                  Get started
                </button>
              </div>

              {/* Mobile Toggle */}
              <div className="md:hidden">
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="text-gray-700 hover:text-black p-2"
                >
                  {isMobileMenuOpen ? (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
              <div className="md:hidden py-4 border-t border-gray-200">
                <ul className="flex flex-col space-y-3">
                  <li>
                    <button
                      onClick={() => handleNavigation("/")}
                      className="mobile-link"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <a href="#pages" className="mobile-link">
                      Pages
                    </a>
                  </li>
                  <li>
                    <button
                      onClick={() => handleNavigation("/about")}
                      className="mobile-link"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <a href="#services" className="mobile-link">
                      Services
                    </a>
                  </li>
                  <li>
                    <button
                      onClick={() => handleNavigation("/blog-page")}
                      className="mobile-link"
                    >
                      Blog
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleNavigation("/contact")}
                      className="mobile-link"
                    >
                      Contact Us
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleNavigation("/signup")}
                      className="block w-full bg-gray-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-black transition-all duration-300"
                    >
                      Get started
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
