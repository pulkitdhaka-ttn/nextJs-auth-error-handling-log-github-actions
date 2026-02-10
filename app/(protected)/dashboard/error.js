'use client';
import * as Sentry from "@sentry/nextjs";

export default function DashboardError({ error, reset }) {
  Sentry.captureException(error);
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Something went wrong</h2>
        {error?.message && (
          <p className="text-red-600 text-sm mb-6">{error.message}</p>
        )}
        <button
          type="button"
          onClick={() => reset()}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
