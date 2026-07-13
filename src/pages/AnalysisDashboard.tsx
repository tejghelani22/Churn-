

// import { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import SentimentPieChart from '../components/charts/SentimentPieChart';
// import FactorsBarChart from '../components/charts/FactorsBarChart';
// import RetentionStrategies from '../components/dashboard/RetentionStrategies';
// import { DashboardData } from '../components/dashboard/dash';
// import { Loader2, RefreshCw } from 'lucide-react';
 
// function AnalysisDashboard() {
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
 
//   const fetchDashboard = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get<{ status: string; results: DashboardData[] }>('http://127.0.0.1:5000/dashboard');
//       if (response.data.status === 'success' && response.data.results.length > 0) {
//         setDashboardData(response.data.results[0]);
//       } else {
//         setError('No dashboard data available');
//         navigate('/predict');
//       }
//     } catch (err: any) {
//       setError(err.response?.data?.error || 'Failed to load dashboard');
//       navigate('/predict');
//     } finally {
//       setLoading(false);
//     }
//   };
 
//   useEffect(() => {
//     fetchDashboard();
//   }, []);
 
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
//         <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-6 flex items-center gap-3">
//           <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
//           <span className="text-lg text-gray-700">Loading analysis results...</span>
//         </div>
//       </div>
//     );
//   }
 
//   if (error || !dashboardData) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
//         <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-6 max-w-md text-center">
//           <h2 className="text-red-600 font-bold text-xl mb-2">Analysis Data Not Found</h2>
//           <p className="text-gray-600 mb-4">{error || 'Please upload and process your data first.'}</p>
//           <button
//             onClick={() => navigate('/predict')}
//             className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
//           >
//             Go to Upload Page
//           </button>
//         </div>
//       </div>
//     );
//   }
 
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
//       <div className="max-w-7xl mx-auto p-8">
//         <div className="flex justify-between items-center mb-12">
//           <div>
//             <h1 className="text-4xl font-bold text-gray-900 mb-4">
//               <span className="relative">
//                 <span className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-blue-500 blur opacity-30"></span>
//                 <span className="relative">Analysis Results</span>
//               </span>
//             </h1>
//             <p className="text-gray-600 text-lg">
//               Comprehensive analysis of your customer feedback
//             </p>
//           </div>
//           <button
//             onClick={fetchDashboard}
//             className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
//           >
//             <RefreshCw className="w-4 h-4" />
//             Refresh Data
//           </button>
//         </div>
 
//         {/* Key Metrics */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
//           {[
//             {
//               label: 'Churn Risk',
//               value: `${(dashboardData.churnPercentage * 100).toFixed(1)}%`,
//               color: 'from-red-500 to-orange-500'
//             },
//             {
//               label: 'Positive Reviews',
//               value: dashboardData.positiveReviews,
//               color: 'from-green-500 to-emerald-500'
//             },
//             {
//               label: 'Negative Reviews',
//               value: dashboardData.negativeReviews,
//               color: 'from-blue-500 to-indigo-500'
//             }
//           ].map((metric) => (
//             <div
//               key={metric.label}
//               className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg transform hover:scale-[1.02] transition-all"
//             >
//               <p className="text-sm font-medium text-gray-600">{metric.label}</p>
//               <p className={`text-3xl font-bold bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`}>
//                 {metric.value}
//               </p>
//             </div>
//           ))}
//         </div>
 
//         {/* Charts */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
//           <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
//             <h3 className="text-xl font-semibold text-gray-900 mb-6">Sentiment Distribution</h3>
//             <SentimentPieChart
//               positiveReviews={dashboardData.positiveReviews}
//               negativeReviews={dashboardData.negativeReviews}
//             />
//           </div>
         
//           <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
//             <h3 className="text-xl font-semibold text-gray-900 mb-6">Key Churn Factors</h3>
//             <FactorsBarChart factors={dashboardData.factors} />
//           </div>
//         </div>
 
