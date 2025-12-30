
import React, { ReactNode } from 'react';
import { COLORS } from '../constants';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: any) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate }) => {
  return (
    <div 
      className="min-h-screen flex flex-col transition-colors duration-700"
      style={{ backgroundColor: COLORS.bg, color: COLORS.text }}
    >
      <Navbar currentPage={currentPage} onNavigate={onNavigate} />
      <main className="flex-grow pt-24 md:pt-32">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          {children}
        </div>
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default Layout;
