interface Strategy {
  segment: string;
  riskLevel: string;
  action: string;
  impact: string;
  timeline: string;
}

interface RetentionStrategiesProps {
  churnPercentage: number;

  strategies: Strategy[];
}

const RetentionStrategies: React.FC<RetentionStrategiesProps> = ({ churnPercentage, strategies }) => {

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 mt-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        <span className="relative">
          <span className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-500 blur opacity-30"></span>
          <span className="relative">Retention Strategies</span>
        </span>
      </h2>
      <div className="space-y-6">
        {strategies.map((strategy, index) => (
          <div key={index} className="bg-white/50 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900">{strategy.segment}</h3>
            <p className="text-sm text-gray-600 mt-2">
              <span className="font-medium">Risk Level:</span> {strategy.riskLevel}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              <span className="font-medium">Action:</span> {strategy.action}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              <span className="font-medium">Impact:</span> {strategy.impact}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              <span className="font-medium">Timeline:</span> {strategy.timeline}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RetentionStrategies;
