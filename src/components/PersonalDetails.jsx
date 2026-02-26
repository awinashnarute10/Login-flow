import React, { useState } from 'react';

const PersonalDetails = ({ onBack, onContinue }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const handleContinue = () => {
    if (firstName.trim() && lastName.trim()) {
      onContinue({ firstName, lastName });
    }
  };

  return (
    <div className="flex flex-col h-full font-inter w-full relative">
      {/* Header */}
      <div className="mb-8 lg:mb-12">
        <h2 className="text-xl lg:text-2xl text-slate-800 font-bold leading-snug">
          What is your name?
        </h2>
      </div>

      {/* Form Area */}
      <div className="flex-1 w-full max-w-lg space-y-6">
        <div>
          <label className="block text-sm font-medium text-[#a1b0cb] mb-2">
            First Name
          </label>
          <input 
            type="text" 
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Oliver"
            className="w-full border border-[#a1b0cb] rounded-lg p-4 text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white font-medium text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#a1b0cb] mb-2">
            Last Name
          </label>
          <input 
            type="text" 
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last Name"
            className="w-full border border-[#a1b0cb] rounded-lg p-4 text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white font-medium text-sm"
          />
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
          disabled={!firstName.trim() || !lastName.trim()}
          className={`flex-1 py-3 px-6 rounded-full font-semibold transition-colors text-sm shadow-md ${
            firstName.trim() && lastName.trim()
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

export default PersonalDetails;
