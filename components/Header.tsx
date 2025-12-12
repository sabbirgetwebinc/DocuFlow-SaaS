import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { APP_NAME } from '../constants';
import Button from './Button';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:bg-brand-700 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <span className={`text-2xl font-bold tracking-tight ${isScrolled || mobileMenuOpen ? 'text-slate-900' : 'text-slate-900 lg:text-white'}`}>
              {APP_NAME}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className={`flex items-center gap-6 font-medium ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}>
              <div className="relative group cursor-pointer py-2">
                <span className="flex items-center gap-1 hover:text-brand-500 transition-colors">
                  Tools <ChevronDown size={16} />
                </span>
                {/* Mega Menu Dropdown Mockup */}
                <div className="absolute top-full -left-4 w-64 bg-white rounded-xl shadow-xl p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0 border border-slate-100">
                  <div className="space-y-2">
                    <Link to="/merge-pdf" className="block p-2 hover:bg-brand-50 rounded-lg text-slate-700 hover:text-brand-600 text-sm">Merge PDF</Link>
                    <Link to="/compress-pdf" className="block p-2 hover:bg-brand-50 rounded-lg text-slate-700 hover:text-brand-600 text-sm">Compress PDF</Link>
                    <Link to="/pdf-to-word" className="block p-2 hover:bg-brand-50 rounded-lg text-slate-700 hover:text-brand-600 text-sm">PDF to Word</Link>
                    <Link to="/" className="block p-2 mt-2 border-t text-center text-xs text-slate-400 hover:text-brand-500">View All Tools</Link>
                  </div>
                </div>
              </div>
              <Link to="/pricing" className="hover:text-brand-500 transition-colors">Pricing</Link>
              <Link to="/business" className="hover:text-brand-500 transition-colors">Business</Link>
            </div>
            
            <div className="flex items-center gap-4">
              <Link to="/login" className={`font-semibold hover:underline ${isScrolled ? 'text-slate-900' : 'text-white'}`}>Log in</Link>
              <Button size="sm" className="bg-white text-brand-600 hover:bg-brand-50">Sign up</Button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-slate-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} className={isScrolled ? 'text-slate-900' : 'text-slate-900 lg:text-white'} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 p-4 flex flex-col gap-4 animate-in slide-in-from-top-5 fade-in duration-200">
          <Link to="/" className="text-lg font-medium text-slate-800 py-2 border-b border-slate-100">All PDF Tools</Link>
          <Link to="/pricing" className="text-lg font-medium text-slate-800 py-2 border-b border-slate-100">Pricing</Link>
          <Link to="/business" className="text-lg font-medium text-slate-800 py-2 border-b border-slate-100">Business</Link>
          <div className="flex flex-col gap-3 mt-2">
            <Button variant="outline" fullWidth>Log in</Button>
            <Button fullWidth>Sign up</Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
