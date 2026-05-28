import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';
import { authService } from '../../api/services/auth.service';

export default function Login() {
  const navigate = useNavigate();

  // State Management
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ email: '', password: '' });

   const handleLogin = async (e: React.FormEvent) => {
     e.preventDefault();

     if (!isAgreed) return;

     setIsLoading(true);
     setError('');

     console.log('Login attempt with:', { email: formData.email, password: formData.password });

     try {
       const response = await authService.login({ email: formData.email, password: formData.password });
       console.log('Login response:', response);
if (response.access_token) {
          localStorage.setItem('token', response.access_token);
          localStorage.setItem('user_id', response.user.user_id);
          const userName = response.user.full_name || response.user.username || response.user.email;
          localStorage.setItem('userName', userName);
          localStorage.setItem('userEmail', response.user.email);
          localStorage.setItem('isAuthenticated', 'true');
          navigate('/dashboard');
        } else {
         throw new Error('Login failed: No access token');
       }
     } catch (err: any) {
       console.error('Login error:', err);
       setError(err.response?.data?.message || err.message || 'Invalid email or password. Please try again.');
       setIsLoading(false);
     }
   };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4 md:p-6 font-sans selection:bg-[#143481] selection:text-white">

      {/* Branding Section */}
      <div className="mb-10 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-2">
            <span className="text-4xl md:text-5xl font-black text-[#143481] force-italic tracking-tighter">
              Flow<span className="text-[#F59E0B]">X</span>
            </span>
          </div>
          <div className="w-full flex items-center gap-2 mt-1">
            <div className="h-[1px] bg-slate-200 flex-1"></div>
            <span className="text-[8px] md:text-[9px] text-slate-400 capitalize tracking-[0.25em] font-bold whitespace-nowrap">
              Integrated Internal Communication
            </span>
            <div className="h-[1px] bg-slate-200 flex-1"></div>
          </div>
        </div>
      </div>

      {/* Login Card */}
      <div className="bg-white w-full max-w-[460px] rounded-[32px] shadow-2xl shadow-slate-200/60 p-8 md:p-12 border border-white animate-in zoom-in-95 duration-500">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-[#143481] mb-2">Welcome Back 👋</h2>
          <p className="text-slate-400 text-sm font-medium">Please enter your details to sign in</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl flex items-center gap-3 text-xs font-semibold animate-shake">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#143481] capitalize tracking-wider ml-1">Email Address</label>
            <input
              type="email"
              placeholder="name@company.com"
              className="w-full p-4 bg-[#F8FAFC] border border-slate-100 rounded-2xl text-sm outline-none focus:border-[#143481] focus:ring-4 focus:ring-[#143481]/5 transition-all placeholder:text-slate-300"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#143481] capitalize tracking-wider ml-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full p-4 bg-[#F8FAFC] border border-slate-100 rounded-2xl text-sm outline-none focus:border-[#143481] focus:ring-4 focus:ring-[#143481]/5 transition-all placeholder:text-slate-300"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#143481] transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between py-1">
            <label className="flex items-center gap-2 text-[11px] text-[#143481] font-bold cursor-pointer group">
              <input
                type="checkbox"
                checked={isAgreed}
                onChange={(e) => setIsAgreed(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-[#143481] focus:ring-[#143481] accent-[#143481]"
              />
              <span className="group-hover:text-slate-600 transition-colors">I agree to terms & conditions</span>
            </label>
            <Link
              to="/forgot-password"
              className="text-[#F59E0B] text-[11px] font-bold hover:text-[#d98b06] transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading || !isAgreed}
            className={`w-full py-4 text-white text-sm font-bold rounded-2xl shadow-xl shadow-[#143481]/10 transition-all active:scale-[0.98] flex items-center justify-center
              ${isAgreed
                ? 'bg-gradient-to-r from-[#143481] to-[#2563EB] hover:shadow-2xl hover:shadow-[#143481]/20'
                : 'bg-slate-200 cursor-not-allowed shadow-none text-slate-400'}`}
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Sign In to Account'}
          </button>
        </form>

        <div className="flex items-center gap-4 my-8">
          <div className="h-[1px] bg-slate-100 flex-1"></div>
          <span className="text-[10px] text-slate-300 font-bold capitalize tracking-[0.2em]">Social Login</span>
          <div className="h-[1px] bg-slate-100 flex-1"></div>
        </div>

        <button className="w-full py-4 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-50 transition-all active:bg-slate-100">
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            className="w-4 h-4"
            alt="Google Logo"
          />
          Continue with Google
        </button>
      </div>

      <p className="mt-8 text-slate-400 text-xs font-medium">
        Don't have an account? <Link to="/register" className="text-[#143481] font-bold hover:underline">Create Account</Link>
      </p>
    </div>
  );
}