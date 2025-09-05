import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (isSignUp) {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;
        // If email confirmations are disabled and a session is created, go to profile completion.
        // Otherwise, show the confirm email message.
        const { data: userData, error: userErr } = await supabase.auth.getUser();
        if (!userErr && userData?.user) {
          // Create or ensure a minimal profile exists for this user
          const user = userData.user;
          try {
            await supabase
              .from('profiles')
              .upsert(
                {
                  id: user.id,
                  email: user.email,
                  updated_at: new Date().toISOString(),
                },
                { onConflict: 'id' }
              );
          } catch (e) {
            // Non-blocking: log to console but continue flow
            console.warn('Profile upsert on sign up failed:', e?.message);
          }
          navigate('/login/complete');
        } else {
          setMessage("Sign up successful! Please check your email to confirm your account, then complete your profile.");
        }
      } else {
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;

        // Ensure a minimal profile exists after sign-in as well
        try {
          const user = signInData?.user;
          // Fallback to current user if not in payload (some setups return session only)
          const currentUser = user ? { id: user.id, email: user.email } : (await supabase.auth.getUser()).data?.user;
          if (currentUser?.id) {
            await supabase
              .from('profiles')
              .upsert(
                {
                  id: currentUser.id,
                  email: currentUser.email,
                  updated_at: new Date().toISOString(),
                },
                { onConflict: 'id' }
              );
          }
        } catch (e) {
          console.warn('Profile upsert on sign in failed:', e?.message);
        }

        // Note: persistSession is enabled in the client. To support non-persist sessions
        // based on `keepLoggedIn`, you'd need a custom storage. Keeping it simple for now.
        navigate("/");
      }
    } catch (err) {
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const signInWithProvider = async (provider) => {
    setError("");
    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (oauthError) throw oauthError;
    } catch (err) {
      setError(err?.message || "OAuth sign-in failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-purple-600 to-red-500 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl bg-black/20 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl">
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          {/* Left Side - Login / Signup Form */}
          <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center">
            {/* Logo */}
            <div className="mb-8">
              <div className="w-8 h-8 bg-white rounded transform rotate-12 mb-8">
                <div className="w-full h-full bg-gradient-to-br from-purple-400 to-red-400 rounded flex items-center justify-center">
                  <span className="text-white font-bold text-sm">+</span>
                </div>
              </div>
            </div>

            <div className="max-w-sm">
              <h1 className="text-white text-3xl font-bold mb-2">{isSignUp ? 'Create an account' : 'Welcome back'}</h1>
              <p className="text-white/80 text-sm mb-6">
                {isSignUp ? 'Please enter your details to sign up' : 'Please enter your account details'}
              </p>

              {error && (
                <div className="mb-4 rounded-lg bg-red-500/20 border border-red-400 text-red-100 px-4 py-3 text-sm">
                  {error}
                </div>
              )}
              {message && (
                <div className="mb-4 rounded-lg bg-emerald-500/20 border border-emerald-400 text-emerald-100 px-4 py-3 text-sm">
                  {message}
                </div>
              )}

              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Email Field */}
                <div>
                  <label className="text-white text-sm font-medium block mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="doctor@healthcenter.com"
                    className="w-full px-6 py-4 bg-black/40 border border-white/20 rounded-full text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent"
                    required
                  />
                </div>

                {/* Password Field */}
                <div>
                  <label className="text-white text-sm font-medium block mb-2">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-6 py-4 bg-black/40 border border-white/20 rounded-full text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent"
                    required
                  />
                </div>

                {/* Keep me logged in & Forgot Password */}
                {!isSignUp && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-white/80 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={keepLoggedIn}
                        onChange={(e) => setKeepLoggedIn(e.target.checked)}
                        className="mr-2 w-4 h-4 rounded border-white/20 bg-transparent"
                      />
                      Keep me logged in
                    </label>
                    <button
                      type="button"
                      onClick={() => navigate('/reset')}
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-4 text-black font-semibold rounded-full transition-all duration-200 transform hover:scale-105 ${
                    loading
                      ? 'bg-gray-300 cursor-not-allowed'
                      : 'bg-gradient-to-r from-orange-400 to-pink-400 hover:from-orange-500 hover:to-pink-500'
                  }`}
                >
                  {loading ? 'Please wait…' : isSignUp ? 'Create account' : 'Sign in'}
                </button>
              </form>

              {/* Toggle Sign In / Sign Up */}
              <div className="mt-4 text-center text-white/80 text-sm">
                {isSignUp ? (
                  <span>
                    Already have an account?{' '}
                    <button onClick={() => setIsSignUp(false)} className="underline hover:text-white">Sign in</button>
                  </span>
                ) : (
                  <span>
                    Don&apos;t have an account?{' '}
                    <button onClick={() => setIsSignUp(true)} className="underline hover:text-white">Sign up</button>
                  </span>
                )}
              </div>

              {/* Social Login */}
              <div className="flex justify-center space-x-4 mt-8">
                {/* Google */}
                <button
                  type="button"
                  onClick={() => signInWithProvider('google')}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                  title="Continue with Google"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                </button>
                {/* GitHub */}
                <button
                  type="button"
                  onClick={() => signInWithProvider('github')}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                  title="Continue with GitHub"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Testimonials */}
          <div className="flex-1 bg-black/30 p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-96 h-96 border border-white/20 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white/20 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-white/20 rounded-full"></div>
              </div>
            </div>

            <div className="relative z-10">
              <h2 className="text-white text-3xl font-bold mb-8">
                What our
                <br />
                Patients Said.
              </h2>

              <div className="mb-8">
                <div className="text-6xl text-white/40 mb-4">"</div>
                <p className="text-white/90 text-lg leading-relaxed mb-6">
                  "The telemedicine platform made it so easy to consult with my doctor from home. Quick, convenient, and
                  professional care when I needed it most."
                </p>

                <div className="mb-6">
                  <h3 className="text-white font-semibold text-lg">Sarah Johnson</h3>
                  <p className="text-white/70">Patient since 2023</p>
                </div>

                {/* Navigation Arrows */}
                <div className="flex space-x-3">
                  <button className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Call to Action */}
              <div className="bg-white/95 rounded-2xl p-6 backdrop-blur-sm">
                <h3 className="text-gray-900 font-bold text-xl mb-3">Get quality healthcare from anywhere</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Join thousands of patients who trust our telemedicine platform for convenient, professional healthcare
                  consultations.
                </p>

                {/* Patient Avatars */}
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">SJ</span>
                  </div>
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">MK</span>
                  </div>
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">AL</span>
                  </div>
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">RD</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}