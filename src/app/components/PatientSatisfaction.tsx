import { Card } from './ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
  { name: 'Very Satisfied', value: 156, color: '#00BFA6' },
  { name: 'Satisfied', value: 89, color: '#0078B7' },
  { name: 'Neutral', value: 23, color: '#F2994A' },
  { name: 'Dissatisfied', value: 8, color: '#EB5757' },
];

export function PatientSatisfaction() {
  return (
    <Card className="p-4 bg-white border-gray-200 rounded-lg shadow-sm">
      <h3 className="text-[#1A1A1A] mb-3 text-sm">Patient Satisfaction</h3>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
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
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
