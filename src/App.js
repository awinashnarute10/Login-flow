import React, { useState } from 'react';
import './App.css';
import Layout from './components/Layout';
import AccountTypeSelection from './components/AccountTypeSelection';
import OTPVerification from './components/OTPVerification';
import PersonalDetails from './components/PersonalDetails';
import CreatePassword from './components/CreatePassword';
import SuccessModal from './components/SuccessModal';

function App() {
  const [step, setStep] = useState(1);
  const [accountType, setAccountType] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState(null);
  const [otp, setOtp] = useState(null);
  const [personalDetails, setPersonalDetails] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAccountTypeContinue = (type) => {
    setAccountType(type);
    setStep(2);
  };

  const handleOTPBack = () => {
    setStep(1);
  };

  const handleOTPContinue = (verifiedOtp, phone) => {
    setOtp(verifiedOtp);
    setPhoneNumber(phone);
    setStep(3);
  };

  const handlePersonalDetailsBack = () => {
    setStep(2);
  };

  const handlePersonalDetailsContinue = (details) => {
    setPersonalDetails(details);
    setStep(4);
  };

  const handleCreatePasswordBack = () => {
    setStep(3);
  };

  const handleCreatePasswordContinue = ({ password }) => {
    setShowSuccess(true);
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    // Reset flow for demo purposes
    setStep(1);
    setAccountType(null);
    setPhoneNumber(null);
    setOtp(null);
    setPersonalDetails(null);
  };

  return (
    <div className="App relative min-h-screen w-full flex items-center justify-center bg-[#132C4A]">
      <Layout step={step}>
        {step === 1 && <AccountTypeSelection onContinue={handleAccountTypeContinue} />}
        {step === 2 && <OTPVerification onBack={handleOTPBack} onContinue={handleOTPContinue} />}
        {step === 3 && <PersonalDetails onBack={handlePersonalDetailsBack} onContinue={handlePersonalDetailsContinue} />}
        {step === 4 && <CreatePassword onBack={handleCreatePasswordBack} onContinue={handleCreatePasswordContinue} />}
      </Layout>

      {showSuccess && (
        <SuccessModal
          details={{ ...personalDetails, accountType, phoneNumber }}
          onClose={handleCloseSuccess}
        />
      )}
    </div>
  );
}

export default App;
