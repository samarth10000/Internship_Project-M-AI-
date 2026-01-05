import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/NextSaaSlogo.svg";

export default function Header() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Mock user data - replace with your actual auth state
  const [user] = useState({
    name: "Siddhant",
    email: "siddhant@nextsaas.com",
    isLoggedIn: true, // Set to false to show "Get started" button
  });

  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    // Add your logout logic here
    console.log("User logged out");
    setIsProfileDropdownOpen(false);
    navigate("/");
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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

              {/* CTA Desktop / Profile Dropdown */}
              <div className="hidden md:block shrink-0">
                {user.isLoggedIn ? (
                  <div className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() =>
                        setIsProfileDropdownOpen(!isProfileDropdownOpen)
                      }
                      className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2.5 rounded-full font-medium hover:shadow-lg transition-all duration-300"
                    >
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <span>{user.name}</span>
                      <svg
                        className={`w-4 h-4 transition-transform ${
                          isProfileDropdownOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {/* Dropdown Menu */}
                    {isProfileDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl py-2 border border-gray-100">
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="text-sm font-semibold text-gray-900">
                            {user.name}
                          </p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>

                        <button
                          onClick={() => {
                            handleNavigation("/profile");
                            setIsProfileDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                          </svg>
                          View Profile
                        </button>

                        <button
                          onClick={() => {
                            handleNavigation("/settings");
                            setIsProfileDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          Settings
                        </button>

                        <div className="border-t border-gray-100 mt-2 pt-2">
                          <button
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                              />
                            </svg>
                            Logout
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleNavigation("/signup")}
                    className="bg-gray-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-black transition-all duration-300"
                  >
                    Get started
                  </button>
                )}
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

                  {user.isLoggedIn ? (
                    <>
                      <li className="pt-2 border-t border-gray-200">
                        <button
                          onClick={() => handleNavigation("/profile")}
                          className="block w-full text-left bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-2.5 rounded-full font-medium hover:shadow-lg transition-all duration-300"
                        >
                          View Profile
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left bg-red-50 text-red-600 px-6 py-2.5 rounded-full font-medium hover:bg-red-100 transition-all duration-300"
                        >
                          Logout
                        </button>
                      </li>
                    </>
                  ) : (
                    <li>
                      <button
                        onClick={() => handleNavigation("/signup")}
                        className="block w-full bg-gray-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-black transition-all duration-300"
                      >
                        Get started
                      </button>
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
