import React from 'react';
import { MessageSquare, X, Send, Users, Star } from 'lucide-react';

interface EngagementToolsProps {
  isOpen: boolean;
  onClose: () => void;
}

const EngagementTools: React.FC<EngagementToolsProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 max-w-4xl w-full mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center">
            <MessageSquare className="w-6 h-6 text-purple-600 mr-2" />
            Engagement Tools
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-purple-50 p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Users className="w-5 h-5 text-purple-600 mr-2" />
              Customer Outreach Templates
            </h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-medium mb-2">High Risk Customer</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Template for immediate response to negative feedback
                </p>
                <button className="text-purple-600 text-sm hover:text-purple-700">
                  Use Template →
                </button>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-medium mb-2">Feature Education</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Guide for showcasing product capabilities
                </p>
                <button className="text-purple-600 text-sm hover:text-purple-700">
                  Use Template →
                </button>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-medium mb-2">Feedback Request</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Template for gathering detailed customer feedback
                </p>
                <button className="text-purple-600 text-sm hover:text-purple-700">
                  Use Template →
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Star className="w-5 h-5 text-blue-600 mr-2" />
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-left">
                  <h4 className="font-medium mb-1">Satisfaction Survey</h4>
                  <p className="text-sm text-gray-600">Launch feedback campaign</p>
                </button>
                <button className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-left">
                  <h4 className="font-medium mb-1">Support Check-in</h4>
                  <p className="text-sm text-gray-600">Schedule follow-up</p>
                </button>
                <button className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-left">
                  <h4 className="font-medium mb-1">Feature Update</h4>
                  <p className="text-sm text-gray-600">Send product news</p>
                </button>
                <button className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-left">
                  <h4 className="font-medium mb-1">Loyalty Reward</h4>
                  <p className="text-sm text-gray-600">Offer incentives</p>
                </button>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-xl">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Send className="w-5 h-5 text-green-600 mr-2" />
                Communication Channels
              </h3>
              <div className="space-y-3">
                <button className="w-full bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow text-left flex items-center">
                  <span className="flex-1">Email Campaign</span>
                  <span className="text-green-600">Configure →</span>
                </button>
                <button className="w-full bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow text-left flex items-center">
                  <span className="flex-1">In-App Messages</span>
                  <span className="text-green-600">Configure →</span>
                </button>
                <button className="w-full bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow text-left flex items-center">
                  <span className="flex-1">Support Tickets</span>
                  <span className="text-green-600">Configure →</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EngagementTools;