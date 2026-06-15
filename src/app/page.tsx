"use client";

import { useAuthAction } from "@authaction/web-sdk/nextjs";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuthAction();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || isAuthenticated) {
    return (
      <main className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="w-5 h-5 border-2 border-slate-300 border-t-indigo-500 rounded-full animate-spin" />
      </main>
    );
  }

  const onLogin = () => loginWithRedirect();
  const onSignup = () =>
    loginWithRedirect({ authorizationParams: { screen_hint: "signup" } });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="24" height="24" rx="6" fill="#6366f1"/>
              <path d="M7 17L12 7L17 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 13H15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span className="text-base font-bold text-slate-900 tracking-tight">AuthAction</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-amber-700 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-full">
              Demo App
            </span>
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
              Next.js
            </span>
            <button
              onClick={onLogin}
              className="text-sm text-slate-500 hover:text-slate-900 font-medium transition-colors px-3 py-2"
            >
              Log in
            </button>
            <button
              onClick={onSignup}
              className="text-sm bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Sign up
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 mb-4">
          Identity &amp; Access Management
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 max-w-2xl leading-tight mb-5">
          Authentication made simple
        </h1>
        <p className="text-lg text-slate-500 max-w-md mb-10">
          Secure, fast, and developer-friendly OAuth2 authentication for your
          applications.
        </p>
        <div className="flex gap-3 flex-wrap justify-center">
          <button
            onClick={onSignup}
            className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            Get started free
          </button>
          <button
            onClick={onLogin}
            className="px-6 py-3 border border-slate-200 hover:border-slate-300 bg-white text-slate-700 text-sm font-semibold rounded-lg transition-colors"
          >
            Log in
          </button>
        </div>
      </main>
    </div>
  );
}
