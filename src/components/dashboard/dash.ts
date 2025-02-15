export interface DashboardData {
  positiveReviews: number;
  negativeReviews: number;
  churnPercentage: number; // Included churnPercentage
  factors: {
    name: string;
    value: number;
  }[];
  ratingDistribution: {
    rating: number;
    count: number;
  }[];
  sentimentTrend: {
    labels: string[];
    values: number[];
  };
}
