import React from 'react';
import { TrendingUp, X, Activity, Calendar, Target } from 'lucide-react';

interface ProgressTrackerProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 max-w-4xl w-full mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center">
            <TrendingUp className="w-6 h-6 text-green-600 mr-2" />
            Retention Metrics Tracker
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 p-6 rounded-xl">
            <Activity className="w-6 h-6 text-blue-600 mb-4" />
            <h3 className="font-semibold mb-2">Current Period</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Churn Rate</span>
                <span className="font-medium">2.4%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Retention Rate</span>
                <span className="font-medium text-green-600">97.6%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">At Risk</span>
                <span className="font-medium text-orange-600">15</span>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 p-6 rounded-xl">
            <Calendar className="w-6 h-6 text-purple-600 mb-4" />
            <h3 className="font-semibold mb-2">Trends</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">vs Last Month</span>
                <span className="font-medium text-green-600">↓ 0.5%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">vs Last Quarter</span>
                <span className="font-medium text-green-600">↓ 1.2%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">YoY Change</span>
                <span className="font-medium text-green-600">↓ 2.8%</span>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded-xl">
            <Target className="w-6 h-6 text-green-600 mb-4" />
            <h3 className="font-semibold mb-2">Goals</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Target Churn</span>
                <span className="font-medium">2.0%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Progress</span>
                <span className="font-medium">83%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status</span>
                <span className="text-orange-600 font-medium">On Track</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="font-semibold mb-4">Key Metrics Timeline</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-32 text-sm text-gray-600">Last 7 Days</div>
                <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <div className="ml-4 text-sm font-medium">85%</div>
              </div>
              <div className="flex items-center">
                <div className="w-32 text-sm text-gray-600">Last 30 Days</div>
                <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '92%' }}></div>
                </div>
                <div className="ml-4 text-sm font-medium">92%</div>
              </div>
              <div className="flex items-center">
                <div className="w-32 text-sm text-gray-600">Last Quarter</div>
                <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: '78%' }}></div>
                </div>
                <div className="ml-4 text-sm font-medium">78%</div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button className="px-6 py-2 text-gray-600 hover:text-gray-800">
              Export Report
            </button>
            <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              Set New Goals
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;