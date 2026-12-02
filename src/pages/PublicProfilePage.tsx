import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  Flag,
  Heart,
  Mail,
  MapPin,
  MessageSquarePlus,
  Phone,
  QrCode,
  Share2,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { useProPass } from '../context/ProPassContext';
import { VerificationBadge, VerificationPipeline } from '../components/VerificationBadge';
import { ServiceRequestModal } from '../components/ServiceRequestModal';

export const PublicProfilePage: React.FC = () => {
  const { id, username } = useParams<{ id?: string; username?: string }>();
  const {
    professionals,
    reviews,
    favorites,
    toggleFavorite,
    addReview,
    reportReview,
    reportProfile,
    incrementProfileView,
    showToast,
    session,
  } = useProPass();

  const pro = professionals.find((p) => (username ? p.username === username : p.id === id));

  const [contactOpen, setContactOpen] = useState(false);
  const [previewImg, setPreviewImg] = useState<{ title: string; url: string; subtitle?: string } | null>(
    null
  );
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewName, setReviewName] = useState(
    session.role === 'customer' ? session.name : ''
  );
  const [reviewProject, setReviewProject] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');

  useEffect(() => {
    if (pro) {
      incrementProfileView(pro.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pro?.id]);

  if (!pro) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#142B4A]">ProPass Profile Not Found</h1>
        <p className="text-sm text-slate-600">
          The requested professional digital identity could not be located.
        </p>
        <Link
          to="/professionals"
          className="inline-flex rounded-xl bg-[#2864DC] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Browse All Professionals
        </Link>
      </div>
    );
  }

  const proReviews = reviews.filter((r) => r.professionalId === pro.id && r.status === 'published');
  const isFav = favorites.includes(pro.id);
  const publicUrl = `https://propass.in/p/${pro.username}`;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
    } catch {
      // Fallback
    }
    showToast(`Copied shareable link: ${publicUrl}`);
  };

  const handleDownloadPdf = () => {
    showToast('Opening print-ready ProPass Digital Identity PDF export...');
    setTimeout(() => window.print(), 250);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    addReview({
      professionalId: pro.id,
      customerName: reviewName.trim() || 'Verified Client (Demo)',
      customerRole: `${pro.city} Customer (Demo)`,
      rating: reviewRating,
      comment: reviewComment.trim(),
      projectType: reviewProject.trim() || `${pro.profession} Service`,
    });
    setReviewComment('');
    setReviewProject('');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6 print-container">
        {/* Top Action Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm no-print">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="font-semibold text-[#142B4A]">Unique ProPass URL:</span>
            <code className="rounded-lg bg-[#F5F7FA] px-2.5 py-1 font-mono text-[#2864DC] border border-slate-200">
              propass.in/p/{pro.username}
            </code>
            <button
              onClick={handleCopyShareLink}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#142B4A]"
              title="Copy URL"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => toggleFavorite(pro.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                isFav
                  ? 'border-rose-200 bg-rose-50 text-rose-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-rose-500' : ''}`} />
              {isFav ? 'Saved' : 'Save'}
            </button>
            <button
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-slate-50"
            >
              <Share2 className="h-3.5 w-3.5 text-[#2864DC]" />
              Share Profile
            </button>
            <button
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5 text-[#13B8A6]" />
              Download PDF
            </button>
            <button
              onClick={() => setReportModalOpen(true)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-red-600"
            >
              <Flag className="h-3.5 w-3.5" />
              Report
            </button>
          </div>
        </div>

        {/* DIGITAL IDENTITY HEADER CARD */}
        <div className="rounded-3xl bg-[#142B4A] text-white p-6 sm:p-8 shadow-idcard border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <img
                src={pro.avatar}
                alt={pro.fullName}
                className="h-24 w-24 sm:h-28 sm:w-28 rounded-3xl border-2 border-[#13B8A6]/70 bg-white object-cover shrink-0"
              />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {pro.fullName}
                  </h1>
                  <VerificationBadge status={pro.verificationStatus} level={pro.verificationLevel} />
                </div>
                <p className="text-base font-semibold text-[#7FF4E7]">
                  {pro.profession} — {pro.specialization}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#13B8A6]" />
                    {pro.city} ({pro.serviceAreas.slice(0, 3).join(', ')})
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-[#13B8A6]" />
                    {pro.yearsExperience} Years Experience
                  </span>
                </div>
              </div>
            </div>

            {/* Right Pass Summary & CTA */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-between rounded-2xl bg-white/10 p-4 border border-white/10">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-[11px] text-slate-300">Rating</p>
                  <p className="mt-0.5 flex items-center justify-center gap-1 text-lg font-extrabold">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    {pro.rating.toFixed(1)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-300">Projects</p>
                  <p className="mt-0.5 text-lg font-extrabold">{pro.completedProjects}</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-300">Rate</p>
                  <p className="mt-0.5 text-sm font-bold text-[#7FF4E7]">{pro.hourlyRate}</p>
                </div>
              </div>

              <button
                onClick={() => setContactOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#2864DC] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1F52BD] transition-colors no-print"
              >
                <MessageSquarePlus className="h-4 w-4" />
                Request Service / Contact
              </button>
            </div>
          </div>

          {/* Demo Verification Disclaimer Strip */}
          <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <QrCode className="h-4 w-4 text-[#13B8A6]" />
              ProPass Digital ID #{pro.id.toUpperCase()} • {pro.availability}
            </span>
            <span className="text-slate-400">
              {pro.verificationNote || 'Simulated demonstration verification record'}
            </span>
          </div>
        </div>

        {/* MAIN CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* About */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <h2 className="text-base font-bold text-[#142B4A] mb-2">About {pro.fullName}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{pro.about}</p>
            </section>

            {/* Verification Pipeline */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#13B8A6]" />
                  <h2 className="text-base font-bold text-[#142B4A]">
                    4-Level Verification Record
                  </h2>
                </div>
                <VerificationBadge status={pro.verificationStatus} level={pro.verificationLevel} />
              </div>
              <VerificationPipeline level={pro.verificationLevel} checklist={pro.checklist} />
            </section>

            {/* Certifications */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <div className="flex items-center gap-2 mb-4">
                <Award className="h-5 w-5 text-[#2864DC]" />
                <h2 className="text-base font-bold text-[#142B4A]">
                  Certifications & Trade Credentials ({pro.certifications.length})
                </h2>
              </div>
              {pro.certifications.length === 0 ? (
                <p className="text-sm text-slate-500">No certifications uploaded yet.</p>
              ) : (
                <div className="space-y-3">
                  {pro.certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F5F7FA] p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-[#2864DC] shrink-0">
                          <FileCheck2 className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-bold text-[#142B4A]">{cert.name}</h3>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                cert.status === 'verified'
                                  ? 'bg-[#E9FAF8] text-[#0B7469]'
                                  : cert.status === 'rejected'
                                  ? 'bg-red-50 text-red-700'
                                  : 'bg-amber-50 text-amber-700'
                              }`}
                            >
                              {cert.status === 'verified' ? 'Verified (Demo)' : cert.status}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {cert.issuingAuthority} • Issued {cert.issueDate}
                            {cert.expiryDate ? ` • Valid until ${cert.expiryDate}` : ''}
                          </p>
                        </div>
                      </div>
                      {cert.documentPreviewUrl && (
                        <button
                          onClick={() =>
                            setPreviewImg({
                              title: cert.name,
                              subtitle: `${cert.issuingAuthority} • ${cert.documentName}`,
                              url: cert.documentPreviewUrl!,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-slate-50 shrink-0 no-print"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Inspect Document
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Work Portfolio Gallery */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <h2 className="text-base font-bold text-[#142B4A] mb-4">
                Work Portfolio Gallery ({pro.portfolio.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pro.portfolio.map((item) => (
                  <div
                    key={item.id}
                    onClick={() =>
                      setPreviewImg({
                        title: item.title,
                        subtitle: `${item.location} • ${item.completedAt}`,
                        url: item.imageUrl,
                      })
                    }
                    className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white hover:shadow-card transition-all"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-44 w-full object-cover group-hover:scale-[1.02] transition-transform"
                    />
                    <div className="p-4">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2864DC]">
                        {item.category}
                      </span>
                      <h3 className="mt-1 text-sm font-bold text-[#142B4A]">{item.title}</h3>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-2">{item.description}</p>
                      <p className="mt-2 text-[11px] text-slate-400">
                        {item.location} • {item.completedAt}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Work Experience */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <h2 className="text-base font-bold text-[#142B4A] mb-4">Work Experience</h2>
              {pro.experience.length === 0 ? (
                <p className="text-sm text-slate-500">Independent specialist experience.</p>
              ) : (
                <div className="space-y-4">
                  {pro.experience.map((exp) => (
                    <div key={exp.id} className="border-l-2 border-[#2864DC] pl-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#142B4A]">{exp.role}</h3>
                        <span className="text-xs font-medium text-slate-500">{exp.duration}</span>
                      </div>
                      <p className="text-xs font-semibold text-[#2864DC]">{exp.organization}</p>
                      <p className="mt-1 text-xs text-slate-600">{exp.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Customer Reviews */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#142B4A]">
                    Customer Reviews ({proReviews.length})
                  </h2>
                  <p className="text-xs text-slate-500">
                    Simulated demonstration reviews & live customer feedback
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-xl bg-amber-50 px-3 py-1.5 border border-amber-200">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-extrabold text-[#142B4A]">
                    {pro.rating.toFixed(1)}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {proReviews.length === 0 ? (
                  <p className="text-sm text-slate-500">No reviews yet. Be the first to review!</p>
                ) : (
                  proReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-[#142B4A]">{rev.customerName}</p>
                          <p className="text-[11px] text-slate-500">
                            {rev.customerRole} • {rev.projectType}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-0.5">
                            {[...Array(rev.rating)].map((_, idx) => (
                              <Star key={idx} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                          {!rev.reported && (
                            <button
                              onClick={() => reportReview(rev.id, 'Flagged by visitor for review')}
                              title="Report review"
                              className="text-slate-400 hover:text-red-500 no-print"
                            >
                              <Flag className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {rev.comment}
                      </p>
                      <p className="text-[10px] text-slate-400">{rev.createdAt}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Leave a Review Form */}
              <form
                onSubmit={handleAddReview}
                className="rounded-xl border border-slate-200 bg-white p-4 space-y-3 no-print"
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#142B4A]">
                  Leave a Customer Review
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    placeholder="Your Name"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#2864DC] focus:outline-none"
                  />
                  <input
                    placeholder="Service / Project Type"
                    value={reviewProject}
                    onChange={(e) => setReviewProject(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#2864DC] focus:outline-none"
                  />
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white"
                  >
                    <option value={5}>5 ★ — Excellent</option>
                    <option value={4}>4 ★ — Very Good</option>
                    <option value={3}>3 ★ — Good</option>
                    <option value={2}>2 ★ — Fair</option>
                    <option value={1}>1 ★ — Poor</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <input
                    required
                    placeholder="Share your experience with this professional..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#2864DC] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D3E6A]"
                  >
                    Post Review
                  </button>
                </div>
              </form>
            </section>
          </div>

          {/* Right Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Skills & Expertise */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <h2 className="text-base font-bold text-[#142B4A] mb-4">Skills & Proficiency</h2>
              <div className="space-y-3">
                {pro.skills.map((skill) => {
                  const pct =
                    skill.level === 'Master'
                      ? '96%'
                      : skill.level === 'Advanced'
                      ? '82%'
                      : skill.level === 'Intermediate'
                      ? '65%'
                      : '45%';
                  return (
                    <div key={skill.id}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-[#142B4A]">{skill.name}</span>
                        <span className="font-medium text-[#2864DC]">{skill.level}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#2864DC] to-[#13B8A6]"
                          style={{ width: pct }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
              <h2 className="text-base font-bold text-[#142B4A]">Contact & Service Areas</h2>
              <div className="space-y-2.5 text-sm text-slate-700">
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#2864DC]" />
                  <span>{pro.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#2864DC]" />
                  <span className="truncate">{pro.email}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#13B8A6] mt-0.5 shrink-0" />
                  <div className="flex flex-wrap gap-1.5">
                    {pro.serviceAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md bg-[#F5F7FA] px-2 py-0.5 text-xs text-slate-700 border border-slate-200"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setContactOpen(true)}
                className="w-full rounded-xl bg-[#2864DC] py-2.5 text-sm font-semibold text-white hover:bg-[#1F52BD] no-print"
              >
                Send Service Enquiry
              </button>
            </div>

            {/* Quick Trust Summary */}
            <div className="rounded-2xl border border-[#13B8A6]/30 bg-[#E9FAF8]/60 p-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B7469]">
                <CheckCircle2 className="h-4 w-4 text-[#13B8A6]" />
                ProPass Identity Standard
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                This digital identity card consolidates trade licenses, project evidence, and
                customer ratings into one tamper-evident public URL.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Image / Certificate Preview Modal */}
      {previewImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#091526]/75 p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
              <div>
                <h4 className="text-sm font-bold text-[#142B4A]">{previewImg.title}</h4>
                {previewImg.subtitle && (
                  <p className="text-xs text-slate-500">{previewImg.subtitle}</p>
                )}
              </div>
              <button
                onClick={() => setPreviewImg(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 bg-[#F5F7FA]">
              <img
                src={previewImg.url}
                alt={previewImg.title}
                className="w-full max-h-[70vh] object-contain rounded-xl bg-white border border-slate-200"
              />
            </div>
          </div>
        </div>
      )}

      {/* Report Profile Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#091526]/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-[#142B4A]">Report {pro.fullName}</h3>
            <p className="text-xs text-slate-500">
              Help keep ProPass trustworthy. Reports are reviewed by the Admin Trust & Safety team.
            </p>
            <textarea
              rows={3}
              placeholder="Describe the issue (e.g. inaccurate credential, pricing dispute, spam)..."
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              className="w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-[#2864DC] focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setReportModalOpen(false)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (reportReason.trim()) {
                    reportProfile(pro.id, reportReason.trim());
                    setReportReason('');
                    setReportModalOpen(false);
                  }
                }}
                className="rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}

      <ServiceRequestModal
        professional={contactOpen ? pro : null}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
};
