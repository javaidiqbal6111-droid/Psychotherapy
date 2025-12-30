
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COLORS } from '../constants';
import { Page } from '../types';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { label: string; id: Page }[] = [
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'FAQ', id: 'faq' },
    { label: 'Fees', id: 'fees' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F9F7F2]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-4 md:py-6 flex justify-between items-center">
        <button 
          onClick={() => onNavigate('home')}
          className="text-xl md:text-2xl font-serif tracking-tight hover:opacity-70 transition-opacity"
        >
          Serene Path <span className="text-sm font-sans uppercase tracking-[0.2em] ml-2 opacity-60 block md:inline">Psychotherapy</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`text-sm tracking-wide transition-colors ${
                currentPage === item.id ? 'font-medium' : 'opacity-60 hover:opacity-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => onNavigate('booking')}
            className="px-6 py-2.5 rounded-full text-sm font-medium transition-all"
            style={{ backgroundColor: COLORS.sage, color: '#FFF' }}
          >
            Book a Consultation
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#F9F7F2] border-t border-black/5 p-6 flex flex-col space-y-6 shadow-xl animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setIsOpen(false);
              }}
              className="text-left text-lg font-serif"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              onNavigate('booking');
              setIsOpen(false);
            }}
            className="w-full py-4 rounded-xl text-center font-medium"
            style={{ backgroundColor: COLORS.sage, color: '#FFF' }}
          >
            Book a Consultation
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
