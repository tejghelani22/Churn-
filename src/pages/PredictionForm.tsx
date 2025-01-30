// import React, { useState } from 'react';
// import axios from 'axios';
// import SentimentPieChart from '../components/charts/SentimentPieChart';
// import FactorsBarChart from '../components/charts/FactorsBarChart';
// import { DashboardData } from '../components/dashboard/dash';
// import { FileText, BarChart2, Play, Upload, AlertTriangle } from 'lucide-react';
// import LoadingScreen from '../components/LoadingScreen';
// import SuccessModal from '../components/SuccessModal';

// function PredictionForm() {
//   const [file, setFile] = useState<File | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [loadingMessage, setLoadingMessage] = useState('');
//   const [error, setError] = useState<string | null>(null);
//   const [results, setResults] = useState<any[] | null>(null);
//   const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
//   const [successMessage, setSuccessMessage] = useState<string | null>(null);
//   const [dragActive, setDragActive] = useState(false);

//   const handleDrag = (e: React.DragEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true);
//     } else if (e.type === "dragleave") {
//       setDragActive(false);
//     }
//   };

//   const handleDrop = (e: React.DragEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);
    
//     if (e.dataTransfer.files && e.dataTransfer.files[0]) {
//       setFile(e.dataTransfer.files[0]);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setLoadingMessage('Processing your data...');
//     setError(null);

//     if (!file) {
//       setError('Please select a file.');
//       setLoading(false);
//       return;
//     }

//     const formData = new FormData();
//     formData.append('file', file);

//     try {
//       const response = await axios.post('http://127.0.0.1:5000/process', formData, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       });

//       if (response.data.status === 'success') {
//         setResults(response.data.data);
//         setSuccessMessage('File processed successfully! Your data is ready for analysis.');
//       } else {
//         setError(response.data.error || 'Unknown error occurred');
//       }
//     } catch (err: any) {
//       setError(err.response?.data?.error || 'Failed to process the file.');
//     } finally {
//       setLoading(false);
//       setLoadingMessage('');
//     }
//   };

//   const handleApplyModel = async () => {
//     try {
//       setLoading(true);
//       setLoadingMessage('Applying advanced AI model to your data...');
//       const response = await axios.post('http://127.0.0.1:5000/apply_model');
//       if (response.data.status === 'success') {
//         setSuccessMessage('Model successfully applied! Your predictions are ready.');
//         fetchDashboard();
//       } else {
//         setError('Failed to apply model.');
//       }
//     } catch (err: any) {
//       setError(err.response?.data?.error || 'Failed to apply model');
//       console.error('Error applying model:', err);
//     } finally {
//       setLoading(false);
//       setLoadingMessage('');
//     }
//   };

//   const fetchDashboard = async () => {
//     try {
//       setLoading(true);
//       setLoadingMessage('Generating your interactive dashboard...');
//       const response = await axios.get<{ status: string; results: DashboardData[] }>('http://127.0.0.1:5000/dashboard');
//       if (response.data.status === 'success' && response.data.results.length > 0) {
//         setDashboardData(response.data.results[0]);
//         setSuccessMessage('Dashboard updated with fresh insights!');
//       } else {
//         setError('No dashboard data available');
//       }
//     } catch (err: any) {
//       setError(err.response?.data?.error || 'Failed to load dashboard');
//     } finally {
//       setLoading(false);
//       setLoadingMessage('');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50">
//       {loading && <LoadingScreen message={loadingMessage} />}
//       {successMessage && (
//         <SuccessModal
//           message={successMessage}
//           onClose={() => setSuccessMessage(null)}
//         />
//       )}
      
      // <div className="max-w-7xl mx-auto py-12 px-4 animate-fade-in">
      //   <div className="text-center mb-12">
      //     <h1 className="text-4xl font-bold text-gray-900 mb-4">
      //       <span className="relative">
      //         <span className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-blue-500 blur opacity-30"></span>
      //         <span className="relative">Review Analysis Dashboard</span>
      //       </span>
      //     </h1>
      //     <p className="text-lg text-gray-600">Transform your customer feedback into actionable insights</p>
      //   </div>

      //   {/* File Upload Form */}
      //   <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl mb-8 transform hover:scale-[1.01] transition-all">
      //     <div className="flex items-center mb-6">
      //       <div className="p-3 bg-indigo-100 rounded-xl">
      //         <FileText className="w-6 h-6 text-indigo-600" />
      //       </div>
      //       <h3 className="ml-4 text-xl font-semibold text-gray-900">Upload Your Data</h3>
      //     </div>
          
      //     <form onSubmit={handleSubmit} onDragEnter={handleDrag}>
      //       <div 
      //         className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors
      //           ${dragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-gray-400'}
      //           ${file ? 'bg-green-50 border-green-500' : ''}`}
      //         onDragEnter={handleDrag}
      //         onDragLeave={handleDrag}
      //         onDragOver={handleDrag}
      //         onDrop={handleDrop}
      //       >
      //         <input
      //           type="file"
      //           accept=".csv"
      //           onChange={(e) => setFile(e.target.files?.[0] || null)}
      //           className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      //         />
      //         <Upload className={`w-12 h-12 mx-auto mb-4 ${file ? 'text-green-500' : 'text-gray-400'}`} />
      //         <p className="text-sm text-gray-600">
      //           {file ? (
      //             <span className="text-green-600 font-medium">{file.name}</span>
      //           ) : (
      //             <>
      //               <span className="font-medium">Drop your CSV file here</span> or click to browse
      //             </>
      //           )}
      //         </p>
      //       </div>
            
      //       {error && (
      //         <div className="mt-4 p-4 bg-red-50 rounded-xl flex items-center">
      //           <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
      //           <p className="text-sm text-red-600">{error}</p>
      //         </div>
      //       )}
            
      //       <button
      //         type="submit"
      //         className="mt-6 w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-xl hover:from-indigo-500 hover:to-blue-400 transition-all transform hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center group"
      //         disabled={loading || !file}
      //       >
      //         <Upload className="w-5 h-5 mr-2 group-hover:animate-bounce" />
      //         Process File
      //       </button>
      //     </form>
      //   </div>

      //   {/* Actions */}
      //   <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl mb-8">
      //     <div className="flex items-center mb-6">
      //       <div className="p-3 bg-green-100 rounded-xl">
      //         <Play className="w-6 h-6 text-green-600" />
      //       </div>
      //       <h3 className="ml-4 text-xl font-semibold text-gray-900">Analysis Controls</h3>
      //     </div>
          
      //     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      //       <button
      //         onClick={handleApplyModel}
      //         disabled={loading}
      //         className="px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl hover:from-green-500 hover:to-emerald-400 transition-all transform hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center group"
      //       >
      //         <Play className="w-5 h-5 mr-2 group-hover:animate-pulse" />
      //         Apply AI Model
      //       </button>
            
      //       <button
      //         onClick={fetchDashboard}
      //         disabled={loading}
      //         className="px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl hover:from-purple-500 hover:to-pink-400 transition-all transform hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center group"
      //       >
      //         <BarChart2 className="w-5 h-5 mr-2 group-hover:animate-pulse" />
      //         Update Dashboard
      //       </button>
      //     </div>
      //   </div>

