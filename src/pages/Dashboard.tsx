import { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart2, AlertTriangle } from 'lucide-react';
import SentimentPieChart from '../components/charts/SentimentPieChart';
import FactorsBarChart from '../components/charts/FactorsBarChart';
import { DashboardData } from '../components/dashboard/dash';

function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await axios.get<{ status: string; results: DashboardData[] }>('http://127.0.0.1:5000/dashboard');
      if (response.data.status === 'success' && response.data.results.length > 0) {
        const { positiveReviews, negativeReviews } = response.data.results[0];
        const churnPercentage = (negativeReviews / (positiveReviews + negativeReviews)) * 100;
        setDashboardData({ ...response.data.results[0], churnPercentage });

      } else {
        setError('No dashboard data available');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-red-50 p-4 rounded-lg flex items-center">
          <AlertTriangle className="w-6 h-6 text-red-600 mr-2" />
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">No dashboard data available. Please analyze an app first.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Review Analysis Dashboard</h1>
          <button
            onClick={fetchDashboard}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center"
          >
            <BarChart2 className="w-4 h-4 mr-2" />
            Refresh Data
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Churn Analysis Results</h2>
          
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Churn Percentage</h3>
              <p className="text-3xl font-bold text-blue-600">
                {dashboardData.churnPercentage.toFixed(1)}%
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Positive Reviews</h3>
              <p className="text-3xl font-bold text-green-600">
                {dashboardData.positiveReviews}
              </p>
            </div>
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Negative Reviews</h3>
              <p className="text-3xl font-bold text-red-600">
                {dashboardData.negativeReviews}
              </p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Sentiment Distribution</h3>
              <SentimentPieChart
                positiveReviews={dashboardData.positiveReviews}
                negativeReviews={dashboardData.negativeReviews}
              />
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Key Factors Contributing to Churn</h3>
              <FactorsBarChart factors={dashboardData.factors} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
