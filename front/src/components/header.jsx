import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));
  const [searchTerm, setSearchTerm] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleAuthChange = () => {
      setIsAuthenticated(!!localStorage.getItem("token"));
    };
    window.addEventListener("storage", handleAuthChange); // Listen for auth changes

    return () => {
      window.removeEventListener("storage", handleAuthChange);
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem("token"); // Remove token
    setIsAuthenticated(false);
    navigate("/"); // Redirect to home page
  }

  // Function to handle search and redirect to gallery with query
  function handleSearch(e) {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (searchTerm.trim()) {
      navigate(`/gallery?search=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate("/gallery");
    }
  }

  return (
    <header className="w-full shadow-xl bg-gradient-to-r from-white to-blue-50 text-blue-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-[72px] md:h-[80px] flex items-center justify-between">
          {/* Left: Logo + Brand */}
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="logo"
                className="w-10 h-10 md:w-[50px] md:h-[50px] object-cover transition-transform hover:scale-105"
              />
              <div className="hidden sm:block">
                <h1 className="text-xl md:text-2xl font-bold leading-tight">Tourlanka.lk</h1>
                <p className="text-xs md:text-sm font-semibold md:px-1 leading-none">Your ultimate travel companian.</p>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2 lg:gap-4">
            <Link
              to="/"
              className="text-base lg:text-[18px] font-bold py-2 px-3 lg:px-4 rounded-lg hover:bg-blue-100 transition-colors duration-300 flex items-center"
            >
              HOME
            </Link>
            {/*<Link
              to="/user-profile"
              className="text-[18px] font-bold py-2 px-4 rounded-lg hover:bg-blue-100 transition-colors duration-300 flex items-center"
            >
              PROFILE
            </Link>*/}
            <Link
              to="/gallery"
              className="text-base lg:text-[18px] font-bold py-2 px-3 lg:px-4 rounded-lg hover:bg-blue-100 transition-colors duration-300 flex items-center"
            >
              BOOKING
            </Link>
            <Link
              to="/about"
              className="text-base lg:text-[18px] font-bold py-2 px-3 lg:px-4 rounded-lg hover:bg-blue-100 transition-colors duration-300 flex items-center"
            >
              ABOUT US
            </Link>
            <Link
              to="/contact"
              className="text-base lg:text-[18px] font-bold py-2 px-3 lg:px-4 rounded-lg hover:bg-blue-100 transition-colors duration-300 flex items-center"
            >
              CONTACT US
            </Link>
            <form onSubmit={handleSearch} className="ml-2">
              <input
                type="text"
                placeholder="Search... "
                className="rounded-3xl border-2 bg-white/40 border-blue-300 placeholder:text-black/50 px-3 py-1.5"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </form>
          </nav>

          {/* Right: Auth Buttons Desktop */}
          <div className="hidden md:flex items-center">
            <div className="auth-buttons">
              {!isAuthenticated ? (
                <button
                  onClick={() => navigate("/login")}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300 flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  <span>Sign In</span>
                </button>
              ) : (
                <button
                  onClick={handleLogout}
                  className="bg-white border border-red-500 hover:bg-red-50 text-red-600 font-medium py-2 px-4 rounded-lg transition-colors duration-300 flex items-center gap-2 shadow-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span>Logout</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile: Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(o => !o)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-blue-700 hover:bg-blue-100 focus:outline-none"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-blue-100 bg-white/95 backdrop-blur-sm">
          <div className="px-4 py-3 space-y-2">
            <form onSubmit={handleSearch} className="w-full">
              <input
                type="text"
                placeholder="Search destinations, hotels..."
                className="w-full rounded-3xl border-2 bg-white/60 border-blue-300 placeholder:text-black/50 px-4 py-2"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </form>
            <Link onClick={() => setIsMobileMenuOpen(false)} to="/" className="block px-2 py-2 rounded-lg hover:bg-blue-100 font-semibold">HOME</Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} to="/gallery" className="block px-2 py-2 rounded-lg hover:bg-blue-100 font-semibold">BOOKING</Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} to="/about" className="block px-2 py-2 rounded-lg hover:bg-blue-100 font-semibold">ABOUT US</Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} to="/contact" className="block px-2 py-2 rounded-lg hover:bg-blue-100 font-semibold">CONTACT US</Link>
            <div className="pt-2">
              {!isAuthenticated ? (
                <button
                  onClick={() => { setIsMobileMenuOpen(false); navigate("/login"); }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-300"
                >
                  Sign In
                </button>
              ) : (
                <button
                  onClick={() => { setIsMobileMenuOpen(false); handleLogout(); }}
                  className="w-full bg-white border border-red-500 hover:bg-red-50 text-red-600 font-medium py-2.5 px-4 rounded-lg transition-colors duration-300 shadow-sm"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}