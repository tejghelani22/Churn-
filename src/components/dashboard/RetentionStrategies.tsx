// interface Strategy {
//   segment: string;
//   riskLevel: string;
//   action: string;
//   impact: string;
//   timeline: string;
// }

// interface RetentionStrategiesProps {
//   churnPercentage: number;

//   strategies: Strategy[];
// }

// const RetentionStrategies: React.FC<RetentionStrategiesProps> = ({ churnPercentage, strategies }) => {

//   return (
//     <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 mt-8">
//       <h2 className="text-3xl font-bold text-gray-900 mb-8">
//         <span className="relative">
//           <span className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-500 blur opacity-30"></span>
//           <span className="relative">Retention Strategies</span>
//         </span>
//       </h2>
//       <div className="space-y-6">
//         {strategies.map((strategy, index) => (
//           <div key={index} className="bg-white/50 backdrop-blur-sm rounded-xl p-6 shadow-lg">
//             <h3 className="text-xl font-semibold text-gray-900">{strategy.segment}</h3>
//             <p className="text-sm text-gray-600 mt-2">
//               <span className="font-medium">Risk Level:</span> {strategy.riskLevel}
//             </p>
//             <p className="text-sm text-gray-600 mt-1">
//               <span className="font-medium">Action:</span> {strategy.action}
//             </p>
//             <p className="text-sm text-gray-600 mt-1">
//               <span className="font-medium">Impact:</span> {strategy.impact}
//             </p>
//             <p className="text-sm text-gray-600 mt-1">
//               <span className="font-medium">Timeline:</span> {strategy.timeline}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default RetentionStrategies;



import React from 'react';
import { Shield, Zap, Users, TrendingUp, AlertTriangle } from 'lucide-react';

interface Strategy {
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  impact: string;
  timeline: string;
  icon: React.ElementType;
}

interface RetentionStrategiesProps {
  churnPercentage: number;
  positiveReviews?: number;
  negativeReviews?: number;
  factors: Array<{ name: string; value: number }>;
}

const RetentionStrategies: React.FC<RetentionStrategiesProps> = ({
  churnPercentage,
  positiveReviews = 0,
  negativeReviews = 0,
  factors
}) => {
  // Helper function to determine priority based on metrics
  const getPriority = (metric: number, thresholds: { high: number; medium: number }): 'High' | 'Medium' | 'Low' => {
    if (metric >= thresholds.high) return 'High';
    if (metric >= thresholds.medium) return 'Medium';
    return 'Low';
  };

  // Generate dynamic strategies based on the data
  const generateStrategies = (): Strategy[] => {
    const strategies: Strategy[] = [];
    const totalReviews = positiveReviews + negativeReviews;
    const negativePercentage = totalReviews > 0 ? (negativeReviews / totalReviews) * 100 : 0;

    // Strategy based on churn risk
    if (churnPercentage > 0) {
      strategies.push({
        title: 'Churn Prevention Program',
        description: `Implement ${churnPercentage >= 0.5 ? 'immediate' : 'proactive'} customer retention measures focusing on ${
          factors[0]?.name.toLowerCase() || 'key factors'
        }.`,
        priority: getPriority(churnPercentage, { high: 0.7, medium: 0.4 }),
        impact: 'Direct reduction in customer churn rate',
        timeline: churnPercentage >= 0.7 ? '24-48 hours' : '1 week',
        icon: Shield
      });
    }

    // Strategy based on negative reviews
    if (negativePercentage > 20) {
      strategies.push({
        title: 'Sentiment Improvement Initiative',
        description: `Address negative feedback patterns${
          factors.length > 0 ? ` particularly regarding ${factors[0].name.toLowerCase()}` : ''
        }.`,
        priority: getPriority(negativePercentage, { high: 50, medium: 30 }),
        impact: 'Improved customer satisfaction and brand perception',
        timeline: negativePercentage >= 50 ? '48 hours' : '2 weeks',
        icon: TrendingUp
      });
    }

    // Strategy based on top factor
    if (factors.length > 0 && factors[0].value > 30) {
      strategies.push({
        title: `${factors[0].name} Enhancement Plan`,
        description: `Focused improvement of ${factors[0].name.toLowerCase()} based on customer feedback analysis.`,
        priority: getPriority(factors[0].value, { high: 70, medium: 50 }),
        impact: 'Targeted improvement in key pain point',
        timeline: factors[0].value >= 70 ? '1 week' : '1 month',
        icon: Zap
      });
    }

    // Add engagement strategy if positive reviews are low
    if (totalReviews > 0 && (positiveReviews / totalReviews) < 0.6) {
      strategies.push({
        title: 'Customer Engagement Boost',
        description: 'Implement proactive customer success program to increase positive interactions.',
        priority: getPriority((1 - positiveReviews / totalReviews) * 100, { high: 60, medium: 40 }),
        impact: 'Increased customer satisfaction and loyalty',
        timeline: '2-3 weeks',
        icon: Users
      });
    }

    return strategies;
  };

  const strategies = generateStrategies();

  const getPriorityColor = (priority: 'High' | 'Medium' | 'Low') => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-700';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'Low':
        return 'bg-green-100 text-green-700';
    }
  };

  if (strategies.length === 0) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-8">
        <div className="flex items-center justify-center text-gray-500 p-8">
          <AlertTriangle className="w-6 h-6 mr-2" />
          <p>No retention strategies needed at this time. Keep monitoring the metrics!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        <span className="relative">
          <span className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-500 blur opacity-30"></span>
          <span className="relative">Recommended Retention Strategies</span>
        </span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {strategies.map((strategy, index) => {
          const Icon = strategy.icon;
          return (
            <div
              key={index}
              className="bg-white/50 backdrop-blur-sm rounded-xl p-6 shadow-lg transform hover:scale-[1.02] transition-all"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-indigo-100 rounded-xl">
                  <Icon className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="ml-4 text-xl font-semibold text-gray-900">{strategy.title}</h3>
              </div>

              <p className="text-gray-600 mb-4">{strategy.description}</p>

              <div className="grid grid-cols-3 gap-4 mt-4">
                <div>
                  <span className="text-sm font-medium text-gray-500">Priority</span>
                  <span className={`block mt-1 text-sm font-medium px-2 py-1 rounded-full ${getPriorityColor(strategy.priority)}`}>
                    {strategy.priority}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Timeline</span>
                  <span className="block mt-1 text-sm text-gray-900">{strategy.timeline}</span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Impact</span>
                  <span className="block mt-1 text-sm text-gray-900">{strategy.impact}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RetentionStrategies;