"use client";

import type React from "react";
import { useState } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<"candidate" | "employer">("candidate");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resetFeedback = () => {
    setMessage(null);
    setError(null);
  };

  const switchMode = (nextMode: "signin" | "signup") => {
    setMode(nextMode);
    resetFeedback();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();

    if (!email.trim() || !password.trim()) {
      setError("Please enter both your email and password.");
      return;
    }

    if (mode === "signup") {
      if (!fullName.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      setMessage(
        `Account created for ${fullName} (${role}). You can now sign in!`
      );
      setPassword("");
      setConfirmPassword("");
      return;
    }

    setMessage(`Welcome back! Signed in as ${email}.`);
  };

  return (
    <section id="login-section" className="py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          {/* Left side - Light illustration */}
          <div className="w-full md:w-1/2 bg-[#f4f8ff] p-6 md:p-8 flex items-center justify-center relative min-h-[280px] md:min-h-[460px]">
            <div className="relative w-full h-[260px] md:h-[380px]">
              <Image
                src="/images/homepage/login-light-illustration.jpg"
                alt="Skill assessment dashboard illustration"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Right side - Sign In / Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">
              {/* Mode Toggle Tabs */}
              <div className="flex bg-[#002f6b] rounded-lg p-1 mb-6">
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                    mode === "signin"
                      ? "bg-white text-[#00418d] shadow"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                    mode === "signup"
                      ? "bg-white text-[#00418d] shadow"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-xl font-bold text-white mb-5">
                {mode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create your SkillKwiz Account"}
              </h2>

              {error && (
                <div className="mb-4 rounded-md bg-red-500/20 border border-red-300/60 px-3 py-2 text-sm text-white">
                  {error}
                </div>
              )}

              {message && (
                <div className="mb-4 rounded-md bg-green-500/20 border border-green-300/60 px-3 py-2 text-sm text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-green-300" />
                  <span>{message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <>
                    <div>
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setRole("candidate")}
                        className={`py-2 rounded-md text-sm font-medium border transition-colors ${
                          role === "candidate"
                            ? "bg-[#f6c648] text-[#00418d] border-[#f6c648]"
                            : "bg-transparent text-white border-white/40 hover:border-white"
                        }`}
                      >
                        Candidate
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole("employer")}
                        className={`py-2 rounded-md text-sm font-medium border transition-colors ${
                          role === "employer"
                            ? "bg-[#f6c648] text-[#00418d] border-[#f6c648]"
                            : "bg-transparent text-white border-white/40 hover:border-white"
                        }`}
                      >
                        Employer
                      </button>
                    </div>
                  </>
                )}

                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                {mode === "signup" && (
                  <div>
                    <input
                      type="password"
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                    />
                  </div>
                )}

                {mode === "signin" && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-white cursor-pointer">
                      <input type="checkbox" className="h-4 w-4 mr-2" />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        resetFeedback();
                        setMessage(
                          "Password reset instructions will be sent to your email."
                        );
                      }}
                      className="text-white hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-semibold hover:bg-opacity-90 transition-all shadow-md"
                >
                  {mode === "signin" ? "Sign In" : "Sign Up"}
                </button>

                <p className="text-center text-sm text-white/90 pt-1">
                  {mode === "signin" ? (
                    <>
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signup")}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign Up
                      </button>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signin")}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign In
                      </button>
                    </>
                  )}
                </p>

                <div className="text-center text-white pt-1">
                  <p className="mb-2 text-sm text-white/80">
                    — Or {mode === "signin" ? "Login" : "Continue"} with —
                  </p>
                  <div className="flex justify-center space-x-4">
                    <button
                      type="button"
                      aria-label="Continue with Google"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M21.805 10.023H21V10H12v4h5.651A6.002 6.002 0 0 1 6 12a6 6 0 0 1 6-6c1.529 0 2.921.577 3.98 1.519l2.829-2.829A9.956 9.956 0 0 0 12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10c0-.67-.069-1.325-.195-1.977Z"
                          fill="#FFC107"
                        />
                        <path
                          d="M3.153 7.345l3.285 2.41A5.996 5.996 0 0 1 12 6c1.529 0 2.921.577 3.98 1.519l2.829-2.829A9.956 9.956 0 0 0 12 2a9.994 9.994 0 0 0-8.847 5.345Z"
                          fill="#FF3D00"
                        />
                        <path
                          d="M12 22a9.956 9.956 0 0 0 6.705-2.596l-3.095-2.619A5.955 5.955 0 0 1 12 18a5.994 5.994 0 0 1-5.641-4.01l-3.261 2.512A9.994 9.994 0 0 0 12 22Z"
                          fill="#4CAF50"
                        />
                        <path
                          d="M21.805 10.023H21V10H12v4h5.651a6.02 6.02 0 0 1-2.041 2.785l3.095 2.619C18.486 19.605 22 17 22 12c0-.67-.069-1.325-.195-1.977Z"
                          fill="#1976D2"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Continue with Apple"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                          fill="black"
                        />
                        <path
                          d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692V4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                          fill="black"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
