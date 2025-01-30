import React from 'react';
import { Bell, X } from 'lucide-react';

interface AlertsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AlertsModal: React.FC<AlertsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center">
            <Bell className="w-6 h-6 text-blue-600 mr-2" />
            Configure Risk Alerts
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Churn Risk Thresholds</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  High Risk Alert (%)
                </label>
                <input
                  type="number"
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  defaultValue={70}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Medium Risk Alert (%)
                </label>
                <input
                  type="number"
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  defaultValue={40}
                />
              </div>
            </div>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Notification Preferences</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                <span className="ml-2">Email Notifications</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                <span className="ml-2">Dashboard Alerts</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="rounded text-blue-600" />
                <span className="ml-2">Weekly Summary Reports</span>
              </label>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Alert Triggers</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                <span className="ml-2">Sudden Rating Drops</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                <span className="ml-2">Negative Sentiment Spikes</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                <span className="ml-2">Customer Engagement Decline</span>
              </label>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            onClick={onClose}
            className="mr-4 px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            Cancel
          </button>
          <button
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            onClick={() => {
              // Here you would typically save the configuration
              onClose();
            }}
          >
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertsModal;