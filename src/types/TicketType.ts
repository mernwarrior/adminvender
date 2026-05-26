export interface SupportTicket {
  _id: string;
  category: string;
  subCategory: string;
  userId: string;
  screenshot: string | null;
  status: "open" | "in_progress" | "closed";
  priority: "low" | "medium" | "high";
  createdAt: string;
  updatedAt: string;
  lastMessage?: string;
  lastMessageAt?: string;
}

export interface SupportTicketResponse {
  status: string;
  message: string;
  data: SupportTicket[];
  totalCount: number;
  currentCount: number;
}

export interface SupportMessage {
  _id: string;
  sender: string;
  message: string;
  isAdmin: boolean;
  read: boolean;
  createdAt: string;
}

export interface SupportMessageResponse {
  status: string;
  message: string;
  data: SupportMessage[];
}