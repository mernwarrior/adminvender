export interface KycPrize {
  _id: string;

  // Relations (ObjectId → string in frontend)
  raffleId: string;
  ticketId: string;
  winnerId: string;
  hostId: string;

  // Winner side
  kycDocument: string;
  kycSubmittedAt?: string; // Date → string (API response)
  kycApprovedAt?: string;

  winnerProof: string[];   // array hoga
  winnerProofAt?: string;

  // Host side
  hostDeliveryProof: string[]; // array hoga
  hostProofAt?: string;

  // Admin
  adminApprovedAt?: string;
  adminNote?: string;

  // Status
  status:
    | 'kyc_pending'
    | 'kyc_submitted'
    | 'kyc_verified'
    | 'delivery_pending'
    | 'proof_submitted'
    | 'approved'
    | 'rejected';

  // Optional UI fields (agar tum populate karke bhejte ho)
  ticketNumber: string;
  raffleTitle?: string;
  winnerName?: string;
  hostName?: string;

  // timestamps (mongoose)
  createdAt?: string;
  updatedAt?: string;
}

export interface KycPrizeResponse {
  status: string;
  message: string;
  data: KycPrize[];
  totalCount: number;
  currentCount: number;
  httpStatus: number;
}