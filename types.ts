
// Enums
export enum UserRole {
  ADMIN = 'ADMIN',
  EMPLOYEE = 'EMPLOYEE'
}

export enum TaskStatus {
  NEW = 'NEW',
  NEGOTIATION = 'NEGOTIATION',
  IN_PROGRESS = 'IN_PROGRESS',
  REVIEW = 'REVIEW',
  COMPLETED = 'COMPLETED',
  ARCHIVED = 'ARCHIVED'
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export enum PaymentStatus {
  NOT_ACCRUED = 'NOT_ACCRUED', // Not yet finished
  ACCRUED = 'ACCRUED',         // Task done, money waiting
  PAID = 'PAID'                // Money sent to employee
}

// Interfaces
export interface User {
  id: string;
  login: string;
  password?: string; // In real app, hashed. Here simulated.
  name: string;
  role: UserRole;
  isActive: boolean;
  paymentInfo?: {
    cardNumber: string;
    taxId: string; // INN
  };
  avatar?: string;
}

export interface Comment {
  id: string;
  taskId: string;
  userId: string;
  userName: string;
  text: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  createdAt: string;
}

export interface TaskFile {
  name: string;
  data: string; // Base64 Data URL
}

export interface Task {
  id: string;
  title: string;
  description: string;
  creatorId: string;
  assigneeId: string; // User ID
  status: TaskStatus;
  priority: TaskPriority;
  price: number;
  deadline: string;
  createdAt: string;
  completedAt?: string;
  paymentStatus: PaymentStatus;
  paymentDate?: string;
  files?: TaskFile[]; 
  
  // Negotiation fields
  proposedPrice?: number;
  negotiationMessage?: string;
  lastNegotiatorId?: string; // ID of the user who made the last offer
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  createdAt: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
