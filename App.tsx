import React, { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import WorkGrid from './components/WorkGrid';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

const App: React.FC = () => {
  // Simple entrance animation trigger
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen bg-[#f3f3f3] text-gray-900 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
      <CustomCursor />
      <Navigation />
      
      <main className="container mx-auto px-4 md:px-8 max-w-7xl">
        <Hero />
        <WorkGrid />
        <div className="py-20 md:py-32">
             {/* Client List Section mimicking the end of the video */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                    <p className="text-xl md:text-2xl font-serif italic text-gray-500 mb-8">
                        "Plusdrie were instrumental in making Showmax a world-class streaming video product. I highly recommend them."
                    </p>
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-400">Baron Ernst — CPO Showmax</p>
                </div>
                <div>
                    <p className="text-gray-500 mb-4 font-medium">But wait, there's more...</p>
                    <ul className="text-4xl md:text-6xl font-bold leading-tight space-y-2 text-gray-800">
                        {['Coolblue', 'KPN', 'Moyee Coffee', 'NPO', 'Booking.com', 'Snap Inc', 'Vodafone Ziggo'].map(client => (
                            <li key={client} className="hover:text-black hover:translate-x-2 transition-transform cursor-default select-none">
                                {client}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;