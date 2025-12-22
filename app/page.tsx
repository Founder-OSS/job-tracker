import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500/30">
      
      {/* Navbar */}
      <nav className="border-b border-white/10 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            JobTracker
          </div>
          <div className="flex gap-4 text-sm text-zinc-400">
            <button className="px-3 py-1 bg-white/5 rounded-full border border-white/5 hover:border-white/20 transition cursor-pointer hover:text-zinc-200">
              + Add Job
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Applications", value: "12", color: "border-zinc-800" },
            { label: "Interviews", value: "3", color: "border-indigo-500/50 bg-indigo-500/5" },
            { label: "Offers", value: "1", color: "border-emerald-500/50 bg-emerald-500/5" },
            { label: "Rejections", value: "4", color: "border-red-500/20" },
          ].map((stat) => (
            <div key={stat.label} className={`p-4 rounded-xl border ${stat.color} bg-zinc-900/50`}>
              <div className="text-zinc-500 text-xs uppercase tracking-wider font-semibold">{stat.label}</div>
              <div className="text-3xl font-bold mt-1">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* The Board Area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Column: Applied */}
          <div className="space-y-4">
            <h2 className="text-sm font-medium text-zinc-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-zinc-500"></span> Applied
            </h2>
            {/* Card Mockup */}
            <div className="p-4 rounded-lg bg-zinc-900 border border-white/5 hover:border-indigo-500/50 transition-all cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <div className="font-semibold text-zinc-200 group-hover:text-indigo-300 transition">Frontend Engineer</div>
                <span className="text-xs text-zinc-600">2d ago</span>
              </div>
              <div className="text-sm text-zinc-500">Vercel</div>
              <div className="mt-3 flex gap-2">
                <span className="px-2 py-1 rounded text-[10px] bg-white/5 text-zinc-400 border border-white/5">Remote</span>
                <span className="px-2 py-1 rounded text-[10px] bg-white/5 text-zinc-400 border border-white/5">$120k</span>
              </div>
            </div>
          </div>

          {/* Column: Interviewing */}
          <div className="space-y-4">
            <h2 className="text-sm font-medium text-indigo-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span> Interviewing
            </h2>
             {/* Card Mockup */}
             <div className="p-4 rounded-lg bg-zinc-900 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.1)] cursor-pointer">
              <div className="flex justify-between items-start mb-2">
                <div className="font-semibold text-zinc-100">Full Stack Dev</div>
                <span className="text-xs text-indigo-400">Today</span>
              </div>
              <div className="text-sm text-zinc-500">Netflix</div>
              <div className="mt-3 flex gap-2">
                <span className="px-2 py-1 rounded text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">Technical Round</span>
              </div>
            </div>
          </div>

          {/* Column: Offers */}
          <div className="space-y-4">
             <h2 className="text-sm font-medium text-emerald-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Offers
            </h2>
             {/* Empty State Mockup */}
             <div className="h-24 rounded-lg border border-dashed border-white/10 flex items-center justify-center text-zinc-700 text-sm">
                Drop offers here
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}