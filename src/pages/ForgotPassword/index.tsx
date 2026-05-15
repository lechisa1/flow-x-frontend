import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ChevronLeft, Eye, EyeOff, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

type Step = 'EMAIL' | 'OTP' | 'NEW_PASSWORD' | 'SUCCESS';

export default function ForgotPassword() {
  const [step, setStep] = useState<Step>('EMAIL');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [passwords, setPasswords] = useState({ new: '', confirm: '' });
  
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  const handleOtpChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
    setError(''); 
  };

  const validateStep = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      setIsLoading(false);
      if (step === 'EMAIL') {
        setStep('OTP');
      } 
      else if (step === 'OTP') {
        if (otp.join('') === '123456') {
          setStep('NEW_PASSWORD');
        } else {
          setError('Invalid code. Please use the test code shown below.');
        }
      } 
      else if (step === 'NEW_PASSWORD') {
        if (passwords.new.length < 6) {
          setError('Password must be at least 6 characters.');
        } else if (passwords.new !== passwords.confirm) {
          setError('Passwords do not match.');
        } else {
          localStorage.setItem('mockPassword', passwords.new);
          setStep('SUCCESS');
        }
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="mb-10 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-5xl font-bold text-[#1E3A8A]">Flow</span>
          <span className="text-5xl font-bold text-[#F59E0B]">X</span>
        </div>
        <p className="text-[10px] text-slate-400 font-bold capitalize tracking-[0.3em]">Integrated Internal Communication</p>
      </div>

      <div className="bg-white w-full max-w-md rounded-[40px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-12 relative">
        {step !== 'SUCCESS' && (
          <button 
            onClick={() => step === 'EMAIL' ? navigate('/login') : setStep('EMAIL')} 
            className="absolute top-8 left-8 text-slate-400 hover:text-[#1E3A8A] flex items-center gap-1 text-xs font-semibold"
          >
            <ChevronLeft size={16} /> Back
          </button>
        )}

        <div className="flex flex-col items-center">
          <div className={`w-16 h-16 ${step === 'SUCCESS' ? 'bg-green-500' : 'bg-[#1E3A8A]'} rounded-full flex items-center justify-center mb-6 shadow-lg`}>
            {step === 'SUCCESS' ? <CheckCircle2 className="text-white" size={32} /> : <Lock className="text-white" size={28} />}
          </div>

          {error && (
            <div className="w-full mb-6 p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-2 text-[11px] font-medium">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          {step === 'EMAIL' && (
            <form onSubmit={validateStep} className="w-full space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-[#1E3A8A]">Forgot password</h2>
                <p className="text-slate-400 text-[11px] mt-2">Enter email to receive a reset code</p>
              </div>
              <input 
                type="email" 
                placeholder="Enter email address" 
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm outline-none" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
              <button type="submit" className="w-full py-4 bg-gradient-to-r from-[#1E3A8A] to-[#637CB5] text-white font-bold rounded-2xl">
                 {isLoading ? <Loader2 className="animate-spin mx-auto" /> : 'Send Code'}
              </button>
            </form>
          )}

          {step === 'OTP' && (
            <form onSubmit={validateStep} className="w-full">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-[#1E3A8A]">Verify Code</h2>
                <p className="text-slate-400 text-[11px] mt-2">Sent to <span className="font-semibold text-[#1E3A8A]">{email}</span></p>
              </div>
              <div className="flex justify-between gap-2 mb-6">
                {otp.map((digit, idx) => (
                  <input 
                    key={idx} 
                    /* Fix: Use curly braces to ensure the function returns void */
                    ref={(el) => { inputRefs.current[idx] = el; }} 
                    type="text" 
                    maxLength={1} 
                    value={digit} 
                    onChange={(e) => handleOtpChange(idx, e.target.value)} 
                    className="w-12 h-14 text-center bg-slate-50 border border-slate-100 rounded-xl font-bold text-[#1E3A8A] outline-none" 
                  />
                ))}
              </div>
              <button type="submit" className="w-full py-4 bg-[#1E3A8A] text-white font-bold rounded-2xl">
                {isLoading ? <Loader2 className="animate-spin mx-auto" /> : 'Verify Code'}
              </button>
            </form>
          )}

          {step === 'NEW_PASSWORD' && (
            <form onSubmit={validateStep} className="w-full space-y-4">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-[#1E3A8A]">New Password</h2>
              </div>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="New password" 
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm outline-none" 
                  onChange={(e) => setPasswords({...passwords, new: e.target.value})} 
                  required 
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 bottom-4 text-slate-400">
                  {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                </button>
              </div>
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Confirm password" 
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm outline-none" 
                onChange={(e) => setPasswords({...passwords, confirm: e.target.value})} 
                required 
              />
              <button type="submit" className="w-full py-4 bg-[#1E3A8A] text-white font-bold rounded-2xl shadow-lg">
                {isLoading ? <Loader2 className="animate-spin mx-auto" /> : 'Update Password'}
              </button>
            </form>
          )}

          {step === 'SUCCESS' && (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[#1E3A8A]">Successful</h2>
              <p className="text-slate-400 text-[12px] mt-4 mb-8">Your password has been reset successfully.</p>
              <button onClick={() => navigate('/login')} className="w-full py-4 bg-gradient-to-r from-[#1E3A8A] to-[#637CB5] text-white font-bold rounded-2xl">
                Back to Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}