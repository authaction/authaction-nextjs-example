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
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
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
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-semibold text-gray-600">
              {initials}
            </div>
            <button
              onClick={() => logout()}
              className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10 w-full">
        <h1 className="text-xl font-semibold text-gray-900 mb-6">Raw Claims</h1>
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <pre className="p-6 text-sm font-mono text-gray-800 overflow-x-auto leading-relaxed whitespace-pre">
            {JSON.stringify(claims, null, 2)}
          </pre>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
