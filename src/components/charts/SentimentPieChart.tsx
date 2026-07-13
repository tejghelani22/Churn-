import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

interface SentimentPieChartProps {
  positiveReviews: number;
  negativeReviews: number;
  neutralReviews?: number;
}

const COLORS = ['#008000', '#EF4444', '#4F46E5'];

const SentimentPieChart: React.FC<SentimentPieChartProps> = ({ positiveReviews, negativeReviews, neutralReviews }) => {
  const data = [
    { name: 'Positive', value: positiveReviews },
    { name: 'Negative', value: negativeReviews },
    { name: 'Neutral', value: neutralReviews },
  ];
 
  return (
    <PieChart width={400} height={300}>
      <Pie
        data={data}
        cx={200}
        cy={150}
        innerRadius={60}
        outerRadius={100}
        fill="#8884d8"
        dataKey="value"
        label
      >
        {data.map((_, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  );
};
 
export default SentimentPieChart;  
 