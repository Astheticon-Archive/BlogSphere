import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsOpen(false);
  };

  const NavLinks = () => (
    <>
      {currentUser ? (
        <>
          <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md hover:bg-slate-800 hover:text-amber-500 transition-colors">
            Dashboard
          </Link>
          <Link to="/create-post" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md hover:bg-slate-800 hover:text-amber-500 transition-colors">
            Create Post
          </Link>
          <span className="block px-3 py-2 text-slate-400">Hello, {currentUser.name}</span>
          <button onClick={handleLogout} className="block w-full text-left px-3 py-2 text-amber-500 font-semibold hover:bg-slate-800 rounded-md transition-colors">
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md hover:bg-slate-800 hover:text-amber-500 transition-colors">
            Login
          </Link>
          <Link to="/register" onClick={() => setIsOpen(false)} className="block px-3 py-2 bg-amber-600 text-white font-semibold rounded-md hover:bg-amber-500 transition-colors mt-2 sm:mt-0 sm:ml-4">
            Register
          </Link>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-white tracking-tight hover:text-amber-500 transition-colors">
              Blog<span className="text-amber-500">Sphere</span>.
            </Link>
          </div>
          
          <div className="hidden sm:flex items-center">
            <div className="ml-10 flex items-center space-x-4">
              <NavLinks />
            </div>
          </div>
          
          <div className="-mr-2 flex sm:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="sm:hidden bg-slate-900 border-b border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLinks />
          </div>
        </div>
      )}
    </nav>
  );
}
