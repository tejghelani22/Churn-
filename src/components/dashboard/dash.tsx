
export interface Factor {
    name: string;
    value: number;
}

export interface DashboardData {
    churnPercentage: number; // Updated to reflect churn percentage
    positiveReviews: number;
    negativeReviews: number;
    factors: Factor[];
}

export interface DashboardResponse {
    status: string;
    results: DashboardData[];
}
