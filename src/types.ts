export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'join'
  | 'averpay'
  | 'member-access'
  | 'contact'
  | 'faq'
  | 'privacy'
  | 'terms'
  | 'disclaimer'
  | 'admin';

export interface UploadedFilePayload {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  dataBase64: string;
}

export interface ApplicationFormData {
  fullName: string;
  email: string;
  country: string;
  primaryDiscipline: string;
  yearsExperience: string;
  areasOfInterest: string[];
  introduction: string;
  portfolioOrCvLink: string;
  cvFile: UploadedFilePayload | null;
  passportPhoto: UploadedFilePayload | null;
  acceptedTerms: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  department: 'general' | 'recruitment' | 'corporate' | 'support';
  subject: string;
  message: string;
}

export interface ProjectStage {
  number: number;
  name: string;
  title: string;
  description: string;
  operationalDetails: string[];
}

export interface WorkforceService {
  id: string;
  number: string;
  title: string;
  shortSummary: string;
  description: string;
  deliverables: string[];
}

export interface FAQItem {
  id: string;
  category: 'General' | 'Recruitment' | 'Projects' | 'AverPay & Payments' | 'Administration';
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  badge?: string;
}

export type CoordinationFocus =
  | 'Briefing Clarity'
  | 'Coordinator Support'
  | 'Milestone Review'
  | 'AverPay Settlement';

export interface FreelancerInsight {
  id: string;
  reference: string;
  freelancerName: string;
  discipline: string;
  country: string;
  coordinationFocus: CoordinationFocus;
  projectReference?: string;
  quote: string;
  verifiedAt: string;
}

export interface InsightSubmissionFormData {
  freelancerName: string;
  email: string;
  discipline: string;
  country: string;
  coordinationFocus: CoordinationFocus;
  projectReference: string;
  quote: string;
  acceptedPublication: boolean;
}

