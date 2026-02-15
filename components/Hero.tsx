import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32">
      <div className="max-w-4xl">
        <h1 className="text-6xl md:text-[7rem] leading-[0.9] font-serif font-medium text-black mb-12">
          We create <br />
          things that <br />
          make sense.
        </h1>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <p className="max-w-md text-lg md:text-xl text-gray-600 leading-relaxed font-light">
                You probably don't know it, but odds are, you've used a product we designed.
            </p>
            <div className="animate-bounce">
                 {/* Visual indicator to scroll */}
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M19 12l-7 7-7-7" />
                 </svg>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;