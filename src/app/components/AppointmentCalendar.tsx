import { useState } from 'react';
import { Calendar } from './ui/calendar';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import {
  ChevronLeft,
  ChevronRight,
  Video,
  Phone,
  MapPin,
  Clock,
} from 'lucide-react';

interface Appointment {
  id: number;
  date: Date;
  time: string;
  patient: string;
  type: 'In-Person' | 'Video' | 'Phone';
  status: 'confirmed' | 'pending' | 'cancelled';
}

interface AppointmentCalendarProps {
  appointments: Appointment[];
  onDateSelect?: (date: Date) => void;
}

export function AppointmentCalendar({ appointments, onDateSelect }: AppointmentCalendarProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getAppointmentsForDate = (checkDate: Date) => {
    return appointments.filter((apt) => {
      const aptDate = new Date(apt.date);
      return (
        aptDate.getDate() === checkDate.getDate() &&
        aptDate.getMonth() === checkDate.getMonth() &&
        aptDate.getFullYear() === checkDate.getFullYear()
      );
    });
  };

  const handleDateChange = (newDate: Date | undefined) => {
    setDate(newDate);
    if (newDate && onDateSelect) {
      onDateSelect(newDate);
    }
  };

  const selectedDateAppointments = date ? getAppointmentsForDate(date) : [];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Video':
        return <Video className="w-3 h-3" />;
      case 'Phone':
        return <Phone className="w-3 h-3" />;
      default:
        return <MapPin className="w-3 h-3" />;
    }
  };

  const daysWithAppointments = appointments.map(apt => new Date(apt.date));
  
  const modifiers = {
    booked: daysWithAppointments,
  };

  return (
    <div className="space-y-3">
      {/* Compact Modern Calendar */}
      <div className="relative bg-white rounded-lg border border-gray-200">
        <style>{`
          .compact-calendar {
            width: 100%;
          }
          
          .compact-calendar .rdp-months {
            width: 100%;
          }
          
          .compact-calendar .rdp-month {
            width: 100%;
            padding: 12px;
          }
          
          .compact-calendar .rdp-caption {
            display: flex;
            justify-content: center;
            align-items: center;
            margin-bottom: 12px;
          }
          
          .compact-calendar .rdp-caption_label {
            font-size: 13px;
            font-weight: 600;
            color: #1A1A1A;
          }
          
          .compact-calendar .rdp-nav {
            display: flex;
            gap: 4px;
          }
          
          .compact-calendar .rdp-nav_button {
            width: 28px;
            height: 28px;
            border-radius: 6px;
            background: transparent;
            border: none;
            transition: all 0.15s;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .compact-calendar .rdp-nav_button:hover {
            background: #F7F9FC;
          }
          
          .compact-calendar .rdp-nav_button svg {
            width: 14px;
            height: 14px;
            color: #6B7280;
          }
          
          .compact-calendar .rdp-table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 2px 2px;
          }
          
          .compact-calendar .rdp-head_cell {
            color: #9CA3AF;
            font-size: 10px;
            font-weight: 600;
            text-transform: uppercase;
            padding: 6px 0;
            text-align: center;
          }
          
          .compact-calendar .rdp-cell {
            padding: 1px;
          }
          
          .compact-calendar .rdp-day {
            width: 32px;
            height: 32px;
            font-size: 12px;
            border-radius: 6px;
            transition: all 0.15s;
            border: none;
            background: transparent;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .compact-calendar .rdp-day:hover:not(.rdp-day_selected):not(.rdp-day_outside) {
            background: #F7F9FC;
          }
          
          .compact-calendar .rdp-day_selected {
            background: #0078B7 !important;
            color: white !important;
            font-weight: 600;
          }
          
          .compact-calendar .rdp-day_today:not(.rdp-day_selected) {
            color: #0078B7;
            font-weight: 600;
            border: 1.5px solid #0078B7 !important;
          }
          
          .compact-calendar .rdp-day.booked-day::after {
            content: '';
            position: absolute;
            bottom: 3px;
            left: 50%;
            transform: translateX(-50%);
            width: 3px;
            height: 3px;
            background: #00BFA6;
            border-radius: 50%;
          }
          
          .compact-calendar .rdp-day_selected.booked-day::after {
            background: white;
          }
          
          .compact-calendar .rdp-day_outside {
            color: #D1D5DB;
          }
        `}</style>
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleDateChange}
          month={currentMonth}
          onMonthChange={setCurrentMonth}
          className="compact-calendar"
          modifiers={modifiers}
          modifiersClassNames={{
            booked: 'booked-day'
          }}
        />
      </div>

      {/* Selected Date Appointments */}
      {date && selectedDateAppointments.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <p className="text-xs text-gray-500">
              {date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </p>
            <Badge variant="outline" className="text-xs h-5 px-2 bg-[#0078B7]/5 text-[#0078B7] border-[#0078B7]/20">
              {selectedDateAppointments.length}
            </Badge>
          </div>
          <div className="space-y-1.5">
            {selectedDateAppointments.slice(0, 3).map((apt) => (
              <div
                key={apt.id}
                className="p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-900">{apt.patient}</span>
                  <div className="flex items-center gap-1 text-gray-400">
                    {getTypeIcon(apt.type)}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-500">{apt.time}</span>
                  </div>
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      apt.status === 'confirmed'
                        ? 'bg-[#00BFA6]'
                        : apt.status === 'pending'
                        ? 'bg-[#F2994A]'
                        : 'bg-[#EB5757]'
                    }`}
                  />
                </div>
              </div>
            ))}
            {selectedDateAppointments.length > 3 && (
              <div className="text-xs text-center text-gray-400 py-1">
                +{selectedDateAppointments.length - 3} more
              </div>
            )}
          </div>
        </div>
      )}

      {/* Month Summary - Compact */}
      <div className="pt-2 border-t border-gray-100">
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2.5 bg-[#0078B7]/5 rounded-lg">
            <p className="text-xs text-gray-500 mb-0.5">Total</p>
            <p className="text-lg text-[#0078B7]">
              {appointments.filter((a) => {
                const aptDate = new Date(a.date);
                return (
                  aptDate.getMonth() === currentMonth.getMonth() &&
                  aptDate.getFullYear() === currentMonth.getFullYear()
                );
              }).length}
            </p>
          </div>
          <div className="p-2.5 bg-[#00BFA6]/5 rounded-lg">
            <p className="text-xs text-gray-500 mb-0.5">Week</p>
            <p className="text-lg text-[#00BFA6]">
              {appointments.filter((a) => {
                const aptDate = new Date(a.date);
                const now = new Date();
                const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
                const weekEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() + 6);
                return aptDate >= weekStart && aptDate <= weekEnd;
              }).length}
            </p>
          </div>
        </div>
      </div>

      {/* Status Indicators - More Compact */}
      <div className="flex items-center justify-between text-xs px-1">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-[#00BFA6]" />
          <span className="text-gray-500">{appointments.filter(a => a.status === 'confirmed').length}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-[#F2994A]" />
          <span className="text-gray-500">{appointments.filter(a => a.status === 'pending').length}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-[#EB5757]" />
          <span className="text-gray-500">{appointments.filter(a => a.status === 'cancelled').length}</span>
        </div>
      </div>
    </div>
  );
}
