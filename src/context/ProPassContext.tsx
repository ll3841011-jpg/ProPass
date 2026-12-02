import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AppNotification,
  AuthSession,
  CertificationItem,
  CustomerUser,
  PortfolioItem,
  ProfessionalProfile,
  ReportedProfile,
  ReviewItem,
  ServiceRequest,
  ServiceRequestStatus,
  UserRole,
  VerificationStatus,
} from '../types/propass';
import {
  INITIAL_CUSTOMERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFESSIONALS,
  INITIAL_REPORTED_PROFILES,
  INITIAL_REQUESTS,
  INITIAL_REVIEWS,
} from '../data/mockData';

const STORAGE_KEY = 'propass_prototype_state_v1';

interface StoredState {
  professionals: ProfessionalProfile[];
  reviews: ReviewItem[];
  requests: ServiceRequest[];
  customers: CustomerUser[];
  reportedProfiles: ReportedProfile[];
  notifications: AppNotification[];
  favorites: string[];
  session: AuthSession;
}

const DEFAULT_SESSION: AuthSession = {
  role: 'guest',
  userId: 'guest',
  name: 'Guest Visitor',
  email: '',
};

function loadInitialState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredState>;
      if (parsed.professionals && parsed.professionals.length > 0) {
        return {
          professionals: parsed.professionals,
          reviews: parsed.reviews || INITIAL_REVIEWS,
          requests: parsed.requests || INITIAL_REQUESTS,
          customers: parsed.customers || INITIAL_CUSTOMERS,
          reportedProfiles: parsed.reportedProfiles || INITIAL_REPORTED_PROFILES,
          notifications: parsed.notifications || INITIAL_NOTIFICATIONS,
          favorites: parsed.favorites || ['pro-1', 'pro-3'],
          session: parsed.session || DEFAULT_SESSION,
        };
      }
    }
  } catch {
    // Fallback to initial demo state
  }
  return {
    professionals: INITIAL_PROFESSIONALS,
    reviews: INITIAL_REVIEWS,
    requests: INITIAL_REQUESTS,
    customers: INITIAL_CUSTOMERS,
    reportedProfiles: INITIAL_REPORTED_PROFILES,
    notifications: INITIAL_NOTIFICATIONS,
    favorites: ['pro-1', 'pro-3'],
    session: DEFAULT_SESSION,
  };
}

interface ProPassContextValue {
  professionals: ProfessionalProfile[];
  reviews: ReviewItem[];
  requests: ServiceRequest[];
  customers: CustomerUser[];
  reportedProfiles: ReportedProfile[];
  notifications: AppNotification[];
  favorites: string[];
  session: AuthSession;
  activeProfessional: ProfessionalProfile | undefined;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  loginAs: (role: UserRole, professionalId?: string, customName?: string, customEmail?: string) => void;
  logout: () => void;
  registerProfessional: (profile: ProfessionalProfile) => void;
  updateProfessional: (id: string, updates: Partial<ProfessionalProfile>) => void;
  addCertification: (proId: string, cert: CertificationItem) => void;
  addPortfolioItem: (proId: string, item: PortfolioItem) => void;
  toggleFavorite: (proId: string) => void;
  submitServiceRequest: (req: Omit<ServiceRequest, 'id' | 'status' | 'createdAt'>) => void;
  updateRequestStatus: (reqId: string, status: ServiceRequestStatus, notes?: string) => void;
  addReview: (review: Omit<ReviewItem, 'id' | 'createdAt' | 'reported' | 'status' | 'isDemoData'>) => void;
  reportReview: (reviewId: string, reason: string) => void;
  moderateReview: (reviewId: string, action: 'hide' | 'publish' | 'dismiss_report') => void;
  reportProfile: (proId: string, reason: string) => void;
  resolveReportedProfile: (reportId: string, action: 'resolved' | 'dismissed') => void;
  verifyProfessional: (
    proId: string,
    status: VerificationStatus,
    level: 1 | 2 | 3 | 4,
    note?: string
  ) => void;
  reviewCertification: (
    proId: string,
    certId: string,
    status: 'verified' | 'rejected',
    reason?: string
  ) => void;
  toggleProfessionalSuspension: (proId: string) => void;
  toggleCustomerSuspension: (custId: string) => void;
  incrementProfileView: (proId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetDemoData: () => void;
}

const ProPassContext = createContext<ProPassContextValue | null>(null);

export const ProPassProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StoredState>(loadInitialState);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors on large uploaded images
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const pushNotification = (
    notif: Omit<AppNotification, 'id' | 'read' | 'createdAt'>,
    prev: AppNotification[]
  ): AppNotification[] => {
    const newItem: AppNotification = {
      ...notif,
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      read: false,
      createdAt: 'Just now',
    };
    return [newItem, ...prev].slice(0, 30);
  };

