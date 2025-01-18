import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SentimentPieChart from '../components/charts/SentimentPieChart';
import FactorsBarChart from '../components/charts/FactorsBarChart';
import { DashboardData, DashboardResponse } from '../components/dashboard/dash';
import { FileText, BarChart2, Play } from 'lucide-react';
import LoadingScreen from '../components/LoadingScreen';

function PredictionForm() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<any[] | null>(null);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLoadingMessage('Processing file...');
    setError(null);

    if (!file) {
      setError('Please select a file.');
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://127.0.0.1:5000/process', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.data.status === 'success') {
        setResults(response.data.data);
        alert('File processed successfully!');
      } else {
        setError(response.data.error || 'Unknown error occurred');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to process the file.');
    } finally {
      setLoading(false);
      setLoadingMessage('');
    }
  };

  const handleApplyModel = async () => {
    try {
      setLoading(true);
      setLoadingMessage('Applying model...');
      const response = await axios.post('http://127.0.0.1:5000/apply_model');
      if (response.data.status === 'success') {
        alert('Model applied successfully!');
        fetchDashboard();
      } else {
        setError('Failed to apply model.');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to apply model');
      console.error('Error applying model:', err);
    } finally {
      setLoading(false);
      setLoadingMessage('');
    }
  };

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setLoadingMessage('Loading dashboard...');
      const response = await axios.get<{ status: string; results: DashboardData[] }>('http://127.0.0.1:5000/dashboard');
      if (response.data.status === 'success' && response.data.results.length > 0) {
        setDashboardData(response.data.results[0]);
        alert('Dashboard data loaded successfully!');
      } else {
        setError('No dashboard data available');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load dashboard');
    } finally {
      setLoading(false);
      setLoadingMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {loading && <LoadingScreen message={loadingMessage} />}
      
      <div className="max-w-7xl mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Review Analysis Dashboard</h1>

        {/* File Upload Form */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="flex items-center mb-4">
            <FileText className="w-6 h-6 text-blue-600 mr-2" />
            <h3 className="text-lg font-medium text-gray-900">Upload CSV File</h3>
          </div>
          <form onSubmit={handleSubmit}>
            <input
              type="file"
              accept=".csv"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none p-2"
            />
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center"
              disabled={loading}
            >
              Upload & Process
            </button>
          </form>
        </div>

        {/* Actions */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="flex items-center mb-4">
            <Play className="w-6 h-6 text-green-600 mr-2" />
            <h3 className="text-lg font-medium text-gray-900">Analysis Actions</h3>
          </div>
          <div className="flex space-x-4">
            <button
              onClick={handleApplyModel}
              disabled={loading}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center"
            >
              Apply Model
            </button>
            <button
              onClick={fetchDashboard}
              disabled={loading}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center"
            >
              <BarChart2 className="w-4 h-4 mr-2" />
              View Dashboard
            </button>
          </div>
        </div>

        {/* Dashboard Display */}
        {dashboardData && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Churn Analysis Results</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Churn Probability</h3>
                <p>{(dashboardData.churnProbability * 100).toFixed(1)}%</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">Positive Reviews</h3>
                <p>{dashboardData.positiveReviews}</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">Negative Reviews</h3>
                <p>{dashboardData.negativeReviews}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Sentiment Distribution</h3>
                <SentimentPieChart
                  positiveReviews={dashboardData.positiveReviews}
                  negativeReviews={dashboardData.negativeReviews}
                />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Key Factors Contributing to Churn</h3>
                <FactorsBarChart factors={dashboardData.factors} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PredictionForm;