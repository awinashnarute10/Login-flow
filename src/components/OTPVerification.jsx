import React, { useState, useRef } from 'react';

const COUNTRIES = [
  { code: '+1', flag: '🇺🇸', name: 'United States' },
  { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+81', flag: '🇯🇵', name: 'Japan' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+33', flag: '🇫🇷', name: 'France' },
  { code: '+86', flag: '🇨🇳', name: 'China' },
  { code: '+55', flag: '🇧🇷', name: 'Brazil' },
  { code: '+27', flag: '🇿🇦', name: 'South Africa' },
];

const OTPVerification = ({ onBack, onContinue }) => {
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputRefs = useRef([]);

  const handleSendOTP = () => {
    if (phoneNumber.trim().length > 5) {
      console.log(`Mock: Sending OTP to ${selectedCountry.code} ${phoneNumber}`);
      setOtpSent(true);
    }
  };

  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // auto-focus next
    if (value !== '' && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    // auto-focus prev on backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleMainAction = () => {
    if (!otpSent) {
      handleSendOTP();
    } else {
      const finalOtp = otp.join('');
      if (finalOtp.length === 4) {
        onContinue(finalOtp, `${selectedCountry.code} ${phoneNumber}`);
      }
    }
  };

  const handleBackAction = () => {
    if (otpSent) {
      setOtpSent(false);
      setOtp(['', '', '', '']);
    } else {
      onBack();
    }
  };

  return (
    <div className="flex flex-col h-full font-inter w-full relative">
      {/* Header */}
      <div className="mb-8 lg:mb-12">
        <h2 className="text-xl lg:text-2xl text-slate-800 font-bold leading-snug">
          {otpSent ? 'Enter Verification Code' : 'OTP Verification'}
        </h2>
        {otpSent && (
          <p className="text-[13px] text-slate-400 mt-3 font-medium">
            An OTP has been sent to your mobile number
          </p>
        )}
      </div>

      {/* Form Area */}
      <div className="flex-1 w-full max-w-lg">
        {!otpSent ? (
          <>
            <label className="block text-sm font-medium text-slate-400 mb-2">
              Mobile Number<span className="text-orange-500">*</span>
            </label>
            
            <div className="flex gap-4">
              {/* Country Code Static Banner */}
              <div 
                className="w-[100px] border border-[#a1b0cb] rounded-lg p-3 flex items-center justify-center bg-white"
              >
                <div className="flex items-center gap-1.5 text-slate-600">
                  <span className="text-lg leading-none pt-0.5">{selectedCountry.flag}</span>
                  <span className="text-sm font-medium">{selectedCountry.code}</span>
                </div>
              </div>

              {/* Number Input */}
              <div className="flex-1">
                <input 
                  type="text" 
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="8343989239"
                  className="w-full border border-[#a1b0cb] rounded-lg p-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white font-medium text-sm"
                />
              </div>
            </div>
          </>
        ) : (
          <div className="w-fit">
            <div className="flex gap-4 sm:gap-6">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  className="w-14 h-16 sm:w-16 sm:h-20 border border-[#a1b0cb] rounded-xl text-center text-2xl font-medium text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors bg-white shadow-sm"
                />
              ))}
            </div>
            
            <div className="mt-5 text-right text-xs text-slate-500 font-medium">
              Did not receive OTP? <button onClick={handleSendOTP} className="text-[#0052FF] font-bold hover:underline">Resend OTP</button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Buttons */}
      <div className="mt-20 pt-8 flex gap-4 w-full justify-between items-center max-w-lg mx-auto">
        <button 
          onClick={handleBackAction}
          className="flex-1 py-3 px-6 rounded-full border border-slate-200 text-[#0052FF] font-semibold hover:bg-slate-50 transition-colors text-sm"
        >
          Back
        </button>
        <button 
          onClick={handleMainAction}
          disabled={otpSent && otp.join('').length < 4 || !otpSent && phoneNumber.length < 6}
          className={`flex-1 py-3 px-6 rounded-full font-semibold transition-colors text-sm shadow-md ${
            (otpSent && otp.join('').length === 4) || (!otpSent && phoneNumber.length >= 6)
              ? 'bg-[#0052FF] text-white hover:bg-blue-700'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed shadow-none'
          }`}
        >
          {otpSent ? 'Continue' : 'Send Code'}
        </button>
      </div>
    </div>
  );
};

export default OTPVerification;
