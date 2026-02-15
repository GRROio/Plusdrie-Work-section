import React, { useState } from 'react';
import { Project } from '../types';
import StaticNoise from './StaticNoise';
import { ArrowRight } from 'lucide-react';

interface WorkCardProps {
  project: Project;
}

const WorkCard: React.FC<WorkCardProps> = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative rounded-3xl overflow-hidden group cursor-pointer transition-all duration-500 ease-out transform ${project.size === 'large' ? 'md:col-span-2 aspect-[16/10]' : 'col-span-1 aspect-[4/3]'} hover:scale-[1.01] hover:shadow-2xl`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. Base Layer: The Actual Project Image (Hidden initially or revealed on hover) */}
      <div className="absolute inset-0 z-10 bg-gray-900">
        <img
          src={project.image}
          alt={project.title}
          className={`w-full h-full object-cover transition-transform duration-700 ease-in-out ${isHovered ? 'scale-105 opacity-100' : 'scale-100 opacity-50'}`}
        />
        {/* Dark gradient overlay for text readability on image */}
        <div className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
      </div>

      {/* 2. Cover Layer: The "Static" State */}
      <div 
        className={`absolute inset-0 z-20 flex flex-col justify-between p-8 transition-all duration-500 ${project.backgroundColor} ${isHovered ? 'opacity-0 translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'}`}
      >
        {/* The Noise Effect Component */}
        <StaticNoise active={!isHovered} />

        {/* Content visible when static/covered */}
        <div className="relative z-30">
             {/* Empty top for spacing */}
        </div>
        
        <div className="relative z-30">
          <h2 className={`text-5xl md:text-7xl font-bold tracking-tighter ${project.textColor}`}>
            {project.title}
          </h2>
        </div>
      </div>

      {/* 3. Reveal Content: Visible on Hover */}
      <div className={`absolute inset-0 z-30 p-8 flex flex-col justify-end transition-all duration-500 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="flex justify-between items-end">
            <div>
                <h3 className="text-white text-3xl font-bold mb-2">{project.title}</h3>
                <p className="text-white/80 text-lg font-medium">{project.category}</p>
            </div>
            
            <button className="bg-[#ff4400] text-white px-6 py-2 rounded-full font-bold flex items-center gap-2 transform translate-y-0 hover:bg-[#e63e00] transition-colors">
                View project <ArrowRight size={18} />
            </button>
        </div>
      </div>
    </div>
  );
};

export default WorkCard;