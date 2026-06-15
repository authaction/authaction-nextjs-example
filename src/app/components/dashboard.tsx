"use client";

import { useAuthAction } from "@authaction/web-sdk/nextjs";

const Dashboard = () => {
  const { user, logout } = useAuthAction();

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "?";

  const { access_token, profile, ...claims } = (user as Record<string, unknown>) ?? {};

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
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
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-semibold text-slate-600">
              {initials}
            </div>
            <button
              onClick={() => logout()}
              className="text-sm text-slate-500 hover:text-slate-900 font-medium transition-colors px-3 py-2"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 px-6 py-10 w-full">
        <div className="bg-white border border-slate-200 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden">
          <h1 className="text-xs font-semibold text-slate-500 uppercase tracking-widest px-6 py-5 border-b border-slate-200 bg-slate-50">
            Raw Claims
          </h1>
          <pre className="p-6 text-sm font-mono text-slate-800 overflow-x-auto leading-relaxed whitespace-pre">
            {JSON.stringify(claims, null, 2)}
          </pre>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
