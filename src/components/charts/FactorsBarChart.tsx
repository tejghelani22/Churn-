import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface Factor {
  name: string;
  value: number;
}

interface FactorsBarChartProps {
  factors: Factor[];
}

const FactorsBarChart: React.FC<FactorsBarChartProps> = ({ factors }) => {
  return (
    <BarChart width={400} height={300} data={factors}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="value" fill="#4F46E5" />
    </BarChart>
  );
};

export default FactorsBarChart;