  const loginAs = (
    role: UserRole,
    professionalId?: string,
    customName?: string,
    customEmail?: string
  ) => {
    if (role === 'professional') {
      const targetPro =
        state.professionals.find((p) => p.id === professionalId) || state.professionals[0];
      setState((prev) => ({
        ...prev,
        session: {
          role: 'professional',
          userId: targetPro.id,
          name: targetPro.fullName,
          email: targetPro.email,
          professionalId: targetPro.id,
        },
      }));
      showToast(`Signed in as ${targetPro.fullName} (Professional)`);
    } else if (role === 'customer') {
      const cust = state.customers[0];
      setState((prev) => ({
        ...prev,
        session: {
          role: 'customer',
          userId: cust.id,
          name: customName || cust.name,
          email: customEmail || cust.email,
        },
      }));
      showToast(`Signed in as ${customName || cust.name} (Customer / Business)`);
    } else if (role === 'admin') {
      setState((prev) => ({
        ...prev,
        session: {
          role: 'admin',
          userId: 'admin-1',
          name: 'ProPass Trust & Safety Admin',
          email: 'admin@propass.in',
        },
      }));
      showToast('Signed in to ProPass Admin Console');
    } else {
      setState((prev) => ({ ...prev, session: DEFAULT_SESSION }));
    }
  };

  const logout = () => {
    setState((prev) => ({ ...prev, session: DEFAULT_SESSION }));
    showToast('Signed out of ProPass');
  };

  const registerProfessional = (profile: ProfessionalProfile) => {
    setState((prev) => ({
      ...prev,
      professionals: [profile, ...prev.professionals],
      session: {
        role: 'professional',
        userId: profile.id,
        name: profile.fullName,
        email: profile.email,
        professionalId: profile.id,
      },
      notifications: pushNotification(
        {
          recipientRole: 'admin',
          title: 'New Professional Registration',
          message: `${profile.fullName} (${profile.profession}) submitted a ProPass application for verification.`,
          type: 'warning',
          link: '/admin/verifications',
        },
        prev.notifications
      ),
    }));
    showToast('ProPass profile created! Verification status: Pending.');
  };

