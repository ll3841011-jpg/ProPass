import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Briefcase, Lock, Mail, Shield, ShieldCheck, UserCheck } from 'lucide-react';
import { useProPass } from '../context/ProPassContext';

export const LoginPage: React.FC = () => {
  const { professionals, loginAs } = useProPass();
  const navigate = useNavigate();

  const [roleTab, setRoleTab] = useState<'professional' | 'customer' | 'admin'>('professional');
  const [email, setEmail] = useState('rajesh.sharma@propass-demo.in');
  const [password, setPassword] = useState('demo1234');
  const [selectedProId, setSelectedProId] = useState(professionals[0]?.id || 'pro-1');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (roleTab === 'professional') {
      const matched =
        professionals.find((p) => p.email.toLowerCase() === email.toLowerCase()) ||
        professionals.find((p) => p.id === selectedProId) ||
        professionals[0];
      loginAs('professional', matched.id);
      navigate('/dashboard');
    } else if (roleTab === 'customer') {
      loginAs('customer', undefined, email.split('@')[0] || 'Ananya Mehta', email);
      navigate('/professionals');
    } else {
      loginAs('admin');
      navigate('/admin');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F5F7FA] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Login Form */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 shadow-card">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#142B4A] text-white">
              <ShieldCheck className="h-5 w-5 text-[#13B8A6]" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[#142B4A]">Sign in to ProPass</h1>
              <p className="text-xs text-slate-500">Simulated authentication for product demo</p>
            </div>
          </div>

          {/* Role Tabs */}
          <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl bg-[#F5F7FA] p-1 border border-slate-200/80">
            {[
              { id: 'professional', label: 'Professional', icon: Briefcase },
              { id: 'customer', label: 'Customer', icon: UserCheck },
              { id: 'admin', label: 'Admin', icon: Shield },
            ].map((t) => {
              const Icon = t.icon;
              const active = roleTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    const nextRole = t.id as 'professional' | 'customer' | 'admin';
                    setRoleTab(nextRole);
                    if (nextRole === 'professional') setEmail('rajesh.sharma@propass-demo.in');
                    if (nextRole === 'customer') setEmail('ananya.mehta@demo-client.in');
                    if (nextRole === 'admin') setEmail('admin@propass.in');
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-white text-[#142B4A] shadow-sm'
                      : 'text-slate-500 hover:text-[#142B4A]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {roleTab === 'professional' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Select Sample Professional Account
                </label>
                <select
                  value={selectedProId}
                  onChange={(e) => {
                    setSelectedProId(e.target.value);
                    const found = professionals.find((p) => p.id === e.target.value);
                    if (found) setEmail(found.email);
                  }}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-[#2864DC] focus:outline-none"
                >
                  {professionals.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.fullName} — {p.profession} ({p.verificationStatus})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm focus:border-[#2864DC] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm focus:border-[#2864DC] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#2864DC] py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1F52BD] transition-colors"
            >
              Sign In as {roleTab.charAt(0).toUpperCase() + roleTab.slice(1)}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500">
            New skilled professional?{' '}
            <Link to="/register" className="font-semibold text-[#2864DC] hover:underline">
              Create your ProPass profile →
            </Link>
          </p>
        </div>

        {/* Right: Quick Role Demo Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <h2 className="text-sm font-bold text-[#142B4A]">Instant Stakeholder Demo Login</h2>
            <p className="mt-1 text-xs text-slate-500">
              Jump directly into any of the three ProPass user experiences in one click.
            </p>

            <div className="mt-4 space-y-3">
              <button
                onClick={() => {
                  loginAs('professional', 'pro-1');
                  navigate('/dashboard');
                }}
                className="w-full text-left rounded-xl border border-slate-200 p-3.5 hover:border-[#2864DC] hover:bg-[#EDF3FD]/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#142B4A]">A. Professional View</span>
                  <span className="text-xs font-semibold text-[#2864DC]">Launch →</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Manage Rajesh Sharma’s profile, certifications, portfolio & incoming requests.
                </p>
              </button>

              <button
                onClick={() => {
                  loginAs('customer');
                  navigate('/professionals');
                }}
                className="w-full text-left rounded-xl border border-slate-200 p-3.5 hover:border-[#13B8A6] hover:bg-[#E9FAF8]/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#142B4A]">B. Customer / Business View</span>
                  <span className="text-xs font-semibold text-[#0B7469]">Launch →</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Search verified trades, compare profiles, save favourites & send service requests.
                </p>
              </button>

              <button
                onClick={() => {
                  loginAs('admin');
                  navigate('/admin');
                }}
                className="w-full text-left rounded-xl border border-slate-200 p-3.5 hover:border-[#142B4A] hover:bg-slate-50 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#142B4A]">C. Admin Verification View</span>
                  <span className="text-xs font-semibold text-[#142B4A]">Launch →</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Approve/reject credentials, update verification levels & moderate reviews.
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
