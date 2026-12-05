import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ShieldCheck, KeyRound, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useAdmin, ADMIN_PASSWORD, ADMIN_SECRET_CODE, ADMIN_PIN } from '../contexts/AdminContext';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { isAdminAuthenticated, adminLogin } = useAdmin();

  // Step 1 = password + secret code, Step 2 = 4-digit PIN
  const [step, setStep] = useState<1 | 2>(1);
  const [password, setPassword] = useState('');
  const [secretCode, setSecretCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  // Already signed in as admin - go straight to the dashboard
  if (isAdminAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || !secretCode) {
      setError('Please enter both the password and the secret code.');
      return;
    }
    if (password !== ADMIN_PASSWORD) {
      setError('Incorrect password.');
      return;
    }
    if (secretCode !== ADMIN_SECRET_CODE) {
      setError('Incorrect secret code.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handlePinChange = (value: string) => {
    // Only digits, max 4
    const digits = value.replace(/\D/g, '').slice(0, 4);
    setPin(digits);
    if (error) setError('');
  };

  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length < 4) {
      setError('Please enter the full 4-digit PIN.');
      return;
    }
    if (pin !== ADMIN_PIN) {
      setError('Incorrect PIN. Please try again.');
      setPin('');
      return;
    }
    // Full admin session granted (separate from any customer session)
    adminLogin();
    navigate('/admin');
  };

  const backToStep1 = () => {
    setStep(1);
    setPin('');
    setError('');
  };

  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-900 min-h-[80vh] flex items-center">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto"
        >
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl p-8">
            {/* Icon */}
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              {step === 1 ? (
                <ShieldCheck className="w-10 h-10 text-white" />
              ) : (
                <KeyRound className="w-10 h-10 text-white" />
              )}
            </div>

            <h1 className="text-3xl font-bold text-white text-center mb-2">
              Admin Login
            </h1>
            <p className="text-emerald-200/80 text-center mb-8 text-sm">
              {step === 1
                ? 'Enter your admin password and secret code'
                : 'Enter your 4-digit PIN to continue'}
            </p>

            {/* Step indicator */}
            <div className="flex items-center justify-center gap-2 mb-8">
              <div className={`h-2 rounded-full transition-all duration-300 ${step === 1 ? 'w-8 bg-emerald-400' : 'w-2 bg-emerald-400/60'}`} />
              <div className={`h-2 rounded-full transition-all duration-300 ${step === 2 ? 'w-8 bg-emerald-400' : 'w-2 bg-white/20'}`} />
            </div>

            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.form
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleStep1}
                  className="space-y-5"
                >
                  {/* Password */}
                  <div>
                    <label className="block text-emerald-100 text-sm font-medium mb-2">
                      Admin Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setError(''); }}
                        placeholder="Enter admin password"
                        className="w-full px-4 py-3 pr-12 bg-white/10 border border-white/25 rounded-xl text-white placeholder-emerald-200/50 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-200/70 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Secret code */}
                  <div>
                    <label className="block text-emerald-100 text-sm font-medium mb-2">
                      Secret Code
                    </label>
                    <input
                      type="password"
                      value={secretCode}
                      onChange={(e) => { setSecretCode(e.target.value); setError(''); }}
                      placeholder="Enter secret code"
                      className="w-full px-4 py-3 bg-white/10 border border-white/25 rounded-xl text-white placeholder-emerald-200/50 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 transition-all"
                    />
                  </div>

                  {error && (
                    <p className="text-rose-300 text-sm bg-rose-500/15 border border-rose-400/30 rounded-lg px-4 py-2">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg hover:shadow-emerald-500/30"
                  >
                    Continue to PIN
                  </button>
                </motion.form>
              ) : (
                <motion.form
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleStep2}
                  className="space-y-6"
                >
                  {/* PIN dots preview */}
                  <div className="flex items-center justify-center gap-3">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                          pin.length > i
                            ? 'bg-emerald-400 border-emerald-400 scale-110'
                            : 'bg-transparent border-white/30'
                        }`}
                      />
                    ))}
                  </div>

                  <input
                    type="password"
                    inputMode="numeric"
                    autoComplete="off"
                    value={pin}
                    onChange={(e) => handlePinChange(e.target.value)}
                    placeholder="• • • •"
                    autoFocus
                    className="w-full px-4 py-3 bg-white/10 border border-white/25 rounded-xl text-white text-center text-2xl tracking-[0.6em] placeholder-white/30 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 transition-all"
                  />

                  {error && (
                    <p className="text-rose-300 text-sm bg-rose-500/15 border border-rose-400/30 rounded-lg px-4 py-2 text-center">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg hover:shadow-emerald-500/30"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      Unlock Dashboard
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={backToStep1}
                    className="w-full py-2 text-emerald-200/80 hover:text-white text-sm inline-flex items-center justify-center gap-1 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <p className="text-center text-emerald-200/50 text-xs mt-6">
            Admin access only. All sign-ins are recorded.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
