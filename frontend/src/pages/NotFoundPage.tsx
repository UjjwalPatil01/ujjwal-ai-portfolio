import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Page Not Found — Ujjwal Pradip Patil | ujjwal.ai';
  }, []);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-24 text-center">
      <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-500/25 mb-4">
        404 // Route Not Found
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">Page Not Found</h1>
      <p className="text-slate-400 max-w-md mx-auto mb-8">
        The page you requested does not exist. Return to the main portfolio to explore projects,
        skills, and contact details.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Portfolio
      </Link>
    </main>
  );
};
