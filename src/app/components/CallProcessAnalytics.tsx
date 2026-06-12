import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  Phone,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  XCircle,
  Calendar,
  Users,
  DollarSign,
  AlertCircle,
  PhoneCall,
  MessageSquare,
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface CallProcessAnalyticsProps {
  processType: string;
  processLabel: string;
  processColor: string;
}

// Process-specific data configurations
const processConfigs: Record<string, any> = {
  'all': {
    kpis: [
      { title: 'Total Calls', value: '426', subtitle: 'This month', icon: Phone, color: '#0078B7', trend: { value: '+18%', positive: true } },
      { title: 'AI Handled', value: '91%', subtitle: '389 automated', icon: TrendingUp, color: '#00BFA6', trend: { value: '+5%', positive: true } },
      { title: 'Success Rate', value: '94%', subtitle: '401 successful', icon: CheckCircle2, color: '#6F5AE0' },
      { title: 'Avg Duration', value: '3:45', subtitle: 'Per call', icon: Clock, color: '#F2994A' },
    ],
    weeklyData: [
      { day: 'Mon', calls: 58, successful: 54, failed: 4 },
      { day: 'Tue', calls: 72, successful: 68, failed: 4 },
      { day: 'Wed', calls: 65, successful: 61, failed: 4 },
      { day: 'Thu', calls: 81, successful: 76, failed: 5 },
      { day: 'Fri', calls: 70, successful: 66, failed: 4 },
      { day: 'Sat', calls: 42, successful: 40, failed: 2 },
      { day: 'Sun', calls: 38, successful: 36, failed: 2 },
    ],
    hourlyData: [
      { hour: '8am', volume: 12 },
      { hour: '9am', volume: 28 },
      { hour: '10am', volume: 42 },
      { hour: '11am', volume: 38 },
      { hour: '12pm', volume: 35 },
      { hour: '1pm', volume: 30 },
      { hour: '2pm', volume: 45 },
      { hour: '3pm', volume: 52 },
      { hour: '4pm', volume: 38 },
      { hour: '5pm', volume: 25 },
    ],
    outcomeData: [
      { name: 'Completed', value: 389, color: '#00BFA6' },
      { name: 'Transferred', value: 24, color: '#0078B7' },
      { name: 'Voicemail', value: 13, color: '#F2994A' },
    ],
    recentCalls: [
      { id: 1, patient: 'Sarah Johnson', time: '2m ago', duration: '4:32', outcome: 'Completed', type: 'Appointment' },
      { id: 2, patient: 'Michael Chen', time: '8m ago', duration: '2:15', outcome: 'Completed', type: 'Billing' },
      { id: 3, patient: 'Emily Rodriguez', time: '12m ago', duration: '6:20', outcome: 'Transferred', type: 'General' },
      { id: 4, patient: 'David Kim', time: '18m ago', duration: '3:05', outcome: 'Completed', type: 'Prescription' },
      { id: 5, patient: 'Lisa Anderson', time: '25m ago', duration: '5:10', outcome: 'Completed', type: 'Appointment' },
    ],
  },
  'inbound-appointment': {
    kpis: [
      { title: 'Total Requests', value: '142', subtitle: 'This month', icon: Calendar, color: '#0078B7', trend: { value: '+24%', positive: true } },
      { title: 'Scheduled', value: '136', subtitle: '96% success', icon: CheckCircle2, color: '#00BFA6', trend: { value: '+6%', positive: true } },
      { title: 'Avg Booking Time', value: '2:30', subtitle: 'Per call', icon: Clock, color: '#F2994A' },
      { title: 'New Patients', value: '28', subtitle: '20% of total', icon: Users, color: '#6F5AE0' },
    ],
    weeklyData: [
      { day: 'Mon', scheduled: 18, failed: 2, rescheduled: 1 },
      { day: 'Tue', scheduled: 24, failed: 1, rescheduled: 2 },
      { day: 'Wed', scheduled: 21, failed: 2, rescheduled: 1 },
      { day: 'Thu', scheduled: 26, failed: 1, rescheduled: 2 },
      { day: 'Fri', scheduled: 23, failed: 2, rescheduled: 1 },
      { day: 'Sat', scheduled: 14, failed: 0, rescheduled: 1 },
      { day: 'Sun', scheduled: 10, failed: 0, rescheduled: 0 },
    ],
    timePreferences: [
      { time: '8-10am', count: 42 },
      { time: '10-12pm', count: 38 },
      { time: '12-2pm', count: 18 },
      { time: '2-4pm', count: 28 },
      { time: '4-6pm', count: 16 },
    ],
    appointmentTypes: [
      { name: 'New Patient', value: 28, color: '#0078B7' },
      { name: 'Follow-up', value: 62, color: '#00BFA6' },
      { name: 'Annual Physical', value: 32, color: '#6F5AE0' },
      { name: 'Urgent Care', value: 20, color: '#F2994A' },
    ],
    recentCalls: [
      { id: 1, patient: 'Sarah Johnson', time: '5m ago', duration: '2:45', outcome: 'Scheduled', appointmentDate: 'Dec 15, 10:00am' },
      { id: 2, patient: 'Robert Martinez', time: '12m ago', duration: '3:20', outcome: 'Scheduled', appointmentDate: 'Dec 16, 2:30pm' },
      { id: 3, patient: 'Jennifer Lee', time: '18m ago', duration: '2:10', outcome: 'Scheduled', appointmentDate: 'Dec 18, 9:00am' },
      { id: 4, patient: 'William Brown', time: '25m ago', duration: '4:05', outcome: 'Scheduled', appointmentDate: 'Dec 14, 11:00am' },
      { id: 5, patient: 'Amanda White', time: '32m ago', duration: '2:55', outcome: 'Rescheduled', appointmentDate: 'Dec 20, 3:00pm' },
    ],
  },
  'inbound-billing': {
    kpis: [
      { title: 'Billing Calls', value: '52', subtitle: 'This month', icon: DollarSign, color: '#6F5AE0', trend: { value: '+8%', positive: false } },
      { title: 'Resolved', value: '44', subtitle: '85% resolved', icon: CheckCircle2, color: '#00BFA6' },
      { title: 'Escalated', value: '8', subtitle: '15% to staff', icon: AlertCircle, color: '#EB5757' },
      { title: 'Avg Resolution', value: '5:20', subtitle: 'Per call', icon: Clock, color: '#F2994A' },
    ],
    weeklyData: [
      { day: 'Mon', resolved: 6, escalated: 1 },
      { day: 'Tue', resolved: 8, escalated: 2 },
      { day: 'Wed', resolved: 7, escalated: 1 },
      { day: 'Thu', resolved: 9, escalated: 2 },
      { day: 'Fri', resolved: 7, escalated: 1 },
      { day: 'Sat', resolved: 4, escalated: 1 },
      { day: 'Sun', resolved: 3, escalated: 0 },
    ],
    inquiryTypes: [
      { name: 'Insurance Question', value: 18, color: '#6F5AE0' },
      { name: 'Payment Plan', value: 14, color: '#0078B7' },
      { name: 'Bill Clarification', value: 12, color: '#00BFA6' },
      { name: 'Co-pay Question', value: 8, color: '#F2994A' },
    ],
    recentCalls: [
      { id: 1, patient: 'James Wilson', time: '4m ago', duration: '6:15', outcome: 'Resolved', issue: 'Insurance coverage' },
      { id: 2, patient: 'Patricia Davis', time: '15m ago', duration: '4:30', outcome: 'Resolved', issue: 'Payment plan setup' },
      { id: 3, patient: 'Thomas Garcia', time: '28m ago', duration: '8:45', outcome: 'Escalated', issue: 'Billing dispute' },
      { id: 4, patient: 'Mary Miller', time: '35m ago', duration: '3:50', outcome: 'Resolved', issue: 'Co-pay question' },
      { id: 5, patient: 'Charles Taylor', time: '42m ago', duration: '5:20', outcome: 'Resolved', issue: 'Insurance verification' },
    ],
  },
  'inbound-prescription': {
    kpis: [
      { title: 'Refill Requests', value: '78', subtitle: 'This month', icon: Phone, color: '#F2994A', trend: { value: '+12%', positive: true } },
      { title: 'Processed', value: '71', subtitle: '91% success', icon: CheckCircle2, color: '#00BFA6' },
      { title: 'Pending Review', value: '7', subtitle: 'Needs provider', icon: AlertCircle, color: '#0078B7' },
      { title: 'Avg Process Time', value: '1:45', subtitle: 'Per refill', icon: Clock, color: '#6F5AE0' },
    ],
    weeklyData: [
      { day: 'Mon', processed: 12, pending: 1 },
      { day: 'Tue', processed: 14, pending: 2 },
      { day: 'Wed', processed: 11, pending: 1 },
      { day: 'Thu', processed: 13, pending: 1 },
      { day: 'Fri', processed: 10, pending: 1 },
      { day: 'Sat', processed: 6, pending: 1 },
      { day: 'Sun', processed: 5, pending: 0 },
    ],
    medicationTypes: [
      { name: 'Chronic Condition', value: 42, color: '#F2994A' },
      { name: 'Blood Pressure', value: 18, color: '#0078B7' },
      { name: 'Diabetes', value: 12, color: '#6F5AE0' },
      { name: 'Other', value: 6, color: '#00BFA6' },
    ],
    recentCalls: [
      { id: 1, patient: 'Dorothy Moore', time: '6m ago', duration: '1:30', outcome: 'Processed', medication: 'Lisinopril 10mg' },
      { id: 2, patient: 'Kenneth Jackson', time: '14m ago', duration: '2:15', outcome: 'Processed', medication: 'Metformin 500mg' },
      { id: 3, patient: 'Nancy Thomas', time: '22m ago', duration: '1:50', outcome: 'Pending', medication: 'Atorvastatin 20mg' },
      { id: 4, patient: 'Steven White', time: '30m ago', duration: '1:40', outcome: 'Processed', medication: 'Amlodipine 5mg' },
      { id: 5, patient: 'Betty Harris', time: '38m ago', duration: '2:05', outcome: 'Processed', medication: 'Levothyroxine 50mcg' },
    ],
  },
  'outbound-reminder': {
    kpis: [
      { title: 'Reminders Sent', value: '124', subtitle: 'This month', icon: Phone, color: '#0078B7', trend: { value: '+15%', positive: true } },
      { title: 'Confirmed', value: '122', subtitle: '98% confirmed', icon: CheckCircle2, color: '#00BFA6' },
      { title: 'Rescheduled', value: '12', subtitle: 'Via reminder', icon: Calendar, color: '#F2994A' },
      { title: 'No-show Rate', value: '2%', subtitle: 'Down from 8%', icon: TrendingDown, color: '#6F5AE0', trend: { value: '-6%', positive: true } },
    ],
    weeklyData: [
      { day: 'Mon', sent: 18, confirmed: 18, missed: 0 },
      { day: 'Tue', sent: 22, confirmed: 21, missed: 1 },
      { day: 'Wed', sent: 19, confirmed: 19, missed: 0 },
      { day: 'Thu', sent: 24, confirmed: 24, missed: 0 },
      { day: 'Fri', sent: 20, confirmed: 20, missed: 0 },
      { day: 'Sat', sent: 12, confirmed: 12, missed: 0 },
      { day: 'Sun', sent: 9, confirmed: 8, missed: 1 },
    ],
    reminderTiming: [
      { timing: '24h before', effectiveness: 98 },
      { timing: '48h before', effectiveness: 96 },
      { timing: '72h before', effectiveness: 94 },
      { timing: '1 week before', effectiveness: 88 },
    ],
    recentCalls: [
      { id: 1, patient: 'Carol Anderson', time: '3m ago', duration: '1:20', outcome: 'Confirmed', appointmentDate: 'Tomorrow, 10:00am' },
      { id: 2, patient: 'George Thompson', time: '10m ago', duration: '1:45', outcome: 'Confirmed', appointmentDate: 'Tomorrow, 2:00pm' },
      { id: 3, patient: 'Helen Martinez', time: '17m ago', duration: '2:10', outcome: 'Rescheduled', appointmentDate: 'Next week' },
      { id: 4, patient: 'Paul Robinson', time: '24m ago', duration: '1:15', outcome: 'Confirmed', appointmentDate: 'Tomorrow, 11:30am' },
      { id: 5, patient: 'Sandra Clark', time: '31m ago', duration: '1:35', outcome: 'Confirmed', appointmentDate: 'Tomorrow, 3:30pm' },
    ],
  },
};

export function CallProcessAnalytics({ processType, processLabel, processColor }: CallProcessAnalyticsProps) {
  const config = processConfigs[processType] || processConfigs['all'];

  return (
    <div className="space-y-5">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-3">
        {config.kpis.map((kpi: any, idx: number) => (
          <Card key={idx} className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${kpi.color}15` }}
              >
                <kpi.icon className="w-5 h-5" style={{ color: kpi.color }} />
              </div>
              {kpi.trend && (
                <Badge
                  className={`${
                    kpi.trend.positive ? 'bg-[#00BFA6]/10 text-[#00BFA6]' : 'bg-[#EB5757]/10 text-[#EB5757]'
                  } border-0 text-xs`}
                >
                  {kpi.trend.positive ? (
                    <TrendingUp className="w-3 h-3 mr-0.5" />
                  ) : (
                    <TrendingDown className="w-3 h-3 mr-0.5" />
                  )}
                  {kpi.trend.value}
                </Badge>
              )}
            </div>
            <p className="text-xs text-gray-600 mb-1">{kpi.title}</p>
            <p className="text-2xl mb-1">{kpi.value}</p>
            <p className="text-xs text-gray-500">{kpi.subtitle}</p>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Weekly Trend Chart */}
        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm col-span-2">
          <h3 className="text-sm mb-4">Weekly Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={config.weeklyData}>
              <defs>
                <linearGradient id={`color${processType}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={processColor} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={processColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey={Object.keys(config.weeklyData[0])[1]}
                stroke={processColor}
                fillOpacity={1}
                fill={`url(#color${processType})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Distribution Chart */}
        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
          <h3 className="text-sm mb-4">
            {processType.includes('appointment') ? 'Types' : 
             processType.includes('billing') ? 'Inquiry Types' :
             processType.includes('prescription') ? 'Categories' : 'Outcomes'}
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={
                  config.appointmentTypes || 
                  config.inquiryTypes || 
                  config.medicationTypes || 
                  config.outcomeData
                }
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {(config.appointmentTypes || config.inquiryTypes || config.medicationTypes || config.outcomeData).map(
                  (entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  )
                )}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Calls Table */}
      <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm">Recent Calls - {processLabel}</h3>
          <Button variant="outline" size="sm" className="h-8">
            View All
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200">
              <tr className="text-xs text-gray-600">
                <th className="text-left p-3">Patient</th>
                <th className="text-left p-3">Time</th>
                <th className="text-left p-3">Duration</th>
                <th className="text-left p-3">Outcome</th>
                <th className="text-left p-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {config.recentCalls.map((call: any) => (
                <tr key={call.id} className="hover:bg-gray-50">
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#0078B7]/10 flex items-center justify-center">
                        <span className="text-xs text-[#0078B7]">
                          {call.patient.split(' ').map((n: string) => n[0]).join('')}
                        </span>
                      </div>
                      <span className="text-sm">{call.patient}</span>
                    </div>
                  </td>
                  <td className="p-3 text-sm text-gray-600">{call.time}</td>
                  <td className="p-3 text-sm text-gray-600">{call.duration}</td>
                  <td className="p-3">
                    <Badge
                      className={`${
                        call.outcome === 'Completed' || call.outcome === 'Scheduled' || call.outcome === 'Processed' || call.outcome === 'Confirmed' || call.outcome === 'Resolved'
                          ? 'bg-[#00BFA6]/10 text-[#00BFA6]'
                          : call.outcome === 'Escalated' || call.outcome === 'Pending'
                          ? 'bg-[#F2994A]/10 text-[#F2994A]'
                          : 'bg-[#0078B7]/10 text-[#0078B7]'
                      } border-0 text-xs`}
                    >
                      {call.outcome}
                    </Badge>
                  </td>
                  <td className="p-3 text-sm text-gray-600">
                    {call.appointmentDate || call.type || call.issue || call.medication || 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
