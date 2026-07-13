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
  Heart,
  Star,
  ThumbsUp,
  ThumbsDown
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
    const negativeSentiment = factors.find(f => f.name === 'Negative Sentiment')?.value || 0;
    const lowRatings = factors.find(f => f.name === 'Low Ratings (1-2)')?.value || 0;
    const highChurnRisk = factors.find(f => f.name === 'High Churn Risk')?.value || 0;
    
    return {
      satisfactionRate,
      negativeSentiment,
      lowRatings,
      highChurnRisk,
      totalReviews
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

    // Sentiment Improvement Strategy
    if (metrics.negativeSentiment > 20) {
      strategies.push({
        title: 'Sentiment Enhancement Program',
        description: `${metrics.negativeSentiment > 50 ? 'Critical' : 'Proactive'} initiative to improve customer sentiment and satisfaction.`,
        priority: calculatePriority(metrics.negativeSentiment, churnPercentage, { high: 60, medium: 40 }),
        impact: 'Improved customer satisfaction and reduced negative feedback',
        timeline: metrics.negativeSentiment > 50 ? '1 week' : '1 month',
        icon: ThumbsUp,
        category: 'Engagement',
        steps: [
          'Analyze negative feedback patterns',
          'Implement immediate response system',
          'Enhance customer support',
          'Launch satisfaction surveys',
          'Create feedback action plan'
        ],

      });
    }

    // Rating Improvement Strategy
    if (metrics.lowRatings > 25) {
      strategies.push({
        title: 'Rating Optimization Initiative',
        description: `${metrics.lowRatings > 50 ? 'Urgent' : 'Systematic'} program to improve service quality and user ratings.`,
        priority: calculatePriority(metrics.lowRatings, metrics.negativeSentiment, { high: 55, medium: 35 }),
        impact: 'Higher app store ratings and improved user satisfaction',
        timeline: metrics.lowRatings > 50 ? '2 weeks' : '2 months',
        icon: Star,
        category: 'Marketing',
        steps: [
          'Analyze low rating causes',
          'Implement quality improvements',
          'Launch user feedback program',
          'Enhance user experience',
          'Monitor rating trends'
        ],

      });
    }

    // Churn Prevention Strategy
    if (metrics.highChurnRisk > 30) {
      strategies.push({
        title: 'Churn Prevention Program',
        description: `${metrics.highChurnRisk > 50 ? 'Emergency' : 'Strategic'} retention program targeting high-risk users.`,
        priority: calculatePriority(metrics.highChurnRisk, churnPercentage, { high: 65, medium: 45 }),
        impact: 'Reduced customer churn and improved retention',
        timeline: metrics.highChurnRisk > 50 ? '48 hours' : '2 weeks',
        icon: Shield,
        category: 'Marketing',
        steps: [
          'Identify at-risk users',
          'Launch retention campaigns',
          'Implement early warning system',
          'Create personalized offers',
          'Monitor churn metrics'
        ],

      });
    }

    // User Engagement Strategy
    if ((1 - metrics.satisfactionRate) * 100 > 40) {
      strategies.push({
        title: 'User Engagement Boost',
        description: 'Comprehensive program to increase user engagement and satisfaction.',
        priority: calculatePriority((1 - metrics.satisfactionRate) * 100, metrics.negativeSentiment, { high: 70, medium: 50 }),
        impact: 'Increased user engagement and platform stickiness',
        timeline: metrics.satisfactionRate < 0.4 ? '1 week' : '1 month',
        icon: Users,
        category: 'Engagement',
        steps: [
          'Launch engagement features',
          'Implement gamification',
          'Create user communities',
          'Develop loyalty program',
          'Monitor user activity'
        ],

      });
    }

    // Customer Experience Strategy
    if (metrics.negativeSentiment > 30 || metrics.lowRatings > 30) {
      strategies.push({
        title: 'Customer Experience Enhancement',
        description: 'Holistic approach to improve overall customer experience.',
        priority: calculatePriority(Math.max(metrics.negativeSentiment, metrics.lowRatings), churnPercentage, { high: 60, medium: 40 }),
        impact: 'Enhanced customer satisfaction and loyalty',
        timeline: '1 month',
        icon: Heart,
        category: 'Technical',
        steps: [
          'Conduct UX audit',
          'Optimize user journey',
          'Enhance platform stability',
          'Improve content delivery',
          'Launch feedback system'
        ],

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
