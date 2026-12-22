import React, { useEffect, useState } from "react";
import welcomeRoom from "../assets/welcomeroom.jpg";
import Logo from "../components/Logo";
import otterProfile from "../assets/otterprofile.jpg";

const Welcome = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  useEffect(() => {
    setEmail("");
    setPassword("");
  }, [activeTab]);

  const isLogin = activeTab === "login";

  return (
    <main
      className="relative min-h-screen w-full bg-contain bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${welcomeRoom})` }}
    >
      {/* Background overlay */}
      <div className="relative min-h-screen w-full bg-gradient-to-r from-white/60 to-transparent">
        {/* Header */}
        <header className="mx-auto max-w-[1230px] px-5 pt-5">
          <Logo />
        </header>

        {/* Main content */}
        <div className="mx-auto grid min-h-[calc(100vh-100px)] max-w-[1230px] grid-cols-1 items-center gap-10 px-5 py-10 lg:grid-cols-[1.2fr_0.9fr] lg:gap-16">
          {/* Left section */}
          <section className="flex flex-col justify-center gap-5">
            <div>
              <h1 className="font-headline text-display-lg-mobile text-on-background sm:text-display-lg">
                Your little corner of focus.
              </h1>

              <p className="mt-3 font-body text-body-md text-on-surface">
                A peaceful space to organise your thoughts and make progress.
              </p>
            </div>

            {/* Companion message */}
            <div className="max-w-[500px] flex rounded-2xl border border-outline-variant/60 bg-surface/85 p-4 shadow-md backdrop-blur-sm">
              <div className="overflow-hidden flex-1">
                <img src={otterProfile} />
              </div>

              <div className="flex-5">
                <p className="font-title text-label-sm text-on-surface">
                  Ollie • Your Study Companion
                </p>

                <p className="mt-1 font-body text-sm leading-relaxed text-on-surface">
                  "I'll be right here beside you—let's step into your study room
                  whenever you're ready."
                </p>
              </div>
            </div>

            
          </section>

          {/* Right section - Authentication card */}
          <section className="w-full max-w-[400px] justify-self-center lg:justify-self-end">
            <div className="rounded-[28px] border border-outline-variant/60 bg-surface/95 p-6 shadow-lg backdrop-blur-md sm:p-7">
              {/* Tabs */}
              <div className="mb-6 flex rounded-full bg-surface-container-high p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className={`flex-1 rounded-full py-2 text-xs font-bold transition-all duration-200 ${
                    isLogin
                      ? "bg-surface-container-lowest text-on-surface shadow-sm"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Login
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("register")}
                  className={`flex-1 rounded-full py-2 text-xs font-bold transition-all duration-200 ${
                    !isLogin
                      ? "bg-surface-container-lowest text-on-surface shadow-sm"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Create Account
                </button>
              </div>

              {/* Heading */}
              <div className="mb-5">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {isLogin ? "Welcome back" : "Create your account"}
                </h2>

                <p className="mt-1 font-body text-xs text-on-surface-variant">
                  {isLogin
                    ? "Step back into your quiet study room."
                    : "Your little study corner is waiting for you."}
                </p>
              </div>

              {/* Form */}
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block font-label text-xs font-bold text-on-surface"
                  >
                    Email
                  </label>

                  <div className="flex items-center gap-2 rounded-xl border border-outline-variant bg-surface-container-lowest px-3 transition-colors focus-within:border-primary">
                    <span className="text-on-surface-variant">✉</span>

                    <input
                      onChange={(e) => {
                        setEmail(e.target.value);
                      }}
                      value={email}
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      required
                      className="w-full bg-transparent py-2 text-xs text-on-surface outline-none placeholder:text-outline"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-1.5 block font-label text-xs font-bold text-on-surface"
                  >
                    Password
                  </label>

                  <div className="flex items-center gap-2 rounded-xl border border-outline-variant bg-surface-container-lowest px-3 transition-colors focus-within:border-primary">
                    <span className="text-on-surface-variant">♙</span>

                    <input
                      onChange={(e) => {
                        setPassword(e.target.value);
                      }}
                      id="password"
                      value={password}
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      required
                      className="w-full bg-transparent py-2 text-xs text-on-surface outline-none placeholder:text-outline"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-sm text-on-surface-variant"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? "◉" : "◎"}
                    </button>
                  </div>
                </div>

                {/* Remember me and Forgot password */}
                {isLogin && (
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <label className="flex cursor-pointer items-center gap-2 text-xs text-on-surface-variant">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="accent-secondary"
                      />
                      Keep me signed in
                    </label>

                    <button
                      type="button"
                      className="text-xs font-medium text-primary hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 font-label text-xs font-bold text-on-primary shadow-sm transition-all duration-200 hover:bg-primary-container hover:shadow-md active:scale-[0.98]"
                >
                  {isLogin ? "Enter Study Room" : "Create Account"}
                  <span className="text-base">→</span>
                </button>
              </form>
            </div>
          </section>

          {/* Footer */}
            <footer className="w-fit absolute bottom-0  py-4">
              <p className="mx-auto px-5 rounded  bg-white text-left font-headline text-sm italic text-on-surface-variant">
                Quiet focus, one hour at a time.
              </p>
            </footer>
        </div>
      </div>
    </main>
  );
};

export default Welcome;
