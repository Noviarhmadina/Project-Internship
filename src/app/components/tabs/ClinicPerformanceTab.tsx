import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { TrendingUp, TrendingDown, Users, Calendar, DollarSign, Clock, Star, Activity } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const performanceMetrics = {
  patientVolume: { value: 1247, change: 12.5, positive: true },
  avgWaitTime: { value: '14 min', change: -8.3, positive: true },
  revenue: { value: '$124,580', change: 18.2, positive: true },
  satisfaction: { value: '4.7/5', change: 5.1, positive: true },
  noShowRate: { value: '8.2%', change: -12.4, positive: true },
  utilizationRate: { value: '87%', change: 6.8, positive: true },
};

const monthlyRevenue = [
  { month: 'Jan', revenue: 98500, expenses: 72300 },
  { month: 'Feb', revenue: 105200, expenses: 74800 },
  { month: 'Mar', revenue: 112800, expenses: 76200 },
  { month: 'Apr', revenue: 108400, expenses: 75100 },
  { month: 'May', revenue: 118900, expenses: 77500 },
  { month: 'Jun', revenue: 124580, expenses: 78200 },
];

const patientVolumeByDay = [
  { day: 'Mon', new: 42, returning: 85 },
  { day: 'Tue', new: 38, returning: 92 },
  { day: 'Wed', new: 45, returning: 88 },
  { day: 'Thu', new: 51, returning: 94 },
  { day: 'Fri', new: 48, returning: 87 },
  { day: 'Sat', new: 28, returning: 45 },
  { day: 'Sun', new: 15, returning: 32 },
];

const appointmentMetrics = [
  { time: '8AM', scheduled: 12, completed: 11, noShow: 1 },
  { time: '9AM', scheduled: 18, completed: 16, noShow: 2 },
  { time: '10AM', scheduled: 20, completed: 19, noShow: 1 },
  { time: '11AM', scheduled: 19, completed: 17, noShow: 2 },
  { time: '12PM', scheduled: 14, completed: 13, noShow: 1 },
  { time: '1PM', scheduled: 16, completed: 15, noShow: 1 },
  { time: '2PM', scheduled: 22, completed: 20, noShow: 2 },
  { time: '3PM', scheduled: 19, completed: 18, noShow: 1 },
  { time: '4PM', scheduled: 17, completed: 16, noShow: 1 },
  { time: '5PM', scheduled: 12, completed: 11, noShow: 1 },
];

const departmentPerformance = [
  { dept: 'Primary Care', patients: 458, revenue: 52400, satisfaction: 4.8 },
  { dept: 'Cardiology', patients: 234, revenue: 38200, satisfaction: 4.6 },
  { dept: 'Pediatrics', patients: 312, revenue: 24800, satisfaction: 4.9 },
  { dept: 'Orthopedics', patients: 178, revenue: 32100, satisfaction: 4.5 },
  { dept: 'Dermatology', patients: 142, revenue: 18900, satisfaction: 4.7 },
];

const providerEfficiency = [
  { name: 'Dr. Sarah Johnson', patients: 148, avgTime: '15 min', rating: 4.9 },
  { name: 'Dr. Michael Chen', patients: 142, avgTime: '16 min', rating: 4.8 },
  { name: 'Dr. Emily Rodriguez', patients: 136, avgTime: '14 min', rating: 4.7 },
  { name: 'Dr. David Kim', patients: 128, avgTime: '17 min', rating: 4.6 },
  { name: 'Dr. Jennifer Martinez', patients: 122, avgTime: '15 min', rating: 4.8 },
];

export function ClinicPerformanceTab() {
  return (
    <div className="space-y-6">
      {/* Performance Metrics */}
      <div className="grid grid-cols-6 gap-4">
        <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#0078B7]/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-[#0078B7]" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-600">Patient Volume</p>
              <p className="text-xl">{performanceMetrics.patientVolume.value}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <TrendingUp className="w-3 h-3 text-[#00BFA6]" />
            <span className="text-[#00BFA6]">+{performanceMetrics.patientVolume.change}%</span>
          </div>
        </Card>

        <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#6F5AE0]/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#6F5AE0]" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-600">Avg Wait Time</p>
              <p className="text-xl">{performanceMetrics.avgWaitTime.value}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <TrendingDown className="w-3 h-3 text-[#00BFA6]" />
            <span className="text-[#00BFA6]">{performanceMetrics.avgWaitTime.change}%</span>
          </div>
        </Card>

        <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#00BFA6]/10 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-[#00BFA6]" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-600">Revenue</p>
              <p className="text-xl">{performanceMetrics.revenue.value}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <TrendingUp className="w-3 h-3 text-[#00BFA6]" />
            <span className="text-[#00BFA6]">+{performanceMetrics.revenue.change}%</span>
          </div>
        </Card>

        <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#F2994A]/10 flex items-center justify-center">
              <Star className="w-5 h-5 text-[#F2994A]" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-600">Satisfaction</p>
              <p className="text-xl">{performanceMetrics.satisfaction.value}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <TrendingUp className="w-3 h-3 text-[#00BFA6]" />
            <span className="text-[#00BFA6]">+{performanceMetrics.satisfaction.change}%</span>
          </div>
        </Card>

        <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#EB5757]/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#EB5757]" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-600">No-Show Rate</p>
              <p className="text-xl">{performanceMetrics.noShowRate.value}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <TrendingDown className="w-3 h-3 text-[#00BFA6]" />
            <span className="text-[#00BFA6]">{performanceMetrics.noShowRate.change}%</span>
          </div>
        </Card>

        <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#6F5AE0]/10 flex items-center justify-center">
              <Activity className="w-5 h-5 text-[#6F5AE0]" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-600">Utilization</p>
              <p className="text-xl">{performanceMetrics.utilizationRate.value}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <TrendingUp className="w-3 h-3 text-[#00BFA6]" />
            <span className="text-[#00BFA6]">+{performanceMetrics.utilizationRate.change}%</span>
          </div>
        </Card>
      </div>

      {/* Revenue & Patient Volume Charts */}
      <div className="grid grid-cols-2 gap-6">
        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
          <h3 className="text-sm mb-4">Monthly Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00BFA6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00BFA6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EB5757" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#EB5757" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="revenue" stroke="#00BFA6" fillOpacity={1} fill="url(#colorRevenue)" name="Revenue" />
              <Area type="monotone" dataKey="expenses" stroke="#EB5757" fillOpacity={1} fill="url(#colorExpenses)" name="Expenses" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
          <h3 className="text-sm mb-4">Patient Volume by Day</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={patientVolumeByDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="new" fill="#0078B7" name="New Patients" radius={[4, 4, 0, 0]} />
              <Bar dataKey="returning" fill="#00BFA6" name="Returning" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Appointment Metrics */}
      <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
        <h3 className="text-sm mb-4">Appointment Completion by Hour</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={appointmentMetrics}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="time" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="scheduled" stroke="#0078B7" strokeWidth={2} name="Scheduled" />
            <Line type="monotone" dataKey="completed" stroke="#00BFA6" strokeWidth={2} name="Completed" />
            <Line type="monotone" dataKey="noShow" stroke="#EB5757" strokeWidth={2} name="No-Show" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Department & Provider Performance */}
      <div className="grid grid-cols-2 gap-6">
        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
          <h3 className="text-sm mb-4">Department Performance</h3>
          <div className="space-y-3">
            {departmentPerformance.map((dept, idx) => (
              <div key={idx} className="p-3 bg-[#F7F9FC] rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm">{dept.dept}</p>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-[#F2994A] fill-[#F2994A]" />
                    <span className="text-xs text-gray-600">{dept.satisfaction}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-600">Patients</p>
                    <p className="text-sm">{dept.patients}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Revenue</p>
                    <p className="text-sm text-[#00BFA6]">${(dept.revenue / 1000).toFixed(1)}K</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
          <h3 className="text-sm mb-4">Provider Efficiency</h3>
          <div className="space-y-3">
            {providerEfficiency.map((provider, idx) => (
              <div key={idx} className="p-3 bg-[#F7F9FC] rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#0078B7]/10 flex items-center justify-center">
                      <span className="text-xs text-[#0078B7]">
                        {provider.name.split(' ').slice(1).map(n => n[0]).join('')}
                      </span>
                    </div>
                    <p className="text-sm">{provider.name}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-[#F2994A] fill-[#F2994A]" />
                    <span className="text-xs">{provider.rating}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-600">Patients</p>
                    <p className="text-sm">{provider.patients}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Avg Time</p>
                    <p className="text-sm">{provider.avgTime}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
