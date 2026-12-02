import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Heart, MapPin, MessageSquarePlus, Star } from 'lucide-react';
import { ProfessionalProfile } from '../types/propass';
import { VerificationBadge } from './VerificationBadge';
import { useProPass } from '../context/ProPassContext';

interface ProfessionalCardProps {
  pro: ProfessionalProfile;
  onContact: (pro: ProfessionalProfile) => void;
}

export const ProfessionalCard: React.FC<ProfessionalCardProps> = ({ pro, onContact }) => {
  const { favorites, toggleFavorite } = useProPass();
  const isFav = favorites.includes(pro.id);

  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-card hover:shadow-card-hover hover:border-[#2864DC]/30 transition-all">
      <div>
        {/* Top Row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <img
              src={pro.avatar}
              alt={pro.fullName}
              className="h-14 w-14 rounded-2xl object-cover border border-slate-200 bg-slate-50 shrink-0"
            />
            <div>
              <Link
                to={`/p/${pro.username}`}
                className="text-base font-bold text-[#142B4A] group-hover:text-[#2864DC] transition-colors"
              >
                {pro.fullName}
              </Link>
              <p className="text-xs font-semibold text-[#2864DC]">{pro.profession}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {pro.city}
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Briefcase className="h-3.5 w-3.5 text-slate-400" />
                  {pro.yearsExperience} yrs exp
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => toggleFavorite(pro.id)}
            title={isFav ? 'Remove from favourites' : 'Save to favourites'}
            className={`rounded-lg p-1.5 transition-colors ${
              isFav
                ? 'bg-rose-50 text-rose-500'
                : 'text-slate-400 hover:bg-slate-100 hover:text-rose-500'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFav ? 'fill-rose-500' : ''}`} />
          </button>
        </div>

        {/* Verification & Rating */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
          <VerificationBadge status={pro.verificationStatus} level={pro.verificationLevel} />
          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-50 px-2 py-1 text-xs font-semibold text-[#142B4A] border border-slate-200/70">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{pro.rating.toFixed(1)}</span>
            <span className="font-normal text-slate-500">({pro.reviewCount})</span>
          </div>
        </div>

        {/* Specialization */}
        <p className="mt-3 text-xs text-slate-600 line-clamp-2 leading-relaxed">
          {pro.specialization}
        </p>

        {/* Top Skills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {pro.skills.slice(0, 3).map((skill) => (
            <span
              key={skill.id}
              className="rounded-md bg-[#F5F7FA] px-2 py-1 text-[11px] font-medium text-slate-700 border border-slate-200/70"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
        <span
          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
            pro.availability === 'Available Now'
              ? 'bg-emerald-50 text-emerald-700'
              : pro.availability === 'Emergency Only'
              ? 'bg-amber-50 text-amber-700'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          {pro.availability}
        </span>

        <div className="flex items-center gap-2">
          <Link
            to={`/professionals/${pro.id}`}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-slate-50 transition-colors"
          >
            View Profile
          </Link>
          <button
            onClick={() => onContact(pro)}
            className="inline-flex items-center gap-1 rounded-lg bg-[#2864DC] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1F52BD] transition-colors"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
            Contact
          </button>
        </div>
      </div>
    </div>
  );
};
