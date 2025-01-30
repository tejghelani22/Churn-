import React, { useState } from 'react';
import { AlertTriangle, TrendingUp, Users, MessageSquare, Target, Bell } from 'lucide-react';
import AlertsModal from './AlertsModal';
import EngagementTools from './EngagementTools';
import ProgressTracker from './ProgressTracker';

interface Strategy {
  segment: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  action: string;
  impact: string;
  timeline: string;
}

interface RetentionStrategiesProps {
  churnProbability: number;
  strategies: Strategy[];
}

const RetentionStrategies: React.FC<RetentionStrategiesProps> = ({ churnProbability, strategies }) => {
  const [showAlertsModal, setShowAlertsModal] = useState(false);
  const [showEngagementTools, setShowEngagementTools] = useState(false);
  const [showProgressTracker, setShowProgressTracker] = useState(false);

  const getAlertLevel = (probability: number) => {
    if (probability >= 0.7) return 'bg-red-100 text-red-700';
    if (probability >= 0.4) return 'bg-yellow-100 text-yellow-700';
    return 'bg-green-100 text-green-700';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <Target className="mr-2 text-indigo-600" />
        Retention Strategies
      </h2>

      {/* Alert Section */}
      <div className={`p-4 rounded-lg mb-6 ${getAlertLevel(churnProbability)}`}>
        <div className="flex items-center">
          <AlertTriangle className="mr-2" />
          <span className="font-semibold">
            Current Churn Risk: {(churnProbability * 100).toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <button 
          onClick={() => setShowAlertsModal(true)}
          className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
        >
          <Bell className="w-6 h-6 text-blue-600 mb-2" />
          <h3 className="font-semibold">Set Alerts</h3>
          <p className="text-sm text-gray-600">Configure risk thresholds</p>
        </button>
        
        <button 
          onClick={() => setShowEngagementTools(true)}
          className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
        >
          <MessageSquare className="w-6 h-6 text-purple-600 mb-2" />
          <h3 className="font-semibold">Engagement Tools</h3>
          <p className="text-sm text-gray-600">Communication templates</p>
        </button>
        
        <button 
          onClick={() => setShowProgressTracker(true)}
          className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
        >
          <TrendingUp className="w-6 h-6 text-green-600 mb-2" />
          <h3 className="font-semibold">Track Progress</h3>
          <p className="text-sm text-gray-600">Monitor retention metrics</p>
        </button>
      </div>

      {/* Strategies Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer Segment
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Risk Level
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Recommended Action
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Expected Impact
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Timeline
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {strategies.map((strategy, index) => (
              <tr key={index}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 text-gray-400 mr-2" />
                    <span className="text-sm font-medium text-gray-900">
                      {strategy.segment}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                    ${strategy.riskLevel === 'High' ? 'bg-red-100 text-red-800' : 
                      strategy.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-green-100 text-green-800'}`}>
                    {strategy.riskLevel}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-900">{strategy.action}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">{strategy.impact}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">{strategy.timeline}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      <AlertsModal isOpen={showAlertsModal} onClose={() => setShowAlertsModal(false)} />
      <EngagementTools isOpen={showEngagementTools} onClose={() => setShowEngagementTools(false)} />
      <ProgressTracker isOpen={showProgressTracker} onClose={() => setShowProgressTracker(false)} />
    </div>
  );
};

export default RetentionStrategies;