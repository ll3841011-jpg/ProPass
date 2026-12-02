export type UserRole = 'guest' | 'professional' | 'customer' | 'admin';

export type ProfessionCategory =
  | 'Electrician'
  | 'Plumber'
  | 'Mechanic'
  | 'AC Technician'
  | 'Carpenter'
  | 'Painter'
  | 'Welder'
  | 'Appliance Repair'
  | 'Construction'
  | 'Solar Technician';

export type AvailabilityStatus =
  | 'Available Now'
  | 'Available This Week'
  | 'Booked Until Next Week'
  | 'Emergency Only';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Master';

export interface SkillItem {
  id: string;
  name: string;
  level: SkillLevel;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuingAuthority: string;
  issueDate: string;
  expiryDate?: string;
  documentName: string;
  documentPreviewUrl?: string;
  status: 'verified' | 'pending' | 'rejected';
  rejectionReason?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  completedAt: string;
  location: string;
}

export interface WorkExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  description: string;
}

export type VerificationLevel = 1 | 2 | 3 | 4;
export type VerificationStatus = 'verified' | 'pending' | 'in_review' | 'rejected';

export interface VerificationChecklist {
  identitySubmitted: boolean;
  documentsSubmitted: boolean;
  skillsReviewed: boolean;
  adminApproved: boolean;
}

export interface ProfessionalProfile {
  id: string;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  profession: ProfessionCategory;
  specialization: string;
  tagline: string;
  about: string;
  yearsExperience: number;
  city: string;
  serviceAreas: string[];
  availability: AvailabilityStatus;
  hourlyRate: string;
  avatar: string;
  verificationLevel: VerificationLevel;
  verificationStatus: VerificationStatus;
  verificationNote?: string;
  completedProjects: number;
  profileViews: number;
  rating: number;
  reviewCount: number;
  joinedDate: string;
  accountStatus: 'active' | 'suspended';
  skills: SkillItem[];
  certifications: CertificationItem[];
  portfolio: PortfolioItem[];
  experience: WorkExperienceItem[];
  checklist: VerificationChecklist;
  isDemoData: boolean;
}

export interface ReviewItem {
  id: string;
  professionalId: string;
  customerName: string;
  customerRole: string;
  rating: number;
  comment: string;
  projectType: string;
  createdAt: string;
  reported: boolean;
  reportReason?: string;
  status: 'published' | 'hidden';
  isDemoData: boolean;
}

export type ServiceRequestStatus =
  | 'Pending'
  | 'Accepted'
  | 'In Progress'
  | 'Completed'
  | 'Rejected';

export interface ServiceRequest {
  id: string;
  professionalId: string;
  professionalName: string;
  professionalProfession: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  serviceCategory: string;
  title: string;
  description: string;
  location: string;
  preferredDate: string;
  preferredTime: string;
  status: ServiceRequestStatus;
  createdAt: string;
  notes?: string;
}

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  companyOrType: string;
  status: 'active' | 'suspended';
  joinedDate: string;
}

export interface ReportedProfile {
  id: string;
  professionalId: string;
  professionalName: string;
  reportedBy: string;
  reason: string;
  createdAt: string;
  status: 'open' | 'resolved' | 'dismissed';
}

export interface AppNotification {
  id: string;
  recipientRole: 'all' | 'professional' | 'customer' | 'admin';
  recipientId?: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface AuthSession {
  role: UserRole;
  userId: string;
  name: string;
  email: string;
  professionalId?: string;
}
