import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { category: 'Scheduling', automated: 145, escalated: 12 },
  { category: 'Intake', automated: 98, escalated: 8 },
  { category: 'Billing', automated: 67, escalated: 15 },
  { category: 'Prescriptions', automated: 43, escalated: 5 },
];

export function AIActionsChart() {
  return (
    <Card className="p-4 bg-white border-gray-200 rounded-lg shadow-sm">
      <h3 className="text-[#1A1A1A] mb-0.5 text-sm">AI Actions Breakdown</h3>
      <p className="text-xs text-gray-600 mb-3">Automated vs. Escalated</p>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis 
            dataKey="category"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#717182' }}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#717182' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '12px'
            }}
          />
          <Legend 
            wrapperStyle={{ fontSize: '12px' }}
            iconType="circle"
          />
          <Bar dataKey="automated" stackId="a" fill="#00BFA6" radius={[0, 0, 0, 0]} name="Automated" />
          <Bar dataKey="escalated" stackId="a" fill="#F2994A" radius={[8, 8, 0, 0]} name="Escalated" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
