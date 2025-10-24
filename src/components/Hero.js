import React from 'react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-rprt-gray flex flex-col items-center justify-center px-4">
      <div className="text-center">
        {/* RPRT Logo */}
        <div className="mb-16">
          <h1 className="text-8xl md:text-9xl lg:text-[12rem] font-bold text-rprt-dark tracking-tight">
            <span className="rprt-logo relative inline-block">
              rprt
            </span>
          </h1>
        </div>
        
        {/* Main Heading */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-rprt-dark mb-4 tracking-wide uppercase">
            RPRT SPORTS + TALENT MANAGEMENT
          </h2>
          
          {/* Contact Info */}
          <div className="text-sm md:text-base text-gray-600 space-y-1">
            <p>info@rp-rt.com - 310-806-3672</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;