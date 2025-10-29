// TODO: remove mock functionality - replace with actual API calls
import type { Campaign, Donor, User, Withdrawal, DashboardStats, KYCData } from '@shared/types';

export const mockCampaigns: Campaign[] = [
  {
    id: '1',
    title: 'Smith for Senate 2026',
    description: 'Join our grassroots movement to bring real change to Washington. Fighting for healthcare reform, climate action, and economic justice.',
    goalAmount: 250000,
    raisedAmount: 187500,
    deadline: '2026-11-03',
    category: 'Senate',
    imageUrl: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800',
    status: 'approved',
    managerId: 'cm1',
    managerName: 'John Smith',
    createdAt: '2025-01-15',
    donorCount: 1250,
  },
  {
    id: '2',
    title: 'Johnson Campaign for Governor',
    description: 'Building a better future for our state through education reform and infrastructure investment.',
    goalAmount: 500000,
    raisedAmount: 125000,
    deadline: '2026-06-15',
    category: 'Governor',
    imageUrl: 'https://images.unsplash.com/photo-1551135049-8a33b5883817?w=800',
    status: 'approved',
    managerId: 'cm2',
    managerName: 'Sarah Johnson',
    createdAt: '2025-02-01',
    donorCount: 620,
  },
  {
    id: '3',
    title: 'Davis for State Representative',
    description: 'Local leadership for local issues. Fighting for our community in the state legislature.',
    goalAmount: 50000,
    raisedAmount: 28000,
    deadline: '2025-11-08',
    category: 'Local',
    status: 'pending',
    managerId: 'cm1',
    managerName: 'John Smith',
    createdAt: '2025-10-15',
    donorCount: 180,
  },
];

export const mockDonors: Donor[] = [
  { id: 'd1', name: 'Michael Chen', email: 'm.chen@email.com', amount: 250, date: '2025-10-28', campaignId: '1' },
  { id: 'd2', name: 'Emily Rodriguez', email: 'e.rodriguez@email.com', amount: 100, date: '2025-10-27', campaignId: '1' },
  { id: 'd3', name: 'David Thompson', email: 'd.thompson@email.com', amount: 500, date: '2025-10-26', campaignId: '1' },
  { id: 'd4', name: 'Jessica Williams', email: 'j.williams@email.com', amount: 75, date: '2025-10-26', campaignId: '1' },
  { id: 'd5', name: 'Robert Martinez', email: 'r.martinez@email.com', amount: 150, date: '2025-10-25', campaignId: '1' },
];

export const mockUsers: User[] = [
  {
    id: 'cm1',
    name: 'John Smith',
    email: 'john.smith@campaign.com',
    role: 'campaign_manager',
    status: 'active',
    kycStatus: 'approved',
    createdAt: '2025-01-10',
  },
  {
    id: 'cm2',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@campaign.com',
    role: 'campaign_manager',
    status: 'active',
    kycStatus: 'approved',
    createdAt: '2025-01-25',
  },
  {
    id: 'cm3',
    name: 'Michael Davis',
    email: 'm.davis@campaign.com',
    role: 'campaign_manager',
    status: 'pending',
    kycStatus: 'pending',
    createdAt: '2025-10-20',
  },
];

export const mockWithdrawals: Withdrawal[] = [
  {
    id: 'w1',
    campaignId: '1',
    campaignTitle: 'Smith for Senate 2026',
    amount: 50000,
    status: 'approved',
    requestedAt: '2025-10-15',
    processedAt: '2025-10-16',
    managerId: 'cm1',
    managerName: 'John Smith',
  },
  {
    id: 'w2',
    campaignId: '2',
    campaignTitle: 'Johnson Campaign for Governor',
    amount: 25000,
    status: 'pending',
    requestedAt: '2025-10-27',
    managerId: 'cm2',
    managerName: 'Sarah Johnson',
  },
];

export const mockCampaignManagerStats: DashboardStats = {
  totalDonations: 187500,
  donorCount: 1250,
  averageDonation: 150,
  daysRemaining: 400,
};

export const mockAdminStats: DashboardStats = {
  totalDonations: 340500,
  totalCampaigns: 3,
  activeUsers: 2,
  pendingKYC: 1,
  donorCount: 2050,
  averageDonation: 166,
};

export const mockKYCData: KYCData = {
  fullName: 'John Smith',
  address: '123 Main Street',
  city: 'Washington',
  state: 'DC',
  zipCode: '20001',
  ssnOrEin: '***-**-1234',
  bankName: 'First National Bank',
  accountNumber: '****1234',
  routingNumber: '021000021',
  status: 'approved',
};

export const mockDonationTrends = [
  { date: 'Oct 22', amount: 4500 },
  { date: 'Oct 23', amount: 6200 },
  { date: 'Oct 24', amount: 5800 },
  { date: 'Oct 25', amount: 7100 },
  { date: 'Oct 26', amount: 8500 },
  { date: 'Oct 27', amount: 6900 },
  { date: 'Oct 28', amount: 9200 },
];
