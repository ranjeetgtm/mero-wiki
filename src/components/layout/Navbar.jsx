import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import apiClient from "../../api/client";
import { ChevronDown, KeyRound, LogOut, MapPin, Menu, UserCircle, X } from "lucide-react";
import Button from "../common/Button";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");

    if (!accessToken || accessToken === "null" || accessToken === "undefined") {
      setUser(null);
      return;
    }

    const loadUser = async () => {
      try {
        const response = await apiClient.get("/welcome/");
        setUser(response.data);
      } catch {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        setUser(null);
      }
    };

    loadUser();
  }, [location.pathname]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  const handleLogout = async () => {
    try {
      await apiClient.post(
        "/logout/",
        { refresh: localStorage.getItem("refresh_token") },
      );
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      setUser(null);
      closeMenu();
      navigate("/login");
    }
  };

  return (
    <header className="relative z-30 w-full border-b border-gray-200/80 bg-white/95 shadow-[0_1px_12px_rgba(23,32,51,0.04)] backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-start gap-3 px-4 md:justify-between md:px-6">

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((current) => !current)}
          className="rounded-lg border border-gray-200 p-2 text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? (
            <X size={21} />
          ) : (
            <Menu size={21} />
          )}
        </button>

        {/* Logo */}
        <Link to="/" className="group flex shrink-0 items-center gap-1.5 whitespace-nowrap md:gap-2.5" aria-label="Mero Wiki home">
          <img src="/favicon.svg" alt="" className="h-8 w-8 shrink-0 transition-transform group-hover:rotate-6 md:h-9 md:w-9" />
          <span className="font-[Manrope] text-base font-extrabold tracking-[-0.03em] text-[#172033] md:text-2xl">
            Mero <span className="text-blue-600">Wiki</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">

          {/* Location */}
          <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
            <MapPin size={17} strokeWidth={2.2} className="text-blue-600" />
            <span>Butwal, Nepal</span>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-7">

            <Link
              to="/"
              className={`text-sm font-bold transition-colors ${location.pathname === "/" ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}
            >
              Home
            </Link>

            <Link
              to="/services"
              className={`text-sm font-bold transition-colors ${location.pathname === "/services" ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}
            >
              Services
            </Link>

            <Link
              to="/professionals"
              className={`text-sm font-bold transition-colors ${location.pathname.startsWith("/professionals") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}
            >
              Professionals
            </Link>

            <Link
              to="/blogs"
              className={`text-sm font-bold transition-colors ${location.pathname.startsWith("/blogs") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}
            >
              Blogs
            </Link>

          </nav>
        </div>

        {/* Authentication actions */}
        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsProfileOpen((current) => !current)}
                className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                aria-expanded={isProfileOpen}
              >
                <UserCircle size={22} className="text-blue-600" />
                <span className="max-w-32 truncate">{user.full_name}</span>
                <ChevronDown size={16} />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 top-full z-20 mt-2 w-52 rounded-lg border border-gray-200 bg-white p-2 shadow-lg">
                  <Link
                    to="/change-password"
                    onClick={closeMenu}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <KeyRound size={16} />
                    Change Password
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login">
                <Button variant="secondary" className="px-4 py-2">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="px-4 py-2">Signup</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile authentication actions */}
        {!user && (
          <div className="ml-auto flex shrink-0 items-center gap-1.5 md:hidden">
            <Link to="/login" onClick={closeMenu}>
              <Button variant="secondary" className="whitespace-nowrap px-2 py-1.5 text-[11px]">
                Login
              </Button>
            </Link>
            <Link to="/signup" onClick={closeMenu}>
              <Button className="whitespace-nowrap px-2 py-1.5 text-[11px]">
                Signup
              </Button>
            </Link>
          </div>
        )}

      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className="fixed inset-0 z-10 bg-black/20 md:hidden"
          />

          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full z-20 border-t border-gray-200 bg-gray-50 px-4 py-4 shadow-lg md:hidden"
          >
            <nav className="flex flex-col gap-2">

            <Link
              to="/"
              onClick={closeMenu}
              className={`flex w-full items-center rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${location.pathname === "/" ? "border-blue-200 bg-blue-50 text-blue-700" : "border-gray-200 bg-white text-gray-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"}`}
            >
              Home
            </Link>

            <Link
              to="/services"
              onClick={closeMenu}
              className={`flex w-full items-center rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${location.pathname === "/services" ? "border-blue-200 bg-blue-50 text-blue-700" : "border-gray-200 bg-white text-gray-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"}`}
            >
              Services
            </Link>

            <Link
              to="/professionals"
              onClick={closeMenu}
              className={`flex w-full items-center rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${location.pathname === "/professionals" ? "border-blue-200 bg-blue-50 text-blue-700" : "border-gray-200 bg-white text-gray-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"}`}
            >
              Professionals
            </Link>

            <Link
              to="/blogs"
              onClick={closeMenu}
              className={`flex w-full items-center rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${location.pathname === "/blogs" ? "border-blue-200 bg-blue-50 text-blue-700" : "border-gray-200 bg-white text-gray-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"}`}
            >
              Blogs
            </Link>

            <div className="mt-2 flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-500">
              <MapPin size={16} />
              <span>Butwal, Nepal</span>
            </div>

            {user && (
              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <UserCircle size={22} className="text-blue-600" />
                  <span>{user.full_name}</span>
                </div>
                <Link
                  to="/change-password"
                  onClick={closeMenu}
                  className="mt-3 flex items-center gap-2 text-sm text-gray-700"
                >
                  <KeyRound size={16} />
                  Change Password
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-3 flex items-center gap-2 text-sm text-red-600"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}

            </nav>
          </div>
        </>
      )}
    </header>
  );
}

export default Navbar;