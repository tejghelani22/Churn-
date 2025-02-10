export interface DashboardData {
  positiveReviews: number;
  negativeReviews: number;
  churnPercentage: number; // Updated to include churnPercentage
  factors: {
    name: string;
    value: number;
  }[];
}
