export interface User {
  id: string;
  firebaseUid: string;
  phone: string;
  name?: string;
  email?: string;
  state?: string;
  district?: string;
  ward?: string;
  pincode?: string;
  age?: number;
  income?: string;
  occupation?: string;
  caste?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  lifeEvents: string[];
  karmaPoints: number;
  role: 'CITIZEN' | 'ADMIN';
  language: 'en' | 'hi' | 'ta' | 'bn';
  createdAt: string;
  updatedAt: string;
  _count?: { complaints: number; rtis: number };
}

export type ComplaintStatus = 'OPEN' | 'IN_REVIEW' | 'IN_PROGRESS' | 'RESOLVED' | 'REJECTED' | 'ESCALATED';
export type ComplaintCategory = 'ROADS' | 'WATER' | 'ELECTRICITY' | 'GARBAGE' | 'DRAINAGE' | 'STREETLIGHTS' | 'PARKS' | 'HEALTH' | 'EDUCATION' | 'SAFETY' | 'OTHER';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface ComplaintUpdate {
  id: string;
  complaintId: string;
  message: string;
  updatedBy: string;
  createdAt: string;
}

export interface Complaint {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  status: ComplaintStatus;
  priority: Priority;
  ward: string;
  district: string;
  state: string;
  lat?: number;
  lng?: number;
  address?: string;
  photoUrls: string[];
  department?: string;
  voteCount: number;
  resolvedAt?: string;
  createdAt: string;
  updatedAt: string;
  user?: { name?: string };
  updates?: ComplaintUpdate[];
  _count?: { votes: number; updates: number };
}

export interface Scheme {
  id: string;
  name: string;
  nameHi?: string;
  description: string;
  ministry: string;
  state?: string;
  minAge?: number;
  maxAge?: number;
  maxIncome?: number;
  occupation: string[];
  caste: string[];
  gender?: string;
  category: string;
  benefits: string;
  applyUrl?: string;
  lifeEvents: string[];
  isActive: boolean;
  createdAt: string;
  aiScore?: number;
  aiReason?: string;
}

export interface MLA {
  id: string;
  name: string;
  constituency: string;
  party: string;
  state: string;
  photo?: string;
  civicScore: number;
  resolvedCount: number;
  pendingCount: number;
  complaintStats?: Array<{ status: string; _count: number }>;
}

export interface RTIRequest {
  id: string;
  userId: string;
  subject: string;
  department: string;
  state: string;
  draftText: string;
  status: 'DRAFT' | 'FILED' | 'ACKNOWLEDGED' | 'RESPONDED';
  filedAt?: string;
  dueDate?: string;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

export interface ComplaintStats {
  total: number;
  byStatus: Array<{ status: string; _count: number }>;
  byCategory: Array<{ category: string; _count: number }>;
  mapPoints: Array<{ id: string; lat: number; lng: number; category: string; status: string; title: string }>;
}

export interface UserStats {
  totalComplaints: number;
  resolvedComplaints: number;
  totalRTIs: number;
  totalVotes: number;
  resolutionRate: number;
}