//         {/* Retention Strategies */}
//         <RetentionStrategies
//           churnPercentage={dashboardData.churnPercentage}
//           positiveReviews={dashboardData.positiveReviews}
//           negativeReviews={dashboardData.negativeReviews}
//           factors={dashboardData.factors}
//         />
//       </div>
//     </div>
//   );
// }
 
// export default AnalysisDashboard;
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import SentimentPieChart from '../components/charts/SentimentPieChart';
import FactorsBarChart from '../components/charts/FactorsBarChart';
import RetentionStrategies from '../components/dashboard/RetentionStrategies';
import RatingDistributionChart from '../components/charts/RatingDistributionChart';
import TimeSeriesChart from '../components/charts/TimeSeriesChart';
import { DashboardData } from '../components/dashboard/dash';
import { Loader2, RefreshCw } from 'lucide-react';
 
function AnalysisDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
 
  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await axios.get<{ status: string; results: DashboardData[] }>('http://127.0.0.1:5000/dashboard');
      if (response.data.status === 'success' && response.data.results.length > 0) {
        setDashboardData(response.data.results[0]);
      } else {
        setError('No dashboard data available');
        navigate('/predict');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load dashboard');
      navigate('/predict');
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => {
    fetchDashboard();
  }, []);
 
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-6 flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-lg text-gray-700">Loading analysis results...</span>
        </div>
      </div>
    );
  }
 
  if (error || !dashboardData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-6 max-w-md text-center">
          <h2 className="text-red-600 font-bold text-xl mb-2">Analysis Data Not Found</h2>
          <p className="text-gray-600 mb-4">{error || 'Please upload and process your data first.'}</p>
          <button
            onClick={() => navigate('/predict')}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Go to Upload Page
          </button>
        </div>
      </div>
    );
  }
 
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              <span className="relative">
                <span className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-blue-500 blur opacity-30"></span>
                <span className="relative">Analysis Results</span>
              </span>
            </h1>
            <p className="text-gray-600 text-lg">
              Comprehensive analysis of your customer feedback
            </p>
          </div>
          <button
            onClick={fetchDashboard}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh Data
          </button>
        </div>
 
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              label: 'Churn Risk',
              value: `${dashboardData.churnPercentage}%`,
              color: 'from-red-500 to-orange-500'
            },
            {
              label: 'Positive Reviews',
              value: dashboardData.positiveReviews,
              color: 'from-green-500 to-emerald-500'
            },
            {
              label: 'Negative Reviews',
              value: dashboardData.negativeReviews,
              color: 'from-blue-500 to-indigo-500'
            },
            {
              label: 'Neutral Reviews',
              value: dashboardData.neutralReviews,
              color: 'from-blue-500 to-indigo-500'
            }
          ].map((metric) => (
            <div
              key={metric.label}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg transform hover:scale-[1.02] transition-all"
            >
              <p className="text-sm font-medium text-gray-600">{metric.label}</p>
              <p className={`text-3xl font-bold bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`}>
                {metric.value}
              </p>
            </div>
          ))}
        </div>
 
        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Sentiment Distribution</h3>
            <SentimentPieChart
              positiveReviews={dashboardData.positiveReviews}
              negativeReviews={dashboardData.negativeReviews}
              neutralReviews={dashboardData.neutralReviews}
            />
          </div>
         
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Key Churn Factors</h3>
            <FactorsBarChart factors={dashboardData.factors} />
          </div>
 
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Rating Distribution</h3>
            <RatingDistributionChart distribution={dashboardData.ratingDistribution} />
          </div>
 
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Sentiment Trend</h3>
            <TimeSeriesChart
              data={dashboardData.sentimentTrend}
              title="Customer Sentiment Over Time"
            />
          </div>
        </div>
 
        {/* Retention Strategies */}
        <RetentionStrategies
          churnPercentage={dashboardData.churnPercentage}
          positiveReviews={dashboardData.positiveReviews}
          negativeReviews={dashboardData.negativeReviews}
          neutralReviews={dashboardData.neutralReviews}
          factors={dashboardData.factors}
        />
      </div>
    </div>
  );
}
 
export default AnalysisDashboard;
 