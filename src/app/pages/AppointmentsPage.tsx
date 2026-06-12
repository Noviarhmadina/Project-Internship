import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { AppointmentCalendar } from '../components/AppointmentCalendar';
import {
  Calendar as CalendarIcon,
  Clock,
  Search,
  Filter,
  Plus,
  Phone,
  Video,
  MapPin,
  User,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from 'lucide-react';

const upcomingAppointments = [
  {
    id: 1,
    patient: 'Sarah Johnson',
    patientId: 'PT-2847',
    time: '09:00 AM',
    date: 'Today',
    duration: '30 min',
    type: 'In-Person',
    provider: 'Dr. Sarah Johnson',
    reason: 'Annual Physical',
    status: 'confirmed',
  },
  {
    id: 2,
    patient: 'Michael Chen',
    patientId: 'PT-2156',
    time: '09:30 AM',
    date: 'Today',
    duration: '45 min',
    type: 'Video',
    provider: 'Dr. Michael Chen',
    reason: 'Follow-up Consultation',
    status: 'confirmed',
  },
  {
    id: 3,
    patient: 'Emily Rodriguez',
    patientId: 'PT-2934',
    time: '10:30 AM',
    date: 'Today',
    duration: '30 min',
    type: 'Phone',
    provider: 'Dr. Emily Rodriguez',
    reason: 'Lab Results Review',
    status: 'pending',
  },
  {
    id: 4,
    patient: 'David Kim',
    patientId: 'PT-2478',
    time: '11:00 AM',
    date: 'Today',
    duration: '30 min',
    type: 'In-Person',
    provider: 'Dr. Sarah Johnson',
    reason: 'Diabetes Management',
    status: 'confirmed',
  },
  {
    id: 5,
    patient: 'Jennifer Martinez',
    patientId: 'PT-2651',
    time: '02:00 PM',
    date: 'Today',
    duration: '30 min',
    type: 'In-Person',
    provider: 'Dr. Michael Chen',
    reason: 'Prenatal Checkup',
    status: 'confirmed',
  },
];

const tomorrowAppointments = [
  {
    id: 6,
    patient: 'Robert Thompson',
    patientId: 'PT-2892',
    time: '09:00 AM',
    date: 'Tomorrow',
    duration: '30 min',
    type: 'In-Person',
    provider: 'Dr. Sarah Johnson',
    reason: 'New Patient Visit',
    status: 'confirmed',
  },
  {
    id: 7,
    patient: 'Lisa Anderson',
    patientId: 'PT-2743',
    time: '10:00 AM',
    date: 'Tomorrow',
    duration: '30 min',
    type: 'Video',
    provider: 'Dr. Emily Rodriguez',
    reason: 'Mental Health Check-in',
    status: 'pending',
  },
  {
    id: 8,
    patient: 'James Wilson',
    patientId: 'PT-3021',
    time: '11:30 AM',
    date: 'Tomorrow',
    duration: '45 min',
    type: 'In-Person',
    provider: 'Dr. Michael Chen',
    reason: 'Sports Injury Assessment',
    status: 'confirmed',
  },
  {
    id: 9,
    patient: 'Maria Garcia',
    patientId: 'PT-2589',
    time: '02:00 PM',
    date: 'Tomorrow',
    duration: '30 min',
    type: 'Phone',
    provider: 'Dr. Sarah Johnson',
    reason: 'Test Results Discussion',
    status: 'confirmed',
  },
];

const weekAppointments = [
  {
    id: 10,
    patient: 'Sarah Johnson',
    patientId: 'PT-2847',
    time: '09:00 AM',
    date: 'Wed, Nov 6',
    duration: '30 min',
    type: 'In-Person',
    provider: 'Dr. Sarah Johnson',
    reason: 'Annual Physical',
    status: 'confirmed',
  },
  {
    id: 11,
    patient: 'Michael Chen',
    patientId: 'PT-2156',
    time: '10:00 AM',
    date: 'Wed, Nov 6',
    duration: '30 min',
    type: 'Video',
    provider: 'Dr. Emily Rodriguez',
    reason: 'Follow-up',
    status: 'confirmed',
  },
  {
    id: 12,
    patient: 'Emily Rodriguez',
    patientId: 'PT-2934',
    time: '02:00 PM',
    date: 'Thu, Nov 7',
    duration: '30 min',
    type: 'In-Person',
    provider: 'Dr. Michael Chen',
    reason: 'Routine Checkup',
    status: 'pending',
  },
  {
    id: 13,
    patient: 'David Kim',
    patientId: 'PT-2478',
    time: '09:30 AM',
    date: 'Fri, Nov 8',
    duration: '45 min',
    type: 'In-Person',
    provider: 'Dr. Sarah Johnson',
    reason: 'Diabetes Follow-up',
    status: 'confirmed',
  },
  {
    id: 14,
    patient: 'Jennifer Martinez',
    patientId: 'PT-2651',
    time: '11:00 AM',
    date: 'Fri, Nov 8',
    duration: '30 min',
    type: 'Video',
    provider: 'Dr. Emily Rodriguez',
    reason: 'Prenatal Visit',
    status: 'confirmed',
  },
];

const allAppointments = [...upcomingAppointments, ...tomorrowAppointments, ...weekAppointments];

const stats = [
  { label: 'Today', value: '5', color: '#0078B7' },
  { label: 'This Week', value: '28', color: '#00BFA6' },
  { label: 'Pending', value: '12', color: '#F2994A' },
  { label: 'Completed', value: '142', color: '#6F5AE0' },
];

interface AppointmentsPageProps {
  onNewAppointment: () => void;
  appointments: any[];
}

export function AppointmentsPage({ onNewAppointment, appointments }: AppointmentsPageProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const calendarAppointments = [...upcomingAppointments, ...tomorrowAppointments, ...weekAppointments].map(apt => ({
    id: apt.id,
    date: apt.date === 'Today' 
      ? new Date() 
      : apt.date === 'Tomorrow' 
        ? new Date(Date.now() + 86400000) 
        : new Date(apt.date),
    time: apt.time,
    patient: apt.patient,
    type: apt.type as 'In-Person' | 'Video' | 'Phone',
    status: apt.status as 'confirmed' | 'pending' | 'cancelled',
  }));

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Video':
        return <Video className="w-3.5 h-3.5" />;
      case 'Phone':
        return <Phone className="w-3.5 h-3.5" />;
      default:
        return <MapPin className="w-3.5 h-3.5" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return (
          <Badge className="bg-[#00BFA6]/10 text-[#00BFA6] border-[#00BFA6]/20 h-5 text-xs px-2">
            <CheckCircle2 className="w-2.5 h-2.5 mr-1" />
            Confirmed
          </Badge>
        );
      case 'pending':
        return (
          <Badge className="bg-[#F2994A]/10 text-[#F2994A] border-[#F2994A]/20 h-5 text-xs px-2">
            <AlertCircle className="w-2.5 h-2.5 mr-1" />
            Pending
          </Badge>
        );
      case 'cancelled':
        return (
          <Badge className="bg-[#EB5757]/10 text-[#EB5757] border-[#EB5757]/20 h-5 text-xs px-2">
            <XCircle className="w-2.5 h-2.5 mr-1" />
            Cancelled
          </Badge>
        );
      default:
        return null;
    }
  };

  const renderAppointmentCard = (apt: typeof upcomingAppointments[0]) => (
    <div
      key={apt.id}
      className="p-3 hover:bg-[#F7F9FC] transition-colors cursor-pointer border-b border-gray-100 last:border-0"
    >
      <div className="flex items-start gap-3">
        {/* Time Block */}
        <div className="flex flex-col items-center justify-center min-w-[60px] px-2 py-1.5 bg-[#0078B7]/5 rounded-lg">
          <p className="text-xs text-[#0078B7]">{apt.time}</p>
          <p className="text-xs text-gray-400">{apt.duration}</p>
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="text-sm truncate">{apt.patient}</p>
            <Badge variant="outline" className="text-xs h-4 px-1.5 bg-gray-50 shrink-0">
              {apt.patientId}
            </Badge>
          </div>
          <p className="text-xs text-gray-600 mb-1.5 truncate">{apt.reason}</p>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              {getTypeIcon(apt.type)}
              <span className="hidden sm:inline">{apt.type}</span>
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="shrink-0">
          {getStatusBadge(apt.status)}
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="mb-0.5">Appointments</h1>
          <p className="text-sm text-gray-600">Manage patient appointments and schedules</p>
        </div>
        <Button className="bg-[#0078B7] hover:bg-[#006399] h-9" onClick={onNewAppointment}>
          <Plus className="w-4 h-4 mr-2" />
          New Appointment
        </Button>
      </div>

      {/* Stats Cards - More Compact */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-3 bg-white border-gray-200 rounded-lg shadow-sm">
            <p className="text-xs text-gray-600 mb-0.5">{stat.label}</p>
            <p className="text-xl" style={{ color: stat.color }}>
              {stat.value}
            </p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-[1fr_300px] gap-5">
        {/* Left Column - Appointments List */}
        <div className="space-y-3 min-w-0">
          {/* Search and Filter - More Compact */}
          <Card className="p-3 bg-white border-gray-200 rounded-lg shadow-sm">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                <Input placeholder="Search appointments..." className="pl-8 bg-[#F7F9FC] h-9 text-sm" />
              </div>
              <Button variant="outline" className="border-gray-200 h-9 px-3">
                <Filter className="w-3.5 h-3.5 mr-1.5" />
                Filter
              </Button>
            </div>
          </Card>

          {/* Tabs for different views */}
          <Tabs defaultValue="today">
            <TabsList className="bg-white border border-gray-200 p-0.5 h-9">
              <TabsTrigger
                value="today"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white text-xs h-8 px-3"
              >
                Today
              </TabsTrigger>
              <TabsTrigger
                value="tomorrow"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white text-xs h-8 px-3"
              >
                Tomorrow
              </TabsTrigger>
              <TabsTrigger
                value="week"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white text-xs h-8 px-3"
              >
                This Week
              </TabsTrigger>
              <TabsTrigger
                value="all"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white text-xs h-8 px-3"
              >
                All
              </TabsTrigger>
            </TabsList>

            <TabsContent value="today" className="mt-3">
              <Card className="bg-white border-gray-200 rounded-lg shadow-sm overflow-hidden">
                {upcomingAppointments.map(renderAppointmentCard)}
              </Card>
            </TabsContent>

            <TabsContent value="tomorrow" className="mt-3">
              <Card className="bg-white border-gray-200 rounded-lg shadow-sm overflow-hidden">
                {tomorrowAppointments.map(renderAppointmentCard)}
              </Card>
            </TabsContent>

            <TabsContent value="week" className="mt-3">
              <Card className="bg-white border-gray-200 rounded-lg shadow-sm overflow-hidden">
                {weekAppointments.map(renderAppointmentCard)}
              </Card>
            </TabsContent>

            <TabsContent value="all" className="mt-3">
              <Card className="bg-white border-gray-200 rounded-lg shadow-sm overflow-hidden">
                {allAppointments.map(renderAppointmentCard)}
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Calendar - Fixed Width */}
        <div className="space-y-3">
          {/* Calendar Card */}
          <Card className="p-3 bg-white border-gray-200 rounded-lg shadow-sm">
            <h3 className="text-sm mb-2.5">Calendar</h3>
            <AppointmentCalendar
              appointments={calendarAppointments}
              onDateSelect={setDate}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}
