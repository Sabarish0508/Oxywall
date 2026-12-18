export type Role = 'CUSTOMER' | 'ADMIN';

export enum BookingStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CONFIRMED = 'CONFIRMED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export interface UserSummary {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: Role;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  tokenType: string;
  expiresInMs: number;
  user: UserSummary;
}

export interface MossProduct {
  id: number;
  name: string;
  description: string;
  benefits: string;
  pricePerSqft: number;
  imageUrl: string;
  available: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CalculatorEstimate {
  productId: number;
  productName: string;
  width: number;
  height: number;
  area: number;
  pricePerSqft: number;
  estimatedCost: number;
  dustReduction: number;
  pm25Mitigation: number;
  tempReduction: number;
  co2Absorption: number;
  greenScore: number;
}

export interface BookingResponse {
  id: number;
  bookingReference: string;
  customerId: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  productId: number;
  productName: string;
  productImageUrl?: string;
  wallWidth: number;
  wallHeight: number;
  totalArea: number;
  pricePerSqftSnapshot: number;
  estimatedPrice: number;
  installationAddress: string;
  city: string;
  state: string;
  postalCode: string;
  contactPhone: string;
  preferredInstallationDate: string;
  additionalRequirements?: string;
  status: BookingStatus;
  adminRemarks?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerDashboardData {
  profile: UserSummary;
  totalBookings: number;
  pendingBookings: number;
  approvedBookings: number;
  confirmedBookings: number;
  inProgressBookings: number;
  completedBookings: number;
  rejectedBookings: number;
  cancelledBookings: number;
  bookings: BookingResponse[];
}

export interface AdminDashboardData {
  totalBookings: number;
  pendingBookings: number;
  approvedBookings: number;
  rejectedBookings: number;
  confirmedBookings: number;
  inProgressBookings: number;
  completedInstallations: number;
  cancelledBookings: number;
  totalProducts: number;
  availableProducts: number;
  recentBookings: BookingResponse[];
}

export interface PendingBookingDraft {
  productId?: number;
  productName?: string;
  wallWidth?: number;
  wallHeight?: number;
  estimatedPrice?: number;
}
