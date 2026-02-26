import React from 'react';

const Layout = ({ children, step }) => {
  return (
    <div 
      className="flex bg-[#F6F7F9] font-sans text-slate-900 font-inter overflow-hidden relative mx-auto"
      style={{
        width: '1440px',
        height: '1024px',
        opacity: 1,
        transform: 'rotate(0deg)',
        border: '1px solid #FAEFE6'
      }}
    >
      {/* Background SVG abstract lines */}
      <img
        src="/layoutbg.svg"
        alt="Background abstract lines"
        className="absolute z-0 pointer-events-none"
        style={{
          width: '1439.997314453125px',
          height: '1022.0001220703125px',
          top: '2px',
          left: '0px',
          opacity: 1,
          transform: 'rotate(0deg)',
          border: '1px solid #FAEFE6'
        }}
      />

      {/* Let's get started */}
      <div 
        className="absolute z-10"
        style={{
          width: '176px',
          height: '32px',
          top: '93px',
          left: '80px',
          opacity: 1,
          transform: 'rotate(0deg)'
        }}
      >
        <p 
          className="text-[#132C4A] m-0 whitespace-nowrap" 
          style={{ 
            fontFamily: 'Rubik, sans-serif', 
            fontWeight: 300, 
            fontSize: '24px', 
            lineHeight: '32px', 
            letterSpacing: '0%' 
          }}
        >
          Let's get started
        </p>
      </div>

      {/* Create your account */}
      <div 
        className="absolute z-10"
        style={{
          width: '489px',
          height: '54px',
          top: '141px',
          left: '80px',
          opacity: 1,
          transform: 'rotate(0deg)'
        }}
      >
        <h1 
          className="text-[#132C4A] m-0" 
          style={{ 
            fontFamily: 'Rubik, sans-serif', 
            fontWeight: 700, 
            fontSize: '48px', 
            lineHeight: '54px', 
            letterSpacing: '0%' 
          }}
        >
          Create your account
        </h1>
      </div>

      <div 
        className="absolute z-10"
        style={{
          width: '294px',
          height: '19px',
          top: '219px',
          left: '80px',
          opacity: 1,
          transform: 'rotate(0deg)'
        }}
      >
        <p 
          className="text-[#132C4A] m-0" 
          style={{ 
            fontFamily: 'Rubik, sans-serif', 
            fontWeight: 400, 
            fontSize: '16px', 
            lineHeight: '100%', 
            letterSpacing: '0%' 
          }}
        >
          Follow the steps to create your account
        </p>
      </div>

      {/* Illustration Section */}
      <img 
        src="/person.svg" 
        alt="Login illustration" 
        className="absolute pointer-events-none z-10 hidden lg:block max-w-none"
        style={{
          width: '600px',
          height: '383.54px',
          top: '560.46px',
          left: '80px'
        }}
      />

      {/* Global Progress Bar (shown on steps > 1) */}
      {step > 1 && (
        <div 
          style={{
            position: 'absolute',
            width: '554px',
            height: '5px',
            top: '72px', 
            left: '749px', 
            borderRadius: '12px',
            opacity: 1,
            transform: 'rotate(0deg)',
            backgroundColor: '#F1F5F9', // slate-100 equivalent for the background track
            border: '0.5px solid #E2E8F0',
            zIndex: 30
          }}
        >
          <div 
            style={{
              width: step === 2 ? '80px' : step === 3 ? '250px' : '554px', // example widths based on step progression
              height: '100%',
              backgroundColor: '#0052FF',
              borderRadius: '12px',
              transition: 'width 300ms ease-in-out'
            }}
          />
        </div>
      )}
      
      {/* Right Side Generated Content Section */}
      <div 
        className="absolute z-20"
        style={{
          width: '708px',
          height: '895px',
          top: '81px',
          left: '684px',
          opacity: 1,
          transform: 'rotate(0deg)'
        }}
      >
        <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] w-full h-full p-10 lg:p-14 flex flex-col justify-between ring-1 ring-slate-100">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