//         {/* Dashboard Display */}
//         {dashboardData && (
//           <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 animate-fade-in-up">
//             <h2 className="text-3xl font-bold text-gray-900 mb-8">
//               <span className="relative">
//                 <span className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-500 blur opacity-30"></span>
//                 <span className="relative">Analysis Results</span>
//               </span>
//             </h2>
            
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
//               {[
//                 {
//                   label: 'Churn Probability',
//                   value: `${(dashboardData.churnProbability * 1000).toFixed(1)}%`,
//                   color: 'from-red-500 to-orange-500'
//                 },
//                 {
//                   label: 'Positive Reviews',
//                   value: dashboardData.positiveReviews,
//                   color: 'from-green-500 to-emerald-500'
//                 },
//                 {
//                   label: 'Negative Reviews',
//                   value: dashboardData.negativeReviews,
//                   color: 'from-blue-500 to-indigo-500'
//                 }
//               ].map((stat) => (
//                 <div key={stat.label} className="bg-white/50 backdrop-blur-sm rounded-xl p-6 shadow-lg transform hover:scale-[1.02] transition-all">
//                   <p className="text-sm font-medium text-gray-600">{stat.label}</p>
//                   <p className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
//                     {stat.value}
//                   </p>
//                 </div>
//               ))}
//             </div>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 shadow-lg">
//                 <h3 className="text-xl font-semibold text-gray-900 mb-6">Sentiment Distribution</h3>
//                 <SentimentPieChart
//                   positiveReviews={dashboardData.positiveReviews}
//                   negativeReviews={dashboardData.negativeReviews}
//                 />
//               </div>
              
//               <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 shadow-lg">
//                 <h3 className="text-xl font-semibold text-gray-900 mb-6">Key Churn Factors</h3>
//                 <FactorsBarChart factors={dashboardData.factors} />
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default PredictionForm;

import React, { useState } from 'react';
import axios from 'axios';
import SentimentPieChart from '../components/charts/SentimentPieChart';
import FactorsBarChart from '../components/charts/FactorsBarChart';
import RetentionStrategies from '../components/dashboard/RetentionStrategies';
import { DashboardData } from '../components/dashboard/dash';
import { FileText, BarChart2, Play, Upload, AlertTriangle } from 'lucide-react';
import LoadingScreen from '../components/LoadingScreen';
import SuccessModal from '../components/SuccessModal';

// ... [Previous imports and component start remain the same until the return statement]

