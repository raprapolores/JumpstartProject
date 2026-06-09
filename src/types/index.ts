export type SME = {
  id: string;
  title: string;
  done?: boolean;
  location?: string;
  description?: string;
  currentFunds: number;
  goalFunds: number;
  coverImage?: string;
  yearEstablished?: number;
  industry?: string;
  founder?: string;
  employees?: number;
  portfolioImages?: string[];
  growth?: {
    months: string[];
    values: number[];
  };
};
