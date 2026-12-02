import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  Shield,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { useProPass } from '../context/ProPassContext';

export const Navbar: React.FC = () => {
  const { session, notifications, markNotificationRead, markAllNotificationsRead, logout, loginAs } =
    useProPass();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const relevantNotifications = notifications.filter((n) => {
    if (session.role === 'guest') return true;
    if (n.recipientRole === 'all') return true;
    if (session.role === 'professional') {
      return n.recipientRole === 'professional' && (!n.recipientId || n.recipientId === session.professionalId);
    }
    return n.recipientRole === session.role;
  });

  const unreadCount = relevantNotifications.filter((n) => !n.read).length;

  const navLinkClass = (path: string) =>
    `text-sm font-medium transition-colors ${
      location.pathname === path
        ? 'text-[#2864DC] font-semibold'
        : 'text-slate-600 hover:text-[#142B4A]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md no-print">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#142B4A] text-white shadow-sm group-hover:bg-[#1D3E6A] transition-colors">
            <ShieldCheck className="h-5 w-5 text-[#13B8A6]" />
          </div>
          <div className="leading-tight">
            <span className="text-lg font-extrabold tracking-tight text-[#142B4A]">ProPass</span>
            <span className="hidden sm:block text-[10px] font-medium text-slate-500 tracking-wide">
              Skills Verified. Trust Established.
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          <Link to="/" className={navLinkClass('/')}>
            Home
          </Link>
          <Link to="/professionals" className={navLinkClass('/professionals')}>
            Find Professionals
          </Link>
          <a href="/#how-it-works" className="text-sm font-medium text-slate-600 hover:text-[#142B4A]">
            How It Works
          </a>
          <a href="/#for-professionals" className="text-sm font-medium text-slate-600 hover:text-[#142B4A]">
            For Professionals
          </a>
          {session.role === 'professional' && (
            <Link to="/dashboard" className={navLinkClass('/dashboard')}>
              Pro Dashboard
            </Link>
          )}
          {session.role === 'admin' && (
            <Link to="/admin" className={navLinkClass('/admin')}>
              Admin Panel
            </Link>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen((o) => !o)}
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-[#142B4A] transition-colors"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#2864DC] px-1 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl z-50">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2">
                  <div>
                    <h4 className="text-sm font-bold text-[#142B4A]">Notifications</h4>
                    <p className="text-[11px] text-slate-500">Live platform & workflow updates</p>
                  </div>
                  <button
                    onClick={markAllNotificationsRead}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#2864DC] hover:underline"
                  >
                    <CheckCheck className="h-3.5 w-3.5" />
                    Mark all read
                  </button>
                </div>
                <div className="max-h-72 overflow-y-auto space-y-1.5">
                  {relevantNotifications.length === 0 ? (
                    <p className="py-6 text-center text-xs text-slate-500">No notifications yet.</p>
                  ) : (
                    relevantNotifications.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => {
                          markNotificationRead(n.id);
                          setNotifOpen(false);
                          if (n.link) navigate(n.link);
                        }}
                        className={`w-full text-left rounded-xl p-2.5 transition-colors ${
                          n.read ? 'bg-white hover:bg-slate-50' : 'bg-[#EDF3FD]/60 hover:bg-[#EDF3FD]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold text-[#142B4A]">{n.title}</span>
                          <span className="text-[10px] text-slate-400 shrink-0">{n.createdAt}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600 line-clamp-2">{n.message}</p>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Auth / Role Switcher */}
          {session.role === 'guest' ? (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-[#142B4A] hover:bg-slate-100 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-[#2864DC] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#1F52BD] transition-colors"
              >
                Get Started
              </Link>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              {session.role === 'professional' && (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#142B4A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D3E6A]"
                >
                  <LayoutDashboard className="h-3.5 w-3.5 text-[#13B8A6]" />
                  Dashboard
                </Link>
              )}
              {session.role === 'admin' && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#142B4A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D3E6A]"
                >
                  <Shield className="h-3.5 w-3.5 text-[#13B8A6]" />
                  Admin Console
                </Link>
              )}
              {session.role === 'customer' && (
                <Link
                  to="/professionals"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#EDF3FD] px-3 py-1.5 text-xs font-semibold text-[#2864DC]"
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  {session.name.split(' ')[0]}
                </Link>
              )}
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                title="Sign out"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-red-600"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">Sign Out</span>
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2">
            <Link to="/" onClick={() => setMobileOpen(false)} className="py-1.5 text-sm font-medium">
              Home
            </Link>
            <Link
              to="/professionals"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-sm font-medium"
            >
              Find Professionals
            </Link>
            <Link
              to="/dashboard"
              onClick={() => {
                if (session.role !== 'professional') loginAs('professional', 'pro-1');
                setMobileOpen(false);
              }}
              className="py-1.5 text-sm font-medium"
            >
              Professional Dashboard
            </Link>
            <Link
              to="/admin"
              onClick={() => {
                if (session.role !== 'admin') loginAs('admin');
                setMobileOpen(false);
              }}
              className="py-1.5 text-sm font-medium"
            >
              Admin Console
            </Link>
          </div>
          <div className="pt-2 border-t border-slate-100 flex gap-2">
            {session.role === 'guest' ? (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-lg border border-slate-200 py-2 text-center text-sm font-semibold text-[#142B4A]"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-lg bg-[#2864DC] py-2 text-center text-sm font-semibold text-white"
                >
                  Get Started
                </Link>
              </>
            ) : (
              <button
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                  navigate('/');
                }}
                className="w-full rounded-lg border border-red-200 bg-red-50 py-2 text-sm font-semibold text-red-700"
              >
                Sign Out ({session.name})
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