function PredictionForm() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<any[] | null>(null);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLoadingMessage('Processing your data...');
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
        setSuccessMessage('File processed successfully! Your data is ready for analysis.');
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
      setLoadingMessage('Applying advanced AI model to your data...');
      const response = await axios.post('http://127.0.0.1:5000/apply_model');
      if (response.data.status === 'success') {
        setSuccessMessage('Model successfully applied! Your predictions are ready.');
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
      setLoadingMessage('Generating your interactive dashboard...');
      const response = await axios.get<{ status: string; results: DashboardData[] }>('http://127.0.0.1:5000/dashboard');
      if (response.data.status === 'success' && response.data.results.length > 0) {
        setDashboardData(response.data.results[0]);
        setSuccessMessage('Dashboard updated with fresh insights!');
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50">
      {loading && <LoadingScreen message={loadingMessage} />}
      {successMessage && (
        <SuccessModal
          message={successMessage}
          onClose={() => setSuccessMessage(null)}
        />
      )}
      
      <div className="max-w-7xl mx-auto py-12 px-4 animate-fade-in">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            <span className="relative">
              <span className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-blue-500 blur opacity-30"></span>
              <span className="relative">Review Analysis Dashboard</span>
            </span>
          </h1>
          <p className="text-lg text-gray-600">Transform your customer feedback into actionable insights</p>
        </div>

        {/* File Upload Form */}
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl mb-8 transform hover:scale-[1.01] transition-all">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-indigo-100 rounded-xl">
              <FileText className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="ml-4 text-xl font-semibold text-gray-900">Upload Your Data</h3>
          </div>
          
          <form onSubmit={handleSubmit} onDragEnter={handleDrag}>
            <div 
              className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors
                ${dragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-gray-400'}
                ${file ? 'bg-green-50 border-green-500' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                accept=".csv"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <Upload className={`w-12 h-12 mx-auto mb-4 ${file ? 'text-green-500' : 'text-gray-400'}`} />
              <p className="text-sm text-gray-600">
                {file ? (
                  <span className="text-green-600 font-medium">{file.name}</span>
                ) : (
                  <>
                    <span className="font-medium">Drop your CSV file here</span> or click to browse
                  </>
                )}
              </p>
            </div>
            
            {error && (
              <div className="mt-4 p-4 bg-red-50 rounded-xl flex items-center">
                <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}
            
            <button
              type="submit"
              className="mt-6 w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-xl hover:from-indigo-500 hover:to-blue-400 transition-all transform hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center group"
              disabled={loading || !file}
            >
              <Upload className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Process File
            </button>
          </form>
        </div>

        {/* Actions */}
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl mb-8">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-green-100 rounded-xl">
              <Play className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="ml-4 text-xl font-semibold text-gray-900">Analysis Controls</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={handleApplyModel}
              disabled={loading}
              className="px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl hover:from-green-500 hover:to-emerald-400 transition-all transform hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center group"
            >
              <Play className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Apply AI Model
            </button>
            
            <button
              onClick={fetchDashboard}
              disabled={loading}
              className="px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl hover:from-purple-500 hover:to-pink-400 transition-all transform hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center group"
            >
              <BarChart2 className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Update Dashboard
            </button>
          </div>
        </div>

        {/* Dashboard Display */}
        {dashboardData && (
          <>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 animate-fade-in-up mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                <span className="relative">
                  <span className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-500 blur opacity-30"></span>
                  <span className="relative">Analysis Results</span>
                </span>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {[
                  {
                    label: 'Churn Probability',
                    value: `${(dashboardData.churnProbability * 100).toFixed(1)}%`,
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
                  }
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/50 backdrop-blur-sm rounded-xl p-6 shadow-lg transform hover:scale-[1.02] transition-all">
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Sentiment Distribution</h3>
                  <SentimentPieChart
                    positiveReviews={dashboardData.positiveReviews}
                    negativeReviews={dashboardData.negativeReviews}
                  />
                </div>
                
                <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Key Churn Factors</h3>
                  <FactorsBarChart factors={dashboardData.factors} />
                </div>
              </div>
            </div>

            {/* Add RetentionStrategies component */}
            <RetentionStrategies
              churnProbability={dashboardData.churnProbability}
              strategies={[
                {
                  segment: 'Recent Negative Reviews',
                  riskLevel: dashboardData.churnProbability >= 0.7 ? 'High' : 
                            dashboardData.churnProbability >= 0.4 ? 'Medium' : 'Low',
                  action: 'Immediate personal outreach and issue resolution',
                  impact: 'High - Prevents immediate churn',
                  timeline: 'Within 24 hours'
                },
                {
                  segment: 'Low Rating Users',
                  riskLevel: dashboardData.factors[0].value >= 50 ? 'High' : 
                            dashboardData.factors[0].value >= 30 ? 'Medium' : 'Low',
                  action: 'Targeted satisfaction survey and improvement plan',
                  impact: 'Medium - Identifies key pain points',
                  timeline: '3-5 days'
                },
                {
                  segment: 'Negative Sentiment Trend',
                  riskLevel: dashboardData.factors[1].value >= 50 ? 'High' : 
                            dashboardData.factors[1].value >= 30 ? 'Medium' : 'Low',
                  action: 'Proactive feature education and support outreach',
                  impact: 'High - Improves user experience',
                  timeline: '1 week'
                }
              ]}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default PredictionForm;