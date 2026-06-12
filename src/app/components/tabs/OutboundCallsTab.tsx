import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { PhoneOutgoing, Clock, CheckCircle2, XCircle, Calendar, TrendingUp } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const outboundStats = {
  totalCalls: 142,
  successful: 98,
  failed: 24,
  voicemail: 20,
  avgDuration: '3:24',
  successRate: 69,
};

const callsByPurpose = [
  { name: 'Appointment Reminders', value: 58, color: '#0078B7' },
  { name: 'Follow-ups', value: 32, color: '#00BFA6' },
  { name: 'Lab Results', value: 28, color: '#6F5AE0' },
  { name: 'Prescription Alerts', value: 24, color: '#F2994A' },
];

const dailyOutbound = [
  { day: 'Mon', calls: 18, successful: 13 },
  { day: 'Tue', calls: 24, successful: 17 },
  { day: 'Wed', calls: 21, successful: 15 },
  { day: 'Thu', calls: 28, successful: 19 },
  { day: 'Fri', calls: 26, successful: 18 },
  { day: 'Sat', calls: 14, successful: 9 },
  { day: 'Sun', calls: 11, successful: 7 },
];

const recentCalls = [
  { id: 1, patient: 'Sarah Johnson', purpose: 'Appointment Reminder', time: '10:45 AM', status: 'completed', duration: '2:15' },
  { id: 2, patient: 'Michael Chen', purpose: 'Lab Results', time: '10:32 AM', status: 'completed', duration: '4:30' },
  { id: 3, patient: 'Emily Rodriguez', purpose: 'Follow-up', time: '10:18 AM', status: 'voicemail', duration: '0:45' },
  { id: 4, patient: 'David Kim', purpose: 'Prescription Alert', time: '09:55 AM', status: 'failed', duration: '0:00' },
  { id: 5, patient: 'Jennifer Martinez', purpose: 'Appointment Reminder', time: '09:42 AM', status: 'completed', duration: '3:12' },
];

const hourlyDistribution = [
  { hour: '8AM', calls: 8 },
  { hour: '9AM', calls: 15 },
  { hour: '10AM', calls: 22 },
  { hour: '11AM', calls: 18 },
  { hour: '12PM', calls: 12 },
  { hour: '1PM', calls: 14 },
  { hour: '2PM', calls: 19 },
  { hour: '3PM', calls: 16 },
  { hour: '4PM', calls: 13 },
  { hour: '5PM', calls: 5 },
];

export function OutboundCallsTab() {
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-6 gap-4">
        <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#0078B7]/10 flex items-center justify-center">
              <PhoneOutgoing className="w-5 h-5 text-[#0078B7]" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Total Calls</p>
              <p className="text-xl">{outboundStats.totalCalls}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#00BFA6]/10 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-[#00BFA6]" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Successful</p>
              <p className="text-xl">{outboundStats.successful}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#EB5757]/10 flex items-center justify-center">
              <XCircle className="w-5 h-5 text-[#EB5757]" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Failed</p>
              <p className="text-xl">{outboundStats.failed}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#F2994A]/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#F2994A]" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Voicemail</p>
              <p className="text-xl">{outboundStats.voicemail}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#6F5AE0]/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#6F5AE0]" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Avg Duration</p>
              <p className="text-xl">{outboundStats.avgDuration}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#00BFA6]/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#00BFA6]" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Success Rate</p>
              <p className="text-xl">{outboundStats.successRate}%</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-6">
        {/* Daily Outbound Calls */}
        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm col-span-2">
          <h3 className="text-sm mb-4">Daily Outbound Calls</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dailyOutbound}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="calls" fill="#0078B7" name="Total Calls" radius={[4, 4, 0, 0]} />
              <Bar dataKey="successful" fill="#00BFA6" name="Successful" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Calls by Purpose */}
        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
          <h3 className="text-sm mb-4">Calls by Purpose</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={callsByPurpose}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {callsByPurpose.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {callsByPurpose.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-gray-600">{item.name}</span>
                </div>
                <span className="text-xs">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Hourly Distribution & Recent Calls */}
      <div className="grid grid-cols-3 gap-6">
        {/* Hourly Distribution */}
        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
          <h3 className="text-sm mb-4">Hourly Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={hourlyDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="hour" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="calls" stroke="#0078B7" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Calls */}
        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm">Recent Outbound Calls</h3>
            <Button variant="outline" size="sm" className="h-8">View All</Button>
          </div>
          <div className="space-y-3">
            {recentCalls.map((call) => (
              <div key={call.id} className="flex items-center justify-between p-3 bg-[#F7F9FC] rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0078B7]/10 flex items-center justify-center">
                    <span className="text-xs text-[#0078B7]">
                      {call.patient.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm">{call.patient}</p>
                    <p className="text-xs text-gray-600">{call.purpose}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-xs text-gray-600">{call.time}</p>
                    <p className="text-xs text-gray-500">{call.duration}</p>
                  </div>
                  <Badge
                    className={`text-xs h-6 ${
                      call.status === 'completed'
                        ? 'bg-[#00BFA6]/10 text-[#00BFA6]'
                        : call.status === 'voicemail'
                        ? 'bg-[#F2994A]/10 text-[#F2994A]'
                        : 'bg-[#EB5757]/10 text-[#EB5757]'
                    }`}
                    variant="outline"
                  >
                    {call.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
