// Minimal schema stubs to satisfy imports across the codebase.
// These are intentionally permissive and can be replaced with the real schema later.

export type Nullable<T> = T | null

export interface User {
  id: string
  name: string
  email: string
  role?: string
  hashedPassword?: string | null
  isActive?: boolean
  preferences?: any
  advisorId?: string | null
  phone?: string | null
  dateOfBirth?: Date | null
  profileImageUrl?: string | null
  currentPlan?: string | null
  planStatus?: string | null
  isEmailVerified?: boolean | null
  createdAt?: Date
  updatedAt?: Date
}

export type NewUser = Omit<User, 'id' | 'createdAt' | 'updatedAt'>

export interface Portfolio {
  id: string
  userId: string
  name: string
  description?: string | null
  isActive?: boolean
  createdAt?: Date
  updatedAt?: Date
}

export type NewPortfolio = Omit<Portfolio, 'id' | 'createdAt' | 'updatedAt'>

export interface Position {
  id: string
  portfolioId: string
  symbol: string
  quantity: number
  averageCost?: number
  createdAt?: Date
  updatedAt?: Date
}

export type NewPosition = Omit<Position, 'id' | 'createdAt' | 'updatedAt'>

export interface PriceHistory {
  id: string
  symbol: string
  date: string
  open: number
  high: number
  low: number
  close: number
  volume?: number
}

export type NewPriceHistory = Omit<PriceHistory, 'id'>

// Additional domain types referenced in code
export interface Advisor {
  id: string
  userId: string
  licenseNumber?: string | null
  specialization?: string | null
  yearsExperience?: number | null
  certifications?: any
  bio?: string | null
  isVerified?: boolean
  rating?: string | null
  totalClients?: number | null
  referralCode?: string | null
  totalReferrals?: number | null
  activeReferrals?: number | null
  pendingCommissions?: string | null
  totalCommissionsEarned?: string | null
  createdAt?: Date
  updatedAt?: Date
}

export type ClientAdvisorRelation = any
export type NewClientAdvisorRelation = any
export type AdvisorRecommendation = any
export type NewAdvisorRecommendation = any
export type AdvisorySession = any
export type NewAdvisorySession = any

export default {}
