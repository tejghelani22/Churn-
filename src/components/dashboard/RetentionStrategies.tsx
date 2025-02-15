// import React from 'react';
// import { Shield, Zap, Users, TrendingUp, AlertTriangle } from 'lucide-react';

// interface Strategy {
//   title: string;
//   description: string;
//   priority: 'High' | 'Medium' | 'Low';
//   impact: string;
//   timeline: string;
//   icon: React.ElementType;
// }

// interface RetentionStrategiesProps {
//   churnPercentage: number;
//   positiveReviews?: number;
//   negativeReviews?: number;
//   factors: Array<{ name: string; value: number }>;
// }

// const RetentionStrategies: React.FC<RetentionStrategiesProps> = ({
//   churnPercentage,
//   positiveReviews = 0,
//   negativeReviews = 0,
//   factors
// }) => {
//   // Helper function to determine priority based on metrics
//   const getPriority = (metric: number, thresholds: { high: number; medium: number }): 'High' | 'Medium' | 'Low' => {
//     if (metric >= thresholds.high) return 'High';
//     if (metric >= thresholds.medium) return 'Medium';
//     return 'Low';
//   };

//   // Generate dynamic strategies based on the data
//   const generateStrategies = (): Strategy[] => {
//     const strategies: Strategy[] = [];
//     const totalReviews = positiveReviews + negativeReviews;
//     const negativePercentage = totalReviews > 0 ? (negativeReviews / totalReviews) * 100 : 0;

//     // Strategy based on churn risk
//     if (churnPercentage > 0) {
//       strategies.push({
//         title: 'Churn Prevention Program',
//         description: `Implement ${churnPercentage >= 0.5 ? 'immediate' : 'proactive'} customer retention measures focusing on ${
//           factors[0]?.name.toLowerCase() || 'key factors'
//         }.`,
//         priority: getPriority(churnPercentage, { high: 0.7, medium: 0.4 }),
//         impact: 'Direct reduction in customer churn rate',
//         timeline: churnPercentage >= 0.7 ? '24-48 hours' : '1 week',
//         icon: Shield
//       });
//     }

//     // Strategy based on negative reviews
//     if (negativePercentage > 20) {
//       strategies.push({
//         title: 'Sentiment Improvement Initiative',
//         description: `Address negative feedback patterns${
//           factors.length > 0 ? ` particularly regarding ${factors[0].name.toLowerCase()}` : ''
//         }.`,
//         priority: getPriority(negativePercentage, { high: 50, medium: 30 }),
//         impact: 'Improved customer satisfaction and brand perception',
//         timeline: negativePercentage >= 50 ? '48 hours' : '2 weeks',
//         icon: TrendingUp
//       });
//     }

//     // Strategy based on top factor
//     if (factors.length > 0 && factors[0].value > 30) {
//       strategies.push({
//         title: `${factors[0].name} Enhancement Plan`,
//         description: `Focused improvement of ${factors[0].name.toLowerCase()} based on customer feedback analysis.`,
//         priority: getPriority(factors[0].value, { high: 70, medium: 50 }),
//         impact: 'Targeted improvement in key pain point',
//         timeline: factors[0].value >= 70 ? '1 week' : '1 month',
//         icon: Zap
//       });
//     }

//     // Add engagement strategy if positive reviews are low
//     if (totalReviews > 0 && (positiveReviews / totalReviews) < 0.6) {
//       strategies.push({
//         title: 'Customer Engagement Boost',
//         description: 'Implement proactive customer success program to increase positive interactions.',
//         priority: getPriority((1 - positiveReviews / totalReviews) * 100, { high: 60, medium: 40 }),
//         impact: 'Increased customer satisfaction and loyalty',
//         timeline: '2-3 weeks',
//         icon: Users
//       });
//     }

//     return strategies;
//   };

//   const strategies = generateStrategies();

//   const getPriorityColor = (priority: 'High' | 'Medium' | 'Low') => {
//     switch (priority) {
//       case 'High':
//         return 'bg-red-100 text-red-700';
//       case 'Medium':
//         return 'bg-yellow-100 text-yellow-700';
//       case 'Low':
//         return 'bg-green-100 text-green-700';
//     }
//   };

