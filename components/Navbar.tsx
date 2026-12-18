import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Leaf, ShieldCheck, User, LogOut, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Calculator', path: '/calculator' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-emerald-100/70 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="p-2 rounded-xl bg-emerald-50 group-hover:bg-emerald-600 transition-colors">
              <Leaf className="h-6 w-6 text-emerald-600 group-hover:text-white transition-colors" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-gray-900 tracking-tight">
                Oxy<span className="text-emerald-600">Wall</span>
              </span>
              <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest text-emerald-600/80 -mt-1">
                Living Architecture
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-all ${
                  isActive(link.path)
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}

            {user?.role === 'CUSTOMER' && (
              <Link
                to="/dashboard"
                className={`inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-full text-sm font-semibold transition-all ${
                  isActive('/dashboard')
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
                }`}
              >
                <User className="h-4 w-4" />
                <span>My Bookings</span>
              </Link>
            )}

            <Link
              to="/admin"
              className={`inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-full text-sm font-semibold transition-all ${
                isActive('/admin') || isActive('/admin-login')
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Admin</span>
            </Link>

            {user ? (
              <button
                onClick={handleLogout}
                className="inline-flex items-center space-x-1 px-3.5 py-2 rounded-full text-sm font-semibold text-gray-500 hover:text-rose-600 hover:bg-rose-50 transition-all"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            ) : (
              <Link
                to="/login"
                className={`inline-flex items-center space-x-1 px-3.5 py-2 rounded-full text-sm font-semibold transition-all ${
                  isActive('/login') || isActive('/register')
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
                }`}
              >
                <LogIn className="h-4 w-4" />
                <span>Login</span>
              </Link>
            )}

            <Link
              to="/booking"
              className="ml-1 bg-emerald-600 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-600/20 hover:shadow-lg"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 pb-5 shadow-xl">
          <div className="px-4 pt-3 pb-2 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-base font-semibold ${
                  isActive(link.path) ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}

            {user?.role === 'CUSTOMER' && (
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-base font-semibold ${
                  isActive('/dashboard') ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <User className="h-4 w-4" />
                <span>My Bookings</span>
              </Link>
            )}

            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-base font-semibold ${
                isActive('/admin') ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Admin Dashboard</span>
            </Link>

            {user ? (
              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-2 px-4 py-2.5 rounded-xl text-base font-semibold text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-base font-semibold text-gray-600 hover:bg-gray-50"
              >
                <LogIn className="h-4 w-4" />
                <span>Customer Login</span>
              </Link>
            )}

            <Link
              to="/booking"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-emerald-600 text-white px-4 py-3 rounded-xl text-base font-bold mt-3 shadow-md"
            >
              Book Installation
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
