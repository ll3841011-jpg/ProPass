import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useProPass } from '../context/ProPassContext';

export const Footer: React.FC = () => {
  const { loginAs, resetDemoData } = useProPass();
  const navigate = useNavigate();

  return (
    <footer className="border-t border-slate-200 bg-[#142B4A] text-slate-300 no-print">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                <ShieldCheck className="h-5 w-5 text-[#13B8A6]" />
              </div>
              <span className="text-lg font-bold text-white">ProPass</span>
            </div>
            <p className="text-xs font-medium text-[#13B8A6]">Skills Verified. Trust Established.</p>
            <p className="text-xs leading-relaxed text-slate-400">
              A digital professional identity and verification platform empowering skilled tradespeople
              and helping customers hire with confidence.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/professionals" className="hover:text-white transition-colors">
                  Find Professionals
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition-colors">
                  Create Your ProPass
                </Link>
              </li>
              <li>
                <Link to="/p/rajesh-sharma-electrician" className="hover:text-white transition-colors">
                  Sample Public Profile
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Login / Role Switcher
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Quick Demo Access
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => {
                    loginAs('professional', 'pro-1');
                    navigate('/dashboard');
                  }}
                  className="hover:text-white transition-colors text-left"
                >
                  Open Professional Dashboard
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    loginAs('customer');
                    navigate('/professionals');
                  }}
                  className="hover:text-white transition-colors text-left"
                >
                  Open Customer Discovery
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    loginAs('admin');
                    navigate('/admin');
                  }}
                  className="hover:text-white transition-colors text-left"
                >
                  Open Admin Verification Panel
                </button>
              </li>
              <li>
                <button
                  onClick={resetDemoData}
                  className="text-xs text-slate-400 hover:text-amber-300 transition-colors"
                >
                  Reset Prototype Demo Data
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Prototype Notice
            </h4>
            <p className="text-xs leading-relaxed text-slate-400">
              This interactive prototype uses simulated local storage and demonstration data. All
              verification badges, certificates, and customer reviews shown in sample profiles are
              for product demonstration only.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span>© 2026 ProPass Technologies. Interactive Product Prototype.</span>
          <span>Unique Identity URL: propass.in/p/[username]</span>
        </div>
      </div>
    </footer>
  );
};
