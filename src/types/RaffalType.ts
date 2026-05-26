export interface Raffal {
  _id: string
  title: string
  category: string
  description: string
  featureMedia?: string
  featureImage?: string[]
  ticketPrice: number
  totalTickets: number
  maxTicketsPerUser: number
  raffleStartDate: string
  raffleEndDate: string
  charityTag?: string
  location?: string
  deliveryMethod?: string
  prizeProfDoc?: string | string[]
  status: string
  createdAt: string
  raffleId: string | number
  name?: string;
}

export interface RaffalListResponse {
  message: string
  status: string
  data: Raffal[]
  totalCount: number
  currentCount: number
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface CategoryResponse {
  message: string;
  status: "success" | "error";
  data: Category[];
  totalCount: number;
  currentCount: number;
}

export type CategoryApiResponse = {
  message: string;
  status: string;
  data: Category[];
  totalCount: number;
  currentCount: number;
};