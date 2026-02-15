import React from 'react';
import { Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-24 pb-12 rounded-t-[3rem] mt-12">
      <div className="container mx-auto px-8 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-20">
          <div className="md:col-span-1">
             <h4 className="text-gray-500 font-medium mb-4">Menu</h4>
             <ul className="space-y-2 text-xl font-semibold">
                <li className="hover:text-gray-400 cursor-pointer">Work</li>
                <li className="hover:text-gray-400 cursor-pointer">Studio</li>
                <li className="hover:text-gray-400 cursor-pointer">Digital Product Design</li>
                <li className="hover:text-gray-400 cursor-pointer">Consultancy</li>
             </ul>
          </div>
          
          <div className="md:col-span-1">
             <h4 className="text-gray-500 font-medium mb-4">Our Office</h4>
             <p className="text-lg leading-relaxed">
                Vijverhofstraat 104<br/>
                3032 SP Rotterdam
             </p>
             <p className="mt-4 text-lg">010 261 3313</p>
             <p className="text-lg">hello@plusdrie.com</p>
          </div>

          <div className="md:col-span-1">
             <h4 className="text-gray-500 font-medium mb-4">Socials</h4>
             <ul className="space-y-2">
                <li className="flex items-center gap-2 hover:text-gray-400 cursor-pointer">
                    <Instagram size={20} /> Instagram
                </li>
                <li className="flex items-center gap-2 hover:text-gray-400 cursor-pointer">
                    <Linkedin size={20} /> LinkedIn
                </li>
             </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-12 flex flex-col md:flex-row justify-between items-end">
            <h1 className="text-[12vw] md:text-[10rem] leading-none font-bold tracking-tighter -mb-4 md:-mb-10 select-none">
                plusdrie
            </h1>
            <div className="flex gap-4 text-sm text-gray-500 mb-4 md:mb-8">
                <span>Terms & Conditions</span>
                <span>Privacy Statement</span>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;