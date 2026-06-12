import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { 
  Calendar, 
  MessageSquare, 
  Phone, 
  FileText, 
  UserPlus, 
  Edit, 
  Trash2,
  Settings,
  Database,
  Clock,
  Search,
  Filter
} from 'lucide-react';

const activityLog = [
  {
    id: 1,
    type: 'appointment',
    icon: Calendar,
    color: '#0078B7',
    user: 'AI Assistant',
    action: 'scheduled appointment',
    target: 'Sarah Johnson',
    details: 'Thursday, Nov 7 at 2:00 PM',
    timestamp: '2 minutes ago',
  },
  {
    id: 2,
    type: 'conversation',
    icon: MessageSquare,
    color: '#00BFA6',
    user: 'AI Assistant',
    action: 'handled conversation',
    target: 'Michael Chen',
    details: 'Prescription refill request',
    timestamp: '8 minutes ago',
  },
  {
    id: 3,
    type: 'call',
    icon: Phone,
    color: '#6F5AE0',
    user: 'AI Assistant',
    action: 'completed outbound call',
    target: 'Emily Rodriguez',
    details: 'Appointment reminder - Duration: 2:15',
    timestamp: '15 minutes ago',
  },
  {
    id: 4,
    type: 'patient',
    icon: UserPlus,
    color: '#F2994A',
    user: 'Dr. Sarah Johnson',
    action: 'added new patient',
    target: 'Robert Thompson',
    details: 'Patient ID: PT-2847',
    timestamp: '22 minutes ago',
  },
  {
    id: 5,
    type: 'prescription',
    icon: FileText,
    color: '#0078B7',
    user: 'AI Assistant',
    action: 'processed prescription',
    target: 'David Kim',
    details: 'Lisinopril 10mg refill sent to CVS Pharmacy',
    timestamp: '31 minutes ago',
  },
  {
    id: 6,
    type: 'edit',
    icon: Edit,
    color: '#6F5AE0',
    user: 'Dr. Michael Chen',
    action: 'updated patient record',
    target: 'Jennifer Martinez',
    details: 'Updated diagnosis and treatment plan',
    timestamp: '45 minutes ago',
  },
  {
    id: 7,
    type: 'conversation',
    icon: MessageSquare,
    color: '#00BFA6',
    user: 'Jennifer (Billing)',
    action: 'escalated conversation',
    target: 'Emily Rodriguez',
    details: 'Insurance coverage inquiry',
    timestamp: '1 hour ago',
  },
  {
    id: 8,
    type: 'appointment',
    icon: Calendar,
    color: '#0078B7',
    user: 'AI Assistant',
    action: 'rescheduled appointment',
    target: 'Sarah Johnson',
    details: 'From Nov 5 to Nov 7',
    timestamp: '1 hour ago',
  },
  {
    id: 9,
    type: 'call',
    icon: Phone,
    color: '#6F5AE0',
    user: 'AI Assistant',
    action: 'completed inbound call',
    target: 'Michael Chen',
    details: 'General inquiry - Duration: 4:30',
    timestamp: '2 hours ago',
  },
  {
    id: 10,
    type: 'integration',
    icon: Database,
    color: '#00BFA6',
    user: 'System',
    action: 'synced data',
    target: 'OpenEMR',
    details: 'Imported 12 new patient records',
    timestamp: '2 hours ago',
  },
  {
    id: 11,
    type: 'settings',
    icon: Settings,
    color: '#F2994A',
    user: 'Dr. Sarah Johnson',
    action: 'updated AI settings',
    target: 'Conversation handling',
    details: 'Enabled auto-escalation for billing queries',
    timestamp: '3 hours ago',
  },
  {
    id: 12,
    type: 'patient',
    icon: UserPlus,
    color: '#F2994A',
    user: 'AI Assistant',
    action: 'completed patient intake',
    target: 'Lisa Anderson',
    details: 'Collected medical history and insurance info',
    timestamp: '3 hours ago',
  },
  {
    id: 13,
    type: 'appointment',
    icon: Calendar,
    color: '#0078B7',
    user: 'System',
    action: 'sent reminder',
    target: '24 patients',
    details: 'Tomorrow\'s appointment reminders',
    timestamp: '4 hours ago',
  },
  {
    id: 14,
    type: 'call',
    icon: Phone,
    color: '#6F5AE0',
    user: 'AI Assistant',
    action: 'left voicemail',
    target: 'David Kim',
    details: 'Lab results available',
    timestamp: '5 hours ago',
  },
  {
    id: 15,
    type: 'prescription',
    icon: FileText,
    color: '#0078B7',
    user: 'Dr. Emily Rodriguez',
    action: 'prescribed medication',
    target: 'Jennifer Martinez',
    details: 'Prenatal vitamins',
    timestamp: '5 hours ago',
  },
];

