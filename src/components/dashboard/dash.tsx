export interface Factor {
    name: string;
    value: number;
  }
  
  export interface DashboardData {
    churnProbability: number;
    positiveReviews: number;
    negativeReviews: number;
    factors: Factor[];
  }
  
  export interface DashboardResponse {
    status: string;
    results: DashboardData[];
  }