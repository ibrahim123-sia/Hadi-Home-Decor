import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import {
  loginUser,
  forgotPassword,
  resetPassword,
} from "../redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { mergeCart } from "../redux/slices/cartSlice";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetStep, setResetStep] = useState(0);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, guestId, loading, error } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);

  const redirect = new URLSearchParams(location.search).get("redirect") || "/";

  useEffect(() => {
    if (user) {
      if (cart?.products.length > 0 && guestId) {
        dispatch(mergeCart({ guestId, user })).then(() => {
          navigate(redirect);
        });
      } else {
        navigate(redirect);
      }
    }
  }, [user, guestId, cart, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      const result = await dispatch(forgotPassword(resetEmail));
      if (forgotPassword.fulfilled.match(result)) {
        setResetStep(2);
        toast.success("OTP has been sent to your email");
      }
    } catch (err) {
      toast.error(err.message || "Failed to send OTP");
    }
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const result = await dispatch(
        resetPassword({
          email: resetEmail,
          otp: resetOtp,
          newPassword,
        })
      );
      if (resetPassword.fulfilled.match(result)) {
        toast.success("Password reset successfully! Please login with your new password.");
        setResetStep(0);
        setEmail(resetEmail);
        setResetEmail("");
        setResetOtp("");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch (err) {
      toast.error(err.message || "Failed to reset password");
    }
  };

  const formWrapper = "w-full max-w-md bg-white p-8 rounded-2xl shadow-luxury border border-gold-500/20";
  const inputClass = "w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gold-500 transition duration-200 shadow-sm text-sm";
  const buttonPrimary = "w-full bg-gold-500 hover:bg-gold-600 text-slate-950 p-3 rounded-xl font-bold uppercase tracking-wider text-xs transition duration-200 shadow-gold-glow";
  const linkBtn = "text-gold-700 hover:text-slate-900 transition text-xs font-semibold";

  return (
    <div className="flex min-h-[750px] bg-[#faf8f5]">
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-12">
        {resetStep === 0 && (
          <form onSubmit={handleLogin} className={formWrapper}>
            <div className="text-center mb-8">
              <span className="text-[10px] tracking-[0.25em] text-gold-600 uppercase font-bold block mb-1">
                Hadi Decor Pakistan
              </span>
              <h2 className="text-3xl font-serif font-bold text-slate-900">Welcome Back</h2>
              <p className="text-xs text-slate-600 mt-1">Please enter your credentials to log in</p>
            </div>
            
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-4 text-xs font-medium border border-red-200">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                  placeholder="name@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end my-4">
              <button
                type="button"
                onClick={() => setResetStep(1)}
                className={linkBtn}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className={buttonPrimary} disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>

            <div className="mt-6 text-center text-xs text-slate-600">
              Don't have an account?{" "}
              <Link 
                to={`/register?redirect=${encodeURIComponent(redirect)}`} 
                className="text-gold-700 hover:text-slate-900 font-bold ml-1"
              >
                Create Account
              </Link>
            </div>
          </form>
        )}

        {resetStep === 1 && (
          <form onSubmit={handleSendOtp} className={formWrapper}>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-serif font-bold text-slate-900">Reset Password</h2>
              <p className="text-xs text-slate-600 mt-1">Enter your registered email to receive an OTP</p>
            </div>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className={inputClass}
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>
            <button type="submit" className={buttonPrimary} disabled={loading}>
              {loading ? "Sending..." : "Send OTP"}
            </button>
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setResetStep(0)}
                className={linkBtn}
              >
                Back to Login
              </button>
            </div>
          </form>
        )}

        {resetStep === 2 && (
          <form onSubmit={handlePasswordReset} className={formWrapper}>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-serif font-bold text-slate-900">Enter OTP & New Password</h2>
              <p className="text-xs text-slate-600 mt-1">Enter the OTP sent to {resetEmail}</p>
            </div>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">OTP Code</label>
                <input
                  type="text"
                  value={resetOtp}
                  onChange={(e) => setResetOtp(e.target.value)}
                  className={inputClass}
                  placeholder="Enter 6-digit OTP"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className={inputClass}
                  placeholder="New Password"
                  required
                  minLength={6}
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={inputClass}
                  placeholder="Confirm New Password"
                  required
                  minLength={6}
                />
              </div>
            </div>
            <button type="submit" className={buttonPrimary} disabled={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}
      </div>

      {/* Right Hero Image Column */}
      <div className="hidden md:block w-1/2 relative overflow-hidden bg-[#0f141d]">
        <img src="/images/hero-login.jpg" alt="Hadi Decor Login" className="h-full w-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f141d] via-[#0f141d]/40 to-transparent"></div>
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400 block mb-2">Royal Pakistani Decor</span>
          <h1 className="text-4xl font-serif font-bold text-white mb-3 leading-tight">Elevate Your Home Interiors</h1>
          <p className="text-sm text-gray-300 font-light max-w-md">Access your Hadi Decor account for order tracking, wishlist items, and exclusive VIP lighting deals.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;