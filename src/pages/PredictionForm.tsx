import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FileText, Upload, AlertTriangle } from 'lucide-react';
import LoadingScreen from '../components/LoadingScreen';
// import SuccessModal from '../components/SuccessModal';

function PredictionForm() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [processingStep, setProcessingStep] = useState<number>(0);
  const [dragActive, setDragActive] = useState(false);

  const processingSteps = [
    'Uploading file...',
    'Preprocessing data...',
    'Applying Hybrid model...',
    'Generating insights...',
    'Preparing dashboard...'
  ];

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

  const simulateProcessing = async () => {
    for (let i = 0; i < processingSteps.length; i++) {
      setProcessingStep(i);
      setLoadingMessage(processingSteps[i]);
      // Simulate processing time for each step
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!file) {
      setError('Please select a file.');
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      await simulateProcessing();
      
      const response = await axios.post('http://127.0.0.1:5000/process', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.data.status === 'success') {
        // Apply model automatically after successful file processing
        const modelResponse = await axios.post('http://127.0.0.1:5000/apply_model');
        
        if (modelResponse.data.status === 'success') {
          // Redirect to dashboard page
          navigate('/analysis-dashboard');
        } else {
          setError('Failed to apply model.');
        }
      } else {
        setError(response.data.error || 'Unknown error occurred');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to process the file.');
    } finally {
      setLoading(false);
      setLoadingMessage('');
      setProcessingStep(0);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50">
      {loading && (
        <LoadingScreen message={loadingMessage}>
          <div className="w-full max-w-md mx-auto mt-4">
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div>
                  <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-indigo-600 bg-indigo-200">
                    Progress
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold inline-block text-indigo-600">
                    {Math.round((processingStep / (processingSteps.length - 1)) * 100)}%
                  </span>
                </div>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-indigo-200">
                <div
                  style={{ width: `${(processingStep / (processingSteps.length - 1)) * 100}%` }}
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-500 transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </LoadingScreen>
      )}
      
      <div className="max-w-4xl mx-auto py-12 px-4 animate-fade-in">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            <span className="relative">
              <span className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-blue-500 blur opacity-30"></span>
              <span className="relative">Customer Review Analysis</span>
            </span>
          </h1>
          <p className="text-lg text-gray-600">Upload your customer review data to get started</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl mb-8">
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
              Process & Analyze
            </button>
          </form>
        </div>

        {/* Processing Steps Guide */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">What happens next?</h3>
          <div className="space-y-4">
            {processingSteps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-semibold">
                  {index + 1}
                </div>
                <p className="ml-4 text-gray-600">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PredictionForm;