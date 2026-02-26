import React from 'react';

const SuccessModal = ({ details, onClose }) => {
  if (!details) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 z-[100] flex items-center justify-center p-4 transition-opacity">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 relative flex flex-col items-center animate-in fade-in zoom-in duration-200">
        
        {/* Success Icon */}
        <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-[#0052FF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Headings */}
        <h2 className="text-2xl font-bold text-slate-800 mb-2">You're all set!</h2>
        <p className="text-sm text-slate-500 mb-8 font-medium">Here's a quick summary of your account details</p>

        {/* Summary Card */}
        <div className="w-full bg-slate-50 rounded-xl p-5 space-y-4 mb-8">
          <div className="flex justify-between items-center bg-transparent">
            <span className="text-xs font-medium text-slate-500">Account Type</span>
            <span className="text-sm font-semibold text-slate-800">{details.accountType || 'Personal'}</span>
          </div>
          <div className="flex justify-between items-center bg-transparent">
            <span className="text-xs font-medium text-slate-500">Name</span>
            <span className="text-sm font-semibold text-slate-800">
              {details.firstName} {details.lastName}
            </span>
          </div>
          <div className="flex justify-between items-center bg-transparent">
            <span className="text-xs font-medium text-slate-500">Mobile Number</span>
            <span className="text-sm font-semibold text-slate-800">{details.phoneNumber}</span>
          </div>
        </div>

        {/* Security Badge */}
        <div className="flex items-center gap-2 mb-8 text-green-600">
           <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span className="text-xs font-medium">Your account is secured with bank-grade security</span>
        </div>

        {/* CTA */}
        <button 
          onClick={onClose}
          className="w-full py-3.5 px-6 rounded-full bg-[#0052FF] text-white font-semibold hover:bg-blue-700 transition-colors text-sm shadow-md"
        >
          Go To Dashboard
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
