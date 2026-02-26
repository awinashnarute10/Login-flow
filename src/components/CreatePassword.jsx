import React, { useState } from 'react';

const CreatePassword = ({ onBack, onContinue }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isPasswordValid = password.length >= 6;
  const isMatch = password === confirmPassword && confirmPassword.length > 0;
  const canContinue = isPasswordValid && isMatch;

  const handleContinue = () => {
    if (canContinue) {
      onContinue({ password });
    }
  };

  return (
    <div className="flex flex-col h-full font-inter w-full relative">
      {/* Header */}
      <div className="mb-8 lg:mb-12">
        <h2 className="text-xl lg:text-2xl text-slate-800 font-bold leading-snug">
          Create Password for your account
        </h2>
      </div>

      {/* Form Area */}
      <div className="flex-1 w-full max-w-lg space-y-6">
        <div>
          <label className="block text-sm font-medium text-[#a1b0cb] mb-2">
            Enter new password
          </label>
          <div className="relative">
            <input 
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
              className="w-full border border-[#a1b0cb] rounded-lg p-4 pr-12 text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white font-medium text-sm"
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-600"
            >
              {showPassword ? (
                <svg className="w-5 h-5 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              ) : (
                <svg className="w-5 h-5 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
          <p className="text-xs text-[#a1b0cb] mt-2 font-medium">Must be atleast 6 characters</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#a1b0cb] mb-2">
            Confirm password
          </label>
          <div className="relative">
            <input 
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              className="w-full border border-[#a1b0cb] rounded-lg p-4 pr-12 text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white font-medium text-sm"
            />
            <button 
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-600"
            >
              {showConfirmPassword ? (
                <svg className="w-5 h-5 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              ) : (
                <svg className="w-5 h-5 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
          <p className="text-xs text-[#a1b0cb] mt-2 font-medium">Both passwords must match</p>
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="mt-20 pt-8 flex gap-4 w-full justify-between items-center max-w-lg mx-auto">
        <button 
          onClick={onBack}
          className="flex-1 py-3 px-6 rounded-full border border-slate-200 text-[#0052FF] font-semibold hover:bg-slate-50 transition-colors text-sm"
        >
          Back
        </button>
        <button 
          onClick={handleContinue}
          disabled={!canContinue}
          className={`flex-1 py-3 px-6 rounded-full font-semibold transition-colors text-sm shadow-md ${
            canContinue
              ? 'bg-[#0052FF] text-white hover:bg-blue-700'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed shadow-none'
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default CreatePassword;