const activityStats = [
  { label: 'Total Actions', value: '342', icon: Clock, color: '#0078B7' },
  { label: 'AI Automated', value: '284', icon: MessageSquare, color: '#00BFA6' },
  { label: 'Staff Actions', value: '58', icon: UserPlus, color: '#6F5AE0' },
  { label: 'EHR Syncs', value: '12', icon: Database, color: '#F2994A' },
];

export function ActivityTab() {
  return (
    <div className="space-y-6">
      {/* Activity Stats */}
      <div className="grid grid-cols-4 gap-4">
        {activityStats.map((stat, idx) => (
          <Card key={idx} className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <div>
                <p className="text-xs text-gray-600">{stat.label}</p>
                <p className="text-xl">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Activity Log */}
      <Card className="bg-white border-gray-200 rounded-xl shadow-sm">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm">Activity Log</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-8">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm" className="h-8">
                Export
              </Button>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search activity..."
              className="pl-10 bg-[#F7F9FC] h-9"
            />
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {activityLog.map((activity) => (
            <div key={activity.id} className="p-4 hover:bg-[#F7F9FC] transition-colors">
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${activity.color}15` }}
                >
                  <activity.icon className="w-5 h-5" style={{ color: activity.color }} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="text-[#0078B7]">{activity.user}</span>
                        {' '}{activity.action}{' '}
                        <span>{activity.target}</span>
                      </p>
                      <p className="text-xs text-gray-600 mt-1">{activity.details}</p>
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap">{activity.timestamp}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-200 text-center">
          <Button variant="outline" size="sm">
            Load More Activity
          </Button>
        </div>
      </Card>

      {/* Activity Breakdown */}
      <div className="grid grid-cols-3 gap-6">
        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
          <h3 className="text-sm mb-4">Activity by Type</h3>
          <div className="space-y-3">
            {[
              { type: 'Appointments', count: 78, color: '#0078B7', percentage: 23 },
              { type: 'Conversations', count: 94, color: '#00BFA6', percentage: 27 },
              { type: 'Phone Calls', count: 68, color: '#6F5AE0', percentage: 20 },
              { type: 'Prescriptions', count: 42, color: '#F2994A', percentage: 12 },
              { type: 'Patient Updates', count: 38, color: '#EB5757', percentage: 11 },
              { type: 'Other', count: 22, color: '#9CA3AF', percentage: 7 },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">{item.type}</span>
                  <span className="text-sm">{item.count}</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full" 
                    style={{ 
                      width: `${item.percentage}%`,
                      backgroundColor: item.color 
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
          <h3 className="text-sm mb-4">Top Users</h3>
          <div className="space-y-3">
            {[
              { name: 'AI Assistant', actions: 284, avatar: 'AI' },
              { name: 'Dr. Sarah Johnson', actions: 28, avatar: 'SJ' },
              { name: 'Dr. Michael Chen', actions: 18, avatar: 'MC' },
              { name: 'Jennifer (Billing)', actions: 12, avatar: 'JB' },
              { name: 'System', actions: 12, avatar: 'SY' },
            ].map((user, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-[#F7F9FC] rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                    idx === 0 ? 'bg-[#00BFA6]/10' : 'bg-[#0078B7]/10'
                  }`}>
                    <span className={`text-xs ${
                      idx === 0 ? 'text-[#00BFA6]' : 'text-[#0078B7]'
                    }`}>
                      {user.avatar}
                    </span>
                  </div>
                  <span className="text-sm">{user.name}</span>
                </div>
                <Badge variant="outline" className="bg-gray-50">
                  {user.actions}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
          <h3 className="text-sm mb-4">Recent Integrations</h3>
          <div className="space-y-3">
            {[
              { system: 'OpenEMR', action: 'Data sync', time: '2h ago', status: 'success' },
              { system: 'CVS Pharmacy', action: 'Prescription sent', time: '31m ago', status: 'success' },
              { system: 'Epic', action: 'Auth refresh', time: '4h ago', status: 'success' },
              { system: 'Lab Corp', action: 'Results received', time: '5h ago', status: 'success' },
              { system: 'Insurance DB', action: 'Coverage check', time: '6h ago', status: 'success' },
            ].map((integration, idx) => (
              <div key={idx} className="p-3 bg-[#F7F9FC] rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-[#00BFA6]" />
                    <span className="text-sm">{integration.system}</span>
                  </div>
                  <Badge 
                    variant="outline" 
                    className="bg-[#00BFA6]/10 text-[#00BFA6] text-xs h-5"
                  >
                    {integration.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-600 ml-6">
                  <span>{integration.action}</span>
                  <span>{integration.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
