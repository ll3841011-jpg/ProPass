import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ClipboardList,
  Filter,
  Heart,
  MapPin,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { useProPass } from '../context/ProPassContext';
import { ProfessionalProfile } from '../types/propass';
import { ProfessionalCard } from '../components/ProfessionalCard';
import { ServiceRequestModal } from '../components/ServiceRequestModal';

export const FindProfessionalsPage: React.FC = () => {
  const { professionals, favorites, requests } = useProPass();
  const [searchParams] = useSearchParams();

  const [tab, setTab] = useState<'all' | 'favorites' | 'requests'>('all');
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [professionFilter, setProfessionFilter] = useState(searchParams.get('category') || 'All');
  const [cityFilter, setCityFilter] = useState('All');
  const [minExp, setMinExp] = useState(0);
  const [minRating, setMinRating] = useState(0);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [availabilityFilter, setAvailabilityFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'relevant' | 'rating' | 'experience' | 'recent'>('relevant');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedPro, setSelectedPro] = useState<ProfessionalProfile | null>(null);

  const cities = useMemo(
    () => ['All', ...Array.from(new Set(professionals.map((p) => p.city)))],
    [professionals]
  );

  const professions = useMemo(
    () => ['All', ...Array.from(new Set(professionals.map((p) => p.profession)))],
    [professionals]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = professionals.filter((p) => {
      if (p.accountStatus === 'suspended') return false;
      if (tab === 'favorites' && !favorites.includes(p.id)) return false;
      if (professionFilter !== 'All' && p.profession !== professionFilter) return false;
      if (cityFilter !== 'All' && p.city !== cityFilter) return false;
      if (p.yearsExperience < minExp) return false;
      if (p.rating < minRating) return false;
      if (verifiedOnly && p.verificationStatus !== 'verified') return false;
      if (availabilityFilter !== 'All' && p.availability !== availabilityFilter) return false;
      if (q) {
        const hay = `${p.fullName} ${p.profession} ${p.specialization} ${p.city} ${p.serviceAreas.join(
          ' '
        )} ${p.skills.map((s) => s.name).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...base].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating || b.reviewCount - a.reviewCount;
      if (sortBy === 'experience') return b.yearsExperience - a.yearsExperience;
      if (sortBy === 'recent') return b.joinedDate.localeCompare(a.joinedDate);
      // Most Relevant: verified first, then rating * reviews
      const aScore = (a.verificationStatus === 'verified' ? 100 : 0) + a.rating * 10;
      const bScore = (b.verificationStatus === 'verified' ? 100 : 0) + b.rating * 10;
      return bScore - aScore;
    });
  }, [
    professionals,
    tab,
    favorites,
    query,
    professionFilter,
    cityFilter,
    minExp,
    minRating,
    verifiedOnly,
    availabilityFilter,
    sortBy,
  ]);

  const resetFilters = () => {
    setQuery('');
    setProfessionFilter('All');
    setCityFilter('All');
    setMinExp(0);
    setMinRating(0);
    setVerifiedOnly(false);
    setAvailabilityFilter('All');
    setSortBy('relevant');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Top Discovery Header */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-[#142B4A]">
                Find Verified Skilled Professionals
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Discover, compare credentials, save favourites, and submit direct service requests.
              </p>
            </div>

            {/* Customer Workspace Tabs */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setTab('all')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  tab === 'all'
                    ? 'bg-[#142B4A] text-white'
                    : 'bg-[#F5F7FA] text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                Directory ({professionals.filter((p) => p.accountStatus === 'active').length})
              </button>
              <button
                onClick={() => setTab('favorites')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  tab === 'favorites'
                    ? 'bg-[#142B4A] text-white'
                    : 'bg-[#F5F7FA] text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                <Heart className="h-3.5 w-3.5" />
                Saved Favourites ({favorites.length})
              </button>
              <button
                onClick={() => setTab('requests')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  tab === 'requests'
                    ? 'bg-[#142B4A] text-white'
                    : 'bg-[#F5F7FA] text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                <ClipboardList className="h-3.5 w-3.5" />
                My Service Requests ({requests.length})
              </button>
            </div>
          </div>

          {tab !== 'requests' && (
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search electricians, plumbers, mechanics..."
                  className="w-full rounded-xl border border-slate-200 bg-[#F5F7FA] pl-10 pr-4 py-2.5 text-sm focus:border-[#2864DC] focus:bg-white focus:outline-none"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'relevant' | 'rating' | 'experience' | 'recent')
                }
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-[#142B4A]"
              >
                <option value="relevant">Sort: Most Relevant</option>
                <option value="rating">Sort: Highest Rated</option>
                <option value="experience">Sort: Most Experienced</option>
                <option value="recent">Sort: Recently Joined</option>
              </select>
              <button
                onClick={() => setMobileFiltersOpen((o) => !o)}
                className="lg:hidden inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#142B4A]"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
            </div>
          )}
        </div>

        {/* MY SERVICE REQUESTS VIEW */}
        {tab === 'requests' ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#142B4A]">Submitted Service Requests</h2>
                <p className="text-xs text-slate-500">
                  Live status synced with Professional Dashboard workflow.
                </p>
              </div>
              <button
                onClick={() => setTab('all')}
                className="rounded-xl bg-[#2864DC] px-4 py-2 text-xs font-semibold text-white"
              >
                + New Request
              </button>
            </div>

            {requests.length === 0 ? (
              <p className="py-10 text-center text-sm text-slate-500">
                No service requests submitted yet.
              </p>
            ) : (
              <div className="space-y-3">
                {requests.map((req) => (
                  <div
                    key={req.id}
                    className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono font-semibold text-slate-400">
                          #{req.id.toUpperCase()}
                        </span>
                        <h3 className="text-sm font-bold text-[#142B4A]">{req.title}</h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            req.status === 'Completed'
                              ? 'bg-[#E9FAF8] text-[#0B7469]'
                              : req.status === 'Accepted' || req.status === 'In Progress'
                              ? 'bg-[#EDF3FD] text-[#2864DC]'
                              : req.status === 'Rejected'
                              ? 'bg-red-50 text-red-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {req.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{req.description}</p>
                      <div className="flex flex-wrap gap-3 text-[11px] text-slate-500 pt-1">
                        <span>
                          Pro:{' '}
                          <Link
                            to={`/professionals/${req.professionalId}`}
                            className="font-semibold text-[#2864DC] hover:underline"
                          >
                            {req.professionalName}
                          </Link>{' '}
                          ({req.professionalProfession})
                        </span>
                        <span>
                          <MapPin className="inline h-3 w-3 mr-0.5" />
                          {req.location}
                        </span>
                        <span>
                          Schedule: {req.preferredDate} at {req.preferredTime}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* DIRECTORY + FILTERS GRID */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Filters Sidebar */}
            <aside
              className={`lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-4 ${
                mobileFiltersOpen ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#142B4A]">
                  <Filter className="h-4 w-4 text-[#2864DC]" />
                  Filters
                </span>
                <button
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2864DC] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Profession
                </label>
                <select
                  value={professionFilter}
                  onChange={(e) => setProfessionFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
                >
                  {professions.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Location / City
                </label>
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
                >
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Minimum Experience
                </label>
                <select
                  value={minExp}
                  onChange={(e) => setMinExp(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
                >
                  <option value={0}>Any Experience</option>
                  <option value={3}>3+ Years</option>
                  <option value={5}>5+ Years</option>
                  <option value={8}>8+ Years</option>
                  <option value={10}>10+ Years</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Minimum Rating
                </label>
                <select
                  value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
                >
                  <option value={0}>All Ratings</option>
                  <option value={4.5}>4.5 ★ & above</option>
                  <option value={4.8}>4.8 ★ & above</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Availability
                </label>
                <select
                  value={availabilityFilter}
                  onChange={(e) => setAvailabilityFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
                >
                  <option value="All">Any Availability</option>
                  <option value="Available Now">Available Now</option>
                  <option value="Available This Week">Available This Week</option>
                  <option value="Emergency Only">Emergency Only</option>
                  <option value="Booked Until Next Week">Booked Until Next Week</option>
                </select>
              </div>

              <label className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F5F7FA] p-3 cursor-pointer">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B4A]">
                  <ShieldCheck className="h-4 w-4 text-[#13B8A6]" />
                  Verified Only (Demo)
                </span>
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="h-4 w-4 accent-[#13B8A6]"
                />
              </label>
            </aside>

            {/* Results Grid */}
            <div className="lg:col-span-9 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  Showing <strong className="text-[#142B4A]">{filtered.length}</strong>{' '}
                  {tab === 'favorites' ? 'saved ' : ''}professionals
                </span>
                <span>All verification & review metrics are prototype demo data</span>
              </div>

              {filtered.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center space-y-3">
                  <p className="text-base font-bold text-[#142B4A]">
                    No professionals match your current filters
                  </p>
                  <p className="text-xs text-slate-500">
                    Try clearing one or more filters or broadening your search term.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="rounded-xl bg-[#2864DC] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filtered.map((pro) => (
                    <ProfessionalCard key={pro.id} pro={pro} onContact={setSelectedPro} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <ServiceRequestModal professional={selectedPro} onClose={() => setSelectedPro(null)} />
    </div>
  );
};