  const updateProfessional = (id: string, updates: Partial<ProfessionalProfile>) => {
    setState((prev) => ({
      ...prev,
      professionals: prev.professionals.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
    showToast('Profile updated successfully');
  };

  const addCertification = (proId: string, cert: CertificationItem) => {
    setState((prev) => ({
      ...prev,
      professionals: prev.professionals.map((p) =>
        p.id === proId
          ? {
              ...p,
              certifications: [cert, ...p.certifications],
              checklist: { ...p.checklist, documentsSubmitted: true },
            }
          : p
      ),
      notifications: pushNotification(
        {
          recipientRole: 'admin',
          title: 'New Certificate Uploaded',
          message: `Credential "${cert.name}" uploaded for verification review.`,
          type: 'info',
          link: '/admin/verifications',
        },
        prev.notifications
      ),
    }));
    showToast('Certification uploaded and queued for review');
  };

  const addPortfolioItem = (proId: string, item: PortfolioItem) => {
    setState((prev) => ({
      ...prev,
      professionals: prev.professionals.map((p) =>
        p.id === proId ? { ...p, portfolio: [item, ...p.portfolio] } : p
      ),
    }));
    showToast('Project added to portfolio');
  };

  const toggleFavorite = (proId: string) => {
    setState((prev) => {
      const exists = prev.favorites.includes(proId);
      const next = exists
        ? prev.favorites.filter((id) => id !== proId)
        : [...prev.favorites, proId];
      return { ...prev, favorites: next };
    });
  };

  const submitServiceRequest = (req: Omit<ServiceRequest, 'id' | 'status' | 'createdAt'>) => {
    const newReq: ServiceRequest = {
      ...req,
      id: `req-${Date.now().toString().slice(-4)}`,
      status: 'Pending',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      requests: [newReq, ...prev.requests],
      notifications: pushNotification(
        {
          recipientRole: 'professional',
          recipientId: req.professionalId,
          title: 'New Service Enquiry',
          message: `${req.customerName} submitted "${req.title}" (${req.preferredDate}).`,
          type: 'info',
          link: '/dashboard/requests',
        },
        prev.notifications
      ),
    }));
    showToast(`Service request sent to ${req.professionalName}`);
  };

  const updateRequestStatus = (reqId: string, status: ServiceRequestStatus, notes?: string) => {
    setState((prev) => {
      const target = prev.requests.find((r) => r.id === reqId);
      const updatedReqs = prev.requests.map((r) =>
        r.id === reqId ? { ...r, status, notes: notes ?? r.notes } : r
      );
      const updatedPros =
        status === 'Completed' && target && target.status !== 'Completed'
          ? prev.professionals.map((p) =>
              p.id === target.professionalId
                ? { ...p, completedProjects: p.completedProjects + 1 }
                : p
            )
          : prev.professionals;

      return {
        ...prev,
        requests: updatedReqs,
        professionals: updatedPros,
        notifications: target
          ? pushNotification(
              {
                recipientRole: 'customer',
                title: `Request ${status}`,
                message: `${target.professionalName} marked "${target.title}" as ${status}.`,
                type: status === 'Rejected' ? 'warning' : 'success',
                link: '/professionals',
              },
              prev.notifications
            )
          : prev.notifications,
      };
    });
    showToast(`Request updated to ${status}`);
  };

  const addReview = (
    review: Omit<ReviewItem, 'id' | 'createdAt' | 'reported' | 'status' | 'isDemoData'>
  ) => {
    const newReview: ReviewItem = {
      ...review,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
      reported: false,
      status: 'published',
      isDemoData: true,
    };
    setState((prev) => {
      const nextReviews = [newReview, ...prev.reviews];
      const proReviews = nextReviews.filter(
        (r) => r.professionalId === review.professionalId && r.status === 'published'
      );
      const avg =
        proReviews.length > 0
          ? Number(
              (proReviews.reduce((acc, r) => acc + r.rating, 0) / proReviews.length).toFixed(1)
            )
          : 5;
      return {
        ...prev,
        reviews: nextReviews,
        professionals: prev.professionals.map((p) =>
          p.id === review.professionalId
            ? { ...p, rating: avg, reviewCount: p.reviewCount + 1 }
            : p
        ),
        notifications: pushNotification(
          {
            recipientRole: 'professional',
            recipientId: review.professionalId,
            title: 'New Customer Review',
            message: `${review.customerName} left a ${review.rating}★ review.`,
            type: 'success',
            link: '/dashboard',
          },
          prev.notifications
        ),
      };
    });
    showToast('Review published! Thank you for your feedback.');
  };

  const reportReview = (reviewId: string, reason: string) => {
    setState((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) =>
        r.id === reviewId ? { ...r, reported: true, reportReason: reason } : r
      ),
      notifications: pushNotification(
        {
          recipientRole: 'admin',
          title: 'Review Reported',
          message: `A customer review was flagged for moderation: "${reason}".`,
          type: 'warning',
          link: '/admin',
        },
        prev.notifications
      ),
    }));
    showToast('Review flagged for Admin moderation');
  };

  const moderateReview = (reviewId: string, action: 'hide' | 'publish' | 'dismiss_report') => {
    setState((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) => {
        if (r.id !== reviewId) return r;
        if (action === 'hide') return { ...r, status: 'hidden', reported: false };
        if (action === 'publish') return { ...r, status: 'published', reported: false };
        return { ...r, reported: false };
      }),
    }));
    showToast(
      action === 'hide'
        ? 'Review hidden from public profile'
        : action === 'publish'
        ? 'Review restored'
        : 'Report dismissed'
    );
  };

  const reportProfile = (proId: string, reason: string) => {
    const pro = state.professionals.find((p) => p.id === proId);
    if (!pro) return;
    const report: ReportedProfile = {
      id: `rep-${Date.now()}`,
      professionalId: proId,
      professionalName: pro.fullName,
      reportedBy: state.session.name || 'Visitor',
      reason,
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'open',
    };
    setState((prev) => ({
      ...prev,
      reportedProfiles: [report, ...prev.reportedProfiles],
      notifications: pushNotification(
        {
          recipientRole: 'admin',
          title: 'Profile Reported',
          message: `${pro.fullName} was reported: ${reason}`,
          type: 'warning',
          link: '/admin',
        },
        prev.notifications
      ),
    }));
    showToast('Report submitted to ProPass Trust & Safety');
  };

  const resolveReportedProfile = (reportId: string, action: 'resolved' | 'dismissed') => {
    setState((prev) => ({
      ...prev,
      reportedProfiles: prev.reportedProfiles.map((r) =>
        r.id === reportId ? { ...r, status: action } : r
      ),
    }));
    showToast(`Profile report marked as ${action}`);
  };

  const verifyProfessional = (
    proId: string,
    status: VerificationStatus,
    level: 1 | 2 | 3 | 4,
    note?: string
  ) => {
    setState((prev) => {
      const target = prev.professionals.find((p) => p.id === proId);
      return {
        ...prev,
        professionals: prev.professionals.map((p) =>
          p.id === proId
            ? {
                ...p,
                verificationStatus: status,
                verificationLevel: level,
                verificationNote: note || p.verificationNote,
                checklist: {
                  identitySubmitted: level >= 1,
                  documentsSubmitted: level >= 2,
                  skillsReviewed: level >= 3,
                  adminApproved: status === 'verified' && level === 4,
                },
              }
            : p
        ),
        notifications: target
          ? pushNotification(
              {
                recipientRole: 'professional',
                recipientId: proId,
                title:
                  status === 'verified'
                    ? 'ProPass Verification Approved!'
                    : status === 'rejected'
                    ? 'Verification Requires Attention'
                    : 'Verification Status Updated',
                message:
                  note ||
                  `${target.fullName} verification updated to Level ${level} (${status}).`,
                type: status === 'verified' ? 'success' : status === 'rejected' ? 'warning' : 'info',
                link: '/dashboard',
              },
              prev.notifications
            )
          : prev.notifications,
      };
    });
    showToast(`Verification updated: Level ${level} (${status})`);
  };

  const reviewCertification = (
    proId: string,
    certId: string,
    status: 'verified' | 'rejected',
    reason?: string
  ) => {
    setState((prev) => ({
      ...prev,
      professionals: prev.professionals.map((p) => {
        if (p.id !== proId) return p;
        const updatedCerts = p.certifications.map((c) =>
          c.id === certId ? { ...c, status, rejectionReason: reason } : c
        );
        const anyVerified = updatedCerts.some((c) => c.status === 'verified');
        return {
          ...p,
          certifications: updatedCerts,
          checklist: { ...p.checklist, skillsReviewed: anyVerified || p.checklist.skillsReviewed },
        };
      }),
    }));
    showToast(`Certificate ${status}`);
  };

  const toggleProfessionalSuspension = (proId: string) => {
    setState((prev) => ({
      ...prev,
      professionals: prev.professionals.map((p) =>
        p.id === proId
          ? { ...p, accountStatus: p.accountStatus === 'active' ? 'suspended' : 'active' }
          : p
      ),
    }));
    showToast('Professional account status updated');
  };

  const toggleCustomerSuspension = (custId: string) => {
    setState((prev) => ({
      ...prev,
      customers: prev.customers.map((c) =>
        c.id === custId ? { ...c, status: c.status === 'active' ? 'suspended' : 'active' } : c
      ),
    }));
    showToast('Customer account status updated');
  };

  const incrementProfileView = (proId: string) => {
    setState((prev) => ({
      ...prev,
      professionals: prev.professionals.map((p) =>
        p.id === proId ? { ...p, profileViews: p.profileViews + 1 } : p
      ),
    }));
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      professionals: INITIAL_PROFESSIONALS,
      reviews: INITIAL_REVIEWS,
      requests: INITIAL_REQUESTS,
      customers: INITIAL_CUSTOMERS,
      reportedProfiles: INITIAL_REPORTED_PROFILES,
      notifications: INITIAL_NOTIFICATIONS,
      favorites: ['pro-1', 'pro-3'],
      session: DEFAULT_SESSION,
    });
    showToast('Prototype demo data reset to defaults');
  };

  const activeProfessional =
    state.session.role === 'professional'
      ? state.professionals.find((p) => p.id === state.session.professionalId) ||
        state.professionals[0]
      : state.professionals[0];

  return (
    <ProPassContext.Provider
      value={{
        professionals: state.professionals,
        reviews: state.reviews,
        requests: state.requests,
        customers: state.customers,
        reportedProfiles: state.reportedProfiles,
        notifications: state.notifications,
        favorites: state.favorites,
        session: state.session,
        activeProfessional,
        toastMessage,
        showToast,
        loginAs,
        logout,
        registerProfessional,
        updateProfessional,
        addCertification,
        addPortfolioItem,
        toggleFavorite,
        submitServiceRequest,
        updateRequestStatus,
        addReview,
        reportReview,
        moderateReview,
        reportProfile,
        resolveReportedProfile,
        verifyProfessional,
        reviewCertification,
        toggleProfessionalSuspension,
        toggleCustomerSuspension,
        incrementProfileView,
        markNotificationRead,
        markAllNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </ProPassContext.Provider>
  );
};

export function useProPass() {
  const ctx = useContext(ProPassContext);
  if (!ctx) {
    throw new Error('useProPass must be used within ProPassProvider');
  }
  return ctx;
}
