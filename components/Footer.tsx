
import React from 'react';
import { COLORS } from '../constants';
import { Page } from '../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="mt-32 pb-16 px-6 border-t border-black/5 pt-16">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h3 className="font-serif text-xl mb-2">Serene Path Psychotherapy</h3>
          <p className="text-sm opacity-60">Compassionate care for modern minds.</p>
        </div>
        
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          <button onClick={() => onNavigate('contact')} className="text-sm hover:underline">Contact</button>
          <button onClick={() => onNavigate('faq')} className="text-sm hover:underline">Privacy Policy</button>
          <button onClick={() => onNavigate('booking')} className="text-sm hover:underline">Client Portal</button>
        </div>
      </div>
      <div className="max-w-4xl mx-auto mt-12 text-xs opacity-40">
        © {new Date().getFullYear()} Serene Path Psychotherapy. All rights reserved. Professional counseling provided by a Licensed Marriage and Family Therapist.
      </div>
    </footer>
  );
};

export default Footer;
