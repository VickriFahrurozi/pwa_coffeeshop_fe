"use client";

import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("Sign-in is not connected to an authentication service yet.");
  };

  return (
    <main className="flex min-h-dvh items-center justify-center bg-main px-5 py-10 text-secondary"> {/*The Main container have minimum 100% dvh (dynamic viewport height,so its minimum full screen) and its children have centered item both vertical and horizontal*/}
      {/*Main Children div will have 100% of the parent width as its width with maximum w-md (448px) */}
      <div className="w-full max-w-md"> 
        <div className="mb-7 text-center">
          <div
            aria-hidden="true"
            // mx Auto means margin x/horizontal auto (produce centered items based on margin left and right)
            // the logo have exact width and height of 14 units/3.5 rem , rounded means border radius with size 2xl (16px)
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-custombrown text-2xl shadow-lg shadow-custombrown/20"
          >
            ☕
          </div>
          {/* Tracing means letter spacing between character so it becomes C  O  F   F  E   E instead of Coffee */}
          <p className="mt-4 text-xs font-bold tracking-[0.2em] text-custombrown">
            COFFEE SHOP
          </p>
        </div>

        <section className="rounded-3xl border border-[#eee6df] bg-white p-6 shadow-[0_20px_60px_-32px_rgba(53,39,31,0.28)] sm:p-9">
          <div className="mb-7">
          {/* Tracking Tight is the opposite of tracking-[0.2em]*/}
            <h1 className="font-heading text-3xl font-semibold tracking-tight">
              Welcome back
            </h1>
            {/* leading for define line height */}
            <p className="mt-2 text-sm leading-6 text-[#81766e]">
              Sign in with your username and password to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/*Display Block take the full available width of the parent , so it stack vertically though */}
            <label className="block text-sm font-medium">
              Username
              <input
                required
                maxLength={40}
                pattern="[^\s]+"
                title="Username cannot contain spaces."
                autoComplete="username"
                value={username}
                onChange={(event) => {
                  setUsername(event.currentTarget.value.replace(/\s/g, ""));
                  setMessage("");
                }}
                placeholder="Enter your username"
                className="mt-1.5 h-12 w-full rounded-xl border border-[#e8e0d9] bg-white px-3.5 text-sm outline-none transition placeholder:text-[#aaa099] focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
              />
            </label>

            <label className="block text-sm font-medium">
              Password
              <span className="relative mt-1.5 block">
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.currentTarget.value);
                    setMessage("");
                  }}
                  placeholder="Enter your password"
                  className="h-12 w-full rounded-xl border border-[#e8e0d9] bg-white px-3.5 pr-12 text-sm outline-none transition placeholder:text-[#aaa099] focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  // inset set top and bottom to 0
                  className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-xl text-[#81766e] hover:text-secondary focus-visible:outline-2 focus-visible:outline-custombrown"
                >
                  {showPassword ? (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-5 w-5"
                    >
                      <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8" />
                      <path d="M9.9 5.2A10.7 10.7 0 0112 5c5.5 0 9 7 9 7a14.8 14.8 0 01-3.1 3.8M6.2 6.2C3.9 7.7 2 12 2 12s3.5 7 10 7a10.5 10.5 0 004.1-.8" />
                    </svg>
                  ) : (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-5 w-5"
                    >
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </span>
            </label>

            {message && (
              <p
                role="status"
                className="rounded-xl bg-[#fbf3eb] px-3.5 py-3 text-sm leading-5 text-[#8b5e32]"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="h-12 w-full rounded-xl bg-custombrown text-sm font-semibold text-white shadow-sm transition hover:bg-[#8f5b36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-custombrown"
            >
              Sign in
            </button>
          </form>

          <p className="mt-6 border-t border-[#f1ece7] pt-5 text-center text-xs leading-5 text-[#968b82]">
            Your account access is managed by your coffee shop owner.
          </p>
        </section>
      </div>
    </main>
  );
}