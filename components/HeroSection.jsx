// components/HeroSection.jsx
import Image from 'next/image';

const HeroSection = () => {
  return (
    <div className="relative h-[65vh] md:h-[85vh] flex items-center bg-gray-900 overflow-hidden">
      <Image
        src="/images/hero-bg.jpg"
        alt="Models wearing modern clothing"
        fill
        priority
        className="object-cover object-center opacity-70"
      />

      <div className="relative z-10 text-white max-w-xl px-4 sm:px-10 lg:px-20">
        <p className="text-sm uppercase tracking-widest mb-4 font-medium">New Season, New Vibe</p>
        
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tighter">
          FIND CLOTHES THAT MATCH YOUR STYLE
        </h1>
        
        <button 
          className="mt-8 px-10 py-4 bg-white text-gray-900 text-lg font-semibold border-2 border-white hover:bg-transparent hover:text-white transition-colors duration-300 shadow-xl"
        >
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default HeroSection;