export interface DashboardDataType {
  totalstaking: number
  totalaffiliate: number
}
export interface DashboardDataType {
  totalBalance: number;
  coins: {
    name: string;
    symbol: string;
    price: string;
    change: string;
  }[];
  recentTransactions: {
    id: number;
    name: string;
    amount: string;
    time: string;
  }[];
}

// ─── Escrow ───────────────────────────────────────────────────────────────────

export interface EscrowLocked {
  balance: number
  grossAmount: number
  platformFees: number
  raffleCount: number
}

export interface EscrowReleased {
  balance: number
  raffleCount: number
}

export interface Escrow {
  locked: EscrowLocked
  released: EscrowReleased
}

// ─── Sub-sections ─────────────────────────────────────────────────────────────

export interface RaffleStats {
  active: number
  pendingApproval: number
}

export interface UserStats {
  active: number
}

export interface SalesStats {
  volume: number
  totalOrders: number
}

// ─── Root Dashboard Data ──────────────────────────────────────────────────────

// export interface DashboardDataType {
//   raffles: RaffleStats
//   users: UserStats
//   sales: SalesStats
//   escrow: Escrow
// }

// ── Sales History ─────────────────────────────────────────────────

export interface SalesHistoryPoint {
  date: string    // e.g. "Jun 1", "Mon", "2024-06-01" — whatever your backend sends
  amount: number
}

// ── Dashboard Data ────────────────────────────────────────────────

export interface DashboardDataType {
  raffles: {
    active: number
    pendingApproval: number
  }
  users: {
    active: number
  }
  sales: {
    volume: number
    totalOrders: number
    /**
     * Daily/weekly data points for the Sales Volume line chart.
     * Return at least 90 entries so all range filters (7d, 30d, 90d) work.
     */
    volumeHistory: SalesHistoryPoint[]
  }
  escrow: {
    locked: {
      balance: number
      grossAmount: number
      platformFees: number
    }
    released: {
      balance: number
    }
  }
}