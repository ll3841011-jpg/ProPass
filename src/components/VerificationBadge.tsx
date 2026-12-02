import React from 'react';
import { AlertTriangle, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { VerificationChecklist, VerificationLevel, VerificationStatus } from '../types/propass';

interface BadgeProps {
  status: VerificationStatus;
  level?: VerificationLevel;
  compact?: boolean;
}

export const VerificationBadge: React.FC<BadgeProps> = ({ status, level, compact = false }) => {
  if (status === 'verified') {
    return (
      <span
        title="Simulated verification status for ProPass prototype demonstration"
        className="inline-flex items-center gap-1.5 rounded-full bg-[#E9FAF8] px-2.5 py-1 text-xs font-semibold text-[#0B7469] border border-[#13B8A6]/30"
      >
        <ShieldCheck className="h-3.5 w-3.5 text-[#13B8A6]" />
        <span>{compact ? 'Verified' : 'Verified (Demo)'}</span>
        {level && !compact && <span className="text-[#0E9486]/80">• L{level}</span>}
      </span>
    );
  }

  if (status === 'in_review') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF3FD] px-2.5 py-1 text-xs font-semibold text-[#184096] border border-[#2864DC]/25">
        <Clock className="h-3.5 w-3.5 text-[#2864DC]" />
        <span>{compact ? 'In Review' : 'Skills Reviewed • Pending L4'}</span>
      </span>
    );
  }

  if (status === 'rejected') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 border border-red-200">
        <AlertTriangle className="h-3.5 w-3.5 text-red-600" />
        <span>Action Required</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 border border-amber-200">
      <Clock className="h-3.5 w-3.5 text-amber-600" />
      <span>Pending Verification</span>
    </span>
  );
};

interface MeterProps {
  level: VerificationLevel;
  checklist: VerificationChecklist;
}

const LEVELS = [
  { level: 1, key: 'identitySubmitted', title: 'Level 1', label: 'Identity Submitted' },
  { level: 2, key: 'documentsSubmitted', title: 'Level 2', label: 'Documents Submitted' },
  { level: 3, key: 'skillsReviewed', title: 'Level 3', label: 'Skills / Certs Reviewed' },
  { level: 4, key: 'adminApproved', title: 'Level 4', label: 'Verified Professional' },
] as const;

export const VerificationPipeline: React.FC<MeterProps> = ({ level, checklist }) => {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {LEVELS.map((step) => {
          const completed = checklist[step.key] || level >= step.level;
          const isCurrent = !completed && level === step.level - 1;
          return (
            <div
              key={step.level}
              className={`rounded-xl border p-3.5 transition-colors ${
                completed
                  ? 'border-[#13B8A6]/40 bg-[#E9FAF8]/60'
                  : isCurrent
                  ? 'border-[#2864DC]/40 bg-[#EDF3FD]/60'
                  : 'border-slate-200 bg-slate-50/70'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    completed
                      ? 'text-[#0B7469]'
                      : isCurrent
                      ? 'text-[#2864DC]'
                      : 'text-slate-400'
                  }`}
                >
                  {step.title}
                </span>
                {completed ? (
                  <CheckCircle2 className="h-4 w-4 text-[#13B8A6]" />
                ) : (
                  <Clock className={`h-4 w-4 ${isCurrent ? 'text-[#2864DC]' : 'text-slate-300'}`} />
                )}
              </div>
              <p className="text-sm font-semibold text-[#142B4A]">{step.label}</p>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-slate-500">
        Note: Verification badges and credential checks in this prototype are clearly simulated demonstration states.
      </p>
    </div>
  );
};
