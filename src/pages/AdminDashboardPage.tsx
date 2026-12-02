import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileCheck2,
  Flag,
  Shield,
  ShieldCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useProPass } from '../context/ProPassContext';
import { PLATFORM_ACTIVITY_SERIES } from '../data/mockData';
import { VerificationBadge } from '../components/VerificationBadge';
import { ProfessionalProfile } from '../types/propass';

export const AdminDashboardPage: React.FC = () => {
  const {
    professionals,
    customers,
    requests,
    reviews,
    reportedProfiles,
    verifyProfessional,
    reviewCertification,
    toggleProfessionalSuspension,
    toggleCustomerSuspension,
    moderateReview,
    resolveReportedProfile,
  } = useProPass();

  const location = useLocation();
  const navigate = useNavigate();

  const initialTab = location.pathname.includes('/admin/verifications')
    ? 'verifications'
    : 'overview';
  const [tab, setTab] = useState<'overview' | 'verifications' | 'users' | 'moderation'>(initialTab);

  React.useEffect(() => {
    if (location.pathname.includes('/admin/verifications')) {
      setTab('verifications');
    }
  }, [location.pathname]);

  const [selectedPro, setSelectedPro] = useState<ProfessionalProfile | null>(null);
  const [adminNote, setAdminNote] = useState('');
  const [previewDoc, setPreviewDoc] = useState<{ title: string; url: string } | null>(null);

  const verifiedCount = professionals.filter((p) => p.verificationStatus === 'verified').length;
  const pendingCount = professionals.filter(
    (p) => p.verificationStatus === 'pending' || p.verificationStatus === 'in_review'
  ).length;
  const flaggedReviews = reviews.filter((r) => r.reported || r.status === 'hidden');
  const openProfileReports = reportedProfiles.filter((r) => r.status === 'open');

  return (
    <div className="min-h-screen bg-[#F5F7FA] py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Admin Header */}
        <div className="rounded-2xl border border-slate-200 bg-[#142B4A] p-6 text-white shadow-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <Shield className="h-6 w-6 text-[#13B8A6]" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold">
                  ProPass Admin & Verification Console
                </h1>
                <p className="text-xs text-slate-300">
                  Simulated Trust & Safety Operations • Credential Review & Moderation
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'overview', label: 'Analytics Overview', path: '/admin' },
                {
                  id: 'verifications',
                  label: `Verifications (${pendingCount} Pending)`,
                  path: '/admin/verifications',
                },
                { id: 'users', label: 'User Management', path: '/admin' },
                {
                  id: 'moderation',
                  label: `Moderation (${flaggedReviews.length + openProfileReports.length})`,
                  path: '/admin',
                },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTab(t.id as typeof tab);
                    if (t.path !== location.pathname) navigate(t.path);
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    tab === t.id
                      ? 'bg-[#13B8A6] text-[#091526]'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
            <span className="text-xs text-slate-500">Total Professionals</span>
            <p className="mt-1.5 text-2xl font-extrabold text-[#142B4A]">{professionals.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
            <span className="text-xs text-slate-500">Verified Pros (Demo)</span>
            <p className="mt-1.5 text-2xl font-extrabold text-[#13B8A6]">{verifiedCount}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
            <span className="text-xs text-slate-500">Pending Applications</span>
            <p className="mt-1.5 text-2xl font-extrabold text-amber-600">{pendingCount}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
            <span className="text-xs text-slate-500">Total Customers</span>
            <p className="mt-1.5 text-2xl font-extrabold text-[#142B4A]">{customers.length}</p>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
            <span className="text-xs text-slate-500">Service Requests</span>
            <p className="mt-1.5 text-2xl font-extrabold text-[#2864DC]">{requests.length}</p>
          </div>
        </div>

        {/* OVERVIEW TAB */}
        {tab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-bold text-[#142B4A] flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-[#2864DC]" />
                    Platform Activity (Simulated 6-Month Growth)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Monthly new profiles, verified credentials, and customer service requests
                  </p>
                </div>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={PLATFORM_ACTIVITY_SERIES}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="profiles" name="New Profiles" fill="#142B4A" radius={[4, 4, 0, 0]} />
                    <Bar
                      dataKey="verifications"
                      name="Verifications Approved"
                      fill="#13B8A6"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="requests"
                      name="Service Requests"
                      fill="#2864DC"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
              <h2 className="text-base font-bold text-[#142B4A] flex items-center gap-2">
                <Activity className="h-4 w-4 text-[#13B8A6]" />
                Priority Action Queue
              </h2>
              <div className="space-y-3">
                {professionals
                  .filter((p) => p.verificationStatus !== 'verified')
                  .slice(0, 4)
                  .map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-3 flex items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#142B4A]">{p.fullName}</p>
                        <p className="text-[11px] text-slate-500">
                          {p.profession} • Level {p.verificationLevel}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedPro(p);
                          setTab('verifications');
                        }}
                        className="rounded-lg bg-[#2864DC] px-2.5 py-1 text-[11px] font-semibold text-white"
                      >
                        Review
                      </button>
                    </div>
                  ))}
                {pendingCount === 0 && (
                  <p className="text-xs text-slate-500">All applications have been reviewed.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* VERIFICATIONS TAB */}
        {tab === 'verifications' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-3">
              <h2 className="text-base font-bold text-[#142B4A] flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-[#2864DC]" />
                Verification Applications ({professionals.length})
              </h2>
              <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
                {professionals.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSelectedPro(p);
                      setAdminNote(p.verificationNote || '');
                    }}
                    className={`w-full text-left rounded-xl border p-3.5 transition-all flex items-center justify-between gap-3 ${
                      selectedPro?.id === p.id
                        ? 'border-[#2864DC] bg-[#EDF3FD]/50'
                        : 'border-slate-200 hover:bg-[#F5F7FA]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={p.avatar}
                        alt={p.fullName}
                        className="h-10 w-10 rounded-xl border border-slate-200 object-cover"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#142B4A]">{p.fullName}</p>
                        <p className="text-xs text-slate-500">
                          {p.profession} • {p.city} • {p.certifications.length} Cert(s)
                        </p>
                      </div>
                    </div>
                    <VerificationBadge status={p.verificationStatus} level={p.verificationLevel} compact />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              {selectedPro ? (
                (() => {
                  const current =
                    professionals.find((p) => p.id === selectedPro.id) || selectedPro;
                  return (
                    <div className="space-y-5">
                      <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={current.avatar}
                            alt={current.fullName}
                            className="h-14 w-14 rounded-2xl border border-slate-200"
                          />
                          <div>
                            <h3 className="text-lg font-bold text-[#142B4A]">{current.fullName}</h3>
                            <p className="text-xs text-slate-500">
                              {current.profession} • {current.yearsExperience} yrs • {current.city}
                            </p>
                          </div>
                        </div>
                        <Link
                          to={`/p/${current.username}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2864DC] hover:underline"
                        >
                          Public ID <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      {/* Submitted Certifications */}
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Uploaded Certifications ({current.certifications.length})
                        </h4>
                        {current.certifications.length === 0 ? (
                          <p className="text-xs text-slate-500">No certificates uploaded yet.</p>
                        ) : (
                          current.certifications.map((cert) => (
                            <div
                              key={cert.id}
                              className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-3.5 space-y-2.5"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-start gap-2.5">
                                  <FileCheck2 className="h-4 w-4 text-[#2864DC] mt-0.5" />
                                  <div>
                                    <p className="text-xs font-bold text-[#142B4A]">{cert.name}</p>
                                    <p className="text-[11px] text-slate-500">
                                      {cert.issuingAuthority} • {cert.documentName}
                                    </p>
                                  </div>
                                </div>
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                    cert.status === 'verified'
                                      ? 'bg-[#E9FAF8] text-[#0B7469]'
                                      : cert.status === 'rejected'
                                      ? 'bg-red-50 text-red-700'
                                      : 'bg-amber-50 text-amber-700'
                                  }`}
                                >
                                  {cert.status}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {cert.documentPreviewUrl && (
                                  <button
                                    onClick={() =>
                                      setPreviewDoc({
                                        title: cert.name,
                                        url: cert.documentPreviewUrl!,
                                      })
                                    }
                                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#142B4A]"
                                  >
                                    Inspect Document
                                  </button>
                                )}
                                <button
                                  onClick={() => reviewCertification(current.id, cert.id, 'verified')}
                                  className="rounded-lg bg-[#13B8A6] px-2.5 py-1 text-[11px] font-semibold text-white"
                                >
                                  Approve Cert
                                </button>
                                <button
                                  onClick={() =>
                                    reviewCertification(
                                      current.id,
                                      cert.id,
                                      'rejected',
                                      'Document scan unclear — please re-upload.'
                                    )
                                  }
                                  className="rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-semibold text-white"
                                >
                                  Reject Cert
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>

                      {/* Admin Decision Controls */}
                      <div className="space-y-3 border-t border-slate-100 pt-4">
                        <label className="block text-xs font-bold text-[#142B4A]">
                          Verification Review Note / Rejection Reason
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Add verification note or reason for rejection..."
                          value={adminNote}
                          onChange={(e) => setAdminNote(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 p-2.5 text-xs focus:border-[#2864DC] focus:outline-none"
                        />

                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() =>
                              verifyProfessional(
                                current.id,
                                'in_review',
                                3,
                                adminNote || 'Simulated Admin Note: Level 3 Skills Reviewed.'
                              )
                            }
                            className="rounded-xl bg-[#2864DC] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1F52BD]"
                          >
                            Mark Level 3 (In Review)
                          </button>
                          <button
                            onClick={() =>
                              verifyProfessional(
                                current.id,
                                'verified',
                                4,
                                adminNote ||
                                  'Simulated Demo Verification — Identity, Documents, and Skills Approved.'
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#13B8A6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0E9486]"
                          >
                            <ShieldCheck className="h-4 w-4" />
                            Approve Level 4 Verified
                          </button>
                          <button
                            onClick={() =>
                              verifyProfessional(
                                current.id,
                                'rejected',
                                1,
                                adminNote || 'Application rejected: valid trade certificate required.'
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                          >
                            <XCircle className="h-4 w-4" />
                            Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="py-16 text-center text-sm text-slate-500">
                  Select a professional from the queue to inspect documents and update verification
                  status.
                </div>
              )}
            </div>
          </div>
        )}

        {/* USER MANAGEMENT TAB */}
        {tab === 'users' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
              <h2 className="text-base font-bold text-[#142B4A] flex items-center gap-2">
                <Users className="h-4 w-4 text-[#2864DC]" />
                Registered Professionals ({professionals.length})
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2.5 pr-4">Professional</th>
                      <th className="py-2.5 pr-4">Trade & City</th>
                      <th className="py-2.5 pr-4">Verification</th>
                      <th className="py-2.5 pr-4">Account</th>
                      <th className="py-2.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {professionals.map((p) => (
                      <tr key={p.id}>
                        <td className="py-3 pr-4 font-bold text-[#142B4A]">{p.fullName}</td>
                        <td className="py-3 pr-4 text-slate-600">
                          {p.profession} • {p.city}
                        </td>
                        <td className="py-3 pr-4">
                          <VerificationBadge
                            status={p.verificationStatus}
                            level={p.verificationLevel}
                            compact
                          />
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`rounded-full px-2 py-0.5 font-semibold ${
                              p.accountStatus === 'active'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-red-50 text-red-700'
                            }`}
                          >
                            {p.accountStatus}
                          </span>
                        </td>
                        <td className="py-3 text-right space-x-2">
                          <Link
                            to={`/p/${p.username}`}
                            className="font-semibold text-[#2864DC] hover:underline"
                          >
                            View
                          </Link>
                          <button
                            onClick={() => toggleProfessionalSuspension(p.id)}
                            className={`rounded-lg px-2.5 py-1 font-semibold ${
                              p.accountStatus === 'active'
                                ? 'bg-red-50 text-red-700 hover:bg-red-100'
                                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            }`}
                          >
                            {p.accountStatus === 'active' ? 'Suspend' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
              <h2 className="text-base font-bold text-[#142B4A]">
                Customer & Business Accounts ({customers.length})
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2.5 pr-4">Name</th>
                      <th className="py-2.5 pr-4">Type & City</th>
                      <th className="py-2.5 pr-4">Email</th>
                      <th className="py-2.5 pr-4">Status</th>
                      <th className="py-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {customers.map((c) => (
                      <tr key={c.id}>
                        <td className="py-3 pr-4 font-bold text-[#142B4A]">{c.name}</td>
                        <td className="py-3 pr-4 text-slate-600">
                          {c.companyOrType} • {c.city}
                        </td>
                        <td className="py-3 pr-4 text-slate-500">{c.email}</td>
                        <td className="py-3 pr-4">
                          <span
                            className={`rounded-full px-2 py-0.5 font-semibold ${
                              c.status === 'active'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-red-50 text-red-700'
                            }`}
                          >
                            {c.status}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <button
                            onClick={() => toggleCustomerSuspension(c.id)}
                            className={`rounded-lg px-2.5 py-1 font-semibold ${
                              c.status === 'active'
                                ? 'bg-red-50 text-red-700'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            {c.status === 'active' ? 'Suspend' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* MODERATION TAB */}
        {tab === 'moderation' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
              <h2 className="text-base font-bold text-[#142B4A] flex items-center gap-2">
                <Flag className="h-4 w-4 text-amber-600" />
                Reported Profiles ({reportedProfiles.length})
              </h2>
              {reportedProfiles.length === 0 ? (
                <p className="text-xs text-slate-500">No profile reports.</p>
              ) : (
                reportedProfiles.map((rep) => (
                  <div
                    key={rep.id}
                    className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#142B4A]">{rep.professionalName}</span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase border border-slate-200">
                        {rep.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{rep.reason}</p>
                    <p className="text-[11px] text-slate-400">
                      Reported by {rep.reportedBy} • {rep.createdAt}
                    </p>
                    {rep.status === 'open' && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          onClick={() => resolveReportedProfile(rep.id, 'resolved')}
                          className="rounded-lg bg-[#13B8A6] px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Mark Resolved
                        </button>
                        <button
                          onClick={() => resolveReportedProfile(rep.id, 'dismissed')}
                          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
                        >
                          Dismiss
                        </button>
                        <button
                          onClick={() => {
                            toggleProfessionalSuspension(rep.professionalId);
                            resolveReportedProfile(rep.id, 'resolved');
                          }}
                          className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Suspend Pro
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
              <h2 className="text-base font-bold text-[#142B4A] flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                Flagged & Moderated Reviews ({flaggedReviews.length})
              </h2>
              {flaggedReviews.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  <CheckCircle2 className="mx-auto h-6 w-6 text-[#13B8A6] mb-2" />
                  No flagged reviews requiring attention.
                </div>
              ) : (
                flaggedReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#142B4A]">
                        {rev.customerName} ({rev.rating} ★)
                      </span>
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-800">
                        {rev.status === 'hidden' ? 'Hidden' : 'Reported'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700">“{rev.comment}”</p>
                    {rev.reportReason && (
                      <p className="text-[11px] font-medium text-red-600">
                        Reason: {rev.reportReason}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {rev.status === 'published' ? (
                        <button
                          onClick={() => moderateReview(rev.id, 'hide')}
                          className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Hide Review
                        </button>
                      ) : (
                        <button
                          onClick={() => moderateReview(rev.id, 'publish')}
                          className="rounded-lg bg-[#13B8A6] px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Restore Review
                        </button>
                      )}
                      {rev.reported && (
                        <button
                          onClick={() => moderateReview(rev.id, 'dismiss_report')}
                          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
                        >
                          Dismiss Flag
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Document Inspect Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#091526]/75 p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
              <h4 className="text-sm font-bold text-[#142B4A]">{previewDoc.title}</h4>
              <button
                onClick={() => setPreviewDoc(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 bg-[#F5F7FA]">
              <img
                src={previewDoc.url}
                alt={previewDoc.title}
                className="w-full rounded-xl border border-slate-200 bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
