import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Award,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Copy,
  ExternalLink,
  Eye,
  FileCheck2,
  FolderKanban,
  ImagePlus,
  LayoutDashboard,
  MessageSquare,
  Plus,
  Settings,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
  User,
  Wrench,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useProPass } from '../context/ProPassContext';
import {
  AvailabilityStatus,
  CertificationItem,
  PortfolioItem,
  ServiceRequestStatus,
  SkillLevel,
} from '../types/propass';
import { PROFILE_PERFORMANCE_SERIES } from '../data/mockData';
import { VerificationBadge, VerificationPipeline } from '../components/VerificationBadge';
import {
  generateCertificatePreviewSvg,
  generatePortfolioSvg,
  readFileAsDataUrl,
} from '../utils/visuals';

type DashboardTab =
  | 'overview'
  | 'profile'
  | 'skills'
  | 'certifications'
  | 'portfolio'
  | 'reviews'
  | 'requests'
  | 'settings';

const NAV_ITEMS: { id: DashboardTab; label: string; path: string; icon: React.ElementType }[] = [
  { id: 'overview', label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'My Profile', path: '/dashboard/profile', icon: User },
  { id: 'skills', label: 'Skills & Experience', path: '/dashboard/skills', icon: Wrench },
  { id: 'certifications', label: 'Certifications', path: '/dashboard/certifications', icon: Award },
  { id: 'portfolio', label: 'Portfolio', path: '/dashboard/portfolio', icon: FolderKanban },
  { id: 'reviews', label: 'Reviews', path: '/dashboard/reviews', icon: Star },
  { id: 'requests', label: 'Service Requests', path: '/dashboard/requests', icon: ClipboardList },
  { id: 'settings', label: 'Settings', path: '/dashboard/settings', icon: Settings },
];

export const ProfessionalDashboardPage: React.FC = () => {
  const {
    professionals,
    activeProfessional,
    reviews,
    requests,
    updateProfessional,
    addCertification,
    addPortfolioItem,
    updateRequestStatus,
    reportReview,
    loginAs,
    showToast,
  } = useProPass();

  const location = useLocation();
  const navigate = useNavigate();

  const activeTab: DashboardTab = useMemo(() => {
    const p = location.pathname;
    if (p.includes('/dashboard/profile')) return 'profile';
    if (p.includes('/dashboard/skills')) return 'skills';
    if (p.includes('/dashboard/certifications')) return 'certifications';
    if (p.includes('/dashboard/portfolio')) return 'portfolio';
    if (p.includes('/dashboard/reviews')) return 'reviews';
    if (p.includes('/dashboard/requests')) return 'requests';
    if (p.includes('/dashboard/settings')) return 'settings';
    return 'overview';
  }, [location.pathname]);

  const pro = activeProfessional || professionals[0];

  // Profile edit form state
  const [fullName, setFullName] = useState(pro.fullName);
  const [specialization, setSpecialization] = useState(pro.specialization);
  const [about, setAbout] = useState(pro.about);
  const [city, setCity] = useState(pro.city);
  const [serviceAreas, setServiceAreas] = useState(pro.serviceAreas.join(', '));
  const [availability, setAvailability] = useState<AvailabilityStatus>(pro.availability);
  const [hourlyRate, setHourlyRate] = useState(pro.hourlyRate);

  // Sync form when active pro switches
  React.useEffect(() => {
    setFullName(pro.fullName);
    setSpecialization(pro.specialization);
    setAbout(pro.about);
    setCity(pro.city);
    setServiceAreas(pro.serviceAreas.join(', '));
    setAvailability(pro.availability);
    setHourlyRate(pro.hourlyRate);
  }, [pro]);

  // Skill & Experience inputs
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState<SkillLevel>('Advanced');
  const [expRole, setExpRole] = useState('');
  const [expOrg, setExpOrg] = useState('');
  const [expDuration, setExpDuration] = useState('');
  const [expDesc, setExpDesc] = useState('');

  // Certification inputs
  const [certName, setCertName] = useState('');
  const [certAuthority, setCertAuthority] = useState('');
  const [certIssueDate, setCertIssueDate] = useState('2024-05-01');
  const [certDocName, setCertDocName] = useState('');
  const [certPreview, setCertPreview] = useState('');

  // Portfolio inputs
  const [portTitle, setPortTitle] = useState('');
  const [portDesc, setPortDesc] = useState('');
  const [portLocation, setPortLocation] = useState(pro.city);
  const [portImage, setPortImage] = useState('');

  // Requests filter
  const [reqFilter, setReqFilter] = useState<'All' | ServiceRequestStatus>('All');

  const proRequests = requests.filter((r) => r.professionalId === pro.id);
  const proReviews = reviews.filter((r) => r.professionalId === pro.id && r.status === 'published');

  const completionPct = useMemo(() => {
    let score = 20; // base account
    if (pro.about.length > 20) score += 15;
    if (pro.skills.length >= 2) score += 15;
    if (pro.certifications.length >= 1) score += 20;
    if (pro.portfolio.length >= 1) score += 15;
    if (pro.experience.length >= 1) score += 15;
    return Math.min(score, 100);
  }, [pro]);

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const data = await readFileAsDataUrl(file);
    updateProfessional(pro.id, { avatar: data });
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfessional(pro.id, {
      fullName,
      specialization,
      about,
      city,
      serviceAreas: serviceAreas
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      availability,
      hourlyRate,
    });
  };

  const handleAddCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certName.trim() || !certAuthority.trim()) return;
    const item: CertificationItem = {
      id: `cert-${Date.now()}`,
      name: certName.trim(),
      issuingAuthority: certAuthority.trim(),
      issueDate: certIssueDate,
      documentName: certDocName || `${certName.toLowerCase().replace(/\s+/g, '-')}.pdf`,
      documentPreviewUrl:
        certPreview || generateCertificatePreviewSvg(certName.trim(), certAuthority.trim()),
      status: 'pending',
    };
    addCertification(pro.id, item);
    setCertName('');
    setCertAuthority('');
    setCertDocName('');
    setCertPreview('');
  };

  const handleAddPortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!portTitle.trim()) return;
    const item: PortfolioItem = {
      id: `port-${Date.now()}`,
      title: portTitle.trim(),
      category: pro.profession,
      description: portDesc.trim() || 'Completed project installation and inspection.',
      imageUrl:
        portImage ||
        generatePortfolioSvg(portTitle.trim(), pro.profession, '#2864DC', pro.portfolio.length),
      completedAt: new Date().toISOString().slice(0, 10),
      location: portLocation || pro.city,
    };
    addPortfolioItem(pro.id, item);
    setPortTitle('');
    setPortDesc('');
    setPortImage('');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-20 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
          <div className="flex items-center gap-3.5">
            <img
              src={pro.avatar}
              alt={pro.fullName}
              className="h-12 w-12 rounded-2xl border border-slate-200 object-cover"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-extrabold text-[#142B4A]">{pro.fullName}</h1>
                <VerificationBadge status={pro.verificationStatus} level={pro.verificationLevel} />
              </div>
              <p className="text-xs text-slate-500">
                {pro.profession} • {pro.city} • Active Professional Workspace
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={pro.id}
              onChange={(e) => loginAs('professional', e.target.value)}
              title="Switch simulated professional account"
              className="rounded-xl border border-slate-200 bg-[#F5F7FA] px-3 py-2 text-xs font-semibold text-[#142B4A]"
            >
              {professionals.map((p) => (
                <option key={p.id} value={p.id}>
                  Demo Account: {p.fullName}
                </option>
              ))}
            </select>
            <Link
              to={`/p/${pro.username}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#2864DC] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#1F52BD]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Public Profile
            </Link>
          </div>
        </div>

        {/* Main Sidebar + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-card space-y-1 sticky top-20">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#142B4A] text-white'
                      : 'text-slate-600 hover:bg-[#F5F7FA] hover:text-[#142B4A]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className={`h-4 w-4 ${active ? 'text-[#13B8A6]' : 'text-slate-400'}`} />
                    {item.label}
                  </span>
                  {item.id === 'requests' && proRequests.filter((r) => r.status === 'Pending').length > 0 && (
                    <span className="rounded-full bg-[#2864DC] px-2 py-0.5 text-[10px] font-bold text-white">
                      {proRequests.filter((r) => r.status === 'Pending').length}
                    </span>
                  )}
                </button>
              );
            })}
          </aside>

          {/* Mobile Horizontal Pills */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-1">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.path)}
                  className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold border ${
                    active
                      ? 'bg-[#142B4A] text-white border-[#142B4A]'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Content Area */}
          <main className="lg:col-span-9 space-y-6">
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <>
                {/* Overview KPI Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Profile Views</span>
                      <Eye className="h-4 w-4 text-[#2864DC]" />
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-[#142B4A]">
                      {pro.profileViews.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Enquiries</span>
                      <MessageSquare className="h-4 w-4 text-[#13B8A6]" />
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-[#142B4A]">
                      {proRequests.length}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Total Reviews</span>
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-[#142B4A]">
                      {pro.reviewCount}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Avg Rating</span>
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-[#142B4A]">
                      {pro.rating.toFixed(1)}
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Verification</span>
                      <ShieldCheck className="h-4 w-4 text-[#13B8A6]" />
                    </div>
                    <p className="mt-2 text-sm font-bold text-[#142B4A] capitalize">
                      {pro.verificationStatus.replace('_', ' ')} (L{pro.verificationLevel})
                    </p>
                  </div>
                </div>

                {/* Profile Completion + Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  <div className="md:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-[#142B4A]">Profile Completion</h2>
                      <span className="text-sm font-extrabold text-[#2864DC]">{completionPct}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#2864DC] to-[#13B8A6] transition-all"
                        style={{ width: `${completionPct}%` }}
                      />
                    </div>
                    <p className="text-xs text-slate-500">
                      Keep certifications, project photos, and service areas updated to rank higher
                      in customer searches.
                    </p>
                  </div>

                  <div className="md:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-3">
                    <h2 className="text-sm font-bold text-[#142B4A]">Quick Actions</h2>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => navigate('/dashboard/certifications')}
                        className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-2.5 text-left text-xs font-semibold text-[#142B4A] hover:border-[#2864DC]"
                      >
                        + Upload Cert
                      </button>
                      <button
                        onClick={() => navigate('/dashboard/portfolio')}
                        className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-2.5 text-left text-xs font-semibold text-[#142B4A] hover:border-[#2864DC]"
                      >
                        + Add Work Photo
                      </button>
                      <button
                        onClick={() => navigate('/dashboard/requests')}
                        className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-2.5 text-left text-xs font-semibold text-[#142B4A] hover:border-[#2864DC]"
                      >
                        Manage Requests
                      </button>
                      <button
                        onClick={() => {
                          navigator.clipboard?.writeText(`https://propass.in/p/${pro.username}`);
                          showToast(`Copied propass.in/p/${pro.username}`);
                        }}
                        className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-2.5 text-left text-xs font-semibold text-[#2864DC] hover:border-[#2864DC]"
                      >
                        Copy Public URL
                      </button>
                    </div>
                  </div>
                </div>

                {/* Verification Progress */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-bold text-[#142B4A]">Verification Progress</h2>
                    <VerificationBadge status={pro.verificationStatus} level={pro.verificationLevel} />
                  </div>
                  <VerificationPipeline level={pro.verificationLevel} checklist={pro.checklist} />
                </div>

                {/* Performance Chart */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-sm font-bold text-[#142B4A]">
                        Profile Performance (Views & Enquiries)
                      </h2>
                      <p className="text-xs text-slate-500">6-week simulated engagement trend</p>
                    </div>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={PROFILE_PERFORMANCE_SERIES}>
                        <defs>
                          <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2864DC" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#2864DC" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="enqGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#13B8A6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#13B8A6" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#64748B' }} />
                        <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="views"
                          name="Profile Views"
                          stroke="#2864DC"
                          strokeWidth={2.5}
                          fill="url(#viewsGrad)"
                        />
                        <Area
                          type="monotone"
                          dataKey="enquiries"
                          name="Customer Enquiries"
                          stroke="#13B8A6"
                          strokeWidth={2.5}
                          fill="url(#enqGrad)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Recent Enquiries & Recent Reviews */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-[#142B4A]">Recent Customer Enquiries</h2>
                      <button
                        onClick={() => navigate('/dashboard/requests')}
                        className="text-xs font-semibold text-[#2864DC] hover:underline"
                      >
                        View all →
                      </button>
                    </div>
                    {proRequests.length === 0 ? (
                      <p className="text-xs text-slate-500 py-4">No enquiries yet.</p>
                    ) : (
                      proRequests.slice(0, 3).map((r) => (
                        <div
                          key={r.id}
                          className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-3 space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#142B4A]">{r.title}</span>
                            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#2864DC] border border-slate-200">
                              {r.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500">
                            {r.customerName} • {r.location} • {r.preferredDate}
                          </p>
                          {r.status === 'Pending' && (
                            <div className="flex gap-2 pt-1">
                              <button
                                onClick={() => updateRequestStatus(r.id, 'Accepted')}
                                className="rounded-lg bg-[#13B8A6] px-2.5 py-1 text-[11px] font-semibold text-white"
                              >
                                Accept
                              </button>
                              <button
                                onClick={() => updateRequestStatus(r.id, 'Rejected')}
                                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600"
                              >
                                Decline
                              </button>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-[#142B4A]">Recent Reviews</h2>
                      <button
                        onClick={() => navigate('/dashboard/reviews')}
                        className="text-xs font-semibold text-[#2864DC] hover:underline"
                      >
                        View all →
                      </button>
                    </div>
                    {proReviews.length === 0 ? (
                      <p className="text-xs text-slate-500 py-4">No reviews received yet.</p>
                    ) : (
                      proReviews.slice(0, 3).map((rev) => (
                        <div
                          key={rev.id}
                          className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-3 space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#142B4A]">{rev.customerName}</span>
                            <span className="text-xs font-bold text-amber-500">{rev.rating} ★</span>
                          </div>
                          <p className="text-xs text-slate-600 line-clamp-2">{rev.comment}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </>
            )}

            {/* MY PROFILE TAB */}
            {activeTab === 'profile' && (
              <form
                onSubmit={handleSaveProfile}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-5"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#142B4A]">Edit My ProPass Profile</h2>
                    <p className="text-xs text-slate-500">
                      Changes sync immediately to your public identity card.
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-[#F5F7FA] px-3.5 py-2 text-xs font-semibold text-[#142B4A] hover:bg-slate-100">
                    <Upload className="h-3.5 w-3.5 text-[#2864DC]" />
                    Change Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleAvatarChange}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
                    <input
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Specialization
                    </label>
                    <input
                      value={specialization}
                      onChange={(e) => setSpecialization(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Availability
                    </label>
                    <select
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white"
                    >
                      <option>Available Now</option>
                      <option>Available This Week</option>
                      <option>Booked Until Next Week</option>
                      <option>Emergency Only</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Standard Rate
                    </label>
                    <input
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Service Areas (comma separated)
                    </label>
                    <input
                      value={serviceAreas}
                      onChange={(e) => setServiceAreas(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">About</label>
                    <textarea
                      rows={4}
                      value={about}
                      onChange={(e) => setAbout(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="rounded-xl bg-[#2864DC] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1F52BD]"
                  >
                    Save Profile Changes
                  </button>
                </div>
              </form>
            )}

            {/* SKILLS & EXPERIENCE TAB */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
                  <h2 className="text-base font-bold text-[#142B4A]">Manage Skills</h2>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      placeholder="Add new skill..."
                      value={newSkillName}
                      onChange={(e) => setNewSkillName(e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                    <select
                      value={newSkillLevel}
                      onChange={(e) => setNewSkillLevel(e.target.value as SkillLevel)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
                    >
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                      <option>Master</option>
                    </select>
                    <button
                      onClick={() => {
                        if (!newSkillName.trim()) return;
                        updateProfessional(pro.id, {
                          skills: [
                            ...pro.skills,
                            { id: `sk-${Date.now()}`, name: newSkillName.trim(), level: newSkillLevel },
                          ],
                        });
                        setNewSkillName('');
                      }}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#2864DC] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <Plus className="h-4 w-4" />
                      Add Skill
                    </button>
                  </div>

                  <div className="space-y-2">
                    {pro.skills.map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F5F7FA] px-4 py-2.5"
                      >
                        <div>
                          <span className="text-sm font-bold text-[#142B4A]">{s.name}</span>
                          <span className="ml-2 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-[#2864DC] border border-slate-200">
                            {s.level}
                          </span>
                        </div>
                        <button
                          onClick={() =>
                            updateProfessional(pro.id, {
                              skills: pro.skills.filter((item) => item.id !== s.id),
                            })
                          }
                          className="text-slate-400 hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
                  <h2 className="text-base font-bold text-[#142B4A]">Work Experience History</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <input
                      placeholder="Role / Designation"
                      value={expRole}
                      onChange={(e) => setExpRole(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                    <input
                      placeholder="Organization"
                      value={expOrg}
                      onChange={(e) => setExpOrg(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                    <input
                      placeholder="Duration (e.g. 2019–2023)"
                      value={expDuration}
                      onChange={(e) => setExpDuration(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex gap-2">
                    <input
                      placeholder="Key responsibilities..."
                      value={expDesc}
                      onChange={(e) => setExpDesc(e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                    <button
                      onClick={() => {
                        if (!expRole.trim() || !expOrg.trim()) return;
                        updateProfessional(pro.id, {
                          experience: [
                            ...pro.experience,
                            {
                              id: `exp-${Date.now()}`,
                              role: expRole.trim(),
                              organization: expOrg.trim(),
                              duration: expDuration.trim() || 'Recent',
                              description: expDesc.trim(),
                            },
                          ],
                        });
                        setExpRole('');
                        setExpOrg('');
                        setExpDuration('');
                        setExpDesc('');
                      }}
                      className="rounded-xl bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white"
                    >
                      Add Experience
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {pro.experience.map((e) => (
                      <div
                        key={e.id}
                        className="flex items-start justify-between rounded-xl border border-slate-200 p-3.5"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#142B4A]">
                            {e.role} • {e.organization}
                          </p>
                          <p className="text-xs text-[#2864DC] font-medium">{e.duration}</p>
                          <p className="mt-1 text-xs text-slate-600">{e.description}</p>
                        </div>
                        <button
                          onClick={() =>
                            updateProfessional(pro.id, {
                              experience: pro.experience.filter((x) => x.id !== e.id),
                            })
                          }
                          className="text-slate-400 hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* CERTIFICATIONS TAB */}
            {activeTab === 'certifications' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddCert}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4"
                >
                  <h2 className="text-base font-bold text-[#142B4A]">
                    Upload New Certification / Trade License
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      required
                      placeholder="Certificate Name"
                      value={certName}
                      onChange={(e) => setCertName(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                    <input
                      required
                      placeholder="Issuing Authority"
                      value={certAuthority}
                      onChange={(e) => setCertAuthority(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="date"
                      value={certIssueDate}
                      onChange={(e) => setCertIssueDate(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-[#F5F7FA] px-3.5 py-2 text-xs font-semibold text-[#142B4A]">
                      <Upload className="h-3.5 w-3.5 text-[#2864DC]" />
                      {certDocName || 'Attach Certificate File'}
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          setCertDocName(file.name);
                          if (file.type.startsWith('image/')) {
                            setCertPreview(await readFileAsDataUrl(file));
                          }
                        }}
                      />
                    </label>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#2864DC] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1F52BD]"
                    >
                      Submit for Verification
                    </button>
                  </div>
                </form>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-3">
                  <h2 className="text-base font-bold text-[#142B4A]">
                    Your Credentials ({pro.certifications.length})
                  </h2>
                  {pro.certifications.map((c) => (
                    <div
                      key={c.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F5F7FA] p-4"
                    >
                      <div className="flex items-start gap-3">
                        <FileCheck2 className="h-5 w-5 text-[#2864DC] mt-0.5" />
                        <div>
                          <p className="text-sm font-bold text-[#142B4A]">{c.name}</p>
                          <p className="text-xs text-slate-500">
                            {c.issuingAuthority} • Issued {c.issueDate}
                          </p>
                          {c.rejectionReason && (
                            <p className="mt-1 text-xs font-semibold text-red-600">
                              Admin note: {c.rejectionReason}
                            </p>
                          )}
                        </div>
                      </div>
                      <span
                        className={`self-start rounded-full px-3 py-1 text-xs font-bold uppercase ${
                          c.status === 'verified'
                            ? 'bg-[#E9FAF8] text-[#0B7469]'
                            : c.status === 'rejected'
                            ? 'bg-red-50 text-red-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {c.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PORTFOLIO TAB */}
            {activeTab === 'portfolio' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddPortfolio}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4"
                >
                  <h2 className="text-base font-bold text-[#142B4A]">Add Completed Work Project</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      required
                      placeholder="Project Title"
                      value={portTitle}
                      onChange={(e) => setPortTitle(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                    <input
                      placeholder="Location (e.g. C-Scheme, Jaipur)"
                      value={portLocation}
                      onChange={(e) => setPortLocation(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Describe tools used, challenges solved, and client outcome..."
                    value={portDesc}
                    onChange={(e) => setPortDesc(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-[#F5F7FA] px-3.5 py-2 text-xs font-semibold text-[#142B4A]">
                      <ImagePlus className="h-3.5 w-3.5 text-[#2864DC]" />
                      {portImage ? 'Photo Attached ✓' : 'Upload Project Photo'}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (f) setPortImage(await readFileAsDataUrl(f));
                        }}
                      />
                    </label>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#2864DC] px-5 py-2 text-xs font-semibold text-white"
                    >
                      Publish to Portfolio
                    </button>
                  </div>
                </form>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {pro.portfolio.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-card"
                    >
                      <img src={item.imageUrl} alt={item.title} className="h-40 w-full object-cover" />
                      <div className="p-4">
                        <h3 className="text-sm font-bold text-[#142B4A]">{item.title}</h3>
                        <p className="mt-1 text-xs text-slate-600">{item.description}</p>
                        <p className="mt-2 text-[11px] text-slate-400">
                          {item.location} • {item.completedAt}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* REVIEWS TAB */}
            {activeTab === 'reviews' && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-[#142B4A]">
                      Customer Reviews ({proReviews.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Average Rating: {pro.rating.toFixed(1)} ★
                    </p>
                  </div>
                </div>
                {proReviews.length === 0 ? (
                  <p className="text-sm text-slate-500 py-6">No customer reviews yet.</p>
                ) : (
                  proReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-[#142B4A]">{rev.customerName}</p>
                          <p className="text-xs text-slate-500">
                            {rev.projectType} • {rev.createdAt}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-amber-500">{rev.rating} ★</span>
                      </div>
                      <p className="text-sm text-slate-700">{rev.comment}</p>
                      {!rev.reported && (
                        <button
                          onClick={() =>
                            reportReview(rev.id, 'Reported by professional for accuracy check')
                          }
                          className="text-xs font-medium text-slate-400 hover:text-red-600"
                        >
                          Flag inappropriate review
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {/* SERVICE REQUESTS TAB */}
            {activeTab === 'requests' && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-[#142B4A]">Incoming Service Requests</h2>
                    <p className="text-xs text-slate-500">
                      Accept, schedule, update progress, or mark jobs completed.
                    </p>
                  </div>
                  <select
                    value={reqFilter}
                    onChange={(e) => setReqFilter(e.target.value as 'All' | ServiceRequestStatus)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Accepted">Accepted</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                {proRequests
                  .filter((r) => reqFilter === 'All' || r.status === reqFilter)
                  .map((r) => (
                    <div
                      key={r.id}
                      className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-slate-400">
                              #{r.id.toUpperCase()}
                            </span>
                            <h3 className="text-base font-bold text-[#142B4A]">{r.title}</h3>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Category: <strong>{r.serviceCategory}</strong> • Preferred:{' '}
                            {r.preferredDate} at {r.preferredTime}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            r.status === 'Completed'
                              ? 'bg-[#E9FAF8] text-[#0B7469]'
                              : r.status === 'Accepted' || r.status === 'In Progress'
                              ? 'bg-[#EDF3FD] text-[#2864DC]'
                              : r.status === 'Rejected'
                              ? 'bg-red-50 text-red-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {r.status}
                        </span>
                      </div>

                      <p className="text-sm text-slate-700">{r.description}</p>

                      <div className="rounded-xl bg-white p-3 border border-slate-200/80 text-xs text-slate-600 flex flex-wrap gap-4">
                        <span>
                          <strong>Customer:</strong> {r.customerName}
                        </span>
                        <span>
                          <strong>Phone:</strong> {r.customerPhone}
                        </span>
                        <span>
                          <strong>Location:</strong> {r.location}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {r.status === 'Pending' && (
                          <>
                            <button
                              onClick={() => updateRequestStatus(r.id, 'Accepted')}
                              className="rounded-xl bg-[#2864DC] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1F52BD]"
                            >
                              Accept Request
                            </button>
                            <button
                              onClick={() => updateRequestStatus(r.id, 'Rejected')}
                              className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700"
                            >
                              Reject
                            </button>
                          </>
                        )}
                        {r.status === 'Accepted' && (
                          <button
                            onClick={() => updateRequestStatus(r.id, 'In Progress')}
                            className="rounded-xl bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white"
                          >
                            Mark In Progress
                          </button>
                        )}
                        {(r.status === 'Accepted' || r.status === 'In Progress') && (
                          <button
                            onClick={() => updateRequestStatus(r.id, 'Completed')}
                            className="rounded-xl bg-[#13B8A6] px-4 py-2 text-xs font-semibold text-white"
                          >
                            Mark Completed
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                {proRequests.filter((r) => reqFilter === 'All' || r.status === reqFilter).length ===
                  0 && (
                  <p className="py-8 text-center text-sm text-slate-500">
                    No service requests in this status.
                  </p>
                )}
              </div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-5">
                <h2 className="text-lg font-bold text-[#142B4A]">Account & Sharing Settings</h2>

                <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#142B4A]">Public ProPass Identity URL</p>
                    <p className="text-xs font-mono text-[#2864DC]">propass.in/p/{pro.username}</p>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(`https://propass.in/p/${pro.username}`);
                      showToast('Copied ProPass profile link!');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-xs font-semibold text-[#142B4A]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Link
                  </button>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-[#142B4A]">
                      Receive Service Enquiry Alerts
                    </p>
                    <p className="text-xs text-slate-500">
                      Instant notification bell updates when customers submit job requests.
                    </p>
                  </div>
                  <span className="rounded-full bg-[#E9FAF8] px-3 py-1 text-xs font-bold text-[#0B7469]">
                    Enabled
                  </span>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 inset-x-0 z-30 flex md:hidden border-t border-slate-200 bg-white px-2 py-1.5 justify-around">
        {[
          { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
          { label: 'Profile', path: '/dashboard/profile', icon: User },
          { label: 'Certs', path: '/dashboard/certifications', icon: Award },
          { label: 'Requests', path: '/dashboard/requests', icon: ClipboardList },
          { label: 'Public ID', path: `/p/${pro.username}`, icon: Briefcase },
        ].map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center py-1 px-2 text-[10px] font-semibold ${
                active ? 'text-[#2864DC]' : 'text-slate-500'
              }`}
            >
              <Icon className="h-4 w-4 mb-0.5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};
