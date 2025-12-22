"use client";

import React, { useState, useEffect } from 'react';

type Job = {
  id: number;
  company: string;
  role: string;
  status: 'Applied' | 'Interviewing' | 'Offer' | 'Rejected';
  salary: string;
  date: string;
};

const COLUMNS: Job['status'][] = ['Applied', 'Interviewing', 'Offer', 'Rejected'];

const INITIAL_JOBS: Job[] = [
  { id: 1, company: 'Vercel', role: 'Frontend Engineer', status: 'Applied', salary: '$140k', date: '2d ago' },
  { id: 2, company: 'Netflix', role: 'Full Stack Dev', status: 'Interviewing', salary: '$180k', date: 'Today' },
];

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [draggingId, setDraggingId] = useState<number | null>(null);
  
  // Form State
  const [newCompany, setNewCompany] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newStatus, setNewStatus] = useState<Job['status']>('Applied');

  // Load Data
  useEffect(() => {
    const saved = localStorage.getItem('job-tracker-vfinal');
    if (saved) setJobs(JSON.parse(saved));
    setIsLoaded(true);
  }, []);

  // Save Data
  useEffect(() => {
    if (isLoaded) localStorage.setItem('job-tracker-vfinal', JSON.stringify(jobs));
  }, [jobs, isLoaded]);

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault();
    const newJob: Job = {
      id: Date.now(),
      company: newCompany,
      role: newRole,
      status: newStatus,
      salary: 'TBD',
      date: new Date().toLocaleDateString()
    };
    setJobs([...jobs, newJob]);
    setIsModalOpen(false);
    setNewCompany(''); setNewRole('');
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete this job?')) {
      setJobs(jobs.filter(j => j.id !== id));
    }
  };

  // --- DRAG AND DROP LOGIC ---
  const onDragStart = (e: React.DragEvent, id: number) => {
    e.dataTransfer.setData('jobId', id.toString());
    setDraggingId(id);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Necessary to allow dropping
  };

  const onDrop = (e: React.DragEvent, status: Job['status']) => {
    const id = parseInt(e.dataTransfer.getData('jobId'));
    setJobs(jobs.map(job => job.id === id ? { ...job, status } : job));
    setDraggingId(null);
  };

  if (!isLoaded) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">Loading...</div>;

  return (
    <div className="min-h-screen font-sans selection:bg-cyan-500/30 text-slate-100 pb-20">
      
      {/* Navbar */}
      <nav className="border-b border-slate-800/60 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight flex items-center gap-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
            JobTracker
          </div>
          <button onClick={() => setIsModalOpen(true)} className="px-4 py-1.5 bg-cyan-500/10 text-cyan-400 rounded-full border border-cyan-500/20 hover:bg-cyan-500/20 transition text-sm font-medium">
            + New Application
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {COLUMNS.map((status) => (
            <div 
              key={status} 
              className={`space-y-4 min-h-[500px] rounded-2xl p-4 transition-colors ${draggingId ? 'bg-slate-900/20 border-2 border-dashed border-slate-800' : ''}`}
              onDragOver={onDragOver}
              onDrop={(e) => onDrop(e, status)}
            >
              <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                {status} <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">{jobs.filter(j => j.status === status).length}</span>
              </h2>

              {jobs.filter(job => job.status === status).map((job) => (
                <div 
                  key={job.id} 
                  draggable
                  onDragStart={(e) => onDragStart(e, job.id)}
                  className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-cyan-500/30 hover:shadow-lg transition-all cursor-grab active:cursor-grabbing group relative"
                >
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(job.id); }} className="absolute top-2 right-2 text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition px-2">×</button>
                  
                  <div className="flex justify-between items-start mb-3">
                    <div className="font-semibold text-slate-200">{job.role}</div>
                    <span className="text-[10px] text-slate-500 font-mono">{job.date}</span>
                  </div>
                  <div className="text-sm text-slate-400 mb-4">{job.company}</div>
                  <div className="flex gap-2">
                     <span className="px-2 py-1 rounded-md text-[10px] bg-slate-800 text-slate-400 border border-slate-700">{job.salary}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </main>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl p-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4 text-white">Add Job</h2>
            <form onSubmit={handleAddJob} className="space-y-4">
              <input autoFocus value={newCompany} onChange={(e) => setNewCompany(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm focus:border-cyan-500 outline-none" placeholder="Company (e.g. Google)" required />
              <input value={newRole} onChange={(e) => setNewRole(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm focus:border-cyan-500 outline-none" placeholder="Role (e.g. Engineer)" required />
              <div className="flex gap-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-2 bg-slate-800 rounded-lg text-sm hover:bg-slate-700 transition">Cancel</button>
                <button type="submit" className="flex-1 py-2 bg-cyan-500 text-slate-950 font-bold rounded-lg text-sm hover:bg-cyan-400 transition">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}