import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  Phone,
  Search,
  Filter,
  Play,
  Pause,
  Download,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  PhoneCall,
  PhoneMissed,
  PhoneIncoming,
  PhoneOutgoing,
  User,
  Calendar,
  TrendingUp,
  Volume2,
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const callLogs = [
  {
    id: 'CALL-1847',
    patient: 'Sarah Johnson',
    patientId: 'PT-2847',
    phone: '+1 (555) 123-4567',
    type: 'inbound',
    duration: '4:32',
    status: 'completed',
    outcome: 'Appointment scheduled',
    date: '2024-11-04',
    time: '09:15 AM',
    transcript: 'Patient called to schedule annual checkup. AI successfully scheduled appointment for Nov 15th at 2:00 PM.',
    aiConfidence: 98,
    escalated: false,
  },
  {
    id: 'CALL-1848',
    patient: 'Michael Chen',
    patientId: 'PT-2156',
    phone: '+1 (555) 234-5678',
    type: 'inbound',
    duration: '2:18',
    status: 'completed',
    outcome: 'Prescription refill requested',
    date: '2024-11-04',
    time: '09:45 AM',
    transcript: 'Patient requested refill for Metformin. AI confirmed prescription details and submitted refill request to pharmacy.',
    aiConfidence: 95,
    escalated: false,
  },
  {
    id: 'CALL-1849',
    patient: 'Emily Rodriguez',
    patientId: 'PT-2934',
    phone: '+1 (555) 345-6789',
    type: 'inbound',
    duration: '6:45',
    status: 'escalated',
    outcome: 'Transferred to provider',
    date: '2024-11-04',
    time: '10:30 AM',
    transcript: 'Patient reported severe chest pain. AI immediately escalated to on-call provider per emergency protocol.',
    aiConfidence: 100,
    escalated: true,
  },
  {
    id: 'CALL-1850',
    patient: 'David Kim',
    patientId: 'PT-2478',
    phone: '+1 (555) 456-7890',
    type: 'outbound',
    duration: '3:12',
    status: 'completed',
    outcome: 'Appointment reminder delivered',
    date: '2024-11-04',
    time: '11:00 AM',
    transcript: 'Automated reminder for appointment on Nov 5th at 11:00 AM. Patient confirmed attendance.',
    aiConfidence: 97,
    escalated: false,
  },
  {
    id: 'CALL-1851',
    patient: 'Jennifer Martinez',
    patientId: 'PT-2651',
    phone: '+1 (555) 567-8901',
    type: 'inbound',
    duration: '1:45',
    status: 'missed',
    outcome: 'No answer',
    date: '2024-11-04',
    time: '11:30 AM',
    transcript: 'Call went to voicemail. Automated message left with callback information.',
    aiConfidence: 0,
    escalated: false,
  },
];

const stats = [
  { label: 'Total Calls', value: '342', icon: PhoneCall, color: '#0078B7', change: '+12.5%' },
  { label: 'Handled by AI', value: '94%', icon: CheckCircle2, color: '#00BFA6', change: '+2.3%' },
  { label: 'Avg Duration', value: '3:24', icon: Clock, color: '#6F5AE0', change: '-8.2%' },
  { label: 'Escalations', value: '18', icon: AlertCircle, color: '#F2994A', change: '-15.4%' },
];

const weeklyCallData = [
  { day: 'Mon', calls: 48, aiHandled: 45 },
  { day: 'Tue', calls: 52, aiHandled: 49 },
  { day: 'Wed', calls: 45, aiHandled: 43 },
  { day: 'Thu', calls: 58, aiHandled: 55 },
  { day: 'Fri', calls: 62, aiHandled: 58 },
  { day: 'Sat', calls: 38, aiHandled: 36 },
  { day: 'Sun', calls: 39, aiHandled: 37 },
];

const outcomeData = [
  { name: 'Appointments', value: 145, color: '#0078B7' },
  { name: 'Prescriptions', value: 89, color: '#00BFA6' },
  { name: 'Information', value: 67, color: '#6F5AE0' },
  { name: 'Billing', value: 41, color: '#F2994A' },
];

export function VoicePage() {
  const [selectedCall, setSelectedCall] = useState<string | null>(null);
  const [playingCall, setPlayingCall] = useState<string | null>(null);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'inbound':
        return <PhoneIncoming className="w-4 h-4" />;
      case 'outbound':
        return <PhoneOutgoing className="w-4 h-4" />;
      default:
        return <Phone className="w-4 h-4" />;
    }
  };

  const getStatusBadge = (status: string, escalated: boolean) => {
    if (escalated) {
      return (
        <Badge className="bg-[#F2994A]/10 text-[#F2994A] border-[#F2994A]/20">
          <AlertCircle className="w-3 h-3 mr-1" />
          Escalated
        </Badge>
      );
    }
    switch (status) {
      case 'completed':
        return (
          <Badge className="bg-[#00BFA6]/10 text-[#00BFA6] border-[#00BFA6]/20">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Completed
          </Badge>
        );
      case 'missed':
        return (
          <Badge className="bg-[#EB5757]/10 text-[#EB5757] border-[#EB5757]/20">
            <PhoneMissed className="w-3 h-3 mr-1" />
            Missed
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl mb-1">Voice Calls</h1>
          <p className="text-sm text-gray-600">AI-powered voice interactions and call analytics</p>
        </div>
        <Button className="bg-[#0078B7] hover:bg-[#006399]">
          <Phone className="w-4 h-4 mr-2" />
          Make Test Call
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}15` }}
              >
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <div className="flex items-center gap-1 text-xs">
                <TrendingUp className={`w-3 h-3 ${stat.change.startsWith('+') ? 'text-[#00BFA6]' : 'text-[#EB5757]'}`} />
                <span className={stat.change.startsWith('+') ? 'text-[#00BFA6]' : 'text-[#EB5757]'}>
                  {stat.change}
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-600 mb-1">{stat.label}</p>
            <p className="text-xl">{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm col-span-2">
          <h3 className="text-sm mb-4">Weekly Call Volume</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weeklyCallData}>
              <defs>
                <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0078B7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0078B7" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorAI" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00BFA6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00BFA6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="calls"
                stroke="#0078B7"
                fillOpacity={1}
                fill="url(#colorCalls)"
                name="Total Calls"
              />
              <Area
                type="monotone"
                dataKey="aiHandled"
                stroke="#00BFA6"
                fillOpacity={1}
                fill="url(#colorAI)"
                name="AI Handled"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
          <h3 className="text-sm mb-4">Call Outcomes</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={outcomeData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {outcomeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {outcomeData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.name}</span>
                </div>
                <span className="text-gray-600">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Call Logs */}
        <div className="col-span-2 space-y-4">
          <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input placeholder="Search calls..." className="pl-10 bg-[#F7F9FC]" />
              </div>
              <Button variant="outline" className="border-gray-200">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </Card>

          <Tabs defaultValue="all">
            <TabsList className="bg-white border border-gray-200 p-1">
              <TabsTrigger
                value="all"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white"
              >
                All Calls
              </TabsTrigger>
              <TabsTrigger
                value="inbound"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white"
              >
                Inbound
              </TabsTrigger>
              <TabsTrigger
                value="outbound"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white"
              >
                Outbound
              </TabsTrigger>
              <TabsTrigger
                value="escalated"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white"
              >
                Escalated
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-4">
              <Card className="bg-white border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-100">
                  {callLogs.map((call) => (
                    <div
                      key={call.id}
                      className="p-4 hover:bg-[#F7F9FC] transition-colors cursor-pointer"
                      onClick={() => setSelectedCall(selectedCall === call.id ? null : call.id)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center"
                            style={{
                              backgroundColor:
                                call.type === 'inbound' ? '#0078B715' : '#00BFA615',
                            }}
                          >
                            {getTypeIcon(call.type)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <p className="text-sm">{call.patient}</p>
                              <Badge variant="outline" className="text-xs bg-gray-50">
                                {call.patientId}
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-600">{call.phone}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-1">
                            {getStatusBadge(call.status, call.escalated)}
                            <Badge variant="outline" className="text-xs">
                              <Clock className="w-3 h-3 mr-1" />
                              {call.duration}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-500">
                            {call.time} • {new Date(call.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-[#F7F9FC] rounded-lg mb-3">
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 mb-0.5">Outcome</p>
                          <p className="text-sm">{call.outcome}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="text-right mr-3">
                            <p className="text-xs text-gray-500">AI Confidence</p>
                            <p className="text-sm text-[#00BFA6]">{call.aiConfidence}%</p>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 text-gray-400 transition-transform ${
                              selectedCall === call.id ? 'rotate-90' : ''
                            }`}
                          />
                        </div>
                      </div>

                      {selectedCall === call.id && (
                        <div className="mt-3 p-4 bg-white border border-gray-200 rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="text-sm">Call Transcript</h4>
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setPlayingCall(
                                    playingCall === call.id ? null : call.id
                                  );
                                }}
                              >
                                {playingCall === call.id ? (
                                  <Pause className="w-3.5 h-3.5 mr-1.5" />
                                ) : (
                                  <Play className="w-3.5 h-3.5 mr-1.5" />
                                )}
                                {playingCall === call.id ? 'Pause' : 'Play'}
                              </Button>
                              <Button variant="outline" size="sm">
                                <Download className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </div>
                          {playingCall === call.id && (
                            <div className="mb-3 p-3 bg-[#0078B7]/5 rounded-lg flex items-center gap-3">
                              <Volume2 className="w-4 h-4 text-[#0078B7]" />
                              <div className="flex-1">
                                <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-[#0078B7] rounded-full animate-pulse"
                                    style={{ width: '45%' }}
                                  />
                                </div>
                              </div>
                              <span className="text-xs text-gray-600">2:03 / 4:32</span>
                            </div>
                          )}
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {call.transcript}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="inbound" className="mt-4">
              <Card className="p-8 bg-white border-gray-200 rounded-xl shadow-sm text-center">
                <PhoneIncoming className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-600">
                  {callLogs.filter((c) => c.type === 'inbound').length} inbound calls
                </p>
              </Card>
            </TabsContent>

            <TabsContent value="outbound" className="mt-4">
              <Card className="p-8 bg-white border-gray-200 rounded-xl shadow-sm text-center">
                <PhoneOutgoing className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-600">
                  {callLogs.filter((c) => c.type === 'outbound').length} outbound calls
                </p>
              </Card>
            </TabsContent>

            <TabsContent value="escalated" className="mt-4">
              <Card className="p-8 bg-white border-gray-200 rounded-xl shadow-sm text-center">
                <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-600">
                  {callLogs.filter((c) => c.escalated).length} escalated calls
                </p>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Sidebar - AI Performance */}
        <div className="space-y-4">
          <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <h3 className="text-sm mb-3">AI Performance</h3>
            <div className="space-y-3">
              <div className="p-3 bg-[#F7F9FC] rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-600">Success Rate</span>
                  <span className="text-sm text-[#00BFA6]">94%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#00BFA6] rounded-full" style={{ width: '94%' }} />
                </div>
              </div>
              <div className="p-3 bg-[#F7F9FC] rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-600">Avg Confidence</span>
                  <span className="text-sm text-[#0078B7]">96%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0078B7] rounded-full" style={{ width: '96%' }} />
                </div>
              </div>
              <div className="p-3 bg-[#F7F9FC] rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-600">Escalation Rate</span>
                  <span className="text-sm text-[#F2994A]">6%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#F2994A] rounded-full" style={{ width: '6%' }} />
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <h3 className="text-sm mb-3">Today's Activity</h3>
            <div className="space-y-3">
              {[
                { label: 'Calls Answered', value: '18', color: '#0078B7' },
                { label: 'Appointments Made', value: '12', color: '#00BFA6' },
                { label: 'Prescriptions', value: '5', color: '#6F5AE0' },
                { label: 'Escalations', value: '1', color: '#F2994A' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-[#F7F9FC] rounded-lg">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <span className="text-sm" style={{ color: item.color }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <h3 className="text-sm mb-3">Common Requests</h3>
            <div className="space-y-2">
              {[
                { request: 'Appointments', percentage: 42 },
                { request: 'Prescriptions', percentage: 26 },
                { request: 'Billing Questions', percentage: 20 },
                { request: 'General Info', percentage: 12 },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">{item.request}</span>
                    <span className="text-xs">{item.percentage}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0078B7] rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
