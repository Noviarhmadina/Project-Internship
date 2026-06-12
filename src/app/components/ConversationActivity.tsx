import { Card } from './ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { time: '12am', messages: 5, escalations: 1 },
  { time: '4am', messages: 3, escalations: 0 },
  { time: '8am', messages: 32, escalations: 4 },
  { time: '12pm', messages: 45, escalations: 6 },
  { time: '4pm', messages: 38, escalations: 3 },
  { time: '8pm', messages: 18, escalations: 2 },
];

export function ConversationActivity() {
  return (
    <Card className="p-4 bg-white border-gray-200 rounded-lg shadow-sm">
      <h3 className="text-[#1A1A1A] mb-3 text-sm">Conversation Activity</h3>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="time"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#717182' }}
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
          <Line 
            type="monotone" 
            dataKey="messages" 
            stroke="#0078B7" 
            strokeWidth={2}
            dot={{ fill: '#0078B7', r: 4 }}
            name="Messages"
          />
          <Line 
            type="monotone" 
            dataKey="escalations" 
            stroke="#EB5757" 
            strokeWidth={2}
            dot={{ fill: '#EB5757', r: 4 }}
            name="Escalations"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
