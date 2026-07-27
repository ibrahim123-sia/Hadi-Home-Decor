import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { registerUser, verifyOtp, resetOtpState } from "../redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { mergeCart } from "../redux/slices/cartSlice";
import { toast } from "react-toastify";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [resendDisabled, setResendDisabled] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, guestId, loading, otpSent, error } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);

  const redirect = new URLSearchParams(location.search).get("redirect") || "/";
  const isCheckoutRedirect = redirect.includes("checkout");

  const formWrapper = "w-full max-w-md bg-white p-8 rounded-2xl shadow-luxury border border-gold-500/20";
  const inputClass = "w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gold-500 transition duration-200 shadow-sm text-sm";
  const buttonPrimary = "w-full bg-gold-500 hover:bg-gold-600 text-slate-950 p-3 rounded-xl font-bold uppercase tracking-wider text-xs transition duration-200 shadow-gold-glow";
  const linkBtn = "text-gold-700 hover:text-slate-900 transition text-xs font-semibold";

  useEffect(() => {
    let timer;
    if (resendDisabled && resendTimer > 0) {
      timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    } else if (resendTimer === 0) {
      setResendDisabled(false);
      setResendTimer(30);
    }
    return () => clearTimeout(timer);
  }, [resendDisabled, resendTimer]);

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
  }, [user, guestId, cart, navigate, redirect]);

  const handleRegister = (e) => {
    e.preventDefault();
    dispatch(registerUser({ name, email, password }));
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    dispatch(verifyOtp({ email, otp }))
      .unwrap()
      .then(() => {
        toast.success("Account verified & created successfully!");
      })
      .catch((err) => {
        toast.error(err || "Verification failed");
      });
  };

  const handleResendOtp = () => {
    setResendDisabled(true);
    dispatch(registerUser({ name, email, password }))
      .unwrap()
      .then(() => {
        toast.success("New verification code sent to your email!");
      })
      .catch((err) => {
        toast.error(err || "Failed to resend code");
        setResendDisabled(false);
      });
  };

  return (
    <div className="flex min-h-[750px] bg-[#faf8f5]">
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-12">
        {!otpSent ? (
          <form onSubmit={handleRegister} className={formWrapper}>
            <div className="text-center mb-8">
              <span className="text-[10px] tracking-[0.25em] text-gold-600 uppercase font-bold block mb-1">
                Hadi Decor Pakistan
              </span>
              <h2 className="text-3xl font-serif font-bold text-slate-900">Create Account</h2>
              <p className="text-xs text-slate-600 mt-1">Join Hadi Decor to track orders & save wishlist items</p>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-4 text-xs font-medium border border-red-200">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                  placeholder="Syed Ibrahim"
                  required
                />
              </div>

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
                  minLength={6}
                />
              </div>
            </div>

            <div className="mt-6">
              <button type="submit" className={buttonPrimary} disabled={loading}>
                {loading ? "Sending OTP..." : "Sign Up"}
              </button>
            </div>

            <div className="mt-6 text-center text-xs text-slate-600">
              Already have an account?{" "}
              <Link 
                to={`/login?redirect=${encodeURIComponent(redirect)}`} 
                className="text-gold-700 hover:text-slate-900 font-bold ml-1"
              >
                Log In
              </Link>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className={formWrapper}>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-serif font-bold text-slate-900">Verify Your Email</h2>
              <p className="text-xs text-slate-600 mt-1">We've sent a 6-digit OTP code to {email}</p>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-4 text-xs font-medium border border-red-200">
                {error}
              </div>
            )}

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Enter Verification Code</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d{0,6}$/.test(value)) {
                      setOtp(value);
                    }
                  }}
                  className={`${inputClass} text-center tracking-[0.5em] font-mono text-lg`}
                  placeholder="000000"
                  maxLength={6}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className={buttonPrimary}
              disabled={loading || otp.length !== 6}
            >
              {loading ? "Verifying..." : "Verify & Complete Signup"}
            </button>

            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={resendDisabled}
                className={`text-xs ${resendDisabled ? "text-gray-400 cursor-not-allowed" : "text-gold-700 hover:text-slate-900 font-bold"}`}
              >
                {resendDisabled ? `Resend code in ${resendTimer}s` : "Resend verification code"}
              </button>
            </div>

            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => dispatch(resetOtpState())}
                className={linkBtn}
              >
                Back to Registration
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Right Hero Image Column */}
      <div className="hidden md:block w-1/2 relative overflow-hidden bg-[#0f141d]">
        <img
          src="/images/hero-register.jpg"
          alt="Hadi Decor Register"
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f141d] via-[#0f141d]/40 to-transparent"></div>
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400 block mb-2">Join The Luxury Club</span>
          <h1 className="text-4xl font-serif font-bold text-white mb-3 leading-tight">Welcome To Hadi Decor</h1>
          <p className="text-sm text-gray-300 font-light max-w-md">Register today to enjoy nationwide delivery across Pakistan, member discounts, and personalized home styling assistance.</p>
        </div>
      </div>
    </div>
  );
};

export default Register;