import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Droplets,
  Flame,
  Hammer,
  MapPin,
  Paintbrush,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  UserCheck,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import { useProPass } from '../context/ProPassContext';
import { ProfessionalProfile } from '../types/propass';
import { ProfessionalCard } from '../components/ProfessionalCard';
import { ServiceRequestModal } from '../components/ServiceRequestModal';
import { VerificationBadge } from '../components/VerificationBadge';

const CATEGORIES = [
  { name: 'Electrician', count: '140+ Pros', icon: Zap, color: 'text-amber-600 bg-amber-50' },
  { name: 'Plumber', count: '115+ Pros', icon: Droplets, color: 'text-blue-600 bg-blue-50' },
  { name: 'AC Technician', count: '92+ Pros', icon: Wind, color: 'text-teal-600 bg-teal-50' },
  { name: 'Mechanic', count: '84+ Pros', icon: Wrench, color: 'text-slate-700 bg-slate-100' },
  { name: 'Carpenter', count: '78+ Pros', icon: Hammer, color: 'text-orange-700 bg-orange-50' },
  { name: 'Painter', count: '65+ Pros', icon: Paintbrush, color: 'text-indigo-600 bg-indigo-50' },
  { name: 'Welder', count: '52+ Pros', icon: Flame, color: 'text-rose-600 bg-rose-50' },
  { name: 'Solar Technician', count: '44+ Pros', icon: Sun, color: 'text-emerald-600 bg-emerald-50' },
];

export const LandingPage: React.FC = () => {
  const { professionals, loginAs } = useProPass();
  const [selectedPro, setSelectedPro] = useState<ProfessionalProfile | null>(null);
  const [heroSearch, setHeroSearch] = useState('');
  const navigate = useNavigate();

  const heroPro = professionals[0];
  const featuredPros = professionals
    .filter((p) => p.verificationStatus === 'verified' && p.accountStatus === 'active')
    .slice(0, 6);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/professionals?q=${encodeURIComponent(heroSearch)}`);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#13B8A6]/30 bg-[#E9FAF8] px-3.5 py-1.5 text-xs font-semibold text-[#0B7469]">
                <ShieldCheck className="h-4 w-4 text-[#13B8A6]" />
                Digital Identity & Credential Platform for Skilled Trades
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#142B4A] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
                Your Skills Deserve Recognition.
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
                Build your verified professional identity. Showcase your expertise. Help customers
                find skilled professionals they can trust.
              </p>

              {/* Quick Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="flex flex-col sm:flex-row gap-2 max-w-xl rounded-2xl border border-slate-200 bg-[#F5F7FA] p-2 shadow-sm"
              >
                <div className="flex flex-1 items-center gap-2.5 px-3">
                  <Search className="h-4 w-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder="Search electricians, plumbers, mechanics, Jaipur..."
                    className="w-full bg-transparent py-2 text-sm text-[#142B4A] placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D3E6A] transition-colors"
                >
                  Search
                </button>
              </form>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2864DC] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1F52BD] transition-colors"
                >
                  Create Your ProPass
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/professionals"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#142B4A] hover:bg-slate-50 transition-colors"
                >
                  Find Professionals
                </Link>
              </div>

              {/* Trust Micro-stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg border-t border-slate-100">
                <div>
                  <p className="text-xl font-extrabold text-[#142B4A]">4-Level</p>
                  <p className="text-xs text-slate-500">Verification Pipeline</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-[#142B4A]">10+ Trades</p>
                  <p className="text-xs text-slate-500">Skilled Categories</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-[#13B8A6]">propass.in/p/</p>
                  <p className="text-xs text-slate-500">Shareable Digital ID</p>
                </div>
              </div>
            </div>

            {/* Right Visual: Digital Identity Pass Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md rounded-3xl bg-[#142B4A] p-6 text-white shadow-idcard border border-white/10">
                {/* Pass Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-[#13B8A6]" />
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
                      ProPass Digital ID
                    </span>
                  </div>
                  <span className="rounded-full bg-[#13B8A6]/20 border border-[#13B8A6]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#7FF4E7]">
                    Level 4 Verified (Demo)
                  </span>
                </div>

                {/* Profile Identity */}
                <div className="mt-5 flex items-center gap-4">
                  <img
                    src={heroPro.avatar}
                    alt={heroPro.fullName}
                    className="h-20 w-20 rounded-2xl border-2 border-[#13B8A6]/60 bg-white object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-white">{heroPro.fullName}</h3>
                      <CheckCircle2 className="h-5 w-5 text-[#13B8A6]" />
                    </div>
                    <p className="text-sm font-semibold text-[#7FF4E7]">
                      Master {heroPro.profession}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {heroPro.city} • {heroPro.yearsExperience} Years Experience
                    </p>
                  </div>
                </div>

                {/* Metrics Row */}
                <div className="mt-5 grid grid-cols-3 gap-2.5 rounded-2xl bg-white/5 p-3.5 border border-white/10">
                  <div>
                    <p className="text-[11px] text-slate-400">Rating</p>
                    <p className="mt-0.5 flex items-center gap-1 text-base font-bold">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      {heroPro.rating}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Projects</p>
                    <p className="mt-0.5 text-base font-bold">{heroPro.completedProjects}+</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Credentials</p>
                    <p className="mt-0.5 text-base font-bold text-[#13B8A6]">
                      {heroPro.certifications.length} Checked
                    </p>
                  </div>
                </div>

                {/* Verified Skills */}
                <div className="mt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Verified Core Skills
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {heroPro.skills.slice(0, 3).map((s) => (
                      <span
                        key={s.id}
                        className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-100"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Public URL Footer */}
                <div className="mt-5 flex items-center justify-between rounded-xl bg-[#0F2139] px-3.5 py-2.5 border border-white/10">
                  <span className="text-xs font-mono text-slate-300 truncate">
                    propass.in/p/{heroPro.username}
                  </span>
                  <Link
                    to={`/p/${heroPro.username}`}
                    className="text-xs font-semibold text-[#13B8A6] hover:underline shrink-0 ml-2"
                  >
                    Open ID →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM & SOLUTION SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2864DC]">
            Why ProPass Exists
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#142B4A]">
            Closing the Trust Gap in Skilled Services
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Informal referrals fail both great technicians and quality-conscious clients. ProPass
            establishes a structured, verifiable standard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-card">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 mb-4">
              <Briefcase className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-[#142B4A]">The Challenge</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <span className="mt-1 h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                <span>
                  Skilled electricians, plumbers, and mechanics lack a portable, credible way to
                  prove years of experience and trade certifications.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1 h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                <span>
                  Homeowners and commercial facility managers struggle to distinguish trained
                  professionals from unverified workers.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1 h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                <span>
                  Work portfolios, safety licenses, and real customer feedback stay scattered across
                  WhatsApp chats and paper folders.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#13B8A6]/30 bg-white p-7 shadow-card">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9FAF8] text-[#13B8A6] mb-4">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-[#142B4A]">The ProPass Solution</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#13B8A6] shrink-0" />
                <span>
                  <strong>Verified Digital Identity:</strong> A dedicated{' '}
                  <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">propass.in/p/name</code>{' '}
                  profile displaying certifications, skills, and project photos.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#13B8A6] shrink-0" />
                <span>
                  <strong>4-Level Trust Verification:</strong> Transparent progression from identity
                  submission to document and skill approval.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#13B8A6] shrink-0" />
                <span>
                  <strong>Direct Discovery & Service Requests:</strong> Filter by trade, city,
                  rating, and availability to send structured job enquiries.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-white border-y border-slate-200/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2864DC]">
              Simple 4-Step Journey
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#142B4A]">How ProPass Works</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Create your profile',
                desc: 'Register with your trade, years of experience, service cities, and core competencies.',
                icon: UserCheck,
              },
              {
                step: '02',
                title: 'Verify your skills',
                desc: 'Upload ITI, NSDC, wireman, or trade certifications for our 4-level review pipeline.',
                icon: ShieldCheck,
              },
              {
                step: '03',
                title: 'Showcase your work',
                desc: 'Add completed project photos, descriptions, and collect verified customer ratings.',
                icon: Award,
              },
              {
                step: '04',
                title: 'Get discovered & hired',
                desc: 'Appear in customer searches, receive service requests, and share your ProPass link.',
                icon: Sparkles,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6 hover:bg-white hover:shadow-card transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142B4A] text-white">
                      <Icon className="h-5 w-5 text-[#13B8A6]" />
                    </div>
                    <span className="text-2xl font-extrabold text-slate-300">{item.step}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#142B4A]">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROFESSIONAL CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#2864DC]">
              Explore By Trade
            </span>
            <h2 className="mt-1.5 text-3xl font-extrabold text-[#142B4A]">
              Skilled Professional Categories
            </h2>
          </div>
          <Link
            to="/professionals"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2864DC] hover:underline"
          >
            Browse all categories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={`/professionals?category=${encodeURIComponent(cat.name)}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card hover:shadow-card-hover hover:border-[#2864DC]/40 transition-all"
              >
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${cat.color} mb-3.5`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#142B4A] group-hover:text-[#2864DC]">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{cat.count} • View Directory</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED VERIFIED PROFESSIONALS */}
      <section className="bg-white border-y border-slate-200/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#13B8A6]">
                Simulated Demo Directory
              </span>
              <h2 className="mt-1.5 text-3xl font-extrabold text-[#142B4A]">
                Featured Verified Professionals
              </h2>
            </div>
            <Link
              to="/professionals"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#142B4A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1D3E6A]"
            >
              View All {professionals.length} Professionals
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPros.map((pro) => (
              <ProfessionalCard key={pro.id} pro={pro} onContact={setSelectedPro} />
            ))}
          </div>
        </div>
      </section>

      {/* TRUST & VERIFICATION SECTION */}
      <section id="for-professionals" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#142B4A] p-8 sm:p-12 text-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#13B8A6]/20 px-3 py-1 text-xs font-semibold text-[#7FF4E7]">
                <ShieldCheck className="h-3.5 w-3.5" />
                ProPass Trust Architecture
              </span>
              <h2 className="text-3xl font-extrabold">
                Multi-Level Credential Verification You Can Inspect
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Every ProPass profile tracks exactly where a professional stands in our four-stage
                trust review—never hiding behind vague badges.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    loginAs('admin');
                    navigate('/admin/verifications');
                  }}
                  className="rounded-xl bg-[#13B8A6] px-5 py-2.5 text-sm font-semibold text-[#091526] hover:bg-[#0E9486] hover:text-white transition-colors"
                >
                  Try Admin Verification Flow
                </button>
                <button
                  onClick={() => {
                    loginAs('professional', 'pro-1');
                    navigate('/dashboard');
                  }}
                  className="rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  Open Pro Dashboard Demo
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { lv: 'Level 1', title: 'Identity Submitted', desc: 'Profile photo, phone, and city service coverage registered.' },
                { lv: 'Level 2', title: 'Documents Submitted', desc: 'ITI, NSDC, wireman, or trade certificates uploaded.' },
                { lv: 'Level 3', title: 'Skills Reviewed', desc: 'Credentials & portfolio work cross-checked by moderators.' },
                { lv: 'Level 4', title: 'Verified Professional', desc: 'Demo-verified ProPass badge unlocked across search & ID card.' },
              ].map((step) => (
                <div
                  key={step.lv}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#13B8A6]">
                      {step.lv}
                    </span>
                    <VerificationBadge status="verified" compact />
                  </div>
                  <h4 className="text-sm font-bold text-white">{step.title}</h4>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2864DC]">
            Demonstration Feedback
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#142B4A]">
            Trusted by Homeowners, Clinics & Businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote:
                'Checking Rajesh’s Wireman License and previous 3-phase panel photos before booking gave our clinic total peace of mind.',
              author: 'Ananya Mehta',
              role: 'Clinic Operations Lead, Jaipur (Demo)',
            },
            {
              quote:
                'We maintain 18 commercial vehicles and use ProPass to shortlist certified automotive mechanics with real OBD-II portfolios.',
              author: 'Manish Rathore',
              role: 'Fleet Coordinator, Jodhpur (Demo)',
            },
            {
              quote:
                'Sharing my propass.in/p/imran-khan-ac-tech link on WhatsApp doubled my commercial HVAC enquiries within two months.',
              author: 'Imran Khan',
              role: 'Verified AC Technician, Ajmer (Demo)',
            },
          ].map((t, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 text-amber-400 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">“{t.quote}”</p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EDF3FD] text-[#2864DC]">
                  <Building2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#142B4A]">{t.author}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-white border-t border-slate-200 py-14">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-5">
          <h2 className="text-3xl font-extrabold text-[#142B4A]">
            Ready to Establish Your Verified Skill Identity?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Whether you are an independent technician building credibility or a business hiring
            dependable tradespeople, start using ProPass today.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 pt-2">
            <Link
              to="/register"
              className="rounded-xl bg-[#2864DC] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1F52BD]"
            >
              Create Your ProPass
            </Link>
            <Link
              to="/professionals"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#142B4A] hover:bg-slate-50"
            >
              Explore Verified Directory
            </Link>
          </div>
        </div>
      </section>

      <ServiceRequestModal professional={selectedPro} onClose={() => setSelectedPro(null)} />
    </div>
  );
};
