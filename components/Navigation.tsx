import React from 'react';
import { Menu } from 'lucide-react';

const Navigation: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 py-6 flex justify-between items-start pointer-events-none">
      {/* Logo Area */}
      <div className="pointer-events-auto cursor-pointer group">
        <h1 className="text-2xl font-bold tracking-tight">plusdrie</h1>
      </div>

      {/* Menu Area */}
      <div className="flex items-center space-x-6 md:space-x-8 pointer-events-auto">
        <ul className="hidden md:flex space-x-6 text-sm font-medium text-gray-600">
          <li className="text-black cursor-pointer hover:opacity-50 transition-opacity">Work</li>
          <li className="cursor-pointer hover:text-black transition-colors">Studio</li>
        </ul>
        
        <button className="bg-[#ff4400] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#e63e00] transition-colors shadow-lg">
          Contact us
        </button>

        <button className="md:hidden p-2 bg-white rounded-full shadow-md">
            <Menu size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navigation;