//   if (strategies.length === 0) {
//     return (
//       <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-8">
//         <div className="flex items-center justify-center text-gray-500 p-8">
//           <AlertTriangle className="w-6 h-6 mr-2" />
//           <p>No retention strategies needed at this time. Keep monitoring the metrics!</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-8">
//       <h2 className="text-3xl font-bold text-gray-900 mb-8">
//         <span className="relative">
//           <span className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-500 blur opacity-30"></span>
//           <span className="relative">Recommended Retention Strategies</span>
//         </span>
//       </h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {strategies.map((strategy, index) => {
//           const Icon = strategy.icon;
//           return (
//             <div
//               key={index}
//               className="bg-white/50 backdrop-blur-sm rounded-xl p-6 shadow-lg transform hover:scale-[1.02] transition-all"
//             >
//               <div className="flex items-center mb-4">
//                 <div className="p-3 bg-indigo-100 rounded-xl">
//                   <Icon className="w-6 h-6 text-indigo-600" />
//                 </div>
//                 <h3 className="ml-4 text-xl font-semibold text-gray-900">{strategy.title}</h3>
//               </div>

//               <p className="text-gray-600 mb-4">{strategy.description}</p>

//               <div className="grid grid-cols-3 gap-4 mt-4">
//                 <div>
//                   <span className="text-sm font-medium text-gray-500">Priority</span>
//                   <span className={`block mt-1 text-sm font-medium px-2 py-1 rounded-full ${getPriorityColor(strategy.priority)}`}>
//                     {strategy.priority}
//                   </span>
//                 </div>
//                 <div>
//                   <span className="text-sm font-medium text-gray-500">Timeline</span>
//                   <span className="block mt-1 text-sm text-gray-900">{strategy.timeline}</span>
//                 </div>
//                 <div>
//                   <span className="text-sm font-medium text-gray-500">Impact</span>
//                   <span className="block mt-1 text-sm text-gray-900">{strategy.impact}</span>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default RetentionStrategies;
import React, { useState, useMemo } from 'react';
import {
  Shield, 
  Zap, 
  Users, 
  TrendingUp,
  AlertTriangle,
  PlayCircle,
  Gift,
  MessageSquare,
  Share2,
  Target,
  Award,
  Bell,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Sparkles,
  Tv,
  DollarSign,
  BarChart3,
  Smartphone,
  Heart
} from 'lucide-react';

interface Strategy {
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  impact: string;
  timeline: string;
  icon: React.ElementType;
  category: 'Content' | 'Technical' | 'Engagement' | 'Marketing' | 'Pricing';
  steps: string[];
  metrics: {
    name: string;
    target: string;
    current: string;
  }[];
}

interface RetentionStrategiesProps {
  churnPercentage: number;
  positiveReviews: number;
  negativeReviews: number;
  factors: Array<{ name: string; value: number }>;
}

const RetentionStrategies: React.FC<RetentionStrategiesProps> = ({
  churnPercentage,
  positiveReviews,
  negativeReviews,
  factors
}) => {
  const [expandedStrategy, setExpandedStrategy] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Calculate metrics for strategy generation
  const metrics = useMemo(() => {
    const totalReviews = positiveReviews + negativeReviews;
    const satisfactionRate = totalReviews > 0 ? positiveReviews / totalReviews : 0;
    const negativeRate = totalReviews > 0 ? negativeReviews / totalReviews : 0;
    
    return {
      satisfactionRate,
      negativeRate,
      totalReviews,
      contentQualityIssues: factors.find(f => f.name === 'Content Quality Issues')?.value || 0,
      platformPerformance: factors.find(f => f.name === 'Platform Performance')?.value || 0,
      priceValuePerception: factors.find(f => f.name === 'Price Value Perception')?.value || 0
    };
  }, [factors, positiveReviews, negativeReviews]);

  // Dynamic priority calculation based on multiple factors
  const calculatePriority = (
    primaryMetric: number,
    secondaryMetric: number,
    threshold: { high: number; medium: number }
  ): 'High' | 'Medium' | 'Low' => {
    const combinedScore = (primaryMetric * 0.7) + (secondaryMetric * 0.3);
    if (combinedScore >= threshold.high) return 'High';
    if (combinedScore >= threshold.medium) return 'Medium';
    return 'Low';
  };

  // Generate dynamic strategies based on actual metrics
  const generateStrategies = (): Strategy[] => {
    const strategies: Strategy[] = [];

    // Content Quality Strategy
    if (metrics.contentQualityIssues > 20) {
      strategies.push({
        title: 'Content Enhancement Program',
        description: `${metrics.contentQualityIssues > 50 ? 'Urgent' : 'Systematic'} improvement of content quality focusing on user preferences and engagement patterns.`,
        priority: calculatePriority(metrics.contentQualityIssues, churnPercentage * 100, { high: 60, medium: 40 }),
        impact: 'Enhanced viewer satisfaction and content engagement',
        timeline: metrics.contentQualityIssues > 50 ? '1-2 weeks' : '1-2 months',
        icon: Tv,
        category: 'Content',
        steps: [
          'Analyze content performance metrics',
          'Identify high-performing genres and themes',
          'Develop personalized content recommendations',
          'Implement quality monitoring system',
          'Launch content diversity initiative'
        ],
        metrics: [
          { name: 'Content Rating', target: '4.5/5', current: `${(5 - (metrics.contentQualityIssues/20)).toFixed(1)}/5` },
          { name: 'User Engagement', target: '85%', current: `${(100 - metrics.contentQualityIssues).toFixed(0)}%` }
        ]
      });
    }

    // Platform Performance Strategy
    if (metrics.platformPerformance > 15) {
      strategies.push({
        title: 'Technical Excellence Initiative',
        description: `${metrics.platformPerformance > 40 ? 'Critical' : 'Proactive'} platform optimization to enhance streaming quality and user experience.`,
        priority: calculatePriority(metrics.platformPerformance, metrics.negativeRate * 100, { high: 50, medium: 30 }),
        impact: 'Improved platform stability and user satisfaction',
        timeline: metrics.platformPerformance > 40 ? '48 hours' : '2 weeks',
        icon: Zap,
        category: 'Technical',
        steps: [
          'Conduct performance audit',
          'Optimize streaming infrastructure',
          'Enhance mobile app performance',
          'Implement real-time monitoring',
          'Deploy performance improvements'
        ],
        metrics: [
          { name: 'Platform Uptime', target: '99.9%', current: `${(99.9 - (metrics.platformPerformance/10)).toFixed(1)}%` },
          { name: 'Loading Speed', target: '<2s', current: `${(2 + (metrics.platformPerformance/20)).toFixed(1)}s` }
        ]
      });
    }

    // Price Value Strategy
    if (metrics.priceValuePerception > 25) {
      strategies.push({
        title: 'Value Optimization Program',
        description: `${metrics.priceValuePerception > 50 ? 'Immediate' : 'Strategic'} enhancement of subscription value proposition.`,
        priority: calculatePriority(metrics.priceValuePerception, churnPercentage * 100, { high: 55, medium: 35 }),
        impact: 'Improved perceived value and customer retention',
        timeline: metrics.priceValuePerception > 50 ? '1 week' : '1 month',
        icon: DollarSign,
        category: 'Pricing',
        steps: [
          'Analyze competitive pricing',
          'Review subscription tiers',
          'Introduce value-add features',
          'Launch loyalty rewards program',
          'Implement flexible payment options'
        ],
        metrics: [
          { name: 'Value Perception', target: '85%', current: `${(100 - metrics.priceValuePerception).toFixed(0)}%` },
          { name: 'Price Satisfaction', target: '80%', current: `${(100 - metrics.priceValuePerception).toFixed(0)}%` }
        ]
      });
    }

    // Engagement Strategy
    if (metrics.satisfactionRate < 0.7) {
      strategies.push({
        title: 'Customer Engagement Boost',
        description: `${metrics.satisfactionRate < 0.4 ? 'Urgent' : 'Systematic'} enhancement of user engagement through personalization and interactive features.`,
        priority: calculatePriority((1 - metrics.satisfactionRate) * 100, churnPercentage * 100, { high: 70, medium: 50 }),
        impact: 'Increased user engagement and platform stickiness',
        timeline: metrics.satisfactionRate < 0.4 ? '1 week' : '3 weeks',
        icon: Heart,
        category: 'Engagement',
        steps: [
          'Implement personalized recommendations',
          'Launch social viewing features',
          'Create engagement campaigns',
          'Develop community features',
          'Introduce interactive content'
        ],
        metrics: [
          { name: 'User Engagement', target: '+50%', current: `${((metrics.satisfactionRate) * 100).toFixed(0)}%` },
          { name: 'Active Users', target: '+40%', current: `${((metrics.satisfactionRate) * 80).toFixed(0)}%` }
        ]
      });
    }

    // Mobile Experience Strategy
    if (metrics.platformPerformance > 30) {
      strategies.push({
        title: 'Mobile Experience Enhancement',
        description: 'Optimize mobile app performance and user experience for on-the-go viewing.',
        priority: calculatePriority(metrics.platformPerformance, metrics.negativeRate * 100, { high: 65, medium: 45 }),
        impact: 'Improved mobile user satisfaction and engagement',
        timeline: '2-3 weeks',
        icon: Smartphone,
        category: 'Technical',
        steps: [
          'Optimize app performance',
          'Enhance offline viewing',
          'Improve mobile UI/UX',
          'Add mobile-specific features',
          'Implement battery optimization'
        ],
        metrics: [
          { name: 'Mobile Rating', target: '4.5/5', current: `${(5 - (metrics.platformPerformance/20)).toFixed(1)}/5` },
          { name: 'App Performance', target: '95%', current: `${(100 - metrics.platformPerformance).toFixed(0)}%` }
        ]
      });
    }

    // Analytics-Driven Strategy
    if (churnPercentage > 0.15) {
      strategies.push({
        title: 'Predictive Retention Program',
        description: 'Implement data-driven approach to identify and retain at-risk subscribers.',
        priority: calculatePriority(churnPercentage * 100, metrics.negativeRate * 100, { high: 60, medium: 40 }),
        impact: 'Reduced churn through predictive analytics',
        timeline: churnPercentage > 0.5 ? '1 week' : '3 weeks',
        icon: BarChart3,
        category: 'Marketing',
        steps: [
          'Deploy prediction models',
          'Set up early warning system',
          'Create intervention workflows',
          'Implement automated campaigns',
          'Monitor retention metrics'
        ],
        metrics: [
          { name: 'Prediction Accuracy', target: '90%', current: '75%' },
          { name: 'Intervention Success', target: '70%', current: '45%' }
        ]
      });
    }

    return strategies;
  };

  const strategies = generateStrategies();
  const categories = Array.from(new Set(strategies.map(s => s.category)));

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

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Content':
        return 'bg-purple-100 text-purple-700';
      case 'Technical':
        return 'bg-blue-100 text-blue-700';
      case 'Engagement':
        return 'bg-green-100 text-green-700';
      case 'Marketing':
        return 'bg-orange-100 text-orange-700';
      case 'Pricing':
        return 'bg-emerald-100 text-emerald-700';
      default:
        return 'bg-gray-100 text-gray-700';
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

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setActiveCategory(null)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all
            ${!activeCategory 
              ? 'bg-gray-900 text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all
              ${activeCategory === category 
                ? 'bg-gray-900 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {strategies
          .filter(s => !activeCategory || s.category === activeCategory)
          .map((strategy, index) => {
            const Icon = strategy.icon;
            const isExpanded = expandedStrategy === index;

            return (
              <div
                key={index}
                className="bg-white/50 backdrop-blur-sm rounded-xl p-6 shadow-lg transition-all"
              >
                <div 
                  className="cursor-pointer"
                  onClick={() => setExpandedStrategy(isExpanded ? null : index)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <div className="p-3 bg-indigo-100 rounded-xl">
                        <Icon className="w-6 h-6 text-indigo-600" />
                      </div>
                      <h3 className="ml-4 text-xl font-semibold text-gray-900">{strategy.title}</h3>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    )}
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
                      <span className="text-sm font-medium text-gray-500">Category</span>
                      <span className={`block mt-1 text-sm font-medium px-2 py-1 rounded-full ${getCategoryColor(strategy.category)}`}>
                        {strategy.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-8">
                      {/* Implementation Steps */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">Implementation Steps</h4>
                        <div className="space-y-3">
                          {strategy.steps.map((step, stepIndex) => (
                            <div key={stepIndex} className="flex items-center">
                              <CheckCircle2 className="w-5 h-5 text-indigo-600 mr-2" />
                              <span className="text-gray-700">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Key Metrics */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h4>
                        <div className="space-y-4">
                          {strategy.metrics.map((metric, metricIndex) => (
                            <div key={metricIndex}>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm font-medium text-gray-700">{metric.name}</span>
                                <span className="text-sm text-gray-500">
                                  {metric.current} → {metric.target}
                                </span>
                              </div>
                              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                                  style={{ 
                                    width: `${Math.min(
                                      (parseFloat(metric.current) / parseFloat(metric.target.replace(/[^0-9.]/g, ''))) * 100,
                                      100
                                    )}%` 
                                  }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default RetentionStrategies;