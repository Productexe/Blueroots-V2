// Frontend-only types for Blueroots
// TODO: remove mock functionality - replace with actual API types

export type CampaignStatus = 'pending' | 'approved' | 'paused' | 'rejected' | 'deleted';
export type KYCStatus = 'pending' | 'approved' | 'rejected';
export type UserRole = 'campaign_manager' | 'admin';
export type UserStatus = 'active' | 'suspended' | 'pending';
export type WithdrawalStatus = 'pending' | 'approved' | 'rejected';
export type PoliticalCategory = 'Senate' | 'Governor' | 'Local' | 'House' | 'Presidential';

export interface Campaign {
  id: string;
  title: string;
  description: string;
  goalAmount: number;
  raisedAmount: number;
  deadline: string;
  category: PoliticalCategory;
  imageUrl?: string;
  status: CampaignStatus;
  managerId: string;
  managerName: string;
  createdAt: string;
  donorCount: number;
}

export interface Donor {
  id: string;
  name: string;
  email: string;
  amount: number;
  date: string;
  campaignId: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  kycStatus: KYCStatus;
  createdAt: string;
}

export interface KYCData {
  fullName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  ssnOrEin: string;
  governmentIdUrl?: string;
  bankName: string;
  accountNumber: string;
  routingNumber: string;
  status: KYCStatus;
}

export interface Withdrawal {
  id: string;
  campaignId: string;
  campaignTitle: string;
  amount: number;
  status: WithdrawalStatus;
  requestedAt: string;
  processedAt?: string;
  managerId: string;
  managerName: string;
}

export interface DashboardStats {
  totalDonations: number;
  donorCount: number;
  averageDonation: number;
  daysRemaining?: number;
  totalCampaigns?: number;
  activeUsers?: number;
  pendingKYC?: number;
}
