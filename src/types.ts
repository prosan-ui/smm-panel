export type PlatformType = 
  | 'instagram' 
  | 'youtube' 
  | 'tiktok' 
  | 'twitter' 
  | 'telegram' 
  | 'spotify' 
  | 'linkedin' 
  | 'discord' 
  | 'facebook';

export type OrderStatus = 'Pending' | 'Processing' | 'In Progress' | 'Completed' | 'Partial' | 'Canceled';

export interface SMMService {
  id: number;
  name: string;
  platform: PlatformType;
  category: string;
  ratePer1k: number; // USD per 1000
  minOrder: number;
  maxOrder: number;
  avgTime: string;
  description: string;
  refill: boolean;
  refillDays?: number;
  speed: 'Instant' | 'Fast' | 'Medium' | 'Slow';
  dropRate: 'No Drop' | 'Low Drop (1-3%)' | 'Normal Drop';
  bestSeller?: boolean;
}

export interface Order {
  id: string;
  serviceId: number;
  serviceName: string;
  platform: PlatformType;
  link: string;
  quantity: number;
  charge: number;
  startCount: number;
  remains: number;
  status: OrderStatus;
  createdAt: string;
}

export interface Transaction {
  id: string;
  type: 'Deposit' | 'Order Deduction' | 'Refund' | 'Bonus';
  amount: number;
  method: string;
  status: 'Completed' | 'Pending' | 'Failed';
  createdAt: string;
  reference?: string;
}

export interface SupportMessage {
  id: string;
  sender: 'user' | 'admin' | 'ai-bot';
  text: string;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  department: 'Orders' | 'Payments' | 'API' | 'General';
  status: 'Open' | 'Answered' | 'Closed';
  updatedAt: string;
  messages: SupportMessage[];
}

export interface AIRecommendedService {
  serviceName: string;
  quantity: number;
  estimatedCost: number;
  reason: string;
}

export interface AICampaignPlan {
  title: string;
  summary: string;
  allocatedBudget: number;
  recommendedServices: AIRecommendedService[];
  viralCaption: string;
  hashtags: string[];
}
