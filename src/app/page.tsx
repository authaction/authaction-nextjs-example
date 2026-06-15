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
      <main className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-5 h-5 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin" />
      </main>
    );
  }

  const onLogin = () => loginWithRedirect();
  const onSignup = () =>
    loginWithRedirect({ authorizationParams: { screen_hint: "signup" } });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center text-white text-sm font-bold">
              A
            </div>
            <span className="font-semibold text-gray-900">AuthAction</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-amber-700 bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-full">
              Demo App
            </span>
            <button
              onClick={onLogin}
              className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Log in
            </button>
            <button
              onClick={onSignup}
              className="text-sm bg-gray-900 hover:bg-gray-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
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
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 max-w-2xl leading-tight mb-5">
          Authentication made simple
        </h1>
        <p className="text-lg text-gray-500 max-w-md mb-10">
          Secure, fast, and developer-friendly OAuth2 authentication for your
          applications.
        </p>
        <div className="flex gap-3 flex-wrap justify-center">
          <button
            onClick={onSignup}
            className="px-6 py-3 bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            Get started free
          </button>
          <button
            onClick={onLogin}
            className="px-6 py-3 border border-gray-300 hover:border-gray-400 bg-white text-gray-700 text-sm font-semibold rounded-lg transition-colors"
          >
            Log in
          </button>
        </div>
      </main>
    </div>
  );
}
