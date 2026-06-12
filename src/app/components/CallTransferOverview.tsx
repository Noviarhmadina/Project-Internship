import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { reason: 'Emergency', count: 12 },
  { reason: 'Specialist', count: 28 },
  { reason: 'Billing', count: 15 },
  { reason: 'Pharmacy', count: 8 },
  { reason: 'Records', count: 5 },
];

export function CallTransferOverview() {
  return (
    <Card className="p-4 bg-white border-gray-200 rounded-lg shadow-sm">
      <h3 className="text-[#1A1A1A] mb-3 text-sm">Call Transfer Overview</h3>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
          <XAxis 
            type="number"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#717182' }}
          />
          <YAxis 
            type="category"
            dataKey="reason"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#717182' }}
            width={80}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '12px'
            }}
          />
          <Bar dataKey="count" fill="#00BFA6" radius={[0, 8, 8, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
