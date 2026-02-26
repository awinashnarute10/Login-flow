import React, { useState } from 'react';

const AccountTypeSelection = ({ onContinue }) => {
  const [selectedType, setSelectedType] = useState('Personal');

  return (
    <div className="flex flex-col h-full font-inter w-full">
      {/* Header */}
      <div 
        style={{
          position: 'absolute',
          width: '453px',
          height: '68px',
          top: '44px', // Adjusted for Layout container offset: 125px - 81px
          left: '64px', // Adjusted for Layout container offset: 748px - 684px
          opacity: 1,
          transform: 'rotate(0deg)',
          fontFamily: 'Rubik, sans-serif',
          fontWeight: 400,
          fontSize: '24px',
          lineHeight: '143%',
          letterSpacing: '-0.36px',
          color: '#132C4A'
        }}
      >
        To join us tell us <span style={{ fontWeight: 500 }}>what type of account</span>
        <br/>you are opening
      </div>

      {/* Options */}
      <div 
        className="flex flex-col justify-between"
        style={{
          position: 'absolute',
          width: '516px',
          height: '168px',
          top: '168px', // Adjusted for Layout container offset: 249px - 81px
          left: '64px', // Adjusted for Layout container offset: 748px - 684px
          opacity: 1,
          transform: 'rotate(0deg)'
        }}
      >
        {/* Personal Option */}
        <div 
          onClick={() => setSelectedType('Personal')}
          className={`cursor-pointer rounded-xl transition-all duration-200 ${
            selectedType === 'Personal' 
              ? 'bg-[#FAFDFF]' 
              : 'border-slate-200 hover:border-blue-300 bg-white'
          }`}
          style={{
            position: 'absolute',
            width: '516px',
            height: '76px',
            top: '0px', // Adjusted to parent (249px - 249px = 0)
            left: '0px', // Adjusted to parent (748px - 748px = 0)
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: selectedType === 'Personal' ? '#0054FD' : '#E2E8F0',
            opacity: 1,
            transform: 'rotate(0deg)'
          }}
        >
          <div 
            style={{
              position: 'absolute',
              width: '114px',
              height: '16px',
              top: '30px', // Adjusted to button div (279px - 249px = 30)
              left: '32px', // Adjusted to button div (780px - 748px = 32)
              opacity: 1,
              transform: 'rotate(0deg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
             <img 
               src="/personicon.svg" 
               alt="Personal Icon"
               style={{ 
                 width: '24px', 
                 height: '24px',
                 // The base personicon.svg is already #0054FD.
                 // We apply a filter to turn it grey (#94A3B8 / slate-400 equivalent) if NOT selected.
                 filter: selectedType === 'Personal' 
                    ? 'none' 
                    : 'grayscale(100%) brightness(150%) opacity(60%)'
               }} 
             />
            <span 
              style={{
                width: '68px',
                height: '16px',
                fontFamily: 'Rubik, sans-serif',
                fontWeight: 500,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0px',
                color: selectedType === 'Personal' ? '#0054FD' : '#132C4A',
                opacity: 1
              }}
            >
              Personal
            </span>
          </div>
          {selectedType === 'Personal' && (
            <div 
              className="text-white rounded-full p-1 flex items-center justify-center" 
              style={{ 
                position: 'absolute', 
                right: '32px', 
                top: '50%', 
                transform: 'translateY(-50%)',
                width: '24px',
                height: '24px',
                backgroundColor: '#0054FD'
              }}
            >
              <svg 
                style={{ width: '11.67px', height: '9.33px' }} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>

        {/* Business Option */}
        <div 
          onClick={() => setSelectedType('Business')}
          className={`cursor-pointer rounded-xl transition-all duration-200 ${
            selectedType === 'Business' 
              ? 'bg-[#FAFDFF]' 
              : 'border-slate-200 hover:border-blue-300 bg-white'
          }`}
          style={{
            position: 'absolute',
            width: '516px',
            height: '76px',
            top: '92px', // Adjusted to parent (341px - 249px = 92)
            left: '0px', // Adjusted to parent (748px - 748px = 0)
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: selectedType === 'Business' ? '#0054FD' : '#E2E8F0',
            opacity: 1,
            transform: 'rotate(0deg)'
          }}
        >
          <div 
            style={{
              position: 'absolute',
              width: '116px',
              height: '24px',
              top: '26px', // Adjusted to button div (367px - 341px = 26)
              left: '32px', // Adjusted to button div (780px - 748px = 32)
              opacity: 1,
              transform: 'rotate(0deg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
             <img 
               src="/businessicon.svg" 
               alt="Business Icon"
               style={{ 
                 width: '24px', 
                 height: '24px',
                 // Use CSS filter to turn the icon #0054FD if selected, else default
                 filter: selectedType === 'Business' 
                    ? 'invert(24%) sepia(91%) saturate(3172%) hue-rotate(215deg) brightness(97%) contrast(106%)' 
                    : 'none'
               }} 
             />
            <span 
              style={{
                fontFamily: 'Rubik, sans-serif',
                fontWeight: 500,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0px',
                color: selectedType === 'Business' ? '#0054FD' : '#132C4A',
                opacity: 1
              }}
            >
              Business
            </span>
          </div>
          {selectedType === 'Business' && (
            <div 
              className="text-white rounded-full p-1 flex items-center justify-center" 
              style={{ 
                position: 'absolute', 
                right: '32px', 
                top: '50%', 
                transform: 'translateY(-50%)',
                width: '24px',
                height: '24px',
                backgroundColor: '#0054FD'
              }}
            >
              <svg 
                style={{ width: '11.67px', height: '9.33px' }} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Back Button */}
      <button 
        className="text-[#0052FF] hover:bg-slate-50 transition-colors flex items-center justify-center"
        style={{
          position: 'absolute',
          width: '250px',
          height: '49px',
          top: '790px', // Adjusted to Layout offset: 871px - 81px
          left: '96px', // Adjusted to Layout offset: 780px - 684px
          borderRadius: '38px',
          opacity: 1,
          transform: 'rotate(0deg)',
          borderWidth: '2px', // user explicitly requested 2px border-width
          borderStyle: 'solid',
          borderColor: '#E2E8F0', // keep original slate-200 border roughly equivalent
          backgroundColor: 'white',
          cursor: 'pointer'
        }}
      >
        <span style={{
          width: '34px',
          height: '17px',
          fontFamily: 'Rubik, sans-serif',
          fontWeight: 500,
          fontSize: '14px',
          lineHeight: '100%',
          letterSpacing: '0%',
          opacity: 1
        }}>
          Back
        </span>
      </button>

      {/* Continue Button */}
      <button 
        onClick={() => onContinue && onContinue(selectedType)}
        style={{
          position: 'absolute',
          width: '250px',
          height: '49px',
          top: '790px', // Adjusted for Layout container offset: 871px - 81px
          left: '362px', // Adjusted for Layout container offset: 1046px - 684px
          borderRadius: '38px',
          opacity: 1,
          transform: 'rotate(0deg)',
          backgroundColor: '#0052FF',
          color: 'white',
          border: 'none',
          cursor: 'pointer'
        }}
        className="hover:bg-blue-700 transition-colors shadow-md flex items-center justify-center"
      >
        <span style={{
          width: '63px',
          height: '17px',
          fontFamily: 'Rubik, sans-serif',
          fontWeight: 500,
          fontSize: '14px',
          lineHeight: '100%',
          letterSpacing: '0%',
          opacity: 1
        }}>
          Continue
        </span>
      </button>
    </div>
  );
};

export default AccountTypeSelection